const { test, beforeEach } = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');

let app;
beforeEach(() => {
  const values = new Map();
  const localStorage = {
    get length() {
      return values.size;
    },
    key: (i) => [...values.keys()][i],
    setItem: (k, v) => values.set(k, String(v)),
    getItem: (k) => values.get(k) ?? null,
    removeItem: (k) => values.delete(k),
  };
  app = vm.createContext({ localStorage, crypto, console });
  const html = fs.readFileSync('index.html', 'utf8');
  for (const [, name] of html.matchAll(/script src="([^"]+)/g)) {
    vm.runInContext(fs.readFileSync(name, 'utf8'), app, { filename: name });
  }
  app.S.localDate = app.todayStr();
  app.sbRpc = async () => ({ ok: false });
  for (const name of ['render', 'sfxCorrect', 'sfxWrong', 'sfxComplete', 'postScore', 'speak'])
    app[name] = () => {};
});
test('catalog retains every legacy ID and adds independent content with vocabulary tips', () => {
  for (const [items, prefix, legacy, minimum] of [
    [app.VOCAB, 'v', 155, 300],
    [app.GRAMMAR, 'g', 100, 150],
    [app.EXPR, 'e', 14, 60],
    [app.SPEAK, 's', 36, 100],
  ]) {
    const ids = new Set(items.map((q) => q.id));
    assert.equal(ids.size, items.length, prefix + ' duplicate ID');
    for (const id of ids) assert.match(id, new RegExp('^' + prefix + '[0-9]+$'));
    for (let i = 1; i <= legacy; i++) {
      const id = prefix + String(i).padStart(prefix === 's' ? 2 : 1, '0');
      assert.ok(ids.has(id), 'missing legacy ID ' + id);
    }
    assert.ok(ids.size >= minimum, prefix + ' independent entries ' + ids.size + '/' + minimum);
  }
  for (const q of app.VOCAB) assert.ok(app.tipOf(q), q.id);
});
test('goal mixes with no repeats and valid question references', () => {
  for (const goal of [5, 10, 20]) {
    app.LS.set('vl.pref.dailyGoal', goal);
    const queue = app.buildDaily();
    assert.equal(queue.length, goal);
    assert.equal(new Set(queue.map((q) => q.id)).size, goal);
    assert.equal(new Set(queue.map((q) => q.type)).size, 3);
    for (const item of queue) assert.ok(app.findQ(item.type, item.id));
  }
});
test('oldest due first, removed questions excluded, surplus saved for extra review', () => {
  function seed(end) {
    for (let i = 1; i <= end; i++)
      app.LS.set('vl.srs.v.v' + i, JSON.stringify({ stage: 0, due: app.dateKeyOffset(-i) }));
  }
  seed(6);
  app.LS.set('vl.srs.g.g301', JSON.stringify({ due: app.todayStr() }));
  const lesson = app.buildDaily();
  assert.equal(lesson.length, app.goalV());
  const reviews = lesson.filter((q) => q.srs);
  assert.equal(reviews.length, app.srsDueCount());
  assert.ok(reviews.every((row, i) => row.id === 'v' + (reviews.length - i)));
  const fresh = lesson.slice(reviews.length);
  const mix = vm.runInContext('LEARNING.mix[goalV()]', app);
  assert.ok(fresh.every((row, i) => !row.rep && row.type === mix[i]));
  assert.equal(app.buildSet('v')[0].id, 'v6');
  assert.equal(app.srsDueCount(), 6);
  for (let i = 1; i <= app.goalV(); i++) {
    app.LS.set('vl.srs.v.v' + i, JSON.stringify({ stage: 2, due: app.todayStr() }));
  }
  const moderate = app.buildDaily().filter((row) => row.srs);
  assert.ok(moderate.length >= app.goalV() * 0.8 && moderate.length < app.goalV());
  seed(14);
  const heavy = app.buildDaily();
  assert.equal(heavy.length, app.goalV());
  assert.ok(heavy.every((row, i) => row.srs && row.id === 'v' + (14 - i)));
  assert.equal(app.srsDueCount(), 14);
  assert.ok(app.reviewCard().includes('추가로 복습할 문제 ' + (14 - app.goalV()) + '개'));
});
test('personal preferences affect selection', () => {
  const ids = () =>
    app
      .buildDaily()
      .map((q) => q.id)
      .join(',');
  const before = ids();
  app.LS.set('vl.pref.level', 'advanced');
  const advanced = ids();
  assert.notEqual(before, advanced);
  app.LS.set('vl.pref.purpose', 'travel');
  const travel = ids();
  assert.notEqual(advanced, travel);
  app.LS.set('vl.pref.topics', '["cafe"]');
  assert.notEqual(travel, ids());
});
test('1/3/7/30 day schedule and next-day error reset', () => {
  const key = 'vl.srs.v.v45';
  for (const gap of [1, 3, 7, 30]) {
    app.srsUpdate('v', 'v45', true);
    const row = app.srsGet('v', 'v45');
    assert.equal(row.due, app.dateKeyOffset(gap));
    app.srsUpdate('v', 'v45', true);
    assert.equal(app.srsGet('v', 'v45').stage, row.stage);
    app.LS.set(key, JSON.stringify({ ...row, d: app.dateKeyOffset(-1) }));
  }
  app.srsUpdate('v', 'v45', false);
  assert.equal(app.srsGet('v', 'v45').stage, 0);
  assert.equal(app.srsGet('v', 'v45').due, app.dateKeyOffset(1));
});
test('same-day repeats do not pay or change the goal twice', () => {
  const original = app.getGems();
  for (let i = 0; i < 2; i++) {
    app.startQueue('v', [{ id: 'v45' }]);
    app.submitAnswer(' RAN OUT OF! ');
    assert.ok(app.S.fb.ok);
  }
  assert.equal(app.dailyCount(), 1);
  assert.equal(app.getGems(), original + 3);
  assert.equal(app.dayCount('o', app.todayStr()), 1);
  assert.equal(app.attGet('v', 'v45').o, 1);
});
test('skip and reveal defer review without credit', () => {
  app.startQueue('g', [{ id: 'g1' }]);
  app.revealGram();
  app.startQueue('v', [{ id: 'v1' }]);
  app.giveUpVocab();
  assert.equal(app.dailyCount(), 0);
  assert.equal(app.streak(), 0);
  assert.equal(app.srsGet('g', 'g1').due, app.dateKeyOffset(1));
  assert.equal(app.srsGet('v', 'v1').due, app.dateKeyOffset(1));
});
test('normalized and contextual alternatives', () => {
  const q = app.findQ('v', 'v45');
  assert.ok(app.answerMatches(q, 'Have run out of!'));
  assert.ok(!app.answerMatches(q, 'ran off'));
});
test('every tile answer can be made and every choice has a correct option', () => {
  const parts = app.EXPR.flatMap((item) => item.qs);
  for (const q of app.GRAMMAR.concat(parts.filter((q) => q.tiles))) {
    for (const answer of q.answers) {
      const pool = q.tiles.map(app.norm);
      for (const token of answer) {
        const index = pool.indexOf(app.norm(token));
        assert.notEqual(index, -1, q.id + ' ' + token);
        pool.splice(index, 1);
      }
      assert.ok(app.answerMatches(q, answer.join(' ')));
    }
  }
  for (const q of app.VOCAB.filter((q) => q.options)) {
    assert.equal(q.options.filter((t) => app.answerMatches(q, t)).length, 1, q.id);
  }
  assert.notEqual(app.norm("it's"), app.norm('its'));
});
test('migrations preserve old storage and only seed missing rows', () => {
  const yesterday = app.dateKeyOffset(-1);
  const old = {
    'vl.done.v.v1': yesterday,
    'vl.done.g.g1': yesterday,
    'vl.srs.v.v1': JSON.stringify({ stage: 3, d: yesterday, due: app.dateKeyOffset(6) }),
    'vl.pref.dailyGoal': '20',
    'vl.pref.level': 'advanced',
    'vl.pref.topics': '["biz"]',
    'vl.uid': 'existing',
    'vl.nick': '기존 사용자',
    'vl.gems': '921',
    'vl.points': '1100',
    'vl.item.animal_otter': '1',
    'vl.equip.animal': 'animal_otter',
    'vl.item.face_round': '1',
    'vl.equip.face': 'face_round',
    'vl.spk.reward': yesterday,
    'vl.expr.done.e1': yesterday,
    ['vl.dc.' + yesterday + '.e']: '1',
  };
  for (const [k, v] of Object.entries(old)) app.LS.set(k, v);
  app.migrateV2();
  app.migrateV2();
  for (const [k, v] of Object.entries(old)) assert.equal(app.LS.get(k), v, k);
  assert.equal(app.srsGet('g', 'g1').due, app.todayStr());
  assert.equal(app.dayCount('s', yesterday), 1);
  assert.equal(app.equipOf('eyes'), 'face_round');
  assert.equal(app.equipOf('animal'), 'animal_otter');
  assert.ok(app.owned('animal_otter'));
  assert.equal(app.dayCount('e', yesterday), 1);
  assert.equal(app.goalV(), 20);
});
test('all expression links have a usable model and topics cover every independent speaking ID', () => {
  for (const q of app.VOCAB.concat(app.EXPR)) {
    app.LS.set('vl.lastWords', JSON.stringify([q.id]));
    const rows = app.linkedSpeaking();
    assert.ok(rows.length && rows.length === q.speakingIds.length, q.id);
    for (const row of rows) assert.ok(row.ko && row.native && row.keys.length, q.id);
  }
  const topics = vm.runInContext('SPEECH_TOPICS', app);
  const covered = new Set();
  for (const [id, topic] of Object.entries(topics)) {
    const ids = new Set(topic.ids.map((n) => 's' + String(n).padStart(2, '0')));
    assert.equal(ids.size, topic.ids.length, id + ' duplicate topic entry');
    for (const item of ids) covered.add(item);
    const practice = app.spkItems(id);
    assert.ok(practice.length && practice.every((row) => row.native && ids.has(row.id)), id);
  }
  assert.deepEqual(covered, new Set(app.SPEAK.map((q) => q.id)));
  app.LS.set('vl.lastWords', '["missing"]');
  app.startSpeak('linked');
  assert.equal(app.S.spk.label, '일반 말하기 연습');
});
test('growth milestones survive gaps and cannot pay twice', () => {
  app.toast = () => {};
  for (const i of [2, 10, 15]) app.bump('g', app.dateKeyOffset(-i));
  const claim = { getAttribute: () => 'growth.3' };
  const before = app.getGems();
  assert.equal(app.streak(), 0);
  assert.equal(app.questProgress('growth'), 3);
  app.claimQuest(claim);
  app.claimQuest(claim);
  assert.equal(app.getGems(), before + 20);
  assert.ok(!app.missions().some((q) => q.kind === 'reviewed'));
  for (const id of ['v1', 'v2', 'v3']) app.srsUpdate('v', id, false);
  assert.ok(app.missions().some((q) => q.kind === 'reviewed'));
});
test('event transport strips raw text, keeps failed sends and concurrent events', async () => {
  const analytics = vm.runInContext('Analytics', app);
  analytics.track('question_answered', { ok: true, typed: 'answer', trans: 'audio' });
  const [row] = analytics.events();
  assert.equal(JSON.stringify(row.details), '{"ok":true}');
  await assert.rejects(
    analytics.flush(async () => {
      throw Error('offline');
    })
  );
  await analytics.flush(async (rows) => {
    assert.equal(rows[0].event_id, row.event_id);
    analytics.track('app_open');
  });
  assert.equal(analytics.events().length, 1);
  assert.equal(analytics.events()[0].event_name, 'app_open');
});
test('all four rigs render every item with distinct SVG paint ids', () => {
  const ids = new Set();
  for (const animal of app.slotItems('animal')) {
    for (const item of app.CATALOG) {
      const art = app.mascotSVG(140, { animal: animal.id, [item.slot]: item.id }, true);
      assert.doesNotMatch(art, /NaN|undefined/);
      for (const [, id] of art.matchAll(/ id="([^"]+)"/g)) {
        assert.ok(!ids.has(id), id);
        ids.add(id);
      }
      for (const [, id] of art.matchAll(/url\(#([^)]+)\)/g)) assert.ok(art.includes('id="' + id + '"'), id);
    }
  }
  assert.equal(app.equipOf('cloth'), '');
});
test('repeat errors never earn more credit but are due tomorrow', () => {
  const prev = { stage: 2, d: app.dateKeyOffset(-3), due: app.todayStr() };
  app.LS.set('vl.srs.v.v45', JSON.stringify(prev));
  app.startQueue('v', app.srsDueIds());
  assert.equal(app.curQ().en, 'My phone {} battery.');
  assert.ok(!app.answerMatches(app.curQ(), 'have run out of'));
  app.submitAnswer('ran out of');
  const gold = app.getGems();
  assert.equal(app.srsGet('v', 'v45').due, app.dateKeyOffset(7));
  app.startQueue('v', [{ id: 'v45' }]);
  app.submitAnswer('ran off');
  assert.equal(app.getGems(), gold);
  assert.equal(app.dailyCount(), 1);
  assert.equal(app.srsGet('v', 'v45').due, app.dateKeyOffset(1));
});
test('standalone expression records the incorrect exercise and credits one unit', () => {
  app.startExpr('e1');
  app.exprQuizStart();
  app.submitAnswer('incorrect');
  assert.equal(app.dailyCount(), 0);
  app.nextQuestion();
  app.submitAnswer(app.curQ().answers[0].join(' '));
  assert.equal(app.readJSON('vl.note.e1').my, 'incorrect');
  assert.equal(app.dailyCount(), 1);
  assert.equal(app.srsGet('e', 'e1').stage, 0);
  assert.equal(app.dayCount('o', app.todayStr()), 0);
});
