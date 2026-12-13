// Follow the real variant chooser, including the transitions between cycles.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { device } = require('./simulate.cjs');

test('every parent rotates distinct situations and formats, with matching keys, tiles and audio', () => {
  const { app } = device();
  const counts = {};
  const formats = {};
  const items = [...app.VOCAB, ...app.GRAMMAR, ...app.EXPR];
  assert.equal(items.length, 510);
  const priority = new Set([
    // Items with >=6 appearances in the original seed-421084 90-day run, plus the onboarding example.
    ...[
      1, 8, 18, 20, 45, 54, 56, 57, 59, 60, 62, 65, 66, 67, 68, 93, 94, 98, 100, 102, 103, 107, 108, 109,
      110, 114, 115, 117, 167, 189, 191, 192, 194, 195, 196, 213, 217, 237, 239, 240,
    ].map((n) => 'v' + n),
    ...[
      4, 29, 30, 34, 35, 43, 45, 49, 50, 52, 54, 59, 60, 64, 67, 82, 103, 104, 116, 117, 118, 119, 120, 127,
      129, 142, 143,
    ].map((n) => 'g' + n),
    ...[3, 4, 6, 8, 11, 13, 14, 15, 16, 22, 26, 27, 31].map((n) => 'e' + n),
  ]);
  for (const base of items) {
    const id = base.id;
    const type = id[0];
    const total = app.variantCount(base);
    counts[total] = (counts[total] || 0) + 1;
    assert.ok(total >= (priority.has(id) ? 5 : 3) && total <= 10, id + ' contexts ' + total);
    const seen = new Set();
    let lastFormat, lastModel;
    for (let n = 0; n < total * 2; n++) {
      const item = { id, type, rep: n > 0 };
      Object.assign(app.S, { mode: type, q: [item], qi: 0, kind: 'review' });
      app.assignVariant(item);
      const q = app.curQ();
      const model = app.modelSentence(q);
      const key = app.answerKey(model);
      assert.equal(q.id, id);
      assert.ok(q.ko && /[가-힣]/.test(q.ko), id);
      assert.doesNotMatch(model, /[가-힣{}]|undefined|NaN/);
      assert.ok(key.includes(' ') || key.length >= 3, id + ' ' + model);
      assert.notEqual(key, lastModel, id + ' ' + model);
      if (type === 'v') {
        // 어휘는 언제나 정답 어휘 자리 빈칸입니다(이미 선택지가 있는 문항은 선택).
        assert.ok(['blank', 'dialog', 'contrast'].includes(q.format), id + ' ' + q.format);
        if (q.format === 'blank') {
          assert.ok(q.en.includes('{}') && q.answer, id);
          assert.ok(app.answerMatches(q, q.answer), id);
          assert.equal(q.en.replace('{}', q.answer), model, id + ' ' + q.en);
        }
      } else {
        assert.notEqual(q.format, lastFormat, id + ' ' + q.format);
      }
      if (n < total) {
        assert.ok(!seen.has(key), id + ' ' + model);
        seen.add(key);
        formats[q.format] = (formats[q.format] || 0) + 1;
      }
      const answer = q.tiles ? q.answers[0].join(' ') : q.answer;
      assert.ok(app.answerMatches(q, answer), id);
      if (q.type === 'choice') {
        assert.equal(q.options.filter((text) => app.answerMatches(q, text)).length, 1, id);
        assert.ok(q.options.length >= 2);
        if (q.format === 'meaning') assert.equal(q.answer, q.ko, id);
      }
      if (q.tiles) {
        for (const answer of q.answers) {
          const pool = q.tiles.map(app.answerKey);
          for (const token of answer) {
            const i = pool.indexOf(app.answerKey(token));
            assert.ok(i >= 0, id + ' ' + token);
            pool.splice(i, 1);
          }
        }
      }
      if (q.format === 'dictation') {
        const path = app.clipOf(model);
        assert.ok(path && fs.existsSync(path), id + ' ' + model);
      }
      assert.equal(app.modelSentence(app.curQ()), model);
      lastModel = key;
      lastFormat = q.format;
    }
  }
  assert.deepEqual(Object.keys(formats).sort(), [
    'blank',
    'contrast',
    'dialog',
    'dictation',
    'meaning',
    'order',
    'speech',
    'writing',
  ]);
  console.log('Practice contexts', counts, 'first-cycle formats', formats);
});

test('saved V2.2 review and full dialogue use only their own targets and grading rules', () => {
  const { app } = device();
  const { S } = app;
  Object.assign(S, { mode: 'v', qi: 0, q: [{ id: 'v45', type: 'v', rev: 1, rep: true }] });
  assert.equal(app.modelSentence(app.curQ()), 'My phone ran out of battery.');
  assert.ok(!app.answerMatches(app.curQ(), 'have run out of'));
  S.q[0].rev = 2;
  assert.equal(app.modelSentence(app.curQ()), 'No, we ran out of it.');
  assert.ok(!app.answerMatches(app.curQ(), 'has run out of'));
  S.q[0].rev = 3;
  // 저장된 형식이 문장 전체여도 어휘는 어휘 자리 빈칸으로 냅니다.
  assert.equal(app.curQ().format, 'blank');
  assert.ok(app.answerMatches(app.curQ(), 'run out of'));
  assert.ok(!app.answerMatches(app.curQ(), 'ran out of'));
  assert.equal(app.modelSentence(app.curQ()), 'We have run out of time to present.');
  S.q[0] = { id: 'g12', type: 'g', rep: true, rev: 1 };
  assert.ok(app.curQ().ko.includes('돈'));
  assert.ok(!app.curQ().explain.includes('세계'));
  S.q[0] = { id: 'g37', type: 'g', rep: true, rev: 1 };
  const oldTiles = [0, 1, 2, 4, 5, 6].map(i => app.curQ().tiles[i]).join(' ');
  assert.equal(oldTiles, 'she is on the phone now');
  assert.ok(app.answerMatches(app.curQ(), oldTiles));
  S.q[0].format = 'order';
  assert.equal(app.modelSentence(app.curQ()), 'She is talking on the phone now.');
  S.q[0] = { id: 'e1', type: 'e', rep: true, rev: 1 };
  assert.equal(app.curQ().ex, undefined);
  assert.equal(app.curQ().answer, 'to go');
});
