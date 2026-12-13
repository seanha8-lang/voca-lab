const { test } = require('node:test');
const assert = require('node:assert/strict');
const { device, answer, simulate, summarize } = require('./simulate.cjs');

function seed(app, n, start = 0, { stage = 2, due = 0, last = -3 } = {}) {
  const items = app.VOCAB.concat(app.GRAMMAR, app.EXPR).slice(start, start + n);
  assert.equal(items.length, n);
  for (const [index, q] of items.entries()) {
    const type = q.id[0];
    const days = typeof due === 'function' ? due(index) : due;
    const d = app.dateKeyOffset(last);
    app.LS.set(app.doneKey(type, q.id), d);
    app.LS.set(app.srsKey(type, q.id), JSON.stringify({ d, stage, due: app.dateKeyOffset(days) }));
  }
  return items.map((q) => q.id);
}

test('a single error at position ten is first when the home CTA promises it', () => {
  const { app, setDay } = device();
  app.openDaily();
  const mistake = app.S.q[9].id;
  for (let i = 0; i < 10; i++) answer(app, i !== 9);
  assert.equal(app.S.screen, 'result');
  setDay(2);
  assert.match(app.viewHome(), /어제 틀린 표현 다시 풀기/);
  app.openDaily();
  assert.equal(app.S.q[0].id, mistake);
  assert.equal(app.S.q.length, 10);
  answer(app, true);
  assert.equal(app.srsGet(mistake[0], mistake).stage, 1);
  assert.equal(app.srsGet(mistake[0], mistake).due, app.dateKeyOffset(1));
  assert.doesNotMatch(app.viewHome(), /어제 틀린 표현 다시 풀기/);
});

test('an in-progress session wins on reload and its label matches the saved section', () => {
  const { app, values } = device();
  seed(app, 2, 0, { stage: 0, last: -1 });
  app.startGram();
  answer(app, true);
  const nextId = app.curQ().id;
  const restored = device(process.cwd(), values).app;
  const html = restored.viewHome();
  assert.match(html, /이어서 학습하기/);
  assert.match(html, /문법 2\/10/);
  assert.doesNotMatch(html, /어제 틀린 표현 다시 풀기/);
  restored.openDaily();
  assert.equal(restored.curQ().id, nextId);
  assert.equal(restored.dailyCount(), 1);
});

test('all goals respond to backlog size, age, mistakes and future load', () => {
  for (const goal of [5, 10, 20]) {
    function reviewCount(n, config, future = 0) {
      const { app } = device();
      app.LS.set('vl.pref.dailyGoal', goal);
      seed(app, n, 0, config);
      if (future) seed(app, future, n, { stage: 1, due: 1 });
      const before = JSON.stringify(app.reviewSchedule());
      const queue = app.buildDaily();
      assert.equal(queue.length, goal);
      assert.equal(new Set(queue.map((q) => q.id)).size, goal);
      assert.equal(JSON.stringify(app.reviewSchedule()), before);
      return queue.filter((q) => q.srs).length;
    }
    assert.equal(reviewCount(goal * 0.4), goal * 0.4);
    const normal = reviewCount(goal);
    assert.ok(normal >= goal * 0.8 && normal < goal);
    assert.equal(reviewCount(goal * 2), goal);
    assert.equal(reviewCount(goal, { due: -6 }), goal);
    assert.equal(reviewCount(goal, { last: -1, stage: 0 }), goal);
    assert.equal(reviewCount(goal, {}, goal * 10), goal);
  }
});

test('oldest overdue rows keep review seats, and remaining mistakes are visible and actionable', () => {
  const { app } = device();
  const old = seed(app, 8, 0, { stage: 3, due: (index) => index - 10, last: -20 });
  const wrong = seed(app, 10, 8, { stage: 0, last: -1 });
  const home = app.viewHome();
  assert.match(home, /남은 오답 복습하기/);
  // 복습 카드는 12월 개편 뒤 복습 탭으로 옮겨졌고, 홈에는 남은 오답 바로가기만 남습니다.
  assert.match(app.reviewCard(), /오답 3개 포함/);
  app.openDaily();
  assert.ok(wrong.includes(app.curQ().id));
  assert.ok(old.slice(0, 3).every((id) => app.S.q.some((q) => q.id === id)));
  for (let i = 0; i < 10; i++) answer(app, true);
  assert.equal(app.srsDueCount(), 8);
  app.startMistakeReview();
  assert.equal(app.S.q.length, 3);
  for (let i = 0; i < 3; i++) {
    assert.ok(wrong.includes(app.curQ().id));
    answer(app, true);
  }
  assert.equal(app.srsDueCount(), 5);
  assert.doesNotMatch(app.viewHome(), /남은 오답 복습하기/);
});

test('a heavy backlog still leaves a fresh slot after three review-only study days', () => {
  const { app, setDay } = device();
  seed(app, 90, 0, { due: -2, last: -9, stage: 3 });
  for (const day of [1, 2, 3, 12]) {
    setDay(day);
    app.openDaily();
    assert.equal(app.S.q.filter((row) => !row.rep).length, day === 12 ? 1 : 0);
    for (let i = 0; i < 10; i++) answer(app, true);
  }
});

test('under a sustained backlog the single fresh slot cycles through every format', () => {
  const { app, setDay } = device();
  app.LS.set('vl.pref.dailyGoal', 5);
  seed(app, 90, 0, { due: -2, last: -9, stage: 3 });
  const types = [];
  for (let day = 1; day <= 12; day++) {
    setDay(day);
    app.openDaily();
    types.push(...app.S.q.filter((q) => !q.rep).map((q) => q.type));
    for (let i = 0; i < 5; i++) answer(app, true);
  }
  assert.deepEqual(types, ['v', 'g', 'e']);
});

test('ten correct submissions daily meet the 30-day queue target without suspending fresh content', () => {
  const stats = summarize(simulate(10, 'perfect', 30));
  assert.ok(stats.after <= 5);
  assert.ok(stats.distinct >= 60);
  assert.equal(stats.reviews, stats.overdueOrDue);
  assert.equal(stats.reviews + stats.distinct, 300);
  const seeded = summarize(simulate(10, 'seed80', 30));
  assert.equal(seeded.yesterdayErrors, 58);
  assert.equal(seeded.reissued, 58);
});

test('local midnight across time zones and daylight saving keeps error priority and clears stale progress', () => {
  const previous = process.env.TZ;
  try {
    for (const zone of ['Asia/Seoul', 'America/Los_Angeles', 'Pacific/Auckland']) {
      process.env.TZ = zone;
      const { app, setDay } = device();
      setDay(7, 23, 59);
      app.openDaily();
      const id = app.curQ().id;
      answer(app, false);
      assert.ok(app.savedLesson());
      assert.equal(app.srsGet(id[0], id).due, '2026-03-08');
      setDay(8, 0, 0);
      assert.equal(app.S.screen, 'home');
      assert.equal(app.savedLesson(), null);
      assert.equal(app.dailyCount(), 0);
      app.openDaily();
      assert.equal(app.curQ().id, id);
      answer(app, false);
      setDay(9, 0, 0);
      assert.equal(app.todayStr(), '2026-03-09');
      assert.equal(app.srsDueCount(), 1);
      assert.ok(app.hasYesterdayMistake());
    }
  } finally {
    if (previous === undefined) delete process.env.TZ;
    else process.env.TZ = previous;
  }
});
