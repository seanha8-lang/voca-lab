/* ---------------- counts ---------------- */
function solvedWordCount() {
  return LS.keys('vl.done.v.').length;
}
function solvedGramCount() {
  return LS.keys('vl.done.g.').length;
}
function wordCount() {
  return LS.keys('vl.vocab.').length;
}
function noteCount() {
  return LS.keys('vl.note.').length;
}
function noteList(type) {
  var keys = LS.keys('vl.note.');
  var out = [];
  for (var i = 0; i < keys.length; i++) {
    var raw = LS.get(keys[i]);
    if (!raw) continue;
    try {
      var o = JSON.parse(raw);
      if (!type || o.type === type) out.push(o);
    } catch (e) {}
  }
  out.sort(function (a, b) {
    return (b.at || 0) - (a.at || 0);
  });
  return out;
}
function wordList() {
  var keys = LS.keys('vl.vocab.');
  var out = [];
  for (var i = 0; i < keys.length; i++) {
    var raw = LS.get(keys[i]);
    if (!raw) continue;
    try {
      out.push(JSON.parse(raw));
    } catch (e) {}
  }
  out.sort(function (a, b) {
    return (b.at || 0) - (a.at || 0);
  });
  return out;
}

function vocaLevel() {
  return Math.min(20, 1 + Math.floor(solvedWordCount() / 2));
}
function accuracyPct() {
  var solved = 0,
    ok = 0;
  for (var i = 0; i < 30; i++) {
    var d = dateKeyOffset(-i);
    solved += dailyCount(d);
    ok += num(LS.get('vl.dc.' + d + '.o'), 0);
  }
  return solved ? Math.round((ok / solved) * 100) : 0;
}
/* ---------------- catalog helpers ---------------- */
function catById(id) {
  for (var i = 0; i < CATALOG.length; i++) if (CATALOG[i].id === id) return CATALOG[i];
  return null;
}
function setById(id) {
  for (var i = 0; i < SETS.length; i++) if (SETS[i].id === id) return SETS[i];
  return null;
}
function themeById(id) {
  for (var i = 0; i < THEMES.length; i++) if (THEMES[i].id === id) return THEMES[i];
  return null;
}
function goodsById(id) {
  for (var i = 0; i < GOODS.length; i++) if (GOODS[i].id === id) return GOODS[i];
  return null;
}
function slotMeta(slot) {
  for (var i = 0; i < SLOTS.length; i++) if (SLOTS[i].id === slot) return SLOTS[i];
  return null;
}
function slotItems(slot) {
  var out = [];
  for (var i = 0; i < CATALOG.length; i++) if (CATALOG[i].slot === slot) out.push(CATALOG[i]);
  return out;
}
function defaultEquip(slot) {
  if (slot === 'animal') return 'animal_duck';
  if (slot === 'body') return 'body_natural';
  if (slot === 'eyes') return 'eyes_default';
  if (slot === 'mouth') return 'mouth_default';
  return '';
}
function owned(id) {
  var it = catById(id);
  if (it && it.price === 0) return true;
  if (LS.get('vl.item.' + id) === '1') return true;
  for (var i = 0; i < SETS.length; i++) {
    if (LS.get('vl.item.' + SETS[i].id) === '1' && SETS[i].pieces.indexOf(id) >= 0) return true;
  }
  return false;
}
function ownCount(slot) {
  var list = slotItems(slot),
    n = 0;
  for (var i = 0; i < list.length; i++) if (owned(list[i].id)) n++;
  return n;
}
function equipOf(slot) {
  var v = LS.get('vl.equip.' + slot);
  if (slot === 'eyes' && !v) v = LS.get('vl.equip.face') || '';
  if (slot === 'back' && v === null && !LS.get('vl.migrated1')) v = LS.get('vl.equip.aura') || '';
  if (!v || !catById(v)) v = defaultEquip(slot);
  return v || '';
}
function setEquip(slot, id) {
  if (id) LS.set('vl.equip.' + slot, id);
  else {
    if (defaultEquip(slot)) LS.set('vl.equip.' + slot, defaultEquip(slot));
    else LS.del('vl.equip.' + slot);
  }
  if (slot === 'animal' && typeof sbRpc === 'function') {
    try {
      sbRpc('profile', { avatar: equipOf('animal') || 'animal_duck' }).catch(function () {});
    } catch (e) {}
  }
}
function equipSet() {
  var o = {};
  for (var i = 0; i < SLOTS.length; i++) o[SLOTS[i].id] = equipOf(SLOTS[i].id);
  return o;
}
function emptyPreview(animal = equipOf('animal')) {
  var o = {};
  for (var i = 0; i < SLOTS.length; i++) o[SLOTS[i].id] = defaultEquip(SLOTS[i].id);
  if (animal) o.animal = animal; /* 지금 키우는 동물은 그대로 두고 옷만 벗겨 봐요 */
  return o;
}
/* ---------------- 테마 · 화면 모드 ---------------- */
function prefMode() {
  var v = LS.get('vl.pref.mode');
  return v === 'light' || v === 'dark' ? v : '';
}
function systemMode() {
  try {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) return 'dark';
  } catch (e) {}
  return 'light';
}
function resolvedMode() {
  return prefMode() || systemMode();
}
function activeTheme() {
  return themeById(LS.get('vl.theme')) || THEMES[0];
}
function mixHex(a, b, t) {
  function cut(h) {
    h = String(h).replace('#', '');
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    return h;
  }
  a = cut(a);
  b = cut(b);
  var out = '#';
  for (var i = 0; i < 3; i++) {
    var x = parseInt(a.substr(i * 2, 2), 16),
      y = parseInt(b.substr(i * 2, 2), 16);
    if (isNaN(x)) x = 0;
    if (isNaN(y)) y = 0;
    var v = Math.round(x + (y - x) * t).toString(16);
    out += v.length < 2 ? '0' + v : v;
  }
  return out;
}
function applyLook() {
  var mode = resolvedMode();
  var html = document.documentElement;
  html.setAttribute('data-mode', mode);
  var t = activeTheme();
  var p = t[mode === 'dark' ? 'D' : 'L'];
  var st = html.style;
  var map = {
    '--bg': p.bg,
    '--bg2': p.bg2,
    '--card': p.card,
    '--card2': p.card2,
    '--line': p.line,
    '--sky1': p.sky1,
    '--sky2': p.sky2,
    '--hero1': p.h1,
    '--hero2': p.h2,
    '--purple': p.p,
    '--purple-2': p.p2,
    '--purple-3': p.p3,
    '--purple-soft': mixHex(p.card, p.p, mode === 'dark' ? 0.24 : 0.11),
    '--blue': p.p2,
    '--blue-3': p.p3,
    '--blue-soft': mixHex(p.card, p.p2, mode === 'dark' ? 0.2 : 0.1),
  };
  for (var k in map) if (map.hasOwnProperty(k)) st.setProperty(k, map[k]);
  st.setProperty('color-scheme', mode);
  try {
    var mc = document.querySelector('meta[name="theme-color"]');
    if (mc) mc.setAttribute('content', p.bg);
  } catch (e) {}
}
function setMode(m) {
  LS.set('vl.pref.mode', m);
  applyLook();
  render();
  scrollTop();
}
function applyTheme(id) {
  var t = themeById(id);
  if (!t) return;
  LS.set('vl.theme', id);
  applyLook();
}

/* ---------------- ui helpers ---------------- */
var _toastTimer = null;
function toast(msg, html) {
  var el = document.getElementById('toast');
  if (!el) return;
  if (html) el.innerHTML = msg;
  else el.textContent = msg;
  el.className = 'toast show';
  if (_toastTimer) {
    try {
      clearTimeout(_toastTimer);
    } catch (e) {}
  }
  _toastTimer = setTimeout(function () {
    el.className = 'toast';
  }, 2000);
}
function esc(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/* ---------------- 문장 속 영어 단어를 탭 가능하게 ---------------- */
function tapWords(s) {
  s = String(s == null ? '' : s);
  var out = '',
    last = 0,
    m,
    re = /[A-Za-z][A-Za-z'\u2019\-]*/g;
  while ((m = re.exec(s))) {
    out += esc(s.slice(last, m.index));
    var w = m[0];
    var prev = m.index > 0 ? s.charAt(m.index - 1) : ' ';
    last = m.index + w.length;
    if (!/[A-Za-z]/.test(w) || prev === '-') {
      out += esc(w);
      continue;
    }
    out +=
      '<span class="w-tap" data-w="' +
      esc(w) +
      '" tabindex="0" onclick="tapWord(event,this)" ' +
      'onkeydown="tapKey(event,this)">' +
      esc(w) +
      '</span>';
  }
  return out + esc(s.slice(last));
}
function tapHTML(h) {
  h = String(h == null ? '' : h);
  var out = '',
    last = 0,
    m,
    re = /<[^>]+>/g;
  while ((m = re.exec(h))) {
    out += tapWords(h.slice(last, m.index)) + m[0];
    last = m.index + m[0].length;
  }
  return out + tapWords(h.slice(last));
}

function ringSVG(pct, color, size, stroke) {
  var s = size || 60,
    sw = stroke || 7,
    r = (s - sw - 2) / 2,
    c = 2 * Math.PI * r;
  var off = c * (1 - Math.max(0, Math.min(100, pct)) / 100);
  return (
    '<svg width="' +
    s +
    '" height="' +
    s +
    '" viewBox="0 0 ' +
    s +
    ' ' +
    s +
    '" aria-hidden="true">' +
    '<circle cx="' +
    s / 2 +
    '" cy="' +
    s / 2 +
    '" r="' +
    r +
    '" fill="none" stroke="var(--bg2)" stroke-width="' +
    sw +
    '"/>' +
    '<circle cx="' +
    s / 2 +
    '" cy="' +
    s / 2 +
    '" r="' +
    r +
    '" fill="none" stroke="' +
    color +
    '" stroke-width="' +
    sw +
    '" stroke-linecap="round" stroke-dasharray="' +
    c.toFixed(1) +
    '" stroke-dashoffset="' +
    off.toFixed(1) +
    '"/>' +
    '</svg>'
  );
}

var ICONS = {
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
  chat: '<path d="M4 16Q2 14 2 10C2 0 22 0 22 10Q22 20 10 19L5 22Z"/><path d="M8 10h8m-8 4h5"/>',
  user: '<circle cx="12" cy="7" r="4"/><path d="M4 21c0-10 16-10 16 0Z"/>',
  home: '<path d="M3.6 10.6 12 3.6l8.4 7"/><path d="M5.6 9.8V20h12.8V9.8"/>',
  chart: '<circle cx="12" cy="12" r="8.4"/><path d="M12 12V3.6"/><path d="M12 12h8.4"/>',
  level: '<path d="M4 16.5a8 8 0 1 1 16 0"/><path d="M12 16.5 16.2 8.4"/>',
  league:
    '<path d="M7 4h10v4.2a5 5 0 0 1-10 0z"/><path d="M7 5H4v2.2a3 3 0 0 0 3 3"/><path d="M17 5h3v2.2a3 3 0 0 1-3 3"/><path d="M12 13.2V16"/><path d="M8.6 20h6.8"/><path d="M10 16h4l1 4H9z"/>',
  store: '<path d="M4.4 8h15.2l-1 12H5.4z"/><path d="M9 8V6.4a3 3 0 0 1 6 0V8"/>',
  flag: '<path d="M6 3.4v17.2"/><path d="M6 4.4h11l-2.6 4L17 12.4H6z"/>',
  note: '<path d="M6 3.8h12v16.4H6z"/><path d="M9 8.2h6M9 12h6M9 15.6h3.5"/>',
  book: '<path d="M12 6.4S9.2 4.6 4.8 5v13C9.2 17.5 12 19 12 19s2.8-1.5 7.2-1V5C14.8 4.6 12 6.4 12 6.4z"/><path d="M12 6.4V19"/>',
  speaker:
    '<path d="M4.2 9.4h3L11 6v12l-3.8-3.4h-3z"/><path d="M14.6 9.2a4 4 0 0 1 0 5.6"/><path d="M17.2 6.6a7.6 7.6 0 0 1 0 10.8"/>',
  back: '<path d="M14.4 5 7.4 12l7 7"/>',
  gear: '<circle cx="12" cy="12" r="3.1"/><path d="M12 3.4v2.2M12 18.4v2.2M3.4 12h2.2M18.4 12h2.2M6 6l1.6 1.6M16.4 16.4 18 18M18 6l-1.6 1.6M7.6 16.4 6 18"/>',
  check: '<path d="M5 12.6 9.4 17 19 6.6"/>',
  play: '<path d="M8 5.2 19 12 8 18.8z"/>',
  chev: '<path d="M9.4 5 16.4 12l-7 7"/>',
  search: '<circle cx="11" cy="11" r="6.4"/><path d="M15.8 15.8 20 20"/>',
  trash: '<path d="M5 6.8h14"/><path d="M9.2 6.8V4.4h5.6v2.4"/><path d="M7 6.8 8 20h8l1-13.2"/>',
  sparkle: '<path d="M12 3.2l1.7 5.1 5.1 1.7-5.1 1.7L12 16.8l-1.7-5.1L5.2 10l5.1-1.7z"/>',
  pen: '<path d="M4.5 19.5 5.6 15 16 4.6l3.4 3.4L9 18.4z"/><path d="M14 6.6 17.4 10"/>',
  refresh:
    '<path d="M4.6 12a7.4 7.4 0 0 1 12.7-5.2L20 9.4"/><path d="M20 4.6v4.8h-4.8"/><path d="M19.4 12a7.4 7.4 0 0 1-12.7 5.2L4 14.6"/><path d="M4 19.4v-4.8h4.8"/>',
  undo: '<path d="M9 7.4 4.6 11.8 9 16.2"/><path d="M4.6 11.8h9.2a5.6 5.6 0 0 1 0 11.2H11"/>',
  reset: '<path d="M4.5 4.5l15 15"/><path d="M19.5 4.5l-15 15"/>',
  drop: '<path d="M12 3.6c3.4 4.1 5.6 7 5.6 9.7a5.6 5.6 0 0 1-11.2 0c0-2.7 2.2-5.6 5.6-9.7z"/>',
  eye: '<path d="M2.8 12S6.4 6 12 6s9.2 6 9.2 6-3.6 6-9.2 6-9.2-6-9.2-6z"/><circle cx="12" cy="12" r="2.6"/>',
  mouth: '<path d="M5 11.5c2.4 3.6 4.8 5.2 7 5.2s4.6-1.6 7-5.2"/><path d="M9 18.4h6"/>',
  hat: '<path d="M4 16.5h16"/><path d="M7.5 16.5c0-4 1.6-8.5 4.5-8.5s4.5 4.5 4.5 8.5"/>',
  shirt: '<path d="M8.5 4.5 12 7l3.5-2.5 4 2.2-1.6 4-2.4-.9V20H8.5V9.8l-2.4.9-1.6-4z"/>',
  wing: '<path d="M12 19.5c-4.6-.6-7.4-4.2-7.4-9.6 3 .6 5.2 2.4 6.4 5"/><path d="M12 19.5c4.6-.6 7.4-4.2 7.4-9.6-3 .6-5.2 2.4-6.4 5"/>',
  hand: '<path d="M9 20v-6.5"/><path d="M12 20v-8"/><path d="M15 20v-5.5"/><path d="M9 13.5c0-1.6-.4-3.4-1.6-4.4-.9-.8-2.2-.3-2 1 .2 1.4 1.6 2.4 1.6 2.4"/><path d="M15 14.5c0-2 .5-4 1.8-5 .9-.7 2-.1 1.9 1-.1 1.4-1.7 2.6-1.7 2.6"/>',
  gift: '<path d="M4.4 9.6h15.2V20H4.4z"/><path d="M3 6.4h18V9.6H3z"/><path d="M12 6.4V20"/><path d="M12 6.4S10.4 3 8.2 3 6 6.4 8.4 6.4z"/><path d="M12 6.4S13.6 3 15.8 3 18 6.4 15.6 6.4z"/>',
  moon: '<path d="M20 14.5A8.2 8.2 0 0 1 9.5 4a8.4 8.4 0 1 0 10.5 10.5z"/>',
  sun: '<circle cx="12" cy="12" r="4.2"/><path d="M12 2.8v2.2M12 19v2.2M2.8 12h2.2M19 12h2.2M5.6 5.6l1.6 1.6M16.8 16.8l1.6 1.6M18.4 5.6l-1.6 1.6M7.2 16.8l-1.6 1.6"/>',
  heart:
    '<path d="M12 20s-7.4-4.4-7.4-9.2A4.2 4.2 0 0 1 12 8.2a4.2 4.2 0 0 1 7.4 2.6C19.4 15.6 12 20 12 20z"/>',
  ticket:
    '<path d="M4 8.6a2.4 2.4 0 0 0 0 4.8V17h16v-3.6a2.4 2.4 0 0 1 0-4.8V5H4z"/><path d="M13 6.4v11.2"/>',
  bolt: '<path d="M13.4 3 6 13.6h4.6L9.8 21l7.6-10.6H13z"/>',
  paw: '<ellipse cx="12" cy="15.4" rx="4.6" ry="3.8"/><ellipse cx="5.6" cy="10.6" rx="2.1" ry="2.7"/><ellipse cx="9.9" cy="6.9" rx="2.1" ry="2.8"/><ellipse cx="14.1" cy="6.9" rx="2.1" ry="2.8"/><ellipse cx="18.4" cy="10.6" rx="2.1" ry="2.7"/>',
  mic: '<rect x="9" y="2.8" width="6" height="11.4" rx="3"/><path d="M5.6 11.2a6.4 6.4 0 0 0 12.8 0"/><path d="M12 17.6V21"/><path d="M9 21h6"/>',
  skip: '<path d="M6 5.4 15 12l-9 6.6z"/><path d="M18 5.2v13.6"/>',
};
function ic(name, sz) {
  var s = sz || 22;
  return (
    '<svg width="' +
    s +
    '" height="' +
    s +
    '" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
    'stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    (ICONS[name] || '') +
    '</svg>'
  );
}

/* ---------------- 골드 코인 ---------------- */
var _coinSeq = 0;
function coinSVG(sz) {
  var s = sz || 16,
    g = 'coin' + ++_coinSeq;
  var STAR =
    'M12 6.9 L13.09 9.8 L16.16 9.93 L13.77 11.82 L14.57 14.74 L12 13.05 L9.43 14.74 L10.23 11.82 L7.84 9.93 L10.91 9.8 Z';
  return (
    '<svg class="coin-svg" width="' +
    s +
    '" height="' +
    s +
    '" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
    '<defs>' +
    '<linearGradient id="' +
    g +
    'b" gradientUnits="userSpaceOnUse" x1="5.2" y1="3" x2="18.4" y2="20.6">' +
    '<stop offset="0" stop-color="#FFFBEB"/><stop offset=".1" stop-color="#FEF08A"/>' +
    '<stop offset=".26" stop-color="#FBBF24"/><stop offset=".46" stop-color="#F2AB1C"/>' +
    '<stop offset=".64" stop-color="#D97706"/><stop offset=".82" stop-color="#FDE68A"/>' +
    '<stop offset="1" stop-color="#DE9410"/></linearGradient>' +
    '<linearGradient id="' +
    g +
    'e" gradientUnits="userSpaceOnUse" x1="0" y1="11.6" x2="0" y2="22.2">' +
    '<stop offset="0" stop-color="#C97E0D"/><stop offset=".38" stop-color="#B45309"/><stop offset="1" stop-color="#8C3D0C"/></linearGradient>' +
    '<linearGradient id="' +
    g +
    'f" gradientUnits="userSpaceOnUse" x1="6" y1="5" x2="17.6" y2="17.2">' +
    '<stop offset="0" stop-color="#F8CC5C"/><stop offset=".32" stop-color="#F2B736"/>' +
    '<stop offset=".64" stop-color="#E7A31B"/><stop offset="1" stop-color="#DB920F"/></linearGradient>' +
    '<linearGradient id="' +
    g +
    'v" gradientUnits="userSpaceOnUse" x1="0" y1="4.2" x2="0" y2="18.4">' +
    '<stop offset="0" stop-color="#92400E" stop-opacity=".5"/><stop offset=".28" stop-color="#92400E" stop-opacity=".12"/>' +
    '<stop offset=".44" stop-color="#92400E" stop-opacity="0"/><stop offset=".58" stop-color="#FEF9C3" stop-opacity="0"/>' +
    '<stop offset=".78" stop-color="#FEF9C3" stop-opacity=".2"/><stop offset="1" stop-color="#FEF9C3" stop-opacity=".48"/></linearGradient>' +
    '<linearGradient id="' +
    g +
    'r" gradientUnits="userSpaceOnUse" x1="3.8" y1="3.4" x2="20.2" y2="19.4">' +
    '<stop offset="0" stop-color="#FFFCEF"/><stop offset=".18" stop-color="#FEF3B0"/><stop offset=".44" stop-color="#F7C93F"/>' +
    '<stop offset=".7" stop-color="#D97706"/><stop offset=".88" stop-color="#F3B92B"/><stop offset="1" stop-color="#B45309"/></linearGradient>' +
    '<linearGradient id="' +
    g +
    's" x1="0" y1="0" x2="1" y2="0">' +
    '<stop offset="0" stop-color="#FFFFFF" stop-opacity="0"/><stop offset=".36" stop-color="#FFFDF0" stop-opacity=".34"/>' +
    '<stop offset=".64" stop-color="#FFFDF0" stop-opacity=".26"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/></linearGradient>' +
    '<linearGradient id="' +
    g +
    'h" gradientUnits="userSpaceOnUse" x1="6" y1="3.2" x2="8.6" y2="9.6">' +
    '<stop offset="0" stop-color="#FFFFFF" stop-opacity=".62"/><stop offset=".55" stop-color="#FFFDF2" stop-opacity=".3"/>' +
    '<stop offset="1" stop-color="#FFFDF2" stop-opacity="0"/></linearGradient>' +
    '<linearGradient id="' +
    g +
    'm" gradientUnits="userSpaceOnUse" x1="8.9" y1="7.3" x2="15.1" y2="14.7">' +
    '<stop offset="0" stop-color="#FFFEF8"/><stop offset=".3" stop-color="#FEF3B0"/>' +
    '<stop offset=".64" stop-color="#F6C63F"/><stop offset="1" stop-color="#E09A12"/></linearGradient>' +
    '<linearGradient id="' +
    g +
    'k" gradientUnits="userSpaceOnUse" x1="8.9" y1="7.3" x2="15.7" y2="15.1">' +
    '<stop offset="0" stop-color="#FFFBEA"/><stop offset=".3" stop-color="#E7AE2C"/>' +
    '<stop offset=".62" stop-color="#B96A0D"/><stop offset="1" stop-color="#8A3D0B"/></linearGradient>' +
    '<clipPath id="' +
    g +
    'c"><circle cx="12" cy="11.2" r="9.3"/></clipPath>' +
    '</defs>' +
    '<circle cx="12" cy="12.35" r="9.3" fill="url(#' +
    g +
    'e)" stroke="#92400E" stroke-width=".45"/>' +
    '<circle cx="12" cy="11.2" r="9.3" fill="url(#' +
    g +
    'b)" stroke="#A85C0C" stroke-width=".5"/>' +
    '<g clip-path="url(#' +
    g +
    'c)">' +
    '<circle cx="12" cy="11.2" r="7.9" fill="url(#' +
    g +
    'f)"/>' +
    '<rect x="6.6" y="-8" width="7.2" height="38" transform="rotate(32 12 11.2)" fill="url(#' +
    g +
    's)"/>' +
    '<path d="M3.05 9.3 A9.15 9.15 0 0 1 9.17 2.5 L9.48 3.45 A8.15 8.15 0 0 0 4.03 9.5 Z" fill="url(#' +
    g +
    'h)"/>' +
    '</g>' +
    '<circle cx="12" cy="11.2" r="7.9" fill="none" stroke="url(#' +
    g +
    'v)" stroke-width=".78"/>' +
    '<circle cx="12" cy="11.2" r="8.78" fill="none" stroke="url(#' +
    g +
    'r)" stroke-width=".82"/>' +
    '<path d="' +
    STAR +
    '" fill="url(#' +
    g +
    'm)" stroke="url(#' +
    g +
    'k)" stroke-width=".36" stroke-linejoin="round"/>' +
    '</svg>'
  );
}
/* ---------------- 상태 ---------------- */
var S = {
  screen: 'home',
  tab: 'home',
  line: 0,
  mode: 'v',
  q: [],
  qi: 0,
  hint: 0,
  typed: '',
  fb: null,
  alt: false,
  showInfo: false,
  picked: [],
  gramFb: null,
  repeat: false,
  bonus: false,
  cursor: { v: 0, g: 0 },
  setNo: 1,
  run: { ok: 0, no: 0, gems: 0, pts: 0 },
  resultType: 'v',
  sheet: '',
  noteTab: 'vocab',
  noteOpen: '',
  delAsk: '',
  shopTab: 'char',
  cat: 'animal',
  preview: null,
  previewStack: [],
  ownedOnly: false,
  selItem: '',
  buyId: '',
  buyKind: '',
  themeId: '',
  themeMode: '',
  ob: null,
  dict: '',
  combo: 0,
  packV: 'all',
  packG: 'all',
  chType: 'v',
  lg: null,
  lgErr: '',
  lgBusy: false,
  lgTab: 'friends',
  lgPts: 0,
  nickEdit: false,
  nickInput: '',
  friendInput: '',
  exprId: '',
  exprStage: 'lesson',
  exprQi: 0,
  exprFb: null,
  exprTyped: '',
  exprPicked: [],
  exprReward: null,
  chMode: null,
  chStart: 0,
  chRes: null,
  chTarget: '',
};

function dset(el, name) {
  return el && el.getAttribute ? el.getAttribute('data-' + name) || '' : '';
}
function norm(s) {
  return String(s == null ? '' : s)
    .toLowerCase()
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[.,!?;:"“”()]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}
function wordKey(w) {
  return String(w)
    .toLowerCase()
    .replace(/[^a-z]/g, '');
}
function qWord(q) {
  if (q.entryWord) return q.entryWord;
  return q.type === 'choice' ? q.target : q.answer;
}

function bumpOk() {
  var k = 'vl.dc.' + todayStr() + '.o';
  LS.set(k, num(LS.get(k), 0) + 1);
}
function scrollFB() {
  try {
    var el = document.getElementById('fb');
    if (el && el.scrollIntoView) el.scrollIntoView({ block: 'start' });
  } catch (e) {}
}
function scrollTop() {
  try {
    window.scrollTo(0, 0);
  } catch (e) {}
}
function curQ() {
  return questionForItem(S.q[S.qi]);
}
function questionForItem(item) {
  if (!item) return null;
  const q = findQ(item.type, item.id);
  if (!q) return null;
  const variant = item.rev ? variantAt(q, item.rev) : null;
  let question = variant || q;
  // V2.2 saved tile indices for a different model at this one position.
  // Only an old queue lacks a format. New reviews use the corrected progressive.
  if (q.id === 'g37' && item.rev === 1 && !item.format) {
    question = {
      ...variant,
      ko: '그녀는 지금 전화 통화 중이야.',
      tiles: ['she', 'is', 'on', 'in', 'the', 'phone', 'now'],
      answers: [['she', 'is', 'on', 'the', 'phone', 'now']],
      model: 'She is on the phone now.',
      explain: '통화 중인 상태는 on the phone으로 말해요. 통화하는 동작은 is talking on the phone이에요.',
    };
  }
  if (item.type === 'e') {
    const merged = variant || q.qs[item.part || 0] || q.qs[0];
    question = {
      ...(variant ? {} : q),
      ...merged,
      tag: q.title,
      level: q.level || q.day,
      explain: merged.explain || q.nuance,
      src: merged.situation || q.sit,
      mean: merged.mean || q.keys[0].m,
      alt: variant ? '' : q.ex,
      altKo: variant ? '' : q.exKo,
      pos: '표현',
    };
  }
  const current = applyPracticeFormat(q, question, item);
  if (item.type === 'v') current.entryWord = qWord(q);
  if (item.type === 'e') current.entryWord = current.format === 'blank' ? current.answer : q.keys[0].w;
  if (item.type === 'g') {
    current.mean = q.tag;
    current.pos = '문법';
  }
  return current;
}

/* 복습 변형: 원래 문항(0번) + reviews 배열. 변형이 답·힌트·보기를 모두
   덮어쓰므로 이전 상황의 정답이나 예문이 남지 않습니다. */
function reviewVariants(q) {
  if (!q) return [];
  if (!q._vlist) {
    const list = Array.isArray(q.reviews) ? q.reviews : q.review ? [q.review] : [];
    // 어휘는 정답 어휘를 빈칸으로 낼 수 있는 상황만 복습에 씁니다.
    q._vlist = list.filter((v) => v && typeof v === 'object' && vocabularyVariant(q, v));
  }
  return q._vlist;
}
function baseQuestion(q) {
  if (!q) return q;
  if (!q._vbase) {
    const base = { ...q };
    delete base.reviews;
    delete base.review;
    delete base._vbase;
    delete base._vlist;
    q._vbase = base;
  }
  return q._vbase;
}
function mergeVariant(base, variant) {
  const out = { ...base };
  for (const key of VARIANT_FIELDS) delete out[key];
  const merged = { ...out, ...variant, reviewContext: true };
  if (variant.dialog && !variant.en) {
    const reply = variant.dialog.find((line) => line.includes('{}'));
    merged.en = reply?.replace(/^[AB]:\s*/, '');
  }
  if (!merged.explain) merged.explain = variant.cmp?.find((row) => row.ok)?.d || base.nuance || base.mean;
  // 화면과 입력 방식이 kind를 직접 보지 않아도 되도록 표시를 남깁니다.
  if (variant.kind === 'say') merged.say = true;
  if (variant.kind === 'dialog') merged.dialog = variant.dialog || [];
  return merged;
}
function variantAt(q, index) {
  const base = { ...baseQuestion(q) };
  if (!index) return base;
  const variant = reviewVariants(q)[index - 1];
  return variant ? mergeVariant(base, variant) : base;
}
/* 문항을 처음 보여 줄 때 변형을 정해 두면, 이어하기와 새로고침에서도 같은 상황이 유지됩니다. */
function assignVariant(item) {
  if (!item || item.rev != null) return;
  const q = findQ(item.type, item.id);
  if (!q) return;
  const count = variantCount(q);
  if (count < 2) return;
  const type = item.type;
  if (S.chMode || S.kind === 'trial') return;
  item.rev = item.rep ? pickVariant(type, item.id, count) : noteOriginal(type, item.id);
  const state = variantState(type, item.id);
  item.format = choosePracticeFormat(q, item, state || {});
  if (!state) return;
  const formats = Array.isArray(state.formats) ? state.formats.slice(0, count) : [];
  formats[item.rev] = item.format;
  LS.set(variantKey(type, item.id), JSON.stringify({ ...state, format: item.format, formats }));
}

/* 주제 팩을 약점 진단(VCAT)에도 반영 */
(function () {
  try {
    if (typeof VCAT !== 'undefined' && typeof VPACK !== 'undefined') {
      for (var id in VPACK) if (!VCAT[id]) VCAT[id] = VPACK[id];
    }
    if (typeof VCAT_NAME !== 'undefined')
      Object.assign(VCAT_NAME, {
        adv: '고급 어휘',
        people: '사람과 관계',
        emotion: '감정과 마음',
        nuance: '헷갈리는 어휘',
      });
  } catch (e) {}
})();

/* ============================================================
   고도화: 오늘의 표현 · 주제 팩 · 실제 친구 리그 · 1:1 도전장
   ============================================================ */

/* ---------------- 주제 팩 ---------------- */
var PACKS = {
  v: [
    ['daily', '일상 회화'],
    ['biz', '직장·비즈니스'],
    ['travel', '여행·식당'],
    ['adv', '고급·시험 어휘'],
    ['people', '사람과 관계'],
    ['emotion', '감정과 마음'],
    ['nuance', '헷갈리는 어휘'],
  ],
  g: [
    ['tense', '시제·조동사'],
    ['prep', '전치사·접속사'],
    ['order', '어순·관계사'],
    ['mistake', '한국인 단골 실수'],
  ],
};
var PACK_LABEL = {
  daily: '일상 회화',
  biz: '직장·비즈니스',
  travel: '여행·식당',
  adv: '고급·시험 어휘',
  people: '사람과 관계',
  emotion: '감정과 마음',
  nuance: '헷갈리는 어휘',
  tense: '시제·조동사',
  prep: '전치사·접속사',
  order: '어순·관계사',
  mistake: '한국인 단골 실수',
};
function qPack(type, q) {
  if (!q) return '';
  var m =
    type === 'v'
      ? typeof VPACK !== 'undefined'
        ? VPACK
        : null
      : typeof GPACK !== 'undefined'
        ? GPACK
        : null;
  if (m && m[q.id]) return m[q.id];
  if (q.pack) return q.pack;
  return type === 'v' ? 'daily' : 'tense';
}
function packOf(type) {
  var p = type === 'v' ? S.packV : S.packG;
  if (!p) p = LS.get('vl.pack.' + type) || 'all';
  return p;
}
function setPack(type, pk) {
  if (type === 'v') S.packV = pk;
  else S.packG = pk;
  LS.set('vl.pack.' + type, pk);
  render();
}
function packListOf(type, pk) {
  var list = type === 'v' ? VOCAB : GRAMMAR,
    out = [],
    i;
  for (i = 0; i < list.length; i++) if (pk === 'all' || qPack(type, list[i]) === pk) out.push(list[i]);
  return out;
}
function packStats(type, pk) {
  var arr = packListOf(type, pk),
    solved = 0,
    i;
  for (i = 0; i < arr.length; i++) if (LS.get(doneKey(type, arr[i].id))) solved++;
  return { n: arr.length, solved: solved };
}
function packChips(type) {
  var cur = packOf(type),
    pk = PACKS[type],
    s = '<div class="packs" role="tablist">';
  var all = packStats(type, 'all');
  s +=
    '<button class="pk' +
    (cur === 'all' ? ' on' : '') +
    '" onclick="setPack(\'' +
    type +
    "','all')\">전체<b>" +
    all.n +
    '</b></button>';
  for (var i = 0; i < pk.length; i++) {
    var st = packStats(type, pk[i][0]);
    s +=
      '<button class="pk' +
      (cur === pk[i][0] ? ' on' : '') +
      '" onclick="setPack(\'' +
      type +
      "','" +
      pk[i][0] +
      '\')">' +
      esc(pk[i][1]) +
      '<b>' +
      st.n +
      '</b></button>';
  }
  return s + '</div>';
}
