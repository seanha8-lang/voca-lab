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
  const previous = srsGet(t, id);
  const o = previous || { stage: 0 };
  if (o.d === todayStr() && (ok || !o.stage)) return; /* 승급은 하루 한 번, 다시 틀리면 내일 복습 */
  // The older "new" mission counter only includes words and expressions.
  if (!previous && isDoneToday(t, id)) bump('introduced', todayStr());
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
    rows.push({ type, id, due: row.due, d: row.d, stage: num(row.stage, 0), rep: true, srs: true });
  }
  return rows.sort((a, b) => a.due.localeCompare(b.due) || a.stage - b.stage);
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
function yesterdayMistakes(due = srsDueIds()) {
  const yesterday = dateKeyOffset(-1);
  return due.filter((r) => r.stage === 0 && r.d === yesterday);
}
function hasYesterdayMistake(due = srsDueIds()) {
  return yesterdayMistakes(due).length > 0;
}

// Yesterday's errors go first, but the rest of the set drains the queue by due date.
// An old mistake still in the queue tomorrow competes as an old item.
function prioritizeReviews(due, slots) {
  if (!slots) return [];
  const today = todayStr();
  const older = due.filter((row) => row.due < today).length;
  const reserved = Math.min(older, Math.ceil(slots * LEARNING.review.olderShare));
  const priority = yesterdayMistakes(due).slice(0, Math.max(1, slots - reserved));
  const selected = new Set(priority.map((item) => item.id));
  return priority.concat(due.filter((item) => !selected.has(item.id))).slice(0, slots);
}

function reviewSlots(limit, due, schedule) {
  const goal = goalV();
  const policy = LEARNING.review;
  const base = Math.round(goal * policy.baseShare);
  const capacity = Math.min(limit, due.length);
  if (capacity <= base) return capacity;
  // Date-only ISO keys are UTC-aligned for subtraction even across local DST changes.
  const late = Math.max(0, (Date.parse(todayStr()) - Date.parse(due[0].due)) / 86400000);
  const mistakes = due.filter((row) => row.stage === 0).length;
  // Each item needs its remaining promotions plus one recurring mature review.
  // This estimates pressure, never writes due dates or deletes schedule rows.
  const work = schedule.reduce((n, row) => n + 1 + Math.max(0, SRS_GAP.length - row.stage), 0);
  const load = work / (goal * SRS_GAP.at(-1));
  const added =
    (due.length - base) * policy.excessWeight +
    late * goal * policy.overduePerDay +
    mistakes * policy.wrongWeight +
    Math.max(0, load - policy.loadThreshold) * goal * policy.loadWeight;
  const slots = Math.min(capacity, base + Math.ceil(added));
  if (slots < goal) return slots;
  // Count actual study days, excluding speaking-only days and absences.
  const days = learningDays()
    .filter((d) => d < todayStr() && dailyCount(d))
    .slice(-policy.maxReviewOnlyDays);
  const starved =
    days.length === policy.maxReviewOnlyDays &&
    days.every((d) => !dayCount('introduced', d) && !dayCount('new', d));
  return starved ? goal - 1 : goal;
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
