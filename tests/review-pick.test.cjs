const { test } = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const { device } = require('./simulate.cjs');

test('틀린 문제의 다음 복습 시점을 고르면 복습 일정에 반영된다', () => {
  const { app } = device();
  const run = (code) => vm.runInContext(code, app);
  run("srsUpdate('v','v45',false)");
  assert.equal(run("srsChoice('v','v45')"), '1');
  assert.equal(run("srsGet('v','v45').due"), run('dateKeyOffset(1)'));
  run("srsChoose('v','v45','14')");
  assert.equal(run("srsGet('v','v45').due"), run('dateKeyOffset(14)'));
  assert.equal(run("srsChoice('v','v45')"), '14');
  assert.ok(run("reviewSchedule().some(r=>r.id==='v45')"));
  run("srsChoose('v','v45','off')");
  assert.equal(run("srsChoice('v','v45')"), 'off');
  assert.ok(!run("reviewSchedule().some(r=>r.id==='v45')"));
  // 같은 날 다시 틀려도 고른 선택이 유지된다.
  run("srsUpdate('v','v45',false)");
  assert.equal(run("srsChoice('v','v45')"), 'off');
  assert.match(run("reviewChoiceStatus('7')"), /월 \d+일에 복습 탭/);
});
