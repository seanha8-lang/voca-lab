"""해설(explanationSteps)에 등장하는 영어 문장 중 미리 만든 음원이 없는 것을 조사합니다.

    LD_LIBRARY_PATH=/workspace/tmp/syslibs/usr/lib/x86_64-linux-gnu \
        python3 tests/audit_explanation_audio.py [--list out.json]
"""
import argparse
import json
import os
import re
import shutil
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]

EXTRACT = r"""() => {
  const out = new Map();
  const missingKo = new Set();
  const add = (steps) => {
    for (const step of steps) {
      if (!step.text) continue;
      const key = vlKey(step.text);
      if (step.lang === 'en') {
        if (!termClip(step.text)) out.set(key, step.text);
      } else if (step.lang === 'ko' && !koClip(step.text)) {
        missingKo.add(step.text);
      }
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
  for (const text of [
    '우유가 다 떨어졌어요. 가지고 있던 것을 다 써서 지금은 남아 있지 않다는 뜻이에요.',
    '뜻이 맞는 보기를 골라 주세요.',
    '영어로 번호를 말해 주세요.',
    '영어 문장을 듣고 그대로 말해 보세요.',
    '이번에는 따라 말해 보세요.',
  ]) add([{ lang: 'ko', text }]);
  return { missingEn: [...out].map(([key, text]) => [key, text]), missingKo: [...missingKo] };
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
            page.add_script_tag(content=(ROOT / path).read_text())
        rows = page.evaluate(EXTRACT)
        browser.close()
    return rows


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--list')
    args = ap.parse_args()
    rows = collect()
    print('누락 영어 문장', len(rows['missingEn']))
    print('누락 한국어 문장', len(rows['missingKo']))
    print('가장 긴 영어 5개:', sorted((t for _, t in rows['missingEn']), key=len)[-5:])
    if args.list:
        Path(args.list).write_text(json.dumps(rows, ensure_ascii=False, indent=0), encoding='utf-8')
        print('저장:', args.list)


if __name__ == '__main__':
    main()
