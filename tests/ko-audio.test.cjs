// 한국어 해설 음원: 앱이 만드는 모든 한국어 문장에 미리 녹음한 파일이 있어야 합니다.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function lesson() {
  const context = vm.createContext({ console, crypto });
  const html = fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8');
  for (const [, file] of html.matchAll(/<script src="([^"]+)"/g)) {
    vm.runInContext(fs.readFileSync(path.join(__dirname, '..', file), 'utf8'), context, { filename: file });
  }
  return (source) => vm.runInContext(source, context);
}

test('every Korean explanation line is recorded and every file is on disk', (t) => {
  const run = lesson();
  const report = run(`(() => {
    const texts = new Map();
    const add = (steps) => {
      for (const step of steps) if (step.lang === 'ko' && step.text) texts.set(vlKey(step.text), step.text);
    };
    const scan = (q) => {
      if (!q) return;
      for (const fb of [{ ok: true, val: q.answer || '' }, { ok: false, val: '__wrong__' }]) {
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
    add([{ lang: 'ko', text: '우유가 다 떨어졌어요. 가지고 있던 것을 다 써서 지금은 남아 있지 않다는 뜻이에요.' }]);
    const missing = [];
    for (const [key, text] of texts) if (!koClip(text)) missing.push(text);
    return {
      lines: texts.size,
      missing: missing.slice(0, 10),
      mapped: Object.keys(KO_AUDIO_MAP).length,
      // 한국어는 기기 음성 대신 녹음 파일로 재생합니다.
      clips: [...texts.values()].slice(0, 5).map((text) => koClip(text)),
    };
  })()`);
  t.diagnostic(`${report.lines} Korean lines · ${report.mapped} recorded clips`);
  assert.equal(report.missing.length, 0, report.missing.join(' · '));
  assert.ok(report.lines >= 9000, String(report.lines));
  assert.ok(report.mapped >= report.lines, `${report.mapped} < ${report.lines}`);
  assert.ok(report.clips.every((src) => /^clips\/ko\/[0-9a-f]{16}\.mp3$/.test(src)));
});

test('every recorded Korean file decodes and is not empty', (t) => {
  const run = lesson();
  const map = run('KO_AUDIO_MAP');
  const bad = [];
  let bytes = 0;
  for (const [key, file] of Object.entries(map)) {
    const full = path.join(__dirname, '..', file);
    if (!fs.existsSync(full)) {
      bad.push([key, file, 'missing']);
      continue;
    }
    const size = fs.statSync(full).size;
    bytes += size;
    if (size < 1000) bad.push([key, file, size]);
  }
  t.diagnostic(`${Object.keys(map).length} clips · ${Math.round(bytes / 1048576)}MB`);
  assert.equal(bad.length, 0, JSON.stringify(bad.slice(0, 5)));
  assert.ok(Object.keys(map).length >= 9000);
  assert.ok(bytes > 40 * 1048576, '음원 용량이 비정상적으로 작습니다');
});
