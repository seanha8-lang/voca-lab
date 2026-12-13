"""Optional listening QA. Compare *decoded audio* against source, report for review.
No ASR hypothesis is used as a reference for generating audio or scoring users.
"""
from pathlib import Path
import argparse
import json
import csv
import re
from difflib import SequenceMatcher
import soundfile as sf
import sherpa_onnx

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('catalog', type=Path)
parser.add_argument('models', type=Path)
parser.add_argument('out', type=Path)
parser.add_argument('--root',type=Path,default=Path(__file__).resolve().parents[1])
args=parser.parse_args()
parts = {p: str(args.models/(p+'-epoch-99-avg-1.onnx')) for p in ('encoder','decoder','joiner')}
asr = sherpa_onnx.OfflineRecognizer.from_transducer(**parts,tokens=str(args.models/'tokens.txt'),
                                                  num_threads=1,decoding_method='greedy_search')


def norm(text):
    return re.sub('[^a-z0-9]', '',text.lower().replace('dr. kim','doctor kim'))


with args.out.open('w',encoding='utf-8-sig',newline='') as out:
    writer=csv.writer(out)
    writer.writerow(['id','file','reference','asr','match','similarity'])
    for row in json.loads(args.catalog.read_text()):
        if not row['file']:
            continue
        samples,rate = sf.read(args.root/row['file'],dtype='float32')
        stream = asr.create_stream()
        stream.accept_waveform(rate,samples if samples.ndim==1 else samples.mean(axis=1))
        asr.decode_stream(stream)
        result = stream.result.text.strip()
        left,right=norm(row['text']),norm(result)
        ratio=round(SequenceMatcher(None,left,right).ratio(),3)
        writer.writerow([row['id'],row['file'],row['text'],result,left==right,ratio])
        out.flush()
        if ratio<.9:
            print(row['id'],row['text'],result,ratio,flush=True)
