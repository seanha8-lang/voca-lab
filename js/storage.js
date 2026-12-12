/* ---------------- storage ---------------- */
var GEM_DEFAULT = 120;

var LS = {
  get: function (k) {
    try {
      return localStorage.getItem(k);
    } catch (e) {
      return null;
    }
  },
  set: function (k, v) {
    try {
      localStorage.setItem(k, String(v));
    } catch (e) {}
  },
  del: function (k) {
    try {
      localStorage.removeItem(k);
    } catch (e) {}
  },
  keys: function (p) {
    var out = [];
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (k && k.indexOf(p) === 0) out.push(k);
      }
    } catch (e) {}
    return out;
  },
};

function pad2(n) {
  return n < 10 ? '0' + n : '' + n;
}
function dateKey(d) {
  return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
}
function todayStr() {
  return dateKey(new Date());
}
function dayOffset(n) {
  var d = new Date();
  d.setHours(12, 0, 0, 0);
  d.setDate(d.getDate() + n);
  return d;
}
function dateKeyOffset(n) {
  return dateKey(dayOffset(n));
}
function num(v, d) {
  var n = parseInt(v, 10);
  return isNaN(n) ? d : n;
}

/* 잔액은 예전부터 쓰던 키 'vl.gems'를 그대로 써요. 화면에는 골드 코인으로 보여요. */
function getGems() {
  var v = LS.get('vl.gems');
  return v === null ? GEM_DEFAULT : num(v, 0);
}
function setGems(n) {
  LS.set('vl.gems', Math.max(0, Math.round(n)));
}
function addGems(n) {
  setGems(getGems() + n);
}
function getPoints() {
  return num(LS.get('vl.points'), 0);
}
function addPoints(n) {
  LS.set('vl.points', getPoints() + n);
}

/* ---------------- learning prefs ---------------- */
var OB_GOALS = [
  { v: 5, label: '가볍게', sub: '3분이면 끝' },
  { v: 10, label: '기본', sub: '6분이면 끝' },
  { v: 20, label: '빡세게', sub: '12분이면 끝' },
];
var OB_PURPOSES = [
  { v: 'daily', label: '일상 회화', em: '☕' },
  { v: 'work', label: '직장·비즈니스', em: '💼' },
  { v: 'travel', label: '해외여행', em: '✈️' },
  { v: 'exam', label: '시험·내신', em: '📝' },
];
var OB_LEVELS = [
  { v: 'beginner', tag: 'LV1', label: '왕초보', sub: '단어와 기초 어순부터' },
  { v: 'inter', tag: 'LV2', label: '초중급', sub: '읽히는데 말이 안 나와요' },
  { v: 'advanced', tag: 'LV3', label: '중상급', sub: '원어민 뉘앙스·자연스러운 표현' },
];
var OB_TOPICS = [
  { v: 'cafe', label: '카페·식당 주문', em: '☕' },
  { v: 'biz', label: '비즈니스 미팅·이메일', em: '💼' },
  { v: 'nuance', label: '뉘앙스·동의어 비교', em: '🔍' },
  { v: 'grammar', label: '시제·어순 문법', em: '🧩' },
  { v: 'emergency', label: '여행 긴급 상황', em: '🆘' },
  { v: 'interview', label: '면접·자기소개', em: '🗣️' },
  { v: 'media', label: '미드·영화 표현', em: '🎬' },
  { v: 'smalltalk', label: '일상 잡담', em: '💬' },
];
function prefGet(k, d) {
  var v = LS.get('vl.pref.' + k);
  return v === null || v === '' ? d : v;
}
function prefPurpose() {
  return prefGet('purpose', '');
}
function prefLevel() {
  return prefGet('level', '');
}
function prefTopics() {
  try {
    var a = JSON.parse(LS.get('vl.pref.topics') || '[]');
    return Array.isArray(a) ? a : [];
  } catch (e) {
    return [];
  }
}
function goalV() {
  var n = num(prefGet('dailyGoal', '10'), 10);
  return [5, 10, 20].includes(n) ? n : 10;
}
function goalMinutes(g) {
  return g <= 5 ? 3 : g <= 10 ? 6 : 12;
}
function obFind(list, v) {
  for (var i = 0; i < list.length; i++) if (list[i].v === v) return list[i];
  return null;
}
function obLabel(list, v) {
  var o = obFind(list, v);
  return o ? o.label : '';
}
function obEmoji(list, v) {
  var o = obFind(list, v);
  return o ? o.em || '' : '';
}

/* ---------------- learning records ---------------- */
function doneKey(t, id) {
  return 'vl.done.' + t + '.' + id;
}
function isDoneToday(t, id) {
  return LS.get(doneKey(t, id)) === todayStr();
}
function dayCount(t, date) {
  return num(LS.get('vl.dc.' + date + '.' + t), 0);
}
function bump(t, date) {
  LS.set('vl.dc.' + date + '.' + t, dayCount(t, date) + 1);
}
function solve(t, id) {
  if (isDoneToday(t, id)) return false;
  LS.set(doneKey(t, id), todayStr());
  bump(t, todayStr());
  return true;
}
function solvedToday(t) {
  return dayCount(t, todayStr());
}
function makeupOn(date) {
  return LS.get('vl.makeup.' + date) === '1';
}
function activeOn(date) {
  return (
    dayCount('v', date) +
    dayCount('g', date) +
    dayCount('e', date) +
    dayCount('s', date) +
    (makeupOn(date) ? 1 : 0)
  );
}

function streak() {
  var s = 0;
  for (var i = 0; i < 400; i++) {
    var on = activeOn(dateKeyOffset(-i)) > 0;
    if (on) {
      s++;
      continue;
    }
    if (i === 0) continue;
    break;
  }
  return s;
}

function weekDates() {
  var d = new Date();
  var dow = (d.getDay() + 6) % 7; /* 0 = 월 */
  var arr = [];
  for (var i = 0; i < 7; i++) arr.push(dateKey(dayOffset(i - dow)));
  return arr;
}
function last7() {
  var a = [];
  for (var i = 6; i >= 0; i--) a.push(dateKeyOffset(-i));
  return a;
}
function weekLabel(dateStr) {
  var parts = dateStr.split('-');
  var d = new Date(num(parts[0], 2026), num(parts[1], 1) - 1, num(parts[2], 1));
  return ['일', '월', '화', '수', '목', '금', '토'][d.getDay()];
}
/* 예전 버전에서 쓰던 착용 키를 새 칸으로 옮겨요. 저장값은 지우지 않아요. */
function migrateOld() {
  if (LS.get('vl.migrated1') === '1') return;
  var legacy = [
    ['face', 'eyes'],
    ['aura', 'back'],
  ];
  for (var i = 0; i < legacy.length; i++) {
    var old = LS.get('vl.equip.' + legacy[i][0]);
    if (old && !LS.get('vl.equip.' + legacy[i][1])) LS.set('vl.equip.' + legacy[i][1], old);
  }
  var t = LS.get('vl.equip.theme');
  if (t && !LS.get('vl.theme')) LS.set('vl.theme', t);
  LS.set('vl.migrated1', '1');
}

/* 이미 푼 문제를 복습 일정에 한 번 새겨 두기 (처음 한 번만) */
function datePlus(str, n) {
  var p = String(str || '').split('-');
  if (p.length < 3) return dateKeyOffset(n);
  var dt = new Date(num(p[0], 2026), num(p[1], 1) - 1, num(p[2], 1), 12);
  dt.setDate(dt.getDate() + n);
  return dateKey(dt);
}
function seedSrs() {
  if (LS.get('vl.srs.seeded') === '1') return;
  var types = ['v', 'g'],
    t,
    i,
    keys,
    id,
    done,
    key;
  for (t = 0; t < types.length; t++) {
    keys = LS.keys('vl.done.' + types[t] + '.');
    for (i = 0; i < keys.length; i++) {
      id = keys[i].slice(('vl.done.' + types[t] + '.').length);
      if (!id) continue;
      key = srsKey(types[t], id);
      if (LS.get(key)) continue;
      done = LS.get(keys[i]) || todayStr();
      LS.set(key, JSON.stringify({ stage: 1, d: done, due: datePlus(done, 1) }));
    }
  }
  LS.set('vl.srs.seeded', '1');
}
function readJSON(key, fallback = null) {
  try {
    return JSON.parse(LS.get(key)) ?? fallback;
  } catch {
    return fallback;
  }
}
function migrateV2() {
  migrateOld();
  seedSrs();
  if (num(LS.get('vl.version'), 0) >= 2) return;
  // The old expression counter and speaking bonus already cover these dates.
  for (const q of EXPR) {
    const date = LS.get('vl.expr.done.' + q.id);
    if (!date) continue;
    if (!LS.get(doneKey('e', q.id))) LS.set(doneKey('e', q.id), date);
    if (!srsGet('e', q.id))
      LS.set(srsKey('e', q.id), JSON.stringify({ d: date, due: datePlus(date, 1), stage: 1 }));
  }
  const speech = LS.get('vl.spk.reward');
  if (speech && !dayCount('s', speech)) bump('s', speech);
  LS.set('vl.version', 2);
}
function learningDays() {
  const days = new Set();
  for (const key of LS.keys('vl.dc.')) {
    const [, , date, kind] = key.split('.');
    if (['v', 'g', 'e', 's'].includes(kind) && num(LS.get(key), 0) > 0) days.add(date);
  }
  return [...days].sort();
}
function localUUID() {
  if (crypto.randomUUID) return crypto.randomUUID();
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  bytes[6] = (bytes[6] & 15) | 64;
  bytes[8] = (bytes[8] & 63) | 128;
  return Array.from(
    bytes,
    (n, i) => ([4, 6, 8, 10].includes(i) ? '-' : '') + n.toString(16).padStart(2, '0')
  ).join('');
}
