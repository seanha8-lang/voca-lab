const { test } = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');

function lesson() {
  const context = vm.createContext({ console, crypto });
  const html = fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8');
  for (const [, file] of html.matchAll(/script src="([^"]+)/g)) {
    vm.runInContext(fs.readFileSync(path.join(__dirname, '..', file), 'utf8'), context, { filename: file });
  }
  return (source) => vm.runInContext(source, context);
}

test('every original question and review has a bilingual explanation and a different example', (t) => {
  const run = lesson();
  const report = run(`(() => {
    const issues = [];
    const ids = new Set(), formats = new Set();
    let total = 0;
    for(const base of [...VOCAB,...GRAMMAR,...EXPR]){
      const type = base.id[0];
      const rows = [
        ...(base.qs || [base]).map((_,part)=>({type,id:base.id,part,rev:0})),
        ...reviewVariants(base).map((_,i)=>({type,id:base.id,rev:i+1})),
      ];
      for(const row of rows) {
        const raw = row.rev ? variantAt(base,row.rev) : base.qs?.[row.part] || base;
        const format = practiceKind(raw);
        const expected = modelSentence(raw);
        S.q = [{...row,format}];
        S.qi = 0;
        const q = curQ();
        // 해설 듣기 기본값은 더보기(추가 예문)를 읽지 않고, detail:'full'일 때만 읽습니다.
        const steps = explanationSteps(q,{ok:false,val:'unknown'},{detail:'full'});
        const brief = explanationSteps(q,{ok:false,val:'unknown'});
        const extra = narrationExample(q,expected);
        const extraRows = new Set(lessonExplanation(q,{ok:false,val:'unknown'}).filter(b=>b.extra).flatMap(b=>b.rows.map(r=>r.id)));
        if (brief.some(s=>extraRows.has(s.row))) issues.push(base.id + '/' + row.rev + ' brief-reads-extra');
        if (!narrationRule(q) || !q.ko || !extra || !expected || answerKey(extra[0])===answerKey(expected)
          || steps[0]?.text!==spokenText(expected) || steps[0]?.lang!=='en' || !steps.some(s=>s.text===spokenText(extra[0]))
          || steps.some(s=>!s.text || s.lang==='ko' && /[a-z]/i.test(s.text)
            || s.lang==='en' && /[가-힣{}]/.test(s.text))) {
          issues.push(base.id + '/' + row.rev + ' ' + format);
        }
        for (const mode of ['meaning','order','writing','speech','dictation']) {
          S.q[0].format = mode;
          const transformed = curQ();
          if (modelSentence(transformed)!==expected || q.ko !== transformed.ko)
            issues.push(base.id + '/' + row.rev + ' ' + mode);
          formats.add(mode);
        }
        formats.add(format);
        ids.add(base.id);
        total++;
      }
    }
    return {total, ids:ids.size, formats:[...formats], issues};
  })()`);
  t.diagnostic(`${report.ids} IDs · ${report.total} prompts · ${report.formats.join(', ')}`);
  assert.equal(report.ids, 670);
  assert.ok(report.total >= 670 * 3);
  assert.equal(report.formats.length, 8);
  assert.equal(report.issues.length, 0, report.issues.slice(0, 15).join(', '));
});

test('only a verified difference is explained as a mistake', () => {
  const run = lesson();
  const explain = (val, fb = {}) =>
    run(`narrationDifference(findQ('v','v45'),${JSON.stringify({ val, ...fb })})`);
  assert.match(explain('ran out'), /of/);
  assert.match(explain('ran'), /out of/);
  assert.match(explain('out ran of'), /순서/);
  assert.match(explain('ran off'), /도망/);
  assert.match(explain('zzzz'), /확실하지/);
  assert.equal(explain('ran out', { skipped: true }), '');
  assert.equal(explain('ran out of', { ok: true }), '');
});

test('pause holds the cursor and late speech callbacks cannot resume a cancelled sequence', async () => {
  const run = lesson();
  run(`const calls = []; let abortCount = 0;
       voiceAbort = () => abortCount++;
       const window = {speechSynthesis:{
         getVoices:()=>[{lang:'ko_KR'},{lang:'en_US'}],
         speak(u){calls.push(u);}, cancel(){},
       }};
       const navigator={onLine:false};
       class SpeechSynthesisUtterance {constructor(text){this.text=text;}}
       const queue = playNarration(koSteps('우유가 떨어졌어요. We ran out of milk.'));
       const stale=calls[0].onend;
       pauseNarration();
       stale();`);
  assert.equal(run('calls.length'), 1);
  assert.equal(run('narrationPaused()'), true);
  run('resumeNarration();stale()');
  assert.equal(run('calls.length'), 2);
  assert.equal(run('calls[1].lang'), 'ko-KR');
  run('calls[1].onend()');
  assert.equal(run('calls[2].lang'), 'en-US');
  run("const old=calls[2].onend; const latest=playNarration(koSteps('다음 문장이에요.')); old()");
  assert.equal(await run('queue'), false);
  assert.equal(run('calls.length'), 4);
  run('calls[3].onend()');
  assert.equal(await run('latest'), true);
  assert.equal(run('narrationActive()'), false);
  assert.equal(run('abortCount'), 3);
});
