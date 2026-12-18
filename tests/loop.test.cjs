const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

// 오늘의 루프: 홈 체크리스트의 고르기 · 잠금 · 말하기 문제 · 다음 날 복습 순서.
function app(day = '2026-12-15') {
  const store = new Map();
  const localStorage = {
    getItem: (k) => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => store.set(k, String(v)),
    removeItem: (k) => store.delete(k),
    key: (i) => [...store.keys()][i] ?? null,
    get length() {
      return store.size;
    },
  };
  const notices = [];
  const context = vm.createContext({ console, crypto, localStorage });
  const html = fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8');
  for (const [, file] of html.matchAll(/script src="([^"]+)/g)) {
    vm.runInContext(fs.readFileSync(path.join(__dirname, '..', file), 'utf8'), context, { filename: file });
  }
  const run = (source) => vm.runInContext(source, context);
  // Fix the calendar and keep lessons off screen.
  context.__day = day;
  run(`todayStr = () => __day;
    dateKeyOffset = (n) => { const d = new Date(__day + 'T12:00:00'); d.setDate(d.getDate() + n);
      return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); };
    render = () => {}; scrollTop = () => {}; scrollFB = () => {}; sfxCorrect = sfxWrong = sfxComplete = () => {};
    toast = (m) => __notices.push(m);`);
  context.__notices = notices;
  // Changing __day later in a test is a new day; keep the lesson's day in step.
  run(`updateDay = () => { if (S.localDate === todayStr()) return false; S.localDate = todayStr(); return true; };
    S.localDate = todayStr();`);
  return { run, store, notices, context };
}
const clone = (value) => JSON.parse(JSON.stringify(value));

test('picks one new word, one grammar point and one expression, fixed for the day', () => {
  const { run, context } = app();
  const picks = clone(run('Loop.today().picks'));
  assert.deepEqual(
    picks.map((p) => p.type),
    ['v', 'g', 'e']
  );
  assert.equal(new Set(picks.map((p) => p.id)).size, 3);
  for (const p of picks) assert.equal(run(`srsGet('${p.type}','${p.id}')`), null, 'not learned before');
  assert.deepEqual(clone(run('Loop.today().picks')), picks);
  // The next day picks again, never an item that was already learned.
  for (const p of picks) run(`LS.set(doneKey('${p.type}','${p.id}'), __day); srsUpdate('${p.type}','${p.id}', true)`);
  context.__day = '2026-12-16';
  const next = clone(run('Loop.today().picks'));
  assert.equal(
    next.some((p) => picks.some((q) => q.id === p.id)),
    false
  );
});

test('③ and ② stay locked until ① is finished, ④ follows ①', () => {
  const { run, notices } = app();
  const st = clone(run('Loop.today()'));
  assert.equal(run('Loop.learned()'), false);
  run('Loop.speak()');
  run('Loop.startDrill()');
  assert.equal(notices.length, 2);
  assert.notEqual(run('S.kind'), 'loopspeak');
  assert.notEqual(run('S.screen'), 'loopdrill');
  let card = run('Loop.card()');
  assert.equal((card.match(/disabled/g) || []).length, 2, 'two locked buttons');
  assert.match(card, /①을 끝내면 자동으로 예약돼요/);
  // ① uses the normal lesson: answers there schedule tomorrow's review.
  for (const p of st.picks) run(`solve('${p.type}','${p.id}'); srsUpdate('${p.type}','${p.id}', true)`);
  assert.equal(run('Loop.learned()'), true);
  card = run('Loop.card()');
  assert.doesNotMatch(card, /disabled/);
  assert.match(card, /내일 복습 탭에 3개가 나와요/);
  assert.match(card, /<b>2<span> \/ 3<\/span><\/b>/);
});

test('① opens a normal lesson with exactly the three picks', () => {
  const { run } = app();
  const picks = clone(run('Loop.today().picks'));
  run('Loop.learn()');
  assert.equal(run('S.kind'), 'loop');
  assert.deepEqual(clone(run('S.q.map(item => ({type:item.type,id:item.id}))')), picks);
});

test('③ asks two new situations per expression aloud, interleaved', () => {
  const { run } = app();
  const st = clone(run('Loop.today()'));
  const queue = clone(run('Loop.speakQueue(Loop.today())'));
  assert.equal(queue.length, 6);
  for (const p of st.picks) {
    const revs = queue.filter((item) => item.id === p.id).map((item) => item.rev);
    assert.equal(revs.length, 2);
    assert.notEqual(revs[0], revs[1]);
    assert.ok(revs.every((rev) => rev > 0), 'not the situation just learned');
  }
  for (let i = 1; i < queue.length; i++) assert.notEqual(queue[i].id, queue[i - 1].id);
  for (const item of queue) {
    const q = run(`questionForItem(${JSON.stringify(item)})`);
    assert.equal(q.format, 'speech');
    assert.equal(q.answer, run(`modelSentence(questionForItem(${JSON.stringify(item)}))`));
  }
});

test('③ grades without touching existing records, and missed expressions lead tomorrow', () => {
  const { run, store, context } = app();
  const st = clone(run('Loop.today()'));
  for (const p of st.picks) run(`solve('${p.type}','${p.id}'); srsUpdate('${p.type}','${p.id}', true)`);
  const before = new Map([...store].filter(([k]) => !k.startsWith('vl.loop.')));
  run('Loop.speak()');
  assert.equal(run('S.kind'), 'loopspeak');
  // The first expression is never said correctly, the others are.
  const missed = st.picks[0].id;
  for (let i = 0; i < 6; i++) {
    run(`S.screen = 'vocab'`);
    const item = clone(run('S.q[S.qi]'));
    if (item.id === missed) run(`submitAnswer('', true)`);
    else run(`submitAnswer(curQ().answer)`);
    assert.ok(run('S.fb'), 'graded');
    run('nextQuestion()');
  }
  assert.equal(run('S.screen'), 'result');
  // Nothing but the loop's own keys and the resume copy changed.
  const after = new Map([...store].filter(([k]) => !k.startsWith('vl.loop.') && !k.startsWith('vl.resume.')));
  for (const k of new Set([...before.keys(), ...after.keys()])) {
    // The resume copy and the analytics device ID (created at app start in
    // the real app) are not learning records.
    if (k.startsWith('vl.resume.') || k.startsWith('vl.analytics.')) continue;
    assert.equal(after.get(k), before.get(k), k);
  }
  assert.equal(run('Loop.today().speak.done'), true);
  assert.deepEqual(
    clone(run('Loop.speakMissed()')).map((p) => p.id),
    [missed]
  );
  // Tomorrow the missed expression comes first in the review queue.
  context.__day = '2026-12-16';
  const due = clone(run('srsDueIds()'));
  assert.equal(due.length, 3);
  const reordered = clone(run('prioritizeReviews(srsDueIds(), 3)'));
  assert.equal(reordered[0].id, missed);
  // Once it is reviewed it is no longer pushed to the front.
  run(`srsUpdate('${st.picks[0].type}','${missed}', true)`);
  assert.equal(run('loopFirstIds().size'), 0);
});

test('② unsure or wrong puts an expression first tomorrow, right does not', () => {
  const { run, context } = app();
  const st = clone(run('Loop.today()'));
  for (const p of st.picks) run(`solve('${p.type}','${p.id}'); srsUpdate('${p.type}','${p.id}', true)`);
  run(`go = (s) => { S.screen = s }; playNarration = () => Promise.resolve(true); Loop.startDrill()`);
  assert.equal(run('S.screen'), 'loopdrill');
  return (async () => {
    const ratings = ['ok', 'unsure', 'wrong'];
    for (const value of ratings) {
      run('Loop.play()');
      await new Promise((r) => setImmediate(r));
      run(`Loop.rate('${value}')`);
    }
    assert.equal(run('Loop.today().drill.done'), true);
    context.__day = '2026-12-16';
    const first = clone([...run('loopFirstIds()')]).sort();
    assert.deepEqual(first, [st.picks[1].id, st.picks[2].id].sort());
  })();
});

test('the hint in ③ shows the first letter of each word', () => {
  const { run } = app();
  const st = clone(run('Loop.today()'));
  for (const p of st.picks) run(`solve('${p.type}','${p.id}'); srsUpdate('${p.type}','${p.id}', true)`);
  run('Loop.speak(); S.hint = 1');
  const answer = run('curQ().answer');
  const html = run('hintCard(curQ(), false)');
  const expected = answer
    .trim()
    .split(/\s+/)
    .map((w) => (w.match(/[A-Za-z0-9]/) || [w[0]])[0] + '…')
    .join(' ');
  assert.match(html, /첫 글자/);
  assert.ok(html.includes(expected), html);
  assert.doesNotMatch(html, /추가 힌트 사용/);
});

test('어제 배운 표현 복습: hidden without yesterday, then only what yesterday taught', () => {
  const { run, context } = app();
  assert.doesNotMatch(run('Loop.card()'), /어제 배운/);
  const st = clone(run('Loop.today()'));
  // Only two of the three were learned yesterday.
  for (const p of st.picks.slice(0, 2)) run(`solve('${p.type}','${p.id}'); srsUpdate('${p.type}','${p.id}', true)`);
  context.__day = '2026-12-16';
  run('S.localDate = todayStr()');
  let card = run('Loop.card()');
  assert.match(card, /오늘의 미션/);
  assert.match(card, /어제 배운 2개 복습하기/);
  assert.match(card, /<b>0<span> \/ 4<\/span><\/b>/);
  run('Loop.review()');
  assert.equal(run('S.kind'), 'loopreview');
  assert.deepEqual(
    clone(run('S.q.map(item => item.id)')),
    st.picks.slice(0, 2).map((p) => p.id)
  );
  for (const p of st.picks.slice(0, 2)) run(`solve('${p.type}','${p.id}'); srsUpdate('${p.type}','${p.id}', true)`);
  card = run('Loop.card()');
  assert.match(card, /<b>1<span> \/ 4<\/span><\/b>/);
  // Two days later there is no mission for "yesterday": the row hides again.
  context.__day = '2026-12-18';
  assert.doesNotMatch(run('Loop.card()'), /어제 배운/);
});

test('home has no separate 오늘의 표현 card, review tab shows 나의 실수 TOP 3 first', () => {
  const { run } = app();
  run(`LS.set('vl.onboarded', 1)`);
  const home = run('viewHome()');
  assert.doesNotMatch(home, /shortcut phrase/);
  const review = run('viewReview()');
  const top = review.indexOf('나의 실수 TOP 3');
  assert.ok(top > 0 && top < review.indexOf('오답노트'));
  assert.doesNotMatch(run('viewStudy()'), /나의 실수 TOP 3/);
});

test('#set= links: valid v/g/e ids only, in order, no duplicates, at most 10', () => {
  const { run } = app();
  assert.equal(run(`shareParse('#other=1')`), null);
  assert.deepEqual(clone(run(`shareParse('#set=v45,g12,e3')`)), [
    { type: 'v', id: 'v45' },
    { type: 'g', id: 'g12' },
    { type: 'e', id: 'e3' },
  ]);
  assert.deepEqual(
    clone(run(`shareParse('#set=V45,%20v45,x1,v999999,s1,g12')`)).map((r) => r.id),
    ['v45', 'g12']
  );
  const many = Array.from({ length: 15 }, (_, i) => 'v' + (i + 1)).join(',');
  assert.equal(run(`shareParse('#set=${many}').length`), 10);
});

test('a shared set starts without onboarding and leaves every vl.* record format alone', () => {
  const { run, store } = app();
  run(`location = { hash: '#set=v45,g12,e3', pathname: '/voca-lab/', search: '', origin: 'https://x' };
    history = { state: null, replaceState(s, t, url) { location.hash = ''; } };`);
  assert.equal(run('openSharedFromHash()'), true);
  assert.equal(run('S.kind'), 'shared');
  assert.equal(run('S.resultType'), 'shared');
  assert.deepEqual(clone(run('S.q.map(item => item.id)')), ['v45', 'g12', 'e3']);
  assert.equal(run('location.hash'), '');
  assert.equal(store.has('vl.onboarded'), false);
  assert.equal(run(`shareLink(['v45','g12'])`), 'https://x/voca-lab/#set=v45,g12');
  // After the set a newcomer is offered onboarding (its first trial question).
  run('finishSharedSet()');
  assert.equal(run('S.kind'), 'trial');
});
