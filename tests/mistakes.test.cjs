const { test } = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const { device } = require('./simulate.cjs');

test('한국인 실수 유형을 확실한 경우에만 붙인다', () => {
  const { app } = device();
  const M = vm.runInContext('Mistakes', app);
  const c = (mine, model) => M.classify(mine, model);
  assert.equal(c('I yesterday met him', 'I met him yesterday'), 'order');
  assert.equal(c('I bought car', 'I bought a car'), 'article');
  assert.equal(c('I arrived to the station', 'I arrived at the station'), 'prep');
  assert.equal(c('is delicious', 'It is delicious'), 'subject');
  assert.equal(c('I have two book', 'I have two books'), 'plural');
  assert.equal(c('I live here since 2020', 'I have lived here since 2020'), 'tense');
  assert.equal(c('Yesterday I go there', 'Yesterday I went there'), 'tense');
  assert.equal(c('I need a recipt', 'I need a receipt'), 'spelling');
  assert.equal(c('I like apples', 'She sells cars'), '');
  assert.equal(c('I met him yesterday', 'I met him yesterday.'), '');
});

test('오답만 기록하고 TOP 3로 모은다', () => {
  const { app } = device();
  const M = vm.runInContext('Mistakes', app);
  const q = { answer: 'I bought a car', id: 'g1' };
  assert.equal(M.record(q, { ok: true, val: 'I bought a car' }), null);
  assert.equal(M.record(q, { ok: false, skipped: true, val: '' }), null);
  M.record(q, { ok: false, val: 'I bought car' });
  M.record(q, { ok: false, val: 'I bought the car' });
  M.record({ answer: 'I met him yesterday' }, { ok: false, val: 'I yesterday met him' });
  const top = M.top();
  assert.equal(top[0].type, 'article');
  assert.equal(top[0].count, 2);
  assert.equal(top[1].type, 'order');
  assert.match(M.panel(), /나의 실수 TOP 3/);
  assert.match(M.badge(q, { ok: false, val: 'I bought car' }), /관사 실수/);
});
