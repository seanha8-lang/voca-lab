const { test, beforeEach } = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');

let app, run, values;
beforeEach(() => {
  values = new Map();
  const localStorage = {
    get length() {
      return values.size;
    },
    key: (i) => [...values.keys()][i],
    getItem: (k) => values.get(k) ?? null,
    setItem: (k, v) => values.set(k, String(v)),
    removeItem: (k) => values.delete(k),
  };
  app = vm.createContext({
    localStorage,
    crypto,
    console,
    setTimeout: () => {},
    setInterval: () => {},
    clearInterval: () => {},
  });
  run = (code) => vm.runInContext(code, app);
  const html = fs.readFileSync('index.html', 'utf8');
  for (const [, name] of html.matchAll(/script src="([^"]+)/g)) {
    vm.runInContext(fs.readFileSync(name, 'utf8'), app, { filename: name });
  }
  for (const name of ['render', 'sfxCorrect', 'sfxComplete', 'toast', 'speak']) app[name] = () => {};
  app.window = {};
  app.document = { getElementById: () => null };
});

test('run out of time distinguishes polarity, omissions, alternatives, and no usable speech', () => {
  const item = run('SPEECH_BY_ID.s_run_out_01');
  for (const [transcript, expected] of [
    ['WE ran out of time!', 'target'],
    ['We’ve run out of time.', 'target'],
    ['We never ran out of time.', 'opposite'],
    ["We didn't run out of time.", 'opposite'],
    ["We've not run out of time.", 'opposite'],
    ['We ran time.', 'missing'],
    ['We ran out time.', 'missing'],
    ['Time ran out.', 'alternative'],
    ['We are out of time.', 'alternative'],
    ['Time ran out of we.', 'ungraded'],
    ['Words I cannot match.', 'ungraded'],
    ['', 'ungraded'],
    ['Uh… um', 'ungraded'],
    [null, 'ungraded'],
  ]) {
    const grade = app.spkGrade(transcript, item);
    assert.equal(grade.kind, expected, transcript);
    assert.equal(grade.success, expected === 'target');
    assert.equal('pct' in grade, false);
  }
  assert.match(app.spkGrade('We ran time.', item).reason, /out of/);
  assert.match(app.spkGrade('Time ran out.', item).reason, /시간 자체/);
  assert.match(app.spkGrade('We never ran out of time.', item).reason, /반대/);
});

test('word order and subject/object reversal cannot earn success', () => {
  const linked = run('SPEECH_BY_ID.s_v4_alt');
  assert.equal(app.spkGrade('Could you lend me your charger until noon?', linked).kind, 'alternative');
  assert.equal(app.spkGrade('Could you borrow my charger until noon?', linked).kind, 'reversed');
  const item = { native: 'I can help you.' };
  for (const text of ['You can help me.', "I can't help you.", 'I help can you.', 'I helped you.']) {
    assert.equal(app.spkGrade(text, item).success, false);
  }
  assert.equal(app.spkGrade("I'm sure about that.", run('SPEECH_BY_ID.s34')).kind, 'opposite');
  assert.equal(app.spkGrade('We never ran out of time.', run('SPEECH_BY_ID.s_run_out_01')).lvl, 0);
});

test('all speech models, reviewed alternatives and literal cautions have separate paths', () => {
  const grouped = run('Object.values(SPEECH_TOPICS).flatMap(t=>t.ids)');
  assert.equal(new Set(grouped).size, app.SPEAK.length);
  assert.equal(grouped.length, app.SPEAK.length);
  assert.equal(new Set(app.SPEAK.map((s) => app.speechLine(s.native))).size, app.SPEAK.length);
  assert.equal(new Set(app.SPEAK.map((s) => s.ko)).size, app.SPEAK.length);
  for (let i = 1; i <= 100; i++)
    assert.ok(app.SPEAK.find((s) => s.id === 's' + String(i).padStart(2, '0')));
  for (const item of run('Object.values(SPEECH_BY_ID)')) {
    assert.equal(app.spkGrade(item.native, item).kind, 'target', item.id);
    for (const form of item.recognitionForms || [])
      assert.equal(app.spkGrade(form, item).kind, 'target', item.id);
    for (const [missing, examples] of Object.entries(item.omissions || {})) {
      for (const text of examples) {
        const grade = app.spkGrade(text, item);
        assert.equal(grade.kind, 'missing', item.id);
        assert.ok(grade.reason.includes(missing), item.id);
      }
    }
    for (const alt of item.accepted || []) assert.equal(app.spkGrade(alt, item).kind, 'target', item.id);
    for (const alt of item.alts) assert.equal(app.spkGrade(alt, item).kind, 'alternative', item.id);
    if (item.caution) assert.equal(app.spkGrade(item.caution, item).kind, 'caution', item.id);
    assert.ok(!item.lit, item.id);
  }
  for (const item of app.SPEAK) {
    app.startSpeak(item.id);
    const ask = app.viewSpeak();
    assert.ok(ask.includes(item.ko), item.id);
    for (const text of [item.native, item.caution, ...item.alts].filter(Boolean)) {
      assert.equal(ask.includes(app.esc(text)), false, item.id);
    }
    app.spkBegin();
    const listening = app.viewSpeak();
    if (item.caution) assert.equal(listening.includes(app.esc(item.caution)), false);
    app.spkStop();
    const answer = app.viewSpeak();
    assert.match(answer, /이렇게도 말해요/);
    if (item.caution) assert.match(answer, /이런 직역은 주의하세요/);
  }
  assert.equal(app.spkGrade('Do you have time this weekend?', run('SPEECH_BY_ID.s02')).kind, 'alternative');
  assert.equal(app.spkGrade('Do you have time in this weekend?', run('SPEECH_BY_ID.s02')).kind, 'caution');
  assert.equal(app.spkGrade("I've been swamped.", run('SPEECH_BY_ID.s01')).kind, 'target');
  assert.equal(app.spkGrade('That seems not a little.', run('SPEECH_BY_ID.s34')).kind, 'caution');
  assert.ok(
    !app.clipOf(run('SPEECH_BY_ID.s27.native')) ||
      app.clipOf(run('SPEECH_BY_ID.s27.native')) !== app.clipOf('Could I book a table for seven?')
  );
});

function counts() {
  return [app.getGems(), app.streak(), app.questProgress('s'), app.dailyCount(), app.learningDays().length];
}
function completed() {
  return run("Analytics.events().filter(e=>e.event_name==='speaking_completed').length");
}
function manual(score = 2) {
  app.spkRevealNow();
  app.spkConfirmSelf();
  app.assessSpeech(score);
  app.spkNextItem();
}

test('three reveals, silence, or one missing attempt do not complete a set', () => {
  const before = counts();
  app.startSpeak();
  for (let i = 0; i < 3; i++) {
    app.spkRevealNow();
    app.spkNextItem();
  }
  assert.deepEqual(counts(), before);
  assert.equal(app.spkSeen().length, 0);
  app.startSpeak('s01');
  app.spkBegin();
  app.spkStop();
  assert.equal(app.S.spk.grade.kind, 'ungraded');
  app.assessSpeech(2);
  app.spkNextItem();
  assert.deepEqual(counts(), before);
  app.startSpeak();
  manual();
  manual();
  manual(0);
  assert.deepEqual(counts(), before);
  assert.equal(completed(), 0);
  assert.equal(app.LS.keys('vl.note.').length, 0);
});

test('self-reported practice requires explicit confirmation and rating, earns no automatic success', () => {
  const gold = app.getGems();
  app.startSpeak('s02');
  app.spkRevealNow();
  app.spkConfirmSelf();
  app.spkNextItem();
  assert.equal(completed(), 0);
  for (let n = 1; n <= 2; n++) {
    app.startSpeak('s02');
    manual(1);
    app.spkFinish();
    assert.deepEqual(counts(), [gold + 5, 1, n, 0, 1]);
    assert.equal(completed(), n);
  }
  const record = app.readJSON('vl.spk.last.s02');
  assert.equal(record.mode, 'self');
  assert.equal(record.success, false);
  assert.equal(record.attempted, true);
  assert.equal(record.rating, 1);
});

test('previous low self-ratings, including linked prompts, reappear after local midnight', () => {
  const yesterday = app.dateKeyOffset(-1);
  for (const [id, score] of [
    ['s03', 1],
    ['s_run_out_01', 0],
    ['s01', 2],
    ['s404', 0],
  ]) {
    app.LS.set('vl.spk.self.' + id, JSON.stringify({ day: yesterday, score }));
  }
  assert.equal(app.spkItems()[0].id, 's_run_out_01');
  assert.equal(app.spkItems()[1].id, 's03');
  assert.equal(app.spkItems('daily')[0].id, 's03');
  assert.equal(app.dueSpeech().length, 2);
  app.startSpeak('s_run_out_01');
  manual(1);
  assert.equal(app.dueSpeech().length, 1);
  const tomorrow = app.dateKeyOffset(1);
  app.todayStr = () => tomorrow;
  assert.equal(app.spkItems()[1].id, 's_run_out_01');
  app.startSpeak('s_run_out_01');
  manual(2);
  assert.equal(app.dueSpeech().length, 1);
});

test('recognition denied, interrupted, retried and stale events cannot pay or leak transcripts', () => {
  const before = counts();
  app.LS.set('vl.voice.consent.v1', '1');
  let rec;
  app.window.SpeechRecognition = class {
    start() {
      rec = this;
    }
    abort() {}
  };
  app.startSpeak('s_run_out_01');
  app.spkBegin();
  rec.onresult({ results: [[{ transcript: 'We ran out of time' }]] });
  rec.onerror({ error: 'no-speech' });
  app.spkStop();
  assert.equal(app.S.spk.grade.kind, 'ungraded');
  app.spkAgain();
  rec.onerror({ error: 'not-allowed' });
  const stale = rec.onresult;
  app.spkStop();
  assert.equal(app.S.spk.grade.kind, 'ungraded');
  app.spkAgain();
  stale({ results: [[{ transcript: 'stale result' }]] });
  assert.equal(app.S.spk.trans, '');
  rec.onresult({ results: [[{ transcript: 'personal private text' }]] });
  app.spkStop();
  assert.equal(app.S.spk.grade.kind, 'ungraded');
  assert.ok(!app.viewSpeak().includes('단어 일치'));
  app.spkExit();
  assert.deepEqual(counts(), before);
  app.startSpeak('s_run_out_01');
  app.spkBegin();
  const final = (transcript) => Object.assign([{ transcript, confidence: 0.95 }], { isFinal: true });
  rec.onresult({ results: [final('We ran')] });
  rec.onresult({ results: [final('We ran'), final('out of time.')] });
  app.spkStop();
  assert.equal(app.S.spk.grade.kind, 'target');
  app.spkNextItem();
  assert.equal(app.readJSON('vl.spk.last.s_run_out_01').success, true);
  app.startSpeak('s02');
  app.spkBegin();
  rec.onresult({ results: [final('personal private text')] });
  app.spkStop();
  app.spkNextItem();
  assert.equal(app.readJSON('vl.spk.last.s02').success, false);
  assert.doesNotMatch(JSON.stringify([...values]), /personal private text|We ran out of time/i);
});
test('practice rotates in the same day, even after every prompt is seen', () => {
  const seen = app.SPEAK.map((s) => s.id);
  app.LS.set('vl.spk.ids', JSON.stringify(seen));
  app.startSpeak();
  const first = app.S.spk.items.map((s) => s.id);
  assert.deepEqual(first, seen.slice(0, 3));
  for (let i = 0; i < 3; i++) manual();
  assert.deepEqual(
    app.spkItems().map((s) => s.id),
    seen.slice(3, 6)
  );
  app.LS.set('vl.spk.ids', JSON.stringify(seen.slice(0, -1)));
  assert.equal(app.spkFeatured().id, seen.at(-1));
});
