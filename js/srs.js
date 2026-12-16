/* ---------------- 복습 상황 변형 로테이션 ----------------
   복습 일정은 기존 항목 ID로만 관리하고, 그 안에서 보여 줄 상황만 바꾼다.
   vl.rv.<type>.<id> = { seen: [...], last: n, use: [...] } — 기기 로컬 기록.
   0번은 원래 문항이므로 처음 학습한 것으로 본다. 같은 상황이 연속으로 나오지
   않게 직전 상황을 피하고, 아직 보지 않은 상황을 먼저 고른다. */
var VARIANT_FIELDS = [
  'kind',
  'acceptedAnswers',
  'cmp',
  'dict',
  'tip',
  'explain',
  'target',
  'options',
  'type',
  'alt',
  'altKo',
  'say',
  'ko',
  'hl',
  'en',
  'tiles',
  'answers',
  'model',
  'alternatives',
  'mistakes',
  'situation',
  'dialog',
  'cue',
  'wrong',
  'ex',
  'exKo',
  'expr',
];
function variantKey(type, id) {
  return 'vl.rv.' + type + '.' + id;
}
function variantState(type, id) {
  var row = readJSON(variantKey(type, id), null);
  return row && typeof row === 'object' ? row : null;
}
function variantCount(q) {
  return reviewVariants(q).length + 1;
}
function pickVariant(type, id, count) {
  if (count < 2) return 0;
  var st = variantState(type, id) || {};
  var seen = Array.isArray(st.seen)
    ? st.seen.filter((n) => Number.isInteger(n) && n >= 0 && n < count)
    : [];
  // A missing record means the learner already met the original sentence.
  var last = Number.isInteger(st.last) && st.last >= 0 && st.last < count ? st.last : 0;
  var use = Array.isArray(st.use) ? st.use.filter((n) => Number.isInteger(n) && n >= 0 && n < count) : [];
  if (!seen.length) seen.push(0);
  if (!use.length) use.push(0);
  var pick = -1;
  for (var i = 0; i < count; i++)
    if (i !== last && seen.indexOf(i) < 0) {
      pick = i;
      break;
    }
  if (pick < 0)
    for (var j = 0; j < use.length; j++)
      if (use[j] !== last) {
        pick = use[j];
        break;
      }
  if (pick < 0) pick = (last + 1) % count;
  use = use
    .filter((n) => n !== pick)
    .concat(pick)
    .slice(-count * 2);
  if (seen.indexOf(pick) < 0) seen.push(pick);
  LS.set(
    variantKey(type, id),
    JSON.stringify({ seen, last: pick, use, formats: st.formats, format: st.format })
  );
  return pick;
}
function noteOriginal(type, id) {
  const state = variantState(type, id) || {};
  const seen = Array.isArray(state.seen) ? state.seen : [];
  const use = Array.isArray(state.use) ? state.use.filter((n) => n !== 0) : [];
  if (!seen.includes(0)) seen.push(0);
  LS.set(variantKey(type, id), JSON.stringify({ ...state, seen, last: 0, use: use.concat(0) }));
  return 0;
}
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
/* 틀린 문제에서 학습자가 직접 고르는 다음 복습 시점.
   고르지 않으면 기존처럼 내일 복습합니다. 'off'는 복습 목록에서 뺍니다.
   같은 문항을 나중에 다시 풀면 srsUpdate가 새 기록을 써서 일정이 다시 시작됩니다. */
var REVIEW_CHOICES = [
  ['1', '내일'],
  ['7', '1주 뒤'],
  ['14', '2주 뒤'],
  ['30', '1개월 뒤'],
  ['90', '3개월 뒤'],
  ['off', '다시 안 보기'],
];
function srsChoose(t, id, choice) {
  var o = srsGet(t, id) || { stage: 0 };
  if (choice === 'off') {
    LS.set(srsKey(t, id), JSON.stringify({ stage: num(o.stage, 0), d: todayStr(), due: o.due || dateKeyOffset(1), off: true }));
    return;
  }
  var days = Math.max(1, Math.min(365, parseInt(choice, 10) || 1));
  LS.set(srsKey(t, id), JSON.stringify({ stage: 0, d: todayStr(), due: dateKeyOffset(days), pick: days }));
}
function srsChoice(t, id) {
  var o = srsGet(t, id);
  if (!o) return '1';
  if (o.off) return 'off';
  return o.pick ? String(o.pick) : '1';
}
function reviewChoiceStatus(choice) {
  if (choice === 'off') return '복습 목록에서 뺐어요. 오답노트에는 그대로 남아 있어요.';
  var days = parseInt(choice, 10) || 1;
  var due = dateKeyOffset(days);
  var md = due.split('-');
  return (days === 1 ? '내일' : +md[1] + '월 ' + +md[2] + '일에') + ' 복습 탭에 다시 나와요.';
}
function reviewSchedule() {
  const rows = [];
  for (const key of LS.keys('vl.srs.')) {
    const match = /^vl[.]srs[.]([vge])[.](.+)$/.exec(key);
    if (!match) continue;
    const [, type, id] = match;
    const row = readJSON(key);
    if (!findQ(type, id) || !row || row.off || !/^\d{4}-\d{2}-\d{2}$/.test(row.due)) continue;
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
  const queue = priority.concat(due.filter((item) => !selected.has(item.id))).slice(0, slots);
  // 오늘의 루프: expressions missed in ③ or rated unsure/wrong in ② lead the next review.
  const first = typeof loopFirstIds === 'function' ? loopFirstIds() : null;
  const lead = first?.size ? due.filter((item) => first.has(item.id)) : [];
  if (!lead.length) return queue;
  const led = new Set(lead.map((item) => item.id));
  return lead.concat(queue.filter((item) => !led.has(item.id))).slice(0, slots);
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
