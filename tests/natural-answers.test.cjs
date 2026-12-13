const { test } = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const { device } = require('./simulate.cjs');

const { app } = device();
const prompts = vm.runInContext('SPEECH_BY_ID', app);

test('every independent and linked prompt has distinct target variants and explained alternatives', () => {
  const all = Object.values(prompts);
  assert.equal(all.filter((item) => !item.sourceId).length, 100);
  assert.equal(new Set(all.map((item) => item.sourceId).filter(Boolean)).size, 420);
  for (const item of all) {
    const normalize = app.speechLine;
    assert.ok(
      item.accepted.some((text) => normalize(text) !== normalize(item.native)),
      item.id
    );
    assert.ok(item.alts.length && item.alternativeNote && item.ko && item.keys[0][0], item.id);
    const paths = {
      target: [item.native, ...item.accepted, ...(item.recognitionForms || [])],
      natural: (item.naturals || []).map((row) => row.en),
      alternative: item.alts,
      missing: Object.values(item.omissions || {}).flat(),
      opposite: item.opposites || [],
      reversed: item.reversed || [],
      caution: item.caution ? [item.caution] : [],
    };
    for (const [expected, texts] of Object.entries(paths)) {
      for (const text of texts) {
        const grade = app.spkGrade(text, item);
        assert.equal(grade.kind, expected, item.id + ' ' + text);
        assert.equal(grade.success, ['target', 'natural'].includes(expected), item.id + ' ' + text);
        if (expected === 'alternative')
          assert.equal(grade.reason, item.altNotes?.[text] || item.alternativeNote, item.id);
      }
    }
  }
});

test('reviewed responses in travel, daily routines and work keep polarity, role, tense and particles', () => {
  const cases = [
    ['s_e1_alt', 'Can I get this to go?', 'target'],
    ['s_e1_alt', 'Could I get this to go?', 'target'],
    ['s_e1_alt', 'Can I have this to go?', 'target'],
    ['s_e1_alt', 'Could you pack this up for me?', 'alternative'],
    ['s_e1_alt', 'Can I get this for here?', 'opposite'],
    ['s_e1_alt', 'Can I have this?', 'missing'],
    ['s_v180_alt', 'My passport expires soon.', 'target'],
    ['s_v180_alt', 'My passport will expire soon.', 'target'],
    ['s_v180_alt', 'My passport is about to expire.', 'natural'],
    ['s_v180_alt', "My passport isn't about to expire.", 'opposite'],
    ['s_v180_alt', 'My passport expired last week.', 'ungraded'],
    ['s_e10_alt', 'How do I get here from the airport?', 'reversed'],
    ['s_v104_alt', 'Our train was delayed an hour.', 'target'],
    ['s_e21_alt', 'The train is running 10 minutes early.', 'opposite'],
    ['s_v156_alt', 'Would you mind bringing in the laundry?', 'target'],
    ['s_v156_alt', 'Can I bring in the laundry?', 'reversed'],
    ['s_e20_alt', "I'll run errands before work.", 'target'],
    ['s_v63_alt', "Wonder you're hungry.", 'missing'],
    ['s_run_out_01', 'We ran out of time.', 'target'],
    ['s_run_out_01', 'We never ran out of time.', 'opposite'],
    ['s_run_out_01', 'We ran time.', 'missing'],
    ['s_run_out_01', "We're out of time.", 'alternative'],
    ['s_e3_alt', "I'm following up on the schedule I sent yesterday.", 'target'],
    ['s_e3_alt', "I'm just following on the schedule I sent yesterday.", 'missing'],
    ['s01', "I've been pretty swamped recently.", 'target'],
    ['s01', "I've been slammed lately.", 'alternative'],
    ['s01', '', 'ungraded'],
  ];
  for (const [id, text, expected] of cases)
    assert.equal(app.spkGrade(text, prompts[id]).kind, expected, id + ' ' + text);
  assert.match(app.spkGrade(cases[8][1], prompts.s_v180_alt).reason, /about to.*임박/);
});

test('linked speech formats can use the same polite frame without leaking grades to unrelated items', () => {
  const prompt = prompts.s_e1_alt;
  const q = { format: 'speech', id: prompt.sourceId, speechId: prompt.id, answer: prompt.native };
  const polite = 'May I have this to go, please?';
  assert.equal(app.spkGrade(polite, prompt).success, true);
  assert.equal(app.answerMatches(q, polite), true);
  assert.equal(app.answerMatches(q, 'Could I have this for here?'), false);
  assert.equal(app.answerMatches({ ...q, id: 'e2' }, polite), false);
  assert.equal(app.answerMatches({ ...q, format: 'dictation' }, polite), false);
});
