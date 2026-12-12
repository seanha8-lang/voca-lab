var SPK_STOP = {
  a: 1,
  an: 1,
  the: 1,
  to: 1,
  is: 1,
  it: 1,
  its: 1,
  my: 1,
  me: 1,
  you: 1,
  your: 1,
  and: 1,
  of: 1,
  in: 1,
  on: 1,
  for: 1,
  that: 1,
  this: 1,
  be: 1,
  am: 1,
  are: 1,
  was: 1,
  were: 1,
  have: 1,
  has: 1,
  had: 1,
  do: 1,
  does: 1,
  did: 1,
  so: 1,
  just: 1,
  really: 1,
  very: 1,
  at: 1,
  with: 1,
  as: 1,
  but: 1,
  up: 1,
  out: 1,
  there: 1,
  im: 1,
  ive: 1,
  id: 1,
  ill: 1,
  dont: 1,
  could: 1,
  can: 1,
  would: 1,
  will: 1,
  get: 0,
};

var _spkRec = null;

function spkSR() {
  try {
    return window.SpeechRecognition || window.webkitSpeechRecognition || null;
  } catch (e) {
    return null;
  }
}
function spkSeen() {
  try {
    var a = JSON.parse(LS.get('vl.spk.ids') || '[]');
    return a && a.length ? a : [];
  } catch (e) {
    return [];
  }
}
function spkMarkSeen(id) {
  var a = spkSeen();
  if (a.indexOf(id) < 0) a.push(id);
  if (a.length > 400) a = a.slice(a.length - 400);
  LS.set('vl.spk.ids', JSON.stringify(a));
}
function linkedSpeaking() {
  const ids = readJSON('vl.lastWords', []);
  if (!Array.isArray(ids)) return [];
  const links = ids.flatMap((id) => BY_ID[id]?.speakingIds || []);
  return [...new Set(links)].map((id) => SPEECH_BY_ID[id]).filter(Boolean);
}
function spkItems(topic) {
  const seen = spkSeen();
  if (topic === 'linked' && linkedSpeaking().length) {
    return linkedSpeaking()
      .sort((a, b) => Number(seen.includes(a.id)) - Number(seen.includes(b.id)))
      .slice(0, 3);
  }
  const group = SPEECH_TOPICS[topic];
  const all = group ? group.ids.map((n) => SPEECH_BY_ID['s' + String(n).padStart(2, '0')]) : SPEAK;
  const offset = Number(todayStr().replaceAll('-', '')) % all.length;
  const rotated = all.slice(offset).concat(all.slice(0, offset));
  return rotated.sort((a, b) => Number(seen.includes(a.id)) - Number(seen.includes(b.id))).slice(0, 3);
}
function spkFeatured() {
  return spkItems()[0];
}
function startSpeak(topic) {
  const items = spkItems(topic);
  const label =
    topic === 'linked' && linkedSpeaking().length
      ? '배운 표현 말하기'
      : SPEECH_TOPICS[topic]?.name || '일반 말하기 연습';
  S.spk = {
    items,
    label,
    i: 0,
    phase: 'ask',
    left: 7,
    token: 1,
    trans: '',
    finals: '',
    grade: null,
    micErr: '',
    restarts: 0,
    timer: null,
  };
  Analytics.track('speaking_started', { total: items.length });
  S.screen = 'speak';
  S.sheet = '';
  render();
  scrollTop();
}
function assessSpeech(score) {
  const st = S.spk;
  if (!st || st.phase !== 'reveal') return;
  const item = st.items[st.i];
  LS.set('vl.spk.self.' + item.id, JSON.stringify({ day: todayStr(), score }));
  st.rating = score;
  render();
}
function spkExit() {
  clearInterval(S.spk?.timer);
  spkRecAbort();
  S.spk = null;
  goHome();
}

function spkRecAbort() {
  try {
    if (_spkRec) {
      _spkRec.onresult = null;
      _spkRec.onerror = null;
      _spkRec.onend = null;
      _spkRec.abort();
    }
  } catch (e) {}
  _spkRec = null;
}
function spkBegin() {
  var st = S.spk;
  if (!st) return;
  spkRecAbort();
  st.rating = null;
  st.phase = 'listen';
  st.left = 7;
  st.trans = '';
  st.finals = '';
  st.grade = null;
  st.micErr = '';
  st.micDenied = false;
  st.restarts = 0;
  st.heard = true;
  st.token = (st.token || 0) + 1;
  var token = st.token;
  render();
  scrollTop();
  spkStartRec(token);
  var started = Date.now(),
    lastLeft = 7;
  if (st.timer) {
    try {
      clearInterval(st.timer);
    } catch (e) {}
  }
  st.timer = setInterval(function () {
    var cur = S.spk;
    if (!cur || cur.token !== token || cur.phase !== 'listen') {
      try {
        clearInterval(st.timer);
      } catch (e) {}
      return;
    }
    var left = Math.max(0, 7 - Math.floor((Date.now() - started) / 1000));
    if (left === lastLeft) return;
    lastLeft = left;
    cur.left = left;
    var c = document.getElementById('spkCount');
    if (c) {
      c.textContent = left;
      c.classList.remove('pop');
      void c.offsetWidth;
      c.classList.add('pop');
    }
    if (left > 0) {
      sfxTick(left <= 3);
      if (!cur.trans) {
        var lv = document.getElementById('spkLive');
        if (lv && !cur.micErr && spkSR()) lv.textContent = '듣고 있어요…';
      }
    } else {
      spkStop();
    }
  }, 120);
}
function spkStartRec(token) {
  var SR = spkSR();
  if (!SR) return;
  var rec;
  try {
    rec = new SR();
  } catch (e) {
    return;
  }
  rec.lang = 'en-US';
  rec.interimResults = true;
  rec.continuous = true;
  rec.maxAlternatives = 1;
  rec.onresult = function (ev) {
    var st = S.spk;
    if (!st || st.token !== token) return;
    var txt = '',
      fin = '',
      i;
    for (i = 0; i < ev.results.length; i++) {
      var r = ev.results[i];
      if (r.isFinal) fin += r[0].transcript + ' ';
      else txt += r[0].transcript + ' ';
    }
    if (fin) st.finals = ((st.finals || '') + ' ' + fin).replace(/\s+/g, ' ').trim();
    st.trans = ((st.finals || '') + ' ' + txt).replace(/\s+/g, ' ').trim();
    var el = document.getElementById('spkLive');
    if (el) {
      if (st.trans) {
        el.textContent = st.trans;
        el.className = 'sptrans live';
      } else {
        el.textContent = '듣고 있어요…';
        el.className = 'sptrans live';
      }
    }
  };
  rec.onerror = function (ev) {
    var st = S.spk;
    if (!st || st.token !== token) return;
    var code = ev && ev.error ? ev.error : 'error';
    if (code === 'no-speech' || code === 'aborted') return;
    st.micErr = code;
    if (code === 'not-allowed' || code === 'service-not-allowed' || code === 'audio-capture')
      st.micDenied = true;
    var el = document.getElementById('spkLive');
    if (el && !st.trans) {
      el.textContent = '마이크를 쓸 수 없어요. 소리 내어 말해 보세요.';
      el.className = 'sptrans';
    }
  };
  rec.onend = function () {
    var st = S.spk;
    if (!st || st.token !== token || st.phase !== 'listen') return;
    if (st.micDenied) return;
    if (st.left > 0 && (st.restarts || 0) < 4) {
      st.restarts = (st.restarts || 0) + 1;
      setTimeout(function () {
        var s2 = S.spk;
        if (s2 && s2.token === token && s2.phase === 'listen' && !s2.micDenied) spkStartRec(token);
      }, 120);
    }
  };
  _spkRec = rec;
  try {
    rec.start();
  } catch (e) {}
}
function spkStop() {
  var st = S.spk;
  if (!st || st.phase !== 'listen') return;
  if (st.timer) {
    try {
      clearInterval(st.timer);
    } catch (e) {}
  }
  st.timer = null;
  st.token = (st.token || 0) + 1;
  spkRecAbort();
  st.phase = 'reveal';
  st.grade = st.trans ? spkGrade(st.trans, st.items[st.i]) : null;
  render();
  scrollTop();
  if (st.grade) {
    if (st.grade.lvl >= 2) sfxCorrect();
    else if (st.grade.lvl === 1) sfxTick(true);
    else sfxWrong();
  }
  var it = st.items[st.i];
  setTimeout(function () {
    if (S.spk === st && st.phase === 'reveal' && st.items[st.i] === it && autoSpeak()) speak(it.native);
  }, 380);
}
function spkRevealNow() {
  var st = S.spk;
  if (!st) return;
  if (st.phase === 'listen') {
    if (st.timer) {
      try {
        clearInterval(st.timer);
      } catch (e) {}
    }
    st.timer = null;
    st.token = (st.token || 0) + 1;
    spkRecAbort();
  }
  st.phase = 'reveal';
  st.grade = null;
  render();
  scrollTop();
  var it = st.items[st.i];
  setTimeout(function () {
    if (S.spk === st && st.phase === 'reveal' && st.items[st.i] === it && autoSpeak()) speak(it.native);
  }, 300);
}
function spkAgain() {
  var st = S.spk;
  if (!st) return;
  st.trans = '';
  st.finals = '';
  st.grade = null;
  st.micErr = '';
  spkBegin();
}
function spkNextItem() {
  var st = S.spk;
  if (!st || st.phase !== 'reveal') return;
  var it = st.items[st.i];
  if (it) spkMarkSeen(it.id);
  if (st.i + 1 < st.items.length) {
    st.i++;
    st.rating = null;
    st.heard = false;
    st.phase = 'ask';
    st.left = 7;
    st.trans = '';
    st.finals = '';
    st.grade = null;
    st.micErr = '';
    render();
    scrollTop();
  } else {
    spkFinish();
  }
}
function spkFinish() {
  if (!S.spk || S.spk.phase !== 'reveal' || S.spk.i + 1 !== S.spk.items.length) return;
  const before = activeOn(todayStr());
  bump('s', todayStr());
  Analytics.active(before);
  Analytics.track('speaking_completed', { total: S.spk.items.length });
  var first = LS.get('vl.spk.reward') !== todayStr();
  if (first) {
    addGems(5);
    LS.set('vl.spk.reward', todayStr());
  }
  S.spk = null;
  S.screen = 'home';
  S.tab = 'home';
  S.sheet = '';
  sfxComplete();
  render();
  scrollTop();
  toast(first ? '7초 말하기 완료! 골드 코인 +5 받았어요' : '7초 말하기 완료! 오늘은 보너스를 다 받았어요');
}
function spkTokens(s) {
  var a = norm(s).split(' '),
    out = [],
    i;
  for (i = 0; i < a.length; i++) if (a[i]) out.push(a[i]);
  return out;
}
function spkStem(w) {
  w = String(w == null ? '' : w)
    .toLowerCase()
    .replace(/[^a-z']/g, '');
  if (!w) return '';
  if (w.length > 4 && /ies$/.test(w)) return w.slice(0, -3) + 'y';
  if (w.length > 4 && /(ing|ed)$/.test(w)) return w.slice(0, -2);
  if (w.length > 4 && /es$/.test(w)) return w.slice(0, -2);
  if (w.length > 3 && /s$/.test(w)) return w.slice(0, -1);
  return w;
}
function spkPctOf(trans, sentence) {
  var tset = {},
    tw = spkTokens(trans),
    aw = spkTokens(sentence),
    i,
    hit = 0,
    content = 0;
  for (i = 0; i < tw.length; i++) tset[spkStem(tw[i])] = 1;
  for (i = 0; i < aw.length; i++) {
    var raw = String(aw[i])
      .toLowerCase()
      .replace(/[^a-z']/g, '');
    var st = spkStem(aw[i]);
    if (st.length <= 1 || SPK_STOP[st] || SPK_STOP[raw]) continue;
    content++;
    if (tset[st]) hit++;
  }
  return content ? Math.round((hit / content) * 100) : 0;
}
function spkGrade(trans, it) {
  var tw = spkTokens(trans),
    tset = {},
    i,
    j;
  for (i = 0; i < tw.length; i++) tset[spkStem(tw[i])] = 1;
  var answers = [it.native].concat(it.alts || []);
  var best = null,
    natHits = [],
    natMiss = [],
    natPct = 0;
  for (i = 0; i < answers.length; i++) {
    var aw = spkTokens(answers[i]);
    var hit = 0,
      content = 0,
      hits = [],
      miss = [];
    for (j = 0; j < aw.length; j++) {
      var raw = String(aw[j])
        .toLowerCase()
        .replace(/[^a-z']/g, '');
      var st = spkStem(aw[j]);
      if (st.length <= 1 || SPK_STOP[st] || SPK_STOP[raw]) continue;
      content++;
      if (tset[st]) {
        hit++;
        if (hits.indexOf(aw[j]) < 0) hits.push(aw[j]);
      } else if (miss.indexOf(aw[j]) < 0) {
        miss.push(aw[j]);
      }
    }
    var pct = content ? hit / content : 0;
    if (i === 0) {
      natHits = hits.slice();
      natMiss = miss.slice();
      natPct = pct;
    }
    if (!best || pct > best.pct) best = { pct: pct, hits: hits, miss: miss, ans: answers[i] };
  }
  if (!best) best = { pct: 0, hits: [], miss: [], ans: it.native };
  var kHit = [],
    kMiss = [],
    keys = it.keys || [];
  for (i = 0; i < keys.length; i++) {
    var kw = spkTokens(keys[i][0]);
    var okk = true;
    for (j = 0; j < kw.length; j++) if (!tset[spkStem(kw[j])]) okk = false;
    if (okk) kHit.push(keys[i][0]);
    else kMiss.push(keys[i][0]);
  }
  var kAll = keys.length ? kHit.length === keys.length : false;
  var lvl;
  if (best.pct >= 0.85 || (kAll && best.pct >= 0.7)) lvl = 3;
  else if (kAll || best.pct >= 0.6) lvl = 2;
  else if (best.pct >= 0.35 || kHit.length) lvl = 1;
  else lvl = 0;
  var useBest = lvl === 3;
  return {
    pct: Math.round((useBest ? best.pct : natPct) * 100),
    hits: (useBest ? best.hits : natHits).slice(0, 6),
    miss: (useBest ? [] : natMiss).slice(0, 6),
    kHit: kHit,
    kMiss: kMiss,
    lvl: lvl,
    ans: best.ans,
    litPct: it.lit ? spkPctOf(trans, it.lit) : 0,
  };
}
function spkRevealHTML(it, st) {
  var g = st.grade,
    h = '';
  h += '<div class="kicker">원어민은 이렇게 말해요</div>';
  h += '<div class="spkmodel">' + tapWords(it.native) + '<small>' + esc(it.ko) + '</small></div>';
  h +=
    '<div class="spkrow2"><button class="spk lg" data-text="' +
    esc(it.native) +
    '" onclick="speakText(this)" aria-label="원어민 발음 듣기">' +
    ic('speaker', 20) +
    '</button></div>';
  if (g) {
    var lvTxt = [
      '원어민 표현으로 바꿔 볼까요',
      '핵심 단어는 말했어요',
      '핵심은 다 말했어요',
      '모범 답안과 단어가 잘 맞아요',
    ][g.lvl];
    var kTot = g.kHit.length + g.kMiss.length;
    h +=
      '<div class="spkgrade">' +
      '<div class="spkgres l' +
      g.lvl +
      '">' +
      (g.lvl >= 2 ? '✓ ' : '') +
      lvTxt +
      '<small>' +
      (kTot ? '핵심 ' + g.kHit.length + '/' + kTot + ' · ' : '') +
      '단어 일치 ' +
      g.pct +
      '%</small></div>';
    var chips = '',
      i;
    for (i = 0; i < g.hits.length; i++) chips += '<span class="ok">✓ ' + esc(g.hits[i]) + '</span>';
    for (i = 0; i < g.miss.length; i++) chips += '<span class="no">' + esc(g.miss[i]) + '</span>';
    if (chips) h += '<div class="spkchips">' + chips + '</div>';
    if (g.lvl < 3 && g.litPct >= 60)
      h += '<div class="spklitnote">직역에 가까워요. 위 원어민 문장으로 바꿔 말해 보세요.</div>';
    h += '<div class="sptrans"><em>내가 말한 문장</em><br>' + esc(st.trans) + '</div>';
    h += '</div>';
  } else {
    var noTxt, noSub;
    if (st.micErr) {
      noTxt = '마이크를 쓸 수 없어요';
      noSub = '마이크 권한을 허용하거나, 위 원어민 문장을 소리 내어 따라 해 보세요.';
    } else if (!spkSR()) {
      noTxt = '이 브라우저는 음성 인식을 지원하지 않아요';
      noSub = '모범 답안과 비교해 직접 평가해 보세요.';
    } else if (st.heard) {
      noTxt = '말소리를 인식하지 못했어요';
      noSub = '다음엔 조금 크게, 또박또박 말해 보세요.';
    } else {
      noTxt = '모범 답안을 확인했어요';
      noSub = '말한 문장과 비교해 보세요.';
    }
    h += '<div class="sptrans"><em>' + noTxt + '</em><br>' + noSub + '</div>';
  }
  h += '<div class="spknuance"><b>표현 팁</b>' + esc(it.nuance) + '</div>';
  h += '<div class="self-grade"><b>어떻게 말했나요?</b>';
  ['다시 연습', '조금 막혔어요', '잘 말했어요'].forEach((label, i) => {
    h +=
      '<button aria-pressed="' +
      (st.rating === i) +
      '" onclick="assessSpeech(' +
      i +
      ')">' +
      label +
      '</button>';
  });
  h += '</div>';
  return h;
}
function viewSpeak() {
  var st = S.spk;
  if (!st || !st.items || !st.items.length) return viewHome();
  var it = st.items[st.i];
  var total = st.items.length;
  var pct = Math.round(((st.i + (st.phase === 'reveal' ? 1 : 0)) / total) * 100);
  var tail = st.i + 1 >= total;
  var h = '<div class="qbg"><div class="wrap nonav">';
  h +=
    '<div class="qtop">' +
    '<button class="iconbtn" onclick="spkExit()" aria-label="나가기">' +
    ic('back', 20) +
    '</button>' +
    '<div class="qprog">' +
    ic('mic', 17) +
    '<div class="qbar"><i style="width:' +
    Math.max(5, pct) +
    '%"></i></div>' +
    '<span class="qcount num">' +
    (st.i + 1) +
    '/' +
    total +
    '</span></div>' +
    '<span style="width:36px;flex:none"></span>' +
    '</div>';
  h += '<b class="speech-label">' + esc(st.label) + '</b>';
  h += '<div class="spkstage">';
  if (st.phase === 'reveal') {
    h += spkRevealHTML(it, st);
  } else if (st.phase === 'listen') {
    h +=
      '<div class="kicker">7초 동안 영어로 말해 보세요</div>' +
      '<div class="ko"><span class="krflag">한국어</span>' +
      esc(it.ko) +
      '</div>' +
      (it.lit ? '<div class="spklit"><b>다른 표현</b> ' + esc(it.lit) + '</div>' : '') +
      '<div class="spkcount" id="spkCount">7</div>' +
      '<div class="spkbar run"><i></i></div>' +
      '<div class="sptrans live" id="spkLive" aria-live="polite">' +
      (st.trans
        ? esc(st.trans)
        : st.micErr || !spkSR()
          ? '마이크를 쓸 수 없어요. 소리 내어 말해 보세요.'
          : '듣고 있어요…') +
      '</div>' +
      '<div class="hintline">' +
      (spkSR()
        ? '다 말했으면 아래 버튼 · 7초 후 답안 확인'
        : '이 브라우저는 자동 인식이 안 돼요. 소리 내어 말해 보세요') +
      '</div>';
  } else {
    h +=
      '<div class="kicker">이 상황, 영어로 말해 보세요</div>' +
      '<div class="situ">' +
      esc(it.sit) +
      '</div>' +
      '<div class="ko"><span class="krflag">한국어</span>' +
      esc(it.ko) +
      '</div>' +
      (it.lit ? '<div class="spklit"><b>다른 표현</b> ' + esc(it.lit) + '</div>' : '') +
      '<div class="spkbar idle"><i></i></div>' +
      '<div class="hintline">7초 안에 원어민처럼 바꿔 말해 보세요</div>' +
      '<div class="spknote">마이크로 인식한 단어를 비교하거나 스스로 평가할 수 있어요.</div>';
  }
  h += '</div>';

  if (st.phase === 'ask') {
    h +=
      '<button class="micbtn" onclick="spkBegin()"><span style="font-size:20px;line-height:1">🎙️</span> 눌러서 말하기</button>' +
      '<button class="tile soft" style="margin-top:9px;width:100%" onclick="spkRevealNow()">' +
      ic('book', 20) +
      '모범 답안 확인</button>';
  } else if (st.phase === 'listen') {
    h +=
      '<button class="tile soft" style="width:100%" onclick="spkStop()">' +
      ic('check', 20) +
      '말 끝났어요 · 답안 확인</button>';
  } else {
    h +=
      '<div class="tilebar two">' +
      '<button class="tile soft" onclick="spkAgain()">' +
      ic('refresh', 20) +
      '한 번 더 말하기</button>' +
      '<button class="tile" onclick="spkNextItem()">' +
      ic('play', 20) +
      (tail ? '완료하기' + (LS.get('vl.spk.reward') !== todayStr() ? ' +5' : '') : '다음 표현') +
      '</button>' +
      '</div>';
  }
  h += '</div></div>';
  return h;
}
