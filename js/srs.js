/* ---------------- 망각곡선 복습 (SRS 1→3→7→30일) ---------------- */
var SRS_GAP = [1, 3, 7, 30];
function srsKey(t, id) {
  return 'vl.srs.' + t + '.' + id;
}
function srsGet(t, id) {
  try {
    return JSON.parse(LS.get(srsKey(t, id)) || 'null');
  } catch (e) {
    return null;
  }
}
function srsStage(t, id) {
  var o = srsGet(t, id);
  return o ? num(o.stage, 0) : 0;
}
function srsUpdate(t, id, ok) {
  var o = srsGet(t, id) || { stage: 0 };
  if (o.d === todayStr() && (ok || !o.stage)) return; /* 승급은 하루 한 번, 다시 틀리면 내일 복습 */
  var stage = ok ? Math.min(4, num(o.stage, 0) + 1) : 0;
  var gap = ok ? SRS_GAP[Math.max(0, stage - 1)] : 1;
  LS.set(srsKey(t, id), JSON.stringify({ stage: stage, d: todayStr(), due: dateKeyOffset(gap) }));
}
function reviewSchedule() {
  const rows = [];
  for (const key of LS.keys('vl.srs.')) {
    const match = /^vl[.]srs[.]([vge])[.](.+)$/.exec(key);
    if (!match) continue;
    const [, type, id] = match;
    const row = readJSON(key);
    if (!findQ(type, id) || !row || !/^\d{4}-\d{2}-\d{2}$/.test(row.due)) continue;
    rows.push({ type, id, due: row.due, stage: num(row.stage, 0), rep: true, srs: true });
  }
  return rows.sort((a, b) => a.due.localeCompare(b.due));
}
function srsDueIds(type, schedule = reviewSchedule()) {
  const today = todayStr();
  return schedule.filter((r) => (!type || r.type === type) && r.due <= today && !isDoneToday(r.type, r.id));
}
function srsDueCount() {
  return srsDueIds().length;
}
function srsNextDue() {
  const next = reviewSchedule().find((r) => r.due > todayStr());
  return next ? next.due : '';
}
function hasYesterdayMistake(due = srsDueIds()) {
  return due.some((r) => r.stage === 0 && srsGet(r.type, r.id).d === dateKeyOffset(-1));
}
/* ---------------- 유형별 정답 기록 (약점 진단) ---------------- */
function attKey(t, id) {
  return 'vl.att.' + t + '.' + id;
}
function attGet(t, id) {
  try {
    var o = JSON.parse(LS.get(attKey(t, id)) || 'null');
    return o ? { o: num(o.o, 0), n: num(o.n, 0) } : { o: 0, n: 0 };
  } catch (e) {
    return { o: 0, n: 0 };
  }
}
function attAdd(t, id, ok) {
  var a = attGet(t, id);
  if (ok) a.o++;
  else a.n++;
  LS.set(attKey(t, id), JSON.stringify(a));
}
