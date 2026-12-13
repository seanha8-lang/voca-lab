"""생성한 음원을 음성 인식으로 되짚어 문장과 맞는지 확인합니다(표본 검사).

    python3 tests/check_voice_samples.py <clips 폴더> [--count 6]
"""
import argparse
import hashlib
import json
import pathlib
import subprocess
import sys

ROOT = pathlib.Path(__file__).resolve().parents[1]


def read_map():
    text = (ROOT / 'data/ko-audio.js').read_text()
    start = text.index('const KO_AUDIO_MAP = ') + len('const KO_AUDIO_MAP = ')
    return json.loads(text[start:text.rindex('};') + 1])


def read_wav(path):
    """faster-whisper의 av 디코더가 이 환경에서 동작하지 않아 직접 읽습니다."""
    import wave

    import numpy as np

    with wave.open(path) as wav:
        if wav.getframerate() != 16000 or wav.getnchannels() != 1:
            raise ValueError('16 kHz mono로 바꾼 파일만 읽습니다')
        raw = wav.readframes(wav.getnframes())
    return np.frombuffer(raw, dtype=np.int16).astype(np.float32) / 32768.0


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('folder', help='clips/ko-injoon 같은 폴더')
    ap.add_argument('--count', type=int, default=6)
    args = ap.parse_args()

    mapping = read_map()
    by_hash = {pathlib.Path(p).name: key for key, p in mapping.items()}
    folder = ROOT / args.folder
    names = sorted(p.name for p in folder.glob('*.mp3'))
    step = max(1, len(names) // args.count)
    picked = names[::step][: args.count]

    from faster_whisper import WhisperModel

    model = WhisperModel('tiny', device='cpu', compute_type='int8')
    for name in picked:
        key = by_hash.get(name)
        wav = pathlib.Path('/workspace/tmp') / (name + '.wav')
        wav.parent.mkdir(exist_ok=True)
        subprocess.run(
            ['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', '-i', str(folder / name),
             '-ar', '16000', '-ac', '1', '-c:a', 'pcm_s16le', str(wav)],
            check=True,
        )
        segments, info = model.transcribe(read_wav(str(wav)), language='ko')
        heard = ' '.join(s.text for s in segments).strip()
        print('파일:', name)
        print('  문장:', key)
        print('  인식:', heard)
    return 0


if __name__ == '__main__':
    sys.exit(main())
