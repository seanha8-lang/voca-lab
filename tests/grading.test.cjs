const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

function loadApp() {
  const storage = new Map();
  const localStorage = {
    get length() {
      return storage.size;
    },
    key: (i) => [...storage.keys()][i],
    getItem: (key) => storage.get(key) ?? null,
    setItem: (key, value) => storage.set(key, String(value)),
    removeItem: (key) => storage.delete(key),
  };
  const app = vm.createContext({ localStorage, crypto });
  for (const [, file] of fs.readFileSync('index.html', 'utf8').matchAll(/script src="([^"]+)/g)) {
    vm.runInContext(fs.readFileSync(file, 'utf8'), app, { filename: file });
  }
  app.S.localDate = app.todayStr();
  app.render = () => app.saveLesson();
  for (const fn of ['sfxCorrect', 'sfxWrong', 'sfxComplete', 'speak', 'postScore', 'toast'])
    app[fn] = () => {};
  return app;
}

test('only harmless formatting differences are ignored', () => {
  const { answerMatches } = loadApp();
  for (const [answer, variant] of [
    ["it's", '“It’s!”'],
    ["can't", 'CANʼT.'],
    ['I’m', "i'm"],
    ['ran out of', '  Ran\t out   of…  '],
    ['thank you', 'Thank you！'],
    ['one-way', 'one‑way'],
  ])
    assert.ok(answerMatches({ answer }, variant), variant);
  for (const [answer, variant] of [
    ["it's", 'its'],
    ["can't", 'can'],
    ["can't", 'cant'],
    ['ran out of', 'ran out'],
    ['ran out of', 'run out of'],
    ['books', 'book'],
    ['run', 'r.un'],
    ['there', 'their'],
    ['carry-on', 'carry on'],
    ['were', "we're"],
    ['nowhere', 'now,here'],
    ['too', 'two'],
  ])
    assert.ok(!answerMatches({ answer }, variant), variant);
});

test('milk and battery keep different accepted tenses and feedback', () => {
  const app = loadApp();
  const milk = app.findQ('v', 'v45');
  const battery = { ...milk, ...milk.review };
  for (const [q, aux, otherAux, alternative] of [
    [milk, 'have', 'has', 'are out of'],
    [battery, 'has', 'have', 'is out of'],
  ]) {
    assert.ok(app.answerMatches(q, 'ran out of'));
    assert.ok(app.answerMatches(q, aux + ' run out of'));
    assert.equal(app.classifyAnswer(q, otherAux + ' run out of').kind, 'mistake');
    assert.equal(app.classifyAnswer(q, alternative).kind, 'alternative');
    assert.ok(!app.answerMatches(q, alternative));
    assert.equal(app.classifyAnswer(q, 'ran off').kind, 'mistake');
    assert.equal(app.classifyAnswer(q, 'not in the list').kind, 'unknown');
  }
  assert.equal(app.classifyAnswer(battery, 'are out of').kind, 'unknown');
});

test('alternative is not a scored attempt, even in a duel', () => {
  const app = loadApp();
  const before = app.getGems();
  app.S.chMode = { type: 'v', ids: ['v45'] };
  app.startQueue('v', [{ id: 'v45' }]);
  app.submitAnswer('ARE OUT OF!');
  assert.equal(app.S.fb, null);
  assert.ok(app.S.retryHint.includes('지금 우유가 없는 상태'));
  assert.equal(app.S.run.no, 0);
  assert.equal(app.S.chMode.marks, undefined);
  assert.equal(app.dailyCount(), 0);
  assert.equal(app.noteCount(), 0);
  assert.equal(app.srsGet('v', 'v45'), null);
  assert.equal(app.getGems(), before);
  const answer = 'have run out of';
  app.submitAnswer(answer);
  app.submitAnswer(answer);
  assert.equal(app.S.chMode.marks.join(''), '1');
  assert.equal(app.S.retryHint, '');
  assert.equal(app.dailyCount(), 1);
  assert.equal(app.getGems(), before + 3);
  assert.equal(app.srsGet('v', 'v45').stage, 1);
  assert.equal(app.modelSentence(app.curQ(), app.S.fb), 'We have run out of milk.');
  const answered = vm.runInContext("Analytics.events().filter(x=>x.event_name==='question_answered')", app);
  assert.equal(answered.length, 1);
  assert.ok(!JSON.stringify(answered).includes(answer));
});

test('notes and explanation match only the actual mistake', () => {
  const app = loadApp();
  app.startExample();
  app.submitAnswer('other');
  let html = app.feedbackPanel(app.curQ());
  // Other forms now appear in the shared reference, never as a guessed diagnosis.
  assert.doesNotMatch(html.split('<details')[0], /ran off|도망쳤다/);
  assert.match(html.split('<details')[1], /도망쳤다/);
  assert.match(html, /모범 답안과 비교해 보세요/);
  assert.equal(app.readJSON('vl.note.v45').my, 'other');
  app.startExample();
  app.submitAnswer('ran off!');
  html = app.feedbackPanel(app.curQ());
  assert.match(html, /도망/);
  assert.doesNotMatch(html.split('<details')[0], /gave out/);
});

test('tile order stays stable and does not disclose a solution', () => {
  const app = loadApp();
  const orders = app.EXPR.flatMap((q) =>
    q.qs.filter((part) => part.tiles).map((part) => ({ ...part, id: q.id }))
  );
  for (const q of app.GRAMMAR.concat(orders)) {
    const order = app.tileOrder(q);
    assert.equal(order.join(), app.tileOrder(q).join(), q.id);
    assert.equal(new Set(order).size, q.tiles.length, q.id);
    for (const tokens of q.answers) {
      const prefix = order
        .slice(0, tokens.length)
        .map((i) => q.tiles[i])
        .join(' ');
      assert.ok(!app.answerMatches(q, prefix), q.id);
    }
  }
});

test('accepted word order is acknowledged when another model is shown', () => {
  const app = loadApp();
  app.startQueue('g', [{ id: 'g2' }]);
  app.submitAnswer('Tomorrow he will arrive in Seoul.');
  assert.equal(app.S.gramFb.ok, true);
  assert.match(app.feedbackPanel(app.curQ()), /고른 문장도 정답이에요/);
});

test('all published grading rules are disjoint and each choice has exactly one answer', () => {
  const app = loadApp();
  const variants = app.VOCAB.filter((q) => q.review).map((q) => ({ ...q, ...q.review }));
  const parts = app.EXPR.flatMap((q) => q.qs.map((part) => ({ ...part, id: q.id })));
  for (const q of [...app.VOCAB, ...variants, ...app.GRAMMAR, ...parts]) {
    const accepted = q.answers ? q.answers.map((words) => words.join(' ')) : [q.answer];
    for (const answer of accepted.concat(q.acceptedAnswers || [])) {
      assert.equal(app.classifyAnswer(q, answer).kind, 'correct', q.id + ' ' + answer);
    }
    for (const alternative of Object.keys(q.alternatives || {})) {
      assert.equal(app.classifyAnswer(q, alternative).kind, 'alternative', q.id + ' ' + alternative);
    }
    for (const mistake of Object.keys(q.mistakes || {})) {
      assert.equal(app.classifyAnswer(q, mistake).kind, 'mistake', q.id + ' ' + mistake);
    }
    if (q.type === 'choice')
      assert.equal(q.options.filter((option) => app.answerMatches(q, option)).length, 1, q.id);
  }
});
test('target cues distinguish the requested phrase without revealing exact blank answers', () => {
  const app = loadApp();
  assert.match(app.targetCue(app.findQ('v', 'v45')), /run out of/);
  const q = { answer: 'get back to', alternatives: { reply: '연락을 다시 하는 상황이에요.' } };
  for (const expression of [undefined, 'get back to']) {
    const cue = app.targetCue({ ...q, expression });
    assert.match(cue, /g… b… t…/);
    assert.doesNotMatch(cue, /get back to/);
  }
});
