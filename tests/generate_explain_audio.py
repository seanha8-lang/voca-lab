"""해설(더보기 비교·예문·실전 팁)의 영어 문장 음원을 미리 만들어 등록합니다.

`해설 듣기`는 영어 문장을 미리 녹음한 mp3로 재생합니다. 그런데 `data/term-audio.js`
는 어휘 표제어와 모범 문장만 담고 있어, 더보기의 비교·추가 예문·실전 팁에 나오는
영어 3,635개가 음원 없이 기기 음성(speechSynthesis)으로 넘어갔습니다. iOS 사파리·
홈화면 앱에서는 영어 mp3 뒤에 기기 음성이 무음이 되거나 2~6초를 기다린 뒤에야
들려, 한영 전환이 끊기고 길게 느껴졌습니다.

    python3 tests/generate_explain_audio.py               # 남은 문장 수 보고
    python3 tests/generate_explain_audio.py --generate    # 없는 음원 생성 + 대응표 기록
    python3 tests/generate_explain_audio.py --verify      # 등록된 모든 mp3 디코딩 검사
    python3 tests/generate_explain_audio.py --limit 40 --generate

음원은 `clips/explain/<해시>.mp3`(22.05 kHz mono 32 kbps, 앞뒤 무음 정리)이고,
대응표는 `data/explain-audio.js`의 `EXPLAIN_AUDIO`(키는 `js/audio.js`의 `vlKey`)입니다.
같은 키의 음원이 이미 있으면 건너뛰므로 중간에 끊겨도 이어서 만들 수 있습니다.
음성은 기존 영어 문장과 같은 여성 미국 영어(en-US-JennyNeural)이고, 속도는 기존
문장 음원(Kokoro af_heart 0.94배)에 맞춰 -6%로 읽습니다.
"""
import argparse
import asyncio
import hashlib
import json
import os
import pathlib
import re
import shutil
import subprocess
import sys
import tempfile

from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parents[1]
CLIPS = ROOT / 'clips' / 'explain'
MAP = ROOT / 'data' / 'explain-audio.js'
VOICE = 'en-US-JennyNeural'
RATE = '-6%'
CONCURRENCY = 14

EXTRACT = r"""() => {
  const out = new Map();
  const add = (steps) => {
    for (const step of steps) {
      if (step.lang !== 'en' || !step.text) continue;
      if (termClip(step.text)) continue;
      out.set(vlKey(step.text), step.text);
    }
  };
  const scan = (q) => {
    if (!q) return;
    for (const fb of [
      { ok: true, val: q.answer || '' },
      { ok: false, val: '__wrong__' },
      { ok: false, val: '', skipped: true },
    ]) {
      add(explanationSteps(q, fb, { korean: true, detail: 'full' }));
    }
  };
  for (const base of [...VOCAB, ...GRAMMAR, ...EXPR]) {
    const type = base.id[0];
    const rows = [
      ...(base.qs || [base]).map((_, part) => ({ type, id: base.id, part, rev: 0 })),
      ...reviewVariants(base).map((_, i) => ({ type, id: base.id, rev: i + 1 })),
    ];
    for (const row of rows) {
      S.q = [{ ...row }];
      S.qi = 0;
      scan(curQ());
    }
  }
  for (const base of EXPR) scan({ ...base, answer: base.expr, say: true, study: true });
  // 말하기 탭 '자동 듣기'(js/commute.js)가 읽는 상황·해설 문장도 모두 녹음합니다.
  // 녹음이 없으면 기기 음성으로 넘어가 iOS에서 끊기고, 화면이 꺼지면 소리가 나지 않습니다.
  for (const row of Commute.allRows()) add(Commute.steps(row));
  return [...out].map(([key, text]) => [key, text]);
}"""


def collect():
    with sync_playwright() as p:
        browser = p.chromium.launch(
            executable_path=os.getenv('CHROMIUM') or shutil.which('chromium')
        )
        page = browser.new_page()
        html = (ROOT / 'index.html').read_text()
        page.set_content('<html><body></body></html>')
        for path in re.findall(r'<script src="([^"]+)"', html):
            # Compare against the clips registered before this run.
            if path == 'data/explain-audio.js':
                continue
            page.add_script_tag(content=(ROOT / path).read_text())
        rows = page.evaluate(EXTRACT)
        browser.close()
    return rows


def key_of(key):
    return hashlib.sha1(key.encode('utf-8')).hexdigest()[:16]


def read_map():
    if not MAP.exists():
        return {}
    text = MAP.read_text()
    start = text.index('const EXPLAIN_AUDIO = ') + len('const EXPLAIN_AUDIO = ')
    try:
        return json.loads(text[start:text.rindex('};') + 1])
    except ValueError:
        print('대응표를 읽지 못해 다시 만듭니다:', MAP)
        return {}


def write_map(mapping):
    rows = [
        '  ' + json.dumps(key, ensure_ascii=False) + ': ' + json.dumps(mapping[key])
        for key in sorted(mapping)
    ]
    head = (
        '/* 자동 생성 파일 — python3 tests/generate_explain_audio.py --generate\n'
        '   해설 더보기의 영어 비교·예문·팁(js/audio.js의 vlKey) → 미리 만든 음원 파일. */\n'
        'const EXPLAIN_AUDIO = {\n'
    )
    MAP.write_text(head + ',\n'.join(rows) + '\n};\n')


def probe(path):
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


def generate(rows, mapping, limit=None, dry=False):
    try:
        import edge_tts
    except ImportError:
        print('edge-tts가 없습니다: pip install edge-tts')
        return {}
    todo = []
    for key, text in rows:
        path = mapping.get(key) or 'clips/explain/' + key_of(key) + '.mp3'
        if (ROOT / path).exists() and (ROOT / path).stat().st_size > 1000:
            mapping.setdefault(key, path)
            continue
        todo.append((key, text))
    print(f'영어 문장 {len(rows)}개 · 이미 만든 음원 {len(rows) - len(todo)}개 · 남은 문장 {len(todo)}개')
    if limit:
        todo = todo[:limit]
    if dry or not todo:
        return {}
    CLIPS.mkdir(parents=True, exist_ok=True)
    made = {}
    failures = []
    done = [0]

    async def one(key, text):
        name = key_of(key) + '.mp3'
        target = CLIPS / name
        with tempfile.TemporaryDirectory() as tmp:
            raw = pathlib.Path(tmp) / 'raw.mp3'
            for attempt in range(3):
                try:
                    await edge_tts.Communicate(text, VOICE, rate=RATE, proxy=os.getenv('HTTPS_PROXY') or None).save(str(raw))
                    break
                except Exception as exc:  # 일시적인 네트워크 오류
                    if attempt == 2:
                        return key, text, str(exc)
                    await asyncio.sleep(1.5 * (attempt + 1))
            convert(raw, target)
        info = probe(target)
        if not info or info['seconds'] < 0.2 or (info['mean_db'] is not None and info['mean_db'] < -50):
            target.unlink(missing_ok=True)
            return key, text, 'probe failed ' + json.dumps(info, ensure_ascii=False)
        done[0] += 1
        if done[0] % 200 == 0:
            print(f'  ... {done[0]}/{len(todo)}')
        return key, text, None

    async def run():
        sem = asyncio.Semaphore(CONCURRENCY)

        async def limited(key, text):
            async with sem:
                return await one(key, text)

        return await asyncio.gather(*[limited(key, text) for key, text in todo])

    results = asyncio.run(run())
    for key, text, err in results:
        if err:
            failures.append((text, err))
        else:
            made[key] = 'clips/explain/' + key_of(key) + '.mp3'
    for text, err in failures[:10]:
        print('생성 실패:', text, '·', err)
    print(f'새 음원 {len(made)}개 · 실패 {len(failures)}개')
    return made


def verify(mapping):
    bad = []
    sound = 0
    for key, path in mapping.items():
        file = ROOT / path
        if not file.exists() or file.stat().st_size < 1000:
            bad.append((key, path, 'missing or empty'))
            continue
        info = probe(file)
        if not info or info['seconds'] < 0.2:
            bad.append((key, path, 'decode'))
            continue
        sound += file.stat().st_size
    print(f'검증: 음원 {len(mapping)}개 · 재생 가능 {len(mapping) - len(bad)}개 · 문제 {len(bad)}개 · 용량 {sound / 1048576:.1f}MB')
    for key, path, why in bad[:10]:
        print('  문제:', path, why, key)
    return len(mapping) - len(bad)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--generate', action='store_true')
    ap.add_argument('--verify', action='store_true')
    ap.add_argument('--limit', type=int)
    ap.add_argument('--list')
    args = ap.parse_args()

    rows = collect()
    if args.list:
        pathlib.Path(args.list).write_text(
            json.dumps(rows, ensure_ascii=False, indent=0), encoding='utf-8'
        )
        print(f'문장 목록: {args.list} ({len(rows)}개)')

    mapping = read_map()
    made = generate(rows, mapping, limit=args.limit, dry=not args.generate)
    if made or args.generate:
        mapping.update(made)
        write_map(mapping)
        print('대응표 갱신: data/explain-audio.js', len(mapping), '개')
    missing = [key for key, _ in rows if key not in mapping or not (ROOT / mapping[key]).exists()]
    print(f'대응표 {len(mapping)}개 · 남은 문장 {len(missing)}개')
    for key in missing[:5]:
        print('  누락:', key)

    ok = None
    if args.verify:
        ok = verify(mapping)
    return 0 if not missing and (ok is None or ok == len(mapping)) else 1


if __name__ == '__main__':
    sys.exit(main())
