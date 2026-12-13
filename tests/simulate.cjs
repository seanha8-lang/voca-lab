/**
 * Run from repo root with Node 22+:
 * TZ=Asia/Seoul node tests/simulate.cjs [app-root] [output-prefix]
 * A snapshot at another app-root (including its index.html) can be compared
 * by running the same driver against it. No extra reviews, no production calls.
 */
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');

function device(root = process.cwd(), values = new Map()) {
  let now = new Date(2026, 2, 1, 12).getTime();
  class LocalDate extends Date {
    constructor(...args) {
      super(...(args.length ? args : [now]));
    }
    static now() {
      return now;
    }
  }
  // Preserve insertion order just like this storage mock's key(index) contract.
  let keys;
  const localStorage = {
    get length() {
      return values.size;
    },
    key(i) {
      return (keys ??= Array.from(values.keys()))[i] ?? null;
    },
    getItem(k) {
      return values.get(k) ?? null;
    },
    setItem(k, v) {
      if (!values.has(k)) keys = null;
      values.set(k, String(v));
    },
    removeItem(k) {
      if (values.delete(k)) keys = null;
    },
  };
  const app = vm.createContext({ localStorage, Date: LocalDate, crypto, console });
  // Archived V2.2 data published its coverage counts directly on window.
  if (fs.existsSync(path.join(root,'data/review-variants.js')) && !fs.existsSync(path.join(root,'js/practice.js'))) {
    Object.assign(app, {window:{}, isSecureContext:false});
  }
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  for (const [, name] of html.matchAll(/script src="([^"]+)/g)) {
    vm.runInContext(fs.readFileSync(path.join(root, name), 'utf8'), app, { filename: name });
  }
  // Keep the real session, scoring, persistence, scheduling and completion paths.
  // Strip the DOM, sound, network and expensive analytics queue I/O from long runs.
  app.render = app.saveLesson;
  app.sbRpc = async () => ({ ok: false });
  for (const fn of ['sfxCorrect', 'sfxWrong', 'sfxComplete', 'speak', 'toast']) app[fn] = () => {};
  vm.runInContext('Analytics.track = () => {}', app);
  app.S.localDate = app.todayStr();
  app.migrateV2();
  function setDay(day, h = 12, m = 0) {
    now = new Date(2026, 2, day, h, m).getTime();
    app.updateDay();
  }
  return { app, setDay, values };
}

function answer(app, correct) {
  const q = app.curQ();
  const expected = q.tiles ? q.answers[0].join(' ') : q.answer;
  const wrong = q.options ? q.options.find((value) => !app.answerMatches(q, value)) : 'incorrect';
  app.submitAnswer(correct ? expected : wrong);
  assert.equal((app.S.gramFb || app.S.fb)?.ok, correct, q.id);
  app.nextQuestion();
}

function simulate(goal, scenario, days = 90, root) {
  const { app, setDay } = device(root);
  app.LS.set('vl.pref.dailyGoal', goal);
  const seen = new Set();
  let previousErrors = new Set();
  let seed = 421084;
  function random() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 2 ** 32;
  }
  const results = [];
  for (let day = 1; day <= days; day++) {
    setDay(day);
    const absent = scenario === 'absent7' && day >= 8 && day <= 14;
    const before = app.srsDueIds();
    const queue = [];
    const wrong = new Set();
    let fresh = 0,
      returned = 0;
    if (!absent) {
      // Shuffle positions without replacement for exactly 80% correct in each set.
      const order = Array.from({ length: goal }, (_, i) => i);
      for (let i = goal - 1; i > 0; i--) {
        const j = Math.floor(random() * (i + 1));
        [order[i], order[j]] = [order[j], order[i]];
      }
      app.openDaily();
      queue.push(...app.S.q);
      assert.equal(queue.length, goal);
      assert.equal(new Set(queue.map((q) => q.id)).size, goal);
      for (const [i, { id }] of queue.entries()) {
        const correct = scenario !== 'seed80' || order[i] >= goal / 5;
        if (previousErrors.has(id)) returned++;
        if (!correct) wrong.add(id);
        if (!seen.has(id)) fresh++;
        seen.add(id);
        answer(app, correct);
      }
      assert.equal(app.S.screen, 'result');
      assert.equal(app.dailyCount(), goal);
    }
    const due = app.srsDueIds();
    const date = app.todayStr();
    results.push({
      goal,
      scenario,
      day,
      date,
      absent: Number(absent),
      before: before.length,
      after: due.length,
      oldest: due.length ? (Date.parse(date) - Date.parse(due[0].due)) / 86400000 : 0,
      fresh,
      reviews: queue.length - fresh,
      overdueOrDue: queue.filter((r) => r.srs).length,
      distinct: seen.size,
      wrong: wrong.size,
      yesterdayErrors: previousErrors.size,
      reissued: returned,
      reissuePct: previousErrors.size ? +((100 * returned) / previousErrors.size).toFixed(2) : '',
    });
    previousErrors = wrong;
  }
  return results;
}

function summarize(rows) {
  const last = rows.at(-1);
  const sum = (key) => rows.reduce((n, day) => n + day[key], 0);
  const eligible = sum('yesterdayErrors');
  return {
    goal: last.goal,
    scenario: last.scenario,
    days: last.day,
    after7: rows[6].after,
    after14: rows[13].after,
    after: last.after,
    oldest: last.oldest,
    maxOldest: Math.max(...rows.map((r) => r.oldest)),
    distinct: last.distinct,
    reviews: sum('reviews'),
    overdueOrDue: sum('overdueOrDue'),
    yesterdayErrors: eligible,
    reissued: sum('reissued'),
    reissuePct: eligible ? +((100 * sum('reissued')) / eligible).toFixed(2) : '',
  };
}
function csv(rows) {
  return [Object.keys(rows[0]), ...rows.map(Object.values)].map((r) => r.join(',')).join('\n') + '\n';
}
if (require.main === module) {
  const [, , root = process.cwd(), output] = process.argv;
  process.env.TZ ||= 'Asia/Seoul';
  const daily = [],
    summary = [];
  for (const goal of [5, 10, 20]) {
    for (const scenario of ['perfect', 'seed80', 'absent7']) {
      const rows = simulate(goal, scenario, 90, root);
      daily.push(...rows);
      for (const n of [30, 90]) summary.push(summarize(rows.slice(0, n)));
    }
  }
  if (output) {
    fs.writeFileSync(output + '-daily.csv', csv(daily));
    fs.writeFileSync(output + '-summary.csv', csv(summary));
  }
  process.stdout.write(csv(summary));
}
module.exports = { device, answer, simulate, summarize };
