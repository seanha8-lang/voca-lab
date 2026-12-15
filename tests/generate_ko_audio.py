"""한국어 해설 음원을 미리 만들어 `data/ko-audio.js`에 등록합니다.

`js/audio.js`의 해설 플레이어는 영어 문장을 미리 녹음한 mp3로 재생합니다. 한국어
해설은 기기 음성(speechSynthesis)만 썼기 때문에 iOS 사파리·홈화면 앱에서 영어
mp3가 끝난 뒤 한국어 차례에서 소리가 나지 않았습니다. 이 도구는 어휘 학습·문법
학습·오늘의 표현의 `해설 듣기`가 실제로 만드는 모든 한국어 문장을 앱 코드에서
그대로 뽑아, 세련된 여성 표준 한국어 음성(ko-KR-SunHiNeural)으로 미리 녹음합니다.

    python3 tests/generate_ko_audio.py                 # 남은 문장과 음원 수 보고
    python3 tests/generate_ko_audio.py --generate      # 없는 음원 생성 + 대응표 기록
    python3 tests/generate_ko_audio.py --verify        # 등록된 모든 mp3 디코딩 검사
    python3 tests/generate_ko_audio.py --limit 40 --generate
    python3 tests/generate_ko_audio.py --voice injoon --generate
    python3 tests/generate_ko_audio.py --voice hyunsu --force --generate   # 기존 음원도 새 톤으로 다시
    python3 tests/generate_ko_audio.py --voice hyunsu --force --stamp /tmp/h.stamp --generate  # 끊긴 작업 이어 하기
    python3 tests/generate_ko_audio.py --rate=-5% --pitch=-10Hz --force --generate

음원은 `clips/ko/<해시>.mp3`(22.05 kHz mono 32 kbps, 앞뒤 무음 정리)이고,
대응표는 `data/ko-audio.js`의 `KO_AUDIO_MAP`(키는 `js/audio.js`의 `vlKey`)입니다.
같은 키의 음원이 이미 있으면 건너뛰므로 중간에 끊겨도 이어서 만들 수 있습니다.

성우는 `--voice`로 고릅니다. 기본 `sunhi`(선희 여성)만 대응표를 쓰고, 추가 성우
`injoon`(인준 남성)·`hyunsu`(현수 남성)는 같은 해시 파일 이름을 `clips/ko-injoon/`,
`clips/ko-hyunsu/`에 두므로 앱은 `KO_AUDIO_MAP` 하나로 세 성우의 파일 경로를
만듭니다. 같은 키 집합이므로 성우를 바꿔도 목록이 달라지지 않습니다.
"""
import argparse
import asyncio
import hashlib
import json
import os
import pathlib
import random
import re
import shutil
import subprocess
import sys
import tempfile

from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parents[1]
MAP = ROOT / 'data' / 'ko-audio.js'
# 성우 이름 → (edge-tts 음성, clips/ 아래 폴더, 말 속도, 음 높이)
VOICES = {
    'sunhi': ('ko-KR-SunHiNeural', 'ko', '-3%', '-8Hz'),
    'injoon': ('ko-KR-InJoonNeural', 'ko-injoon', '+3%', '-6Hz'),
    'hyunsu': ('ko-KR-HyunsuMultilingualNeural', 'ko-hyunsu', '+4%', '-4Hz'),
}
RATE = '-3%'
PITCH = '+0Hz'
CONCURRENCY = 16

EXTRACT = r"""() => {
  const out = new Map();
  const add = (steps) => {
    for (const step of steps) if (step.lang === 'ko' && step.text) out.set(vlKey(step.text), step.text);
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
  // 오늘의 표현 화면은 학습 문항과 별도의 읽기 카드를 씁니다.
  for (const base of EXPR) scan({ ...base, answer: base.expr, say: true, study: true });
  // 말하기 탭 '자동 듣기'(js/commute.js)가 읽는 상황·해설 문장도 모두 녹음합니다.
  // 녹음이 없으면 기기 음성으로 넘어가 iOS에서 끊기고, 화면이 꺼지면 소리가 나지 않습니다.
  for (const row of Commute.allRows()) add(Commute.steps(row));
  // 설정의 '한국어 음성 미리 듣기'와 음성 전용 학습의 고정 안내 문장.
  for (const text of [
    '우유가 다 떨어졌어요. 가지고 있던 것을 다 써서 지금은 남아 있지 않다는 뜻이에요.',
    '뜻이 맞는 보기를 골라 주세요.',
    '영어로 번호를 말해 주세요.',
    '영어 문장을 듣고 그대로 말해 보세요.',
    '이번에는 따라 말해 보세요.',
  ]) {
    add([{ lang: 'ko', text }]);
  }
  return [...out].map(([key, text]) => [key, text]);
}"""


def virtual(html):
    """index.html이 불러오는 스크립트를 그대로 실행할 빈 페이지."""
    return html


def collect():
    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path=os.getenv('CHROMIUM') or shutil.which('chromium'))
        page = browser.new_page()
        html = (ROOT / 'index.html').read_text()
        page.set_content('<html><body></body></html>')
        for path in re.findall(r'<script src="([^"]+)"', html):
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
    start = text.index('const KO_AUDIO_MAP = ') + len('const KO_AUDIO_MAP = ')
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
        '/* 자동 생성 파일 — python3 tests/generate_ko_audio.py --generate\n'
        '   한국어 해설 문장(js/audio.js의 vlKey) → 미리 만든 음원 파일. */\n'
        'const KO_AUDIO_MAP = {\n'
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
    trim = (
        'silenceremove=start_periods=1:start_threshold=-55dB:start_silence=0.08,'
        'areverse,silenceremove=start_periods=1:start_threshold=-55dB:start_silence=0.15,areverse'
    )
    base = ['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', '-i', raw]
    tail = ['-ar', '22050', '-ac', '1', '-b:a', '32k', str(out)]
    if subprocess.run(base + ['-af', trim] + tail, capture_output=True, text=True).returncode == 0:
        return True
    # 앞뒤 무음을 지우면 소리가 모두 사라지는 아주 짧은 문장은 그냥 인코딩합니다.
    return subprocess.run(base + tail, capture_output=True, text=True).returncode == 0


def generate(rows, mapping, voice='sunhi', limit=None, dry=False, concurrency=CONCURRENCY,
             rate=None, pitch=None, force=False, stamp=None):
    try:
        import edge_tts
    except ImportError:
        print('edge-tts가 없습니다: pip install edge-tts')
        return {}
    voice_name, folder, default_rate, default_pitch = VOICES[voice]
    rate = rate or default_rate
    pitch = pitch or default_pitch
    folder = 'clips/' + folder
    default = pathlib.Path(folder) == pathlib.Path('clips/ko')

    def path_for(key):
        if default:
            return mapping.get(key) or folder + '/' + key_of(key) + '.mp3'
        return folder + '/' + key_of(key) + '.mp3'

    todo = []
    for key, text in rows:
        path = path_for(key)
        file = ROOT / path
        if file.exists() and file.stat().st_size > 1000:
            # --force는 모든 음원을 다시 만들지만, --stamp 이후에 만든 음원은
            # 이미 새 톤이므로 끊긴 작업을 이어서 할 때는 건너뜁니다.
            if not force or (stamp and file.stat().st_mtime >= stamp):
                if default:
                    mapping.setdefault(key, path)
                continue
        todo.append((key, text))
    print(f'{voice} ({voice_name}, rate={rate}, pitch={pitch}, force={force}) 한국어 문장 {len(rows)}개 · 이미 만든 음원 {len(rows) - len(todo)}개 · 남은 문장 {len(todo)}개')
    if limit:
        todo = todo[:limit]
    if dry or not todo:
        return {}
    clips = ROOT / folder
    clips.mkdir(parents=True, exist_ok=True)
    made = {}
    failures = []
    done = [0]

    async def one(key, text):
        name = key_of(key) + '.mp3'
        target = clips / name
        with tempfile.TemporaryDirectory() as tmp:
            raw = pathlib.Path(tmp) / 'raw.mp3'
            for attempt in range(4):
                try:
                    await edge_tts.Communicate(text, voice_name, rate=rate, pitch=pitch, proxy=os.getenv('HTTPS_PROXY') or None).save(str(raw))
                    if raw.stat().st_size > 500:
                        break
                    raise RuntimeError('empty audio')
                except Exception as exc:  # 일시적인 네트워크 오류
                    if attempt == 3:
                        return key, text, str(exc)
                    await asyncio.sleep(1.5 * (attempt + 1) + random.random())
            part = clips / (key_of(key) + '.part.mp3')
            if not convert(raw, part):
                part.unlink(missing_ok=True)
                return key, text, 'convert failed'
            os.replace(part, target)
        info = probe(target)
        if not info or info['seconds'] < 0.2 or (info['mean_db'] is not None and info['mean_db'] < -50):
            target.unlink(missing_ok=True)
            return key, text, 'probe failed ' + json.dumps(info, ensure_ascii=False)
        done[0] += 1
        if done[0] % 200 == 0:
            print(f'  ... {done[0]}/{len(todo)}')
        return key, text, None

    async def run():
        sem = asyncio.Semaphore(concurrency)

        async def limited(key, text):
            async with sem:
                try:
                    return await one(key, text)
                except Exception as exc:  # 한 문장의 오류로 전체 작업이 멈추지 않게
                    return key, text, repr(exc)

        return await asyncio.gather(*[limited(key, text) for key, text in todo])

    results = asyncio.run(run())
    for key, text, err in results:
        if err:
            failures.append((text, err))
        else:
            made[key] = folder + '/' + key_of(key) + '.mp3'
    for text, err in failures[:10]:
        print('생성 실패:', text, '·', err)
    print(f'새 음원 {len(made)}개 · 실패 {len(failures)}개')
    return made


def verify_voice(rows, voice):
    """추가 성우 폴더의 음원을 모두 검사합니다."""
    _, folder, _, _ = VOICES[voice]
    bad = []
    sound = 0
    for key, _ in rows:
        path = 'clips/' + folder + '/' + key_of(key) + '.mp3'
        file = ROOT / path
        if not file.exists() or file.stat().st_size < 1000:
            bad.append((key, path, 'missing or empty'))
            continue
        info = probe(file)
        if not info or info['seconds'] < 0.2:
            bad.append((key, path, 'decode'))
            continue
        sound += file.stat().st_size
    print(f'{voice} 검증: 음원 {len(rows)}개 · 재생 가능 {len(rows) - len(bad)}개 · 문제 {len(bad)}개 · 용량 {sound / 1048576:.1f}MB')
    for key, path, why in bad[:10]:
        print('  문제:', path, why, key)
    return len(rows) - len(bad)


def verify(mapping):
    bad = []
    total = 0
    sound = 0
    for key, path in mapping.items():
        total += 1
        file = ROOT / path
        if not file.exists() or file.stat().st_size < 1000:
            bad.append((key, path, 'missing or empty'))
            continue
        info = probe(file)
        if not info or info['seconds'] < 0.2:
            bad.append((key, path, 'decode'))
            continue
        sound += file.stat().st_size
    print(f'검증: 음원 {total}개 · 재생 가능 {total - len(bad)}개 · 문제 {len(bad)}개 · 용량 {sound / 1048576:.1f}MB')
    for key, path, why in bad[:10]:
        print('  문제:', path, why, key)
    return total - len(bad)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--generate', action='store_true')
    ap.add_argument('--verify', action='store_true')
    ap.add_argument('--limit', type=int)
    ap.add_argument('--list')
    ap.add_argument('--voice', choices=sorted(VOICES), default='sunhi')
    ap.add_argument('--concurrency', type=int, default=CONCURRENCY)
    ap.add_argument('--rate', help='말 속도(예: -3%%, +4%%). 기본값은 성우별 설정')
    ap.add_argument('--pitch', help='음 높이(예: -8Hz, +2Hz). 기본값은 성우별 설정')
    ap.add_argument('--force', action='store_true', help='이미 있는 음원도 새 설정으로 다시 만듭니다')
    ap.add_argument('--stamp', help='이 파일보다 나중에 만든 음원은 --force에서도 건너뜁니다(끊긴 작업 이어 하기)')
    args = ap.parse_args()
    stamp = None
    if args.stamp:
        marker = pathlib.Path(args.stamp)
        if not marker.exists():
            marker.parent.mkdir(parents=True, exist_ok=True)
            marker.touch()
        stamp = marker.stat().st_mtime

    rows = collect()
    if args.list:
        pathlib.Path(args.list).write_text(
            json.dumps(rows, ensure_ascii=False, indent=0), encoding='utf-8'
        )
        print(f'문장 목록: {args.list} ({len(rows)}개)')

    if args.voice != 'sunhi':
        made = generate(rows, {}, voice=args.voice, limit=args.limit, dry=not args.generate,
                        concurrency=args.concurrency, rate=args.rate, pitch=args.pitch,
                        force=args.force, stamp=stamp)
        _, folder, _, _ = VOICES[args.voice]
        missing = [key for key, _ in rows if not (ROOT / ('clips/' + folder + '/' + key_of(key) + '.mp3')).exists()]
        print(f'{args.voice} 음원 {len(rows) - len(missing)}개 · 남은 문장 {len(missing)}개')
        for key in missing[:5]:
            print('  누락:', key)
        ok = None
        if args.verify:
            ok = verify_voice(rows, args.voice)
        return 0 if not missing and (ok is None or ok == len(rows)) else 1

    mapping = read_map()
    made = generate(rows, mapping, limit=args.limit, dry=not args.generate,
                    concurrency=args.concurrency, rate=args.rate, pitch=args.pitch,
                    force=args.force, stamp=stamp)
    if made or args.generate:
        mapping.update(made)
        write_map(mapping)
        print('대응표 갱신: data/ko-audio.js', len(mapping), '개')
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
