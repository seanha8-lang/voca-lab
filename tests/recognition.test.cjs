const { test, before } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

let app, milk;
before(() => {
  app = vm.createContext({ console, crypto });
  for (const [, file] of fs.readFileSync('index.html', 'utf8').matchAll(/script src="([^"]+)/g))
    vm.runInContext(fs.readFileSync(file, 'utf8'), app, { filename: file });
  milk = app.findQ('v', 'v45');
});

test('extract only from a full sentence with matching left AND right boundaries', () => {
  const examples = [
    ['ran out of', 'ran out of', 'correct'],
    ['We ran out of milk.', 'ran out of', 'correct'],
    ['We have run out of milk.', 'have run out of', 'correct'],
    ['We’ve run out of milk!', 'have run out of', 'correct'],
    ["We're out of milk.", 'are out of', 'alternative'],
    ['We ran milk.', 'ran', 'mistake'],
    ['We ran out milk.', 'ran out', 'mistake'],
    ['We never ran out of milk.', 'never ran out of', 'mistake'],
    ['We run out of milk.', 'run out of', 'mistake'],
  ];
  for (const [text, value, kind] of examples) {
    const answer = app.voiceExtract(milk, text);
    assert.equal(answer.value, value, text);
    assert.equal(answer.uncertain, false, text);
    assert.equal(app.classifyAnswer(milk, value).kind, kind, text);
  }
  assert.match(app.classifyAnswer(milk, 'ran').reason, /out of/);
  for (const text of [
    'They ran out of milk.',
    'We ran out of time.',
    'We ran out of milk today.',
    'We milk.',
  ]) {
    const answer = app.voiceExtract(milk, text);
    assert.equal(answer.value, text);
    assert.equal(answer.uncertain, true);
  }
  const battery = { ...milk, ...milk.review };
  assert.equal(app.voiceExtract(battery, 'My phone has run out of battery.').value, 'has run out of');
  assert.equal(app.classifyAnswer(battery, 'have run out of').kind, 'mistake');
  assert.equal(app.voiceExtract({ en: '{} a book.', answer: 'I need' }, 'I need a book.').value, 'i need');
  assert.equal(app.voiceExtract({ en: 'I need {}.', answer: 'a book' }, 'I need a book.').value, 'a book');
});

test('reviewed speech variants normalize contractions, number names and spelling without loose similarity', () => {
  assert.equal(app.answerMatches({ answer: 'in 1990' }, 'in nineteen ninety'), true);
  assert.equal(app.answerMatches({ answer: 'in 1990' }, 'in nineteen eighty'), false);
  const model = "I've booked twenty-one theatre tickets.";
  for (const text of ['I have booked 21 theater tickets.', 'I’ve booked twenty one theatre tickets!'])
    assert.equal(app.answerMatches({ answer: model }, text), true);
  for (const text of [
    'I have booked twenty theatre tickets.',
    'I have not booked 21 theater tickets.',
    'I booked 21 theater tickets.',
    'I have booked 21 theater ticket.',
    'You have booked 21 theater tickets.',
    'I have booked theater 21 tickets.',
  ])
    assert.equal(app.answerMatches({ answer: model }, text), false, text);
  assert.equal(app.answerMatches({ answer: 'ran out of' }, 'ran'), false);
  assert.equal(app.answerMatches({ answer: "don't" }, 'dont'), false);
});

test('uncertainty cannot be silently promoted to trusted English', () => {
  const good = { text: 'We ran out of milk.', confidence: 0.94, final: true };
  assert.ok(app.voiceTrusted(good));
  for (const bad of [
    { text: '' },
    { final: false },
    { error: 'network' },
    { confidence: 0.31 },
    { confidence: undefined },
    { confidence: NaN },
  ])
    assert.equal(app.voiceTrusted({ ...good, ...bad }), false);
});

test('every published English blank and accepted model can be extracted from its original sentence', (t) => {
  const rows = vm.runInContext(
    `Object.values(BY_ID).flatMap(q=>{
    const original = q.qs?.map(p=>({...p,id:q.id})) || [q];
    return original.concat(reviewVariants(q).map((_,i)=>variantAt(q,i+1)));
  })`,
    app
  );
  let count = 0;
  for (const q of rows) {
    if (!q.en?.includes('{}') || q.say || q.tiles || q.format === 'meaning') continue;
    for (const model of [q.answer, ...(q.acceptedAnswers || [])]) {
      const text = q.en.replace('{}', model);
      const answer = app.voiceExtract(q, text);
      assert.ok(
        !answer.uncertain && app.answerMatches(q, answer.value),
        `${q.id} · ${text} → ${answer.value}`
      );
      count++;
    }
  }
  assert.ok(count >= 900);
  t.diagnostic(`${count} sentences checked`);
});
