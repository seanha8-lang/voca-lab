"""Build/verify local, text-addressed Kokoro model-answer recordings. No network calls."""
from pathlib import Path
import argparse
import csv
import hashlib
import json
import subprocess
import numpy as np
import pyloudnorm as pyln
import soundfile as sf

ROOT = Path(__file__).resolve().parents[1]
RATE = 24000
VOICE = 'af_heart'
SPEED = .94
METER = pyln.Meter(RATE)
FILES = {
    'kokoro-v1.0.onnx': '7d5df8ecf7d4b1878015a32686053fd0eebe2bc377234608764cc0ef3636a6c5',
    'voices-v1.0.bin': 'bca610b8308e8d99f32e6fe4197e7ec01679264efed0cac9140fe9c29f1fbf7d',
}


def sha(path):
    with path.open('rb') as source:
        return hashlib.file_digest(source, 'sha256').hexdigest()


def engine(folder):
    import onnxruntime as ort
    from kokoro_onnx import Kokoro
    for name, expected in FILES.items():
        if sha(folder/name) != expected:
            raise ValueError('Unexpected model checksum ' + name)
    opts = ort.SessionOptions()
    opts.intra_op_num_threads = 3
    opts.inter_op_num_threads = 1
    opts.add_session_config_entry('session.intra_op.allow_spinning', '0')
    session = ort.InferenceSession(str(folder/'kokoro-v1.0.onnx'), sess_options=opts,
                                   providers=['CPUExecutionProvider'])
    return Kokoro.from_session(session, str(folder/'voices-v1.0.bin'))


def reading(text):
    # Abbreviations are expanded only for pronunciation.
    return text.replace('Dr. Kim', 'Doctor Kim').replace('seven p.m.', 'seven P M').replace('’', "'")


def edges(samples):
    active = np.flatnonzero(np.abs(samples) >= max(.0001, np.max(np.abs(samples)) * .008))
    if active.size == 0:
        raise ValueError('Empty audio')
    return int(active[0]), int(active[-1]) + 1


def generate(model, text, path):
    wave, rate = model.create(reading(text), voice=VOICE, speed=SPEED, lang='en-us', trim=False)
    if rate != RATE or not np.all(np.isfinite(wave)):
        raise ValueError('Invalid waveform')
    begin, end = edges(wave)
    # Preserve faint consonants around active speech with a short edge fade.
    wave = wave[max(0,begin-960):end+1440].copy()
    wave[:120] *= np.linspace(0,1,120)
    wave[-120:] *= np.linspace(1,0,120)
    wave = np.pad(wave,(1680,3120))
    loudness = METER.integrated_loudness(wave)
    wave *= 10**((-19-loudness)/20)
    # Leave headroom for MP3 reconstruction without altering quiet syllables.
    if np.max(np.abs(wave)) > .8:
        wave = np.clip(wave, -.8, .8)
    sf.write(path, wave, RATE, subtype='MPEG_LAYER_III', compression_level=.2)


def check(path):
    info = sf.info(path)
    samples, rate = sf.read(path)
    if info.format != 'MP3' or rate != RATE or info.channels != 1:
        raise ValueError('Unexpected audio format ' + str(path))
    first,last = edges(samples)
    values = dict(ms=round(len(samples)/24), start_ms=round(first/24),
                  end_ms=round((len(samples)-last)/24),
                  lufs=round(METER.integrated_loudness(samples),2),
                  peak_db=round(20*np.log10(np.max(np.abs(samples))),2))
    if not (500 < values['ms'] < 20000 and 35 <= values['start_ms'] < 300 and
            80 <= values['end_ms'] < 400 and -21 < values['lufs'] < -17 and values['peak_db'] < 0):
        raise ValueError(f'{path}: {values}')
    return values


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--models', type=Path, help='Enable generation, otherwise verify only')
    parser.add_argument('--rebuild',action='store_true')
    parser.add_argument('--catalog',type=Path, help='Frozen input from tools/speech-catalog.cjs')
    args=parser.parse_args()
    rows = json.loads(args.catalog.read_text() if args.catalog else
                      subprocess.check_output(['node',ROOT/'tools/speech-catalog.cjs']))
    if len(rows)<460 or len({r['id'] for r in rows}) != len(rows):
        raise ValueError('Incomplete or duplicate catalog')
    model = engine(args.models) if args.models else None
    example = ROOT / 'clips' / 'shadow-call.mp3'
    if model and (args.rebuild or not example.exists()):
        generate(model, 'I was going to call you, but something came up.', example)
    print('Shadowing:', check(example))
    tracks, report = {}, []
    for i,row in enumerate(rows,1):
        key = row['key']
        # Do not reuse stale audio when a sentence, pronunciation or voice changes.
        label = f"Kokoro-1.0/{VOICE}/{SPEED}/{key}/{reading(row['text'])}"
        name = hashlib.sha256(label.encode()).hexdigest()[:20]
        path = ROOT / 'clips' / 'speech' / (name+'.mp3')
        if key in tracks:
            path = ROOT/tracks[key]
        elif model and (args.rebuild or not path.is_file()):
            path.parent.mkdir(parents=True,exist_ok=True)
            generate(model,row['text'],path)
        tracks[key] = path.relative_to(ROOT).as_posix()
        report.append(dict(id=row['id'],source=row['source'],text=row['text'],voice=VOICE,
                           path=tracks[key],sha256=sha(path),**check(path)))
        if i%25==0:
            print(i,flush=True)
    manifest = ROOT/'data/speech-audio.js'
    table = ROOT/'docs/speech-audio.csv'
    source = '// Generated by tools/build-speech.py. Keys use vlKey().\nconst SPEECH_AUDIO = ' + \
        json.dumps(tracks,ensure_ascii=False,indent=2)+';\n'
    source += """// Retain the original dictionary, including its exact paths, for rollback.
const PREVIOUS_MODEL_TRACKS = Object.fromEntries(
  Object.keys(SPEECH_AUDIO).map(key => [key, AUDIO_MAP[key]])
);
Object.assign(AUDIO_MAP, SPEECH_AUDIO);
"""
    if model:
        manifest.write_text(source)
        with table.open('w',encoding='utf-8-sig',newline='') as stream:
            writer = csv.DictWriter(stream,fieldnames=report[0].keys(),lineterminator='\n')
            writer.writeheader()
            writer.writerows(report)
    else:
        if source != manifest.read_text():
            raise ValueError('Stale playback index')
        with table.open(encoding='utf-8-sig') as stream:
            stored = list(csv.DictReader(stream))
        if [(r['id'],r['text'],r['path'],r['sha256']) for r in report] != [
                (r['id'],r['text'],r['path'],r['sha256']) for r in stored]:
            raise ValueError('Stale recording manifest')
    print(f"Verified {len(report)} prompts and {len(tracks)} tracks.")


if __name__ == '__main__':
    main()
