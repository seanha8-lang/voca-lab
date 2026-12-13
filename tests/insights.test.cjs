const { test } = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const { device } = require('./simulate.cjs');

function tryItem(app, id, response, options = {}) {
  app.startQueue(id[0], [{ id }]);
  app.S.hint = Number(!!options.hint);
  app.submitAnswer(response, !!options.reveal, options.ticket ? 'ticket' : '');
  app.nextQuestion();
}

test('local day rotates untouched ties, preserves day one travel and reopens consistently', () => {
  const { app: a, setDay, values } = device();
  a.LS.set('vl.pref.level', 'beginner');
  a.LS.set('vl.pref.purpose', 'travel');
  a.LS.set('vl.pref.dailyGoal', '5');
  const ids = (b) => Array.from(b.buildDaily(), (r) => r.id);
  const first = ids(a);
  assert.deepEqual(first, ['v180', 'g51', 'e1', 'v181', 'g55']);
  assert.deepEqual(ids(a), first);
  setDay(2);
  const second = ids(a);
  assert.notDeepEqual(second, first);
  const resumed = device(process.cwd(), values);
  resumed.setDay(2);
  assert.deepEqual(ids(resumed.app), second);
  assert.equal(a.dailyCount(), 0);
  assert.equal(a.reviewSchedule().length, 0);
});

test('an attempt, hint, alternative, reveal, ticket skip and repeated submission have distinct effects', () => {
  const { app: a, setDay, values } = device();
  a.startExample();
  a.S.hint = 1;
  a.submitAnswer('are out of');
  assert.equal(a.questionInsight('v45').attempts, 0);
  a.pauseLesson();
  setDay(1, 14);
  a.activateLesson();
  setDay(1, 14, 1);
  a.submitAnswer('ran out');
  a.submitAnswer('ran out of');
  a.nextQuestion();
  let row = a.questionInsight('v45');
  assert.equal(row.totalMs, 60000);
  assert.equal(row.attempts, 1);
  assert.equal(row.wrongStreak, 1);
  assert.equal(row.hints, 1);
  assert.equal(row.evidence.prep, 1);
  assert.equal(row.due, a.dateKeyOffset(1));
  const before = a.getGems();
  tryItem(a, 'v45', 'ran out of');
  tryItem(a, 'v45', '', { reveal: true });
  tryItem(a, 'v45', '', { reveal: true, ticket: true });
  assert.equal(a.getGems(), before);
  assert.equal(a.dailyCount(), 1);
  const rebooted = device(process.cwd(), values).app;
  row = rebooted.questionInsight('v45');
  assert.equal(row.attempts, 2);
  assert.equal(row.correct, 1);
  assert.equal(row.wrong, 1);
  assert.equal(row.recentAccuracy, 0.5);
  assert.equal(row.wrongStreak, 0);
  assert.equal(row.reveals, 1);
  assert.equal(row.skipped, 1);
  assert.equal(row.assisted, 2);
  assert.equal(row.lastDay, a.todayStr());
  assert.equal(row.formats.blank.correct, 1);
  assert.equal(row.formats.blank.wrong, 1);
  assert.ok(!JSON.stringify(row).includes('ran out'));
});

test('all six configurable factors are independently normalized, automatic recognition failure is neutral', () => {
  const { app: a } = device();
  for (let i = 0; i < 4; i++) tryItem(a, 'v45', 'ran out', { hint: true });
  const it = vm.runInContext('SPEECH_BY_ID.s_run_out_01', a);
  a.recordSpeechInsight(it, { mode: 'view', attempted: false, rating: null });
  assert.equal(a.difficultSpeaking().length, 0);
  assert.equal(a.learningInsights().items.get('v45').factors.speaking, 0);
  a.recordSpeechInsight(it, { mode: 'self', attempted: true, rating: 1 });
  assert.equal(a.difficultSpeaking()[0].item.id, it.id);
  const entry = a.learningInsights().items.get('v45');
  assert.equal(entry.factors.speaking, 0.5);
  assert.equal(entry.factors.assistance, 1);
  assert.equal(entry.factors.cumulative, 1);
  assert.equal(entry.factors.recent, 1);
  assert.ok(Object.values(entry.factors).every((x) => x >= 0 && x <= 1));
  const weights = { recent: 30, cumulative: 20, review: 20, assistance: 15, time: 10, speaking: 5 };
  for (const key of Object.keys(weights)) {
    const isolated = Object.fromEntries(Object.keys(weights).map((k) => [k, Number(k === key)]));
    assert.equal(a.weaknessScore(isolated), weights[key] / 100);
    assert.equal(a.weaknessScore(isolated, { [key]: 4 }), 1);
  }
  a.recordSpeechInsight(it, { mode: 'recognition', attempted: true, success: true, rating: null });
  assert.equal(a.difficultSpeaking().length, 0);
});

test('insufficient data stays neutral, repeated weaknesses change the fresh pool without bypassing overdue priority', () => {
  const { app: a, setDay } = device();
  const first = a.rankedItems('g')[0].id;
  assert.equal(a.focusHTML(a.buildDaily()), '');
  tryItem(a, 'g47', 'wrong');
  assert.equal(a.learningInsights().focus.size, 0);
  assert.equal(a.weakestOf(), null);
  assert.equal(a.frequentMistakes().length, 0);
  tryItem(a, 'g47', 'wrong');
  tryItem(a, 'g47', 'wrong');
  assert.equal(a.frequentMistakes()[0].id, 'g47');
  assert.ok(a.learningInsights().focus.has('prep'));
  const after = a.rankedItems('g')[0].id;
  assert.notEqual(first, after);
  assert.ok(a.questionSkills(a.findQ('g', after)).includes('prep'));
  assert.match(a.focusHTML(a.buildDaily()), /전치사/);
  setDay(2);
  a.LS.set(a.srsKey('v', 'v1'), JSON.stringify({ stage: 3, d: '2026-02-01', due: '2026-02-15' }));
  const queue = a.buildDaily();
  assert.equal(queue[0].id, 'g47');
  assert.equal(queue[1].id, 'v1');
  assert.match(a.focusHTML(queue), /복습 예정 2개/);
});

test('legacy daily counters and retained events are merged once, including an old reveal', () => {
  const { app: a } = device();
  const stored = JSON.stringify({ o: 3, n: 2 });
  a.LS.set('vl.att.v.v45', stored);
  a.LS.set(
    'vl.analytics.v2',
    JSON.stringify([
      {
        event_name: 'question_answered',
        local_day: '2026-02-01',
        details: { item: 'v45', ok: true, skip: false },
      },
      {
        event_name: 'question_answered',
        local_day: '2026-02-02',
        details: { item: 'v45', ok: false, skip: true },
      },
    ])
  );
  let row = a.questionInsight('v45');
  assert.equal(row.attempts, 4);
  assert.equal(row.correct, 3);
  assert.equal(row.wrong, 1);
  assert.equal(row.reveals, 1);
  assert.equal(a.LS.get('vl.att.v.v45'), stored);
  tryItem(a, 'v45', 'ran out of');
  row = a.questionInsight('v45');
  assert.equal(row.attempts, 5);
  assert.equal(row.wrong, 1);
});

test('formats share ID while article and word-order evidence require an actual matching error', () => {
  const { app: a } = device();
  for (const [format, ok] of [
    ['meaning', true],
    ['blank', false],
    ['order', true],
    ['writing', false],
    ['dictation', true],
    ['dialog', false],
    ['speech', true],
    ['contrast', false],
  ]) {
    a.recordQuestionInsight(
      { ...a.findQ('g', 'g48'), format },
      { ok, val: ok ? 'the book is on the desk' : 'the book is on desk' },
      12000
    );
  }
  const entry = a.learningInsights().items.get('g48');
  assert.equal(Object.keys(entry.stats.formats).length, 8);
  assert.equal(entry.stats.evidence.article, 4);
  assert.ok(entry.skills.includes('article'));
  assert.equal(entry.stats.formats.dictation.correct, 1);
  assert.equal(a.errorSkill(a.findQ('g', 'g4'), 'she can the play piano'), 'order');
  assert.equal(a.errorSkill(a.findQ('g', 'g4'), 'cannot read english'), '');
  assert.equal(a.errorSkill(a.findQ('v', 'v45'), 'ran'), '');
  assert.match(a.insightSummary(), /받아쓰기/);
  assert.match(a.insightSummary(), /문장 배열/);
});
