const { test } = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const { device } = require('./simulate.cjs');

test('all feedback variants retain the target, use the displayed source and never narrate free input', t => {
  const { app } = device();
  const { S } = app;
  assert.equal(app.termClip('constructor'), null);
  assert.deepEqual(Array.from(app.koSteps('for / since'), c => c.lang), ['en', 'ko', 'en']);
  const free = 'personal unverified answer';
  let prompts = 0;
  for (const base of [...app.VOCAB, ...app.GRAMMAR, ...app.EXPR]) {
    const id = base.id, type = id[0];
    const rows = [
      ...(base.qs || [base]).map((q, part) => ({ part, rev:0, format:app.practiceKind(q) })),
      ...app.reviewVariants(base).map((q, i) => ({ rev:i+1, format:app.practiceKind(q) }))
    ];
    for (const item of rows) {
      S.q = [{ ...item, type, id }];
      S.qi = 0;
      const q = app.curQ(), fb = { ok:false, val:free };
      const blocks = app.lessonExplanation(q, fb);
      const all = blocks.flatMap(b => b.rows);
      const extra = blocks.filter(b => b.extra).flatMap(b => b.rows);
      const target = app.modelSentence(q);
      assert.equal(all[0].text, target, id);
      assert.equal(all[1].text, q.ko, id);
      assert.ok(blocks.some(b=>b.kind==='focus'&&!b.extra), id);
      assert.ok(all.some(r=>r.text===app.tipOf(base)), id);
      const steps = app.explanationSteps(q, fb);
      assert.equal(steps[0].text, app.spokenText(target));
      assert.equal(steps[0].lang, 'en');
      for (const step of steps) {
        assert.equal(step.caption && all[step.row].text.includes(step.caption),true,id);
        assert.notEqual(all[step.row].role, 'mine');
        assert.doesNotMatch(step.text, /[<>{}~]|personal unverified|undefined|[ˈəɪ]/,id);
        assert.doesNotMatch(step.text, step.lang==='en' ? /[가-힣]/ : /[a-z]/i,id);
      }
      // 기본 해설 듣기는 더보기를 읽지 않습니다.
      assert.ok(steps.every(s => !extra.some(r=>r.id===s.row)), id);
      const full = app.explanationSteps(q, fb, {detail:'full'});
      const read = new Set(full.map(s=>s.row));
      for (const r of all) {
        if (!['mine','aside'].includes(r.role)) assert.ok(read.has(r.id),id+' '+r.text);
      }
      const english = app.explanationSteps(q, fb, {korean:false});
      assert.ok(english.length && english.every(s => s.lang==='en'),id);
      assert.ok(!english.some(s=>all[s.row].role==='incorrect'),id);
      prompts++;
    }
  }
  t.diagnostic(prompts+' feedback panels checked in three playback modes');
  assert.equal(prompts,2854);
});

test('all 250 grammar corrections match the documented wrong form and no unrelated submission', () => {
  const { app } = device();
  const notes = vm.runInContext('GRAMMAR_NOTES', app);
  assert.equal(Object.keys(notes).length, 250);
  for (const q of app.GRAMMAR) {
    const note = notes[q.id];
    const wrong = q.wrong || note.wrong;
    const right = q.model.split(' / ')[0];
    assert.ok(!app.answerMatches(q,wrong), q.id);
    assert.ok(app.answerMatches(q,right), q.id);
    const reason = app.grammarCorrection(q,wrong);
    assert.ok(reason && reason!==q.explain, q.id);
    assert.equal(app.narrationDifference(q,{ok:false,val:wrong}),reason);
    assert.equal(app.grammarCorrection(q, 'unrelated'), '');
    const sections = app.lessonExplanation(q, {ok:true,val:right});
    const pair = sections.find(b=>b.kind==='pitfalls').rows;
    assert.equal(pair[0].text,wrong);
    assert.equal(pair[1].text,right);
    assert.ok(sections.some(b=>b.rows.some(r=>r.text===note.why)));
    assert.equal(app.grammarCorrection(app.variantAt(q,1),wrong),'');
  }
});

test('IPA, markup and mistake labels stay out of the wrong speech engine', () => {
  const { app } = device();
  const steps = app.koSteps('<b>표현</b> /ræn aʊt əv/ v45 (X) We ran out milk. (O) We ran out of milk.');
  assert.equal(steps.map(s=>s.text).join(' '),'표현 잘못된 표현 We ran out milk. 올바른 표현 We ran out of milk.');
  const voices = [{name:'Default',lang:'ko_KR'}, {name:'Yuna Premium',lang:'ko-KR'}, {name:'Alice',lang:'en-US'}];
  assert.equal(app.narrationVoice(voices,true).name, 'Yuna Premium');
  assert.equal(app.narrationVoice(voices,true,'Default').name, 'Default');
  assert.equal(app.narrationVoice(voices,false).name, 'Alice');
  assert.equal(app.narrationVoice([voices[2]],true),undefined);
});

test('wrong meanings lead to their own model sentence across all banks', t => {
  const { app } = device();
  let choices = 0;
  // 어휘는 문장 뜻 고르기 대신 어휘 자리 빈칸만 냅니다.
  for (const bank of [app.GRAMMAR, app.EXPR]) {
    for (const base of bank) {
      const id = base.id;
      for (let rev = 0; rev <= app.reviewVariants(base).length; rev++) {
        const q = app.questionForItem({ type:id[0], id, rev, format:'meaning' });
        for (const val of q.options.filter(option => option !== q.answer)) {
          const other = bank.find(entry => entry.id !== id && entry.ko === val);
          const reason = app.narrationDifference(q,{ok:false,val});
          assert.ok(reason.endsWith(other.expr || app.modelSentence(other)), id);
          choices++;
        }
      }
    }
  }
  for (const base of app.VOCAB) {
    for (let rev = 0; rev <= app.reviewVariants(base).length; rev++) {
      const q = app.questionForItem({ type:'v', id:base.id, rev, format:'meaning' });
      assert.ok(['blank', 'dialog', 'contrast'].includes(q.format), base.id);
      assert.ok(app.answerMatches(q, q.answer), base.id);
      if (q.format === 'blank') assert.ok(q.en.includes('{}'), base.id);
    }
  }
  assert.equal(choices,2962);
  t.diagnostic(choices+' wrong meaning options matched to examples');
});
