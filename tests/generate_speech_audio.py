"""Verify the V2.3 runtime map or explicitly maintain legacy V2.2 recordings.
For new recordings use tools/build-speech.py. --legacy opts in to V2.2 maintenance.


Every speaking item (100 independent + 360 linked) shows one model answer. This
tool compares those answers with the clips already registered in
`data/dictionary.js`, reuses the existing files, generates the missing ones with
the same free voice the repository already uses (edge-tts en-US-AriaNeural,
rate -8%, converted to 22.05 kHz mono 32 kbps after silence trimming) and writes
the text → file table.

    python3 tests/generate_speech_audio.py                 # report only
    python3 tests/generate_speech_audio.py --legacy --generate      # fill missing clips
    python3 tests/generate_speech_audio.py --verify        # probe every mapped file
    python3 tests/generate_speech_audio.py --list out.csv --legacy --generate

Each generated file is probed before it is registered, and a sentence is only
counted as connected when its key maps to a file that exists and decodes.
"""
import argparse
import asyncio
import csv
import json
import pathlib
import random
import re
import subprocess
import sys
import tempfile

import os
import shutil
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parents[1]
DATA = ['data/dictionary.js', 'data/speech-audio.js', 'data/vocabulary.js', 'data/vocabulary-extra.js', 'data/grammar.js',
        'data/expressions.js', 'data/speaking.js', 'data/catalog.js', 'data/learning-config.js',
        'data/review-variants.js']
VOICE = 'en-US-AriaNeural'
RATE = '-8%'
CLIPS = ROOT / 'clips'


def norm(text):
    return ' '.join(
        str(text).replace('\u2018', "'").replace('\u2019', "'").replace('\u201c', '"').replace('\u201d', '"').split()
    ).strip().lower()


def load_items():
    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path=os.getenv('CHROMIUM') or shutil.which('chromium'))
        page = browser.new_page()
        page.set_content('<html><body></body></html>')
        for path in DATA:
            page.add_script_tag(content=(ROOT / path).read_text())
        data = page.evaluate(
            """() => ({
              map: AUDIO_MAP,
              items: Object.values(SPEECH_BY_ID).map(s => ({id: s.id, native: s.native, source: s.sourceId || null})),
            })"""
        )
        browser.close()
        return data


def entries(data):
    """Unique model answers with every item id that uses them."""
    by_text = {}
    for item in data['items']:
        by_text.setdefault(item['native'], []).append(item['id'])
    return by_text


def audio_map_head():
    path = ROOT / 'data/dictionary.js'
    text = path.read_text()
    start = text.index('var AUDIO_MAP = ') + len('var AUDIO_MAP = ')
    end = text.index(';\n', start)
    return path, text, start, end


def read_map():
    path, text, start, end = audio_map_head()
    return json.loads(text[start:end])


def append_map(pairs):
    path, text, start, end = audio_map_head()
    body = text[start:end].rstrip()
    assert body.endswith('}')
    extra = ''
    for key, value in pairs:
        extra += ', ' + json.dumps(key, ensure_ascii=False) + ': ' + json.dumps(value)
    text = text[: start + len(body) - 1] + extra + '}' + text[end:]
    path.write_text(text)


def probe(path):
    """Duration and peak level of a decoded clip."""
    out = subprocess.run(
        ['ffmpeg', '-hide_banner', '-nostats', '-i', str(path), '-af', 'volumedetect', '-f', 'null', '-'],
        capture_output=True,
        text=True,
    )
    if out.returncode != 0:
        return None
    duration = re.search(r'Duration: (\d+):(\d+):(\d+\.\d+)', out.stderr)
    mean = re.search(r'mean_volume: (-?[\d.]+) dB', out.stderr)
    if not duration:
        return None
    seconds = int(duration.group(1)) * 3600 + int(duration.group(2)) * 60 + float(duration.group(3))
    return {'seconds': round(seconds, 2), 'mean_db': float(mean.group(1)) if mean else None}


def convert(raw, out):
    subprocess.run(
        ['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', '-i', raw,
         '-af', 'silenceremove=start_periods=1:start_threshold=-55dB:start_silence=0.08,'
                'areverse,silenceremove=start_periods=1:start_threshold=-55dB:start_silence=0.15,areverse',
         '-ar', '22050', '-ac', '1', '-b:a', '32k', str(out)],
        check=True,
    )


def voiced(path):
    """Lead offset and voiced length of a decoded clip (for trim safety)."""
    out = subprocess.run(
        ['ffmpeg', '-hide_banner', '-loglevel', 'error', '-i', str(path), '-f', 's16le', '-ac', '1', '-ar', '22050', '-'],
        capture_output=True,
    )
    import array
    samples = array.array('h')
    samples.frombytes(out.stdout)
    if not samples:
        return None
    limit = 0.01 * 32768
    first = last = None
    for i, value in enumerate(samples):
        if abs(value) > limit:
            if first is None:
                first = i
            last = i
    if first is None:
        return None
    return first / 22050, (last - first) / 22050, len(samples) / 22050


def normalize(paths):
    """Trim lead/tail silence on older clips so every model answer has the same
    pacing as new ones. The voiced part must survive intact or the file is kept."""
    changed = []
    for path in paths:
        before = voiced(ROOT / path)
        if not before or before[2] - (before[0] + before[1]) < 0.3:
            continue
        with tempfile.TemporaryDirectory() as tmp:
            raw = pathlib.Path(tmp) / 'in.mp3'
            raw.write_bytes((ROOT / path).read_bytes())
            out = pathlib.Path(tmp) / 'out.mp3'
            convert(raw, out)
            after = voiced(out)
            if not after or after[1] < before[1] * 0.97:
                print('  유지:', path, '음성이 잘릴 수 있어 그대로 둡니다')
                continue
            (ROOT / path).write_bytes(out.read_bytes())
        changed.append({'file': path, 'before': before[2], 'after': after[2]})
    return changed


def generate(texts, dry=False):
    try:
        import edge_tts
    except ImportError:
        print('edge-tts가 없습니다: pip install edge-tts')
        return {}
    rng = random.Random(20261213)
    made = {}

    async def one(text):
        name = 's_' + ''.join(rng.choice('0123456789abcdef') for _ in range(16)) + '.mp3'
        target = CLIPS / name
        while target.exists() or any(v['file'].endswith(name) for v in made.values()):
            name = 's_' + ''.join(rng.choice('0123456789abcdef') for _ in range(16)) + '.mp3'
            target = CLIPS / name
        with tempfile.TemporaryDirectory() as tmp:
            raw = pathlib.Path(tmp) / 'raw.mp3'
            for attempt in range(3):
                try:
                    await edge_tts.Communicate(text, VOICE, rate=RATE).save(str(raw))
                    break
                except Exception as exc:  # transient network errors
                    if attempt == 2:
                        return text, None, str(exc)
                    await asyncio.sleep(1.5 * (attempt + 1))
            convert(raw, target)
        info = probe(target)
        if not info or info['seconds'] < 0.35 or (info['mean_db'] is not None and info['mean_db'] < -45):
            target.unlink(missing_ok=True)
            return text, None, 'probe failed'
        made[text] = {'file': 'clips/' + name, **info}
        return text, 'clips/' + name, None

    async def run():
        sem = asyncio.Semaphore(5)

        async def limited(text):
            async with sem:
                return await one(text)

        return await asyncio.gather(*[limited(t) for t in texts])

    if dry:
        return {}
    results = asyncio.run(run())
    failed = [(text, err) for text, path, err in results if not path]
    for text, err in failed:
        print('생성 실패:', text, '·', err)
    return made


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--legacy', action='store_true', help='show only the V2.2 dictionary, without V2.3 audio')
    ap.add_argument('--generate', action='store_true')
    ap.add_argument('--verify', action='store_true')
    ap.add_argument('--list')
    ap.add_argument('--normalize', action='store_true', help='trim older clips to the same pacing')
    args = ap.parse_args()

    if (args.generate or args.normalize) and not args.legacy:
        ap.error('Use tools/build-speech.py for V2.3 audio. --legacy is for V2.2 maintenance only.')
    data = load_items()
    clip_map = read_map() if args.legacy else data['map']
    by_text = entries(data)
    existing, missing = [], []
    for text in sorted(by_text):
        path = clip_map.get(norm(text))
        if path and (ROOT / path).exists():
            existing.append((text, path))
        else:
            missing.append(text)
    print(f'말하기 모범 답안 문장 {len(by_text)}개 · 기존 음원 {len(existing)}개 · 누락 {len(missing)}개')

    if args.normalize:
        trimmed = normalize([path for _, path in existing])
        print(f'음성 다듬기: {len(trimmed)}개')

    made = {}
    if args.generate and missing:
        made = generate(missing)
        if made:
            append_map([(norm(text), info['file']) for text, info in made.items()])
            clip_map = read_map()
            print(f'새 음원 {len(made)}개 생성·등록')
        missing = [t for t in missing if norm(t) not in clip_map or not (ROOT / clip_map[norm(t)]).exists()]

    bad = []
    if args.verify:
        for text, path in existing + [(t, clip_map[norm(t)]) for t in made]:
            info = probe(ROOT / path)
            if not info or info['seconds'] < 0.35:
                bad.append((text, path))
        print(f'검증: 재생 가능 {len(existing) + len(made) - len(bad)}개 · 문제 {len(bad)}개')
        for text, path in bad[:10]:
            print('  문제:', text, path)

    if args.list:
        with open(args.list, 'w', newline='') as f:
            writer = csv.writer(f)
            writer.writerow(['item_ids', 'model_answer', 'audio', 'source'])
            for text in sorted(by_text):
                path = clip_map.get(norm(text) or '')
                writer.writerow([
                    ' '.join(by_text[text]),
                    text,
                    path or '',
                    'generated' if text in made else ('existing' if path else 'missing'),
                ])
        print('대응표:', args.list)

    print(f'남은 문장 {len(missing)}개')
    if missing:
        for text in missing[:5]:
            print('  누락:', text)
    return 0 if not (missing or bad) else 1


if __name__ == '__main__':
    sys.exit(main())
