/* ---------------- 단어 사전 ---------------- */
function dictTip() {
  if (LS.get('vl.flag.dicttip')) return;
  LS.set('vl.flag.dicttip', '1');
  toast('영어 단어를 누르면 단어 사전이 열려요');
}
function dictKey(w) {
  var s = String(w == null ? '' : w)
    .toLowerCase()
    .replace(/[\u2018\u2019]/g, "'");
  s = s.replace(/^[^a-z]+/, '').replace(/[^a-z'\-]+$/, '');
  return s;
}
function dictOf(w) {
  var k = dictKey(w);
  if (!k) return null;
  var e = DICT[k];
  if (e) return { e: e, k: k, head: e.h, inf: '' };
  var f = LEMMA[k];
  if (f && DICT[f[0]]) return { e: DICT[f[0]], k: f[0], head: DICT[f[0]].h, inf: f[1] };
  return null;
}
function tapWord(ev, el) {
  try {
    if (ev && ev.stopPropagation) ev.stopPropagation();
  } catch (e) {}
  var w = dset(el, 'w');
  if (!w) return;
  try {
    var tt = document.getElementById('toast');
    if (tt) tt.className = 'toast';
  } catch (e) {}
  if (S.dict === w) {
    speak(w);
    return;
  }
  var sy = 0;
  try {
    sy = window.scrollY || window.pageYOffset || 0;
  } catch (e) {}
  S.dict = w;
  render();
  try {
    window.scrollTo(0, sy);
  } catch (e) {}
  try {
    var sh = document.querySelector('.dictsheet');
    if (sh) sh.scrollTop = 0;
  } catch (e) {}
}
function tapKey(ev, el) {
  try {
    if (ev.key === 'Enter' || ev.key === ' ') {
      ev.preventDefault();
      tapWord(ev, el);
    }
  } catch (e) {}
}
function speakAny(w) {
  if (audioSrcOf(w)) return speak(w);
  var r = dictOf(w);
  if (r) return speak(r.head);
  return speak(w);
}
function closeDict() {
  var sy = 0;
  try {
    sy = window.scrollY || window.pageYOffset || 0;
  } catch (e) {}
  S.dict = '';
  render();
  try {
    window.scrollTo(0, sy);
  } catch (e) {}
}
function dictSpeak(el) {
  var r = dictOf(S.dict);
  speak(r ? r.head : S.dict, el);
}
function dictSaved(w) {
  var r = dictOf(w);
  if (!r) return false;
  return !!LS.get('vl.vocab.' + wordKey(r.head));
}
function dictSave() {
  var r = dictOf(S.dict);
  if (!r) {
    toast('사전에 없는 단어라 저장할 수 없어요');
    return;
  }
  var key = 'vl.vocab.' + wordKey(r.head);
  if (LS.get(key)) {
    toast('이미 단어장에 있어요');
    return;
  }
  LS.set(
    key,
    JSON.stringify({
      w: r.head,
      ipa: String(r.e.i).replace(/\//g, ''),
      pos: r.e.p,
      mean: r.e.k,
      ex: '',
      exKo: '',
      level: '-',
      at: Date.now(),
    })
  );
  toast('단어장에 저장했어요');
  render();
}
function dictHTML() {
  if (!S.dict) return '';
  var r = dictOf(S.dict);
  var head = r ? r.head : S.dict;
  var saved = !!dictSaved(S.dict);
  var inner;
  if (r) {
    inner =
      '<div class="dict-head"><div class="dh">' +
      '<div class="dict-w">' +
      esc(head) +
      '</div>' +
      '<div class="dict-ipa">' +
      esc(r.e.i) +
      '</div>' +
      (r.inf
        ? '<div class="dict-form">' + esc(S.dict) + ' → <b>' + esc(head) + '</b> · ' + esc(r.inf) + '</div>'
        : '') +
      '</div></div>' +
      '<div class="dict-body">' +
      '<span class="dict-pos">' +
      esc(r.e.p) +
      '</span>' +
      '<div style="height:8px"></div>' +
      '<div class="dict-kicker">뜻</div>' +
      '<div class="dict-mean">' +
      esc(r.e.k) +
      '</div>' +
      '<div class="dict-def">' +
      esc(r.e.d) +
      '</div>' +
      '</div>';
  } else {
    inner =
      '<div class="dict-head"><div class="dh">' +
      '<div class="dict-w">' +
      esc(S.dict) +
      '</div>' +
      '</div></div>' +
      '<div class="dict-body"><div class="dict-def" style="border-top:0;padding-top:0;margin-top:2px">' +
      '이 단어는 아직 사전에 없어요. 발음만 들려드릴게요.</div></div>';
  }
  return (
    '<div class="sheet-bg dict-bg" onclick="closeDict()">' +
    '<div class="sheet dictsheet" role="dialog" aria-label="단어 사전" onclick="event.stopPropagation()">' +
    '<div class="dictgrab"></div>' +
    inner +
    '<div class="dict-actions">' +
    '<button class="spkbtn" data-text="' +
    esc(head) +
    '" onclick="dictSpeak(this)"' +
    (r ? '' : ' style="grid-column:1 / -1"') +
    '>' +
    ic('speaker', 17) +
    '발음 듣기</button>' +
    (r
      ? '<button class="savebtn' +
        (saved ? ' on' : '') +
        '" onclick="dictSave()">' +
        ic('book', 17) +
        (saved ? '단어장에 있음' : '단어장에 저장') +
        '</button>'
      : '') +
    '</div>' +
    '<button class="dict-close" onclick="closeDict()">닫기</button>' +
    '</div></div>'
  );
}

/* ---------------- 시트 · 모달 ---------------- */
function askBuy(kind, id) {
  S.buyKind = kind;
  S.buyId = id;
  S.sheet = 'buy';
  render();
}

function sheetHTML() {
  if (!S.sheet) return '';
  if (S.sheet === 'pwa') {
    var shareSvg =
      '<span class="pwa-share" aria-label="Safari 공유 아이콘"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><path d="m8 7 4-4 4 4"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></svg></span>';
    return (
      '<div class="sheet-bg" onclick="closeSheetBg()"><div class="sheet" onclick="event.stopPropagation()">' +
      '<div style="display:flex;align-items:center;gap:10px;margin-bottom:6px">' +
      '<img class="pwa-ico" src="icon-192.png" alt="보카 랩 아이콘">' +
      '<div><h3 style="margin:0">홈 화면에 앱으로 추가하기</h3><p class="hint" style="margin:2px 0 0">30초면 바탕화면에 보카 랩 아이콘이 생겨요</p></div>' +
      '</div>' +
      '<div class="pwa-steps">' +
      '<div class="pwa-step"><span class="pwa-num">1</span><div><span class="pwa-step-t">카카오톡에서 열었다면 먼저!</span><p>오른쪽 아래에 있는 <b>공유 버튼</b> ' +
      shareSvg +
      ' 을 누르고 <b>Safari</b>나 <b>Chrome</b>으로 옮기기</p></div></div>' +
      '<div class="pwa-step"><span class="pwa-num">2</span><div><span class="pwa-step-t">아이폰 (Safari)</span><p>화면 아래 가운데 <b>공유 버튼</b> ' +
      shareSvg +
      ' → <b>홈 화면에 추가</b> → 오른쪽 위 <b>추가</b></p></div></div>' +
      '<div class="pwa-step"><span class="pwa-num">3</span><div><span class="pwa-step-t">갤럭시 (Chrome · 삼성 인터넷)</span><p>오른쪽 위 <b>⋮ 메뉴</b> → <b>홈 화면에 추가</b> (또는 <b>앱 설치</b>) → <b>추가</b></p></div></div>' +
      '</div>' +
      '<button class="btn-main" style="margin-top:12px" onclick="closeSheet()">확인했어요</button>' +
      '</div></div>'
    );
  }
  if (S.sheet === 'user_prof' && S.profRow) {
    var pr = S.profRow;
    var pAv = mascotSVG(78, {
      animal: pr.avatar || 'animal_duck',
      body: 'body_natural',
      eyes: 'eyes_default',
      mouth: 'mouth_default',
    });
    var rec = profRecord(pr.nickname);
    var recTxt = rec.total
      ? '나와의 전적: ' + rec.w + '승 ' + rec.l + '패' + (rec.d ? ' ' + rec.d + '무' : '')
      : '아직 주고받은 대결이 없어요';
    if ((S.profStep || 1) === 1) {
      return (
        '<div class="sheet-bg" onclick="closeSheetBg()"><div class="sheet" onclick="event.stopPropagation()">' +
        '<div style="display:flex;align-items:center;gap:14px;margin-bottom:16px">' +
        '<div style="flex:none;line-height:0">' +
        pAv +
        '</div>' +
        '<div><h3 style="margin:0;font-size:18px">' +
        esc(pr.nickname || '친구') +
        '</h3>' +
        '<p class="hint" style="margin:3px 0 0">이번 주 <b>' +
        (S.profRank || '-') +
        '위</b> · <b class="num">' +
        (pr.points || 0) +
        '점</b></p>' +
        '<p class="hint" style="margin:2px 0 0;color:var(--purple);font-weight:700">' +
        esc(recTxt) +
        '</p>' +
        '</div>' +
        '</div>' +
        '<button class="btn-main" onclick="S.profStep=2;render()">⚔️ 대결하기</button>' +
        '<button class="btn-main ghost" style="margin-top:8px" onclick="closeSheet()">닫기</button>' +
        '</div></div>'
      );
    }
    var curT = S.chType || 'v';
    var curD = S.chDiff || 'easy';
    return (
      '<div class="sheet-bg" onclick="closeSheetBg()"><div class="sheet" onclick="event.stopPropagation()">' +
      '<h3 style="margin:0 0 4px">⚔️ ' +
      esc(pr.nickname || '친구') +
      '님과 1:1 대결</h3>' +
      '<p class="hint" style="margin:0 0 12px">문제 유형과 난이도를 고르면 5문제가 바로 시작돼요.</p>' +
      '<div class="chnew" style="margin-top:0"><span class="chlab">문제 유형</span>' +
      '<button class="chip' +
      (curT === 'v' ? ' on' : '') +
      '" onclick="chType(\'v\')">어휘 5문제</button>' +
      '<button class="chip' +
      (curT === 'g' ? ' on' : '') +
      '" onclick="chType(\'g\')">문법 5문제</button></div>' +
      '<div class="chnew" style="margin-top:6px"><span class="chlab">난이도</span>' +
      '<button class="chip' +
      (curD === 'easy' ? ' on' : '') +
      '" onclick="chDiff(\'easy\')">🟢 기초</button>' +
      '<button class="chip' +
      (curD === 'mid' ? ' on' : '') +
      '" onclick="chDiff(\'mid\')">🟡 중급</button>' +
      '<button class="chip' +
      (curD === 'hard' ? ' on' : '') +
      '" onclick="chDiff(\'hard\')">🔴 고급</button></div>' +
      '<button class="btn-main" style="margin-top:14px" onclick="startChallengeFromProfile()">⚡ 5문제 시작</button>' +
      '<button class="btn-main ghost" style="margin-top:8px" onclick="S.profStep=1;render()">← 프로필로 돌아가기</button>' +
      '</div></div>'
    );
  }
  if (S.sheet === 'ch_review' && S.revCh) {
    var rc = S.revCh;
    var rWin = chWinnerTitle(rc, '결과');
    var myMarks = rc.mine ? rc.c_marks || [] : rc.o_marks || [];
    var oppMarks = rc.mine ? rc.o_marks || [] : rc.c_marks || [];
    var myN = rc.mine ? rc.creator || '나' : rc.opponent || '나';
    var oppN = rc.mine ? rc.opponent || '상대' : rc.creator || '상대';
    var oppCode = rc.mine ? rc.opponent_code || '' : rc.creator_code || '';
    return (
      '<div class="sheet-bg" onclick="closeSheetBg()"><div class="sheet" style="max-height:86vh;overflow-y:auto" onclick="event.stopPropagation()">' +
      '<h3 style="margin:0 0 4px">' +
      esc(rWin) +
      '</h3>' +
      '<p class="hint" style="margin:0 0 10px">' +
      (rc.qtype === 'v' ? '어휘' : '문법') +
      ' 5문제 · ' +
      esc(myN) +
      ' ' +
      (rc.mine ? rc.correct : rc.o_correct == null ? '-' : rc.o_correct) +
      ' : ' +
      (rc.mine ? (rc.o_correct == null ? '-' : rc.o_correct) : rc.correct) +
      ' ' +
      esc(oppN) +
      '</p>' +
      chCompareHTML(rc.qtype, rc.ids || [], myMarks, oppMarks, myN, oppN) +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px">' +
      '<button class="btn-main ghost" onclick="reviewChallengeIds(\'' +
      esc(rc.qtype) +
      '\', true)">틀린 문제 복습</button>' +
      '<button class="btn-main" onclick="reviewChallengeIds(\'' +
      esc(rc.qtype) +
      '\', false)">5문제 전체 복습</button>' +
      '</div>' +
      (oppCode
        ? '<button class="btn-main" style="margin-top:8px" onclick="startRevengeChallenge(\'' +
          esc(rc.qtype) +
          "', '" +
          esc(oppCode) +
          "', '" +
          esc(oppN) +
          '\')">🔥 ' +
          esc(oppN) +
          '님에게 설욕전 걸기</button>'
        : '') +
      '<button class="btn-main ghost" style="margin-top:8px" onclick="closeSheet()">닫기</button>' +
      '</div></div>'
    );
  }
  if (S.sheet === 'ch_invite' && S.pendingCh) {
    var pc = S.pendingCh;
    return (
      '<div class="sheet-bg" onclick="closeSheetBg()"><div class="sheet" onclick="event.stopPropagation()">' +
      '<h3>⚔️ 1:1 도전장이 도착했어요!</h3>' +
      '<p class="hint"><b>' +
      esc(pc.n || '친구') +
      '</b>님이 푼 똑같은 5문제로 대결해 보세요.</p>' +
      '<div class="setrow"><b>문제 유형</b><span>' +
      (pc.t === 'g' ? '문법' : '어휘') +
      ' 5문제</span></div>' +
      '<div class="setrow"><b>상대 기록</b><span>비공개 (풀면 공개돼요!)</span></div>' +
      '<button class="btn-main" style="margin-top:14px" onclick="startLinkChallenge()">지금 바로 대결 시작</button>' +
      '<button class="btn-main ghost" style="margin-top:8px" onclick="S.pendingCh=null;closeSheet()">나중에 풀기</button>' +
      '</div></div>'
    );
  }
  if (S.sheet === 'nick') {
    var cur = LS.get('vl.nick') || (S.lg && S.lg.me && S.lg.me.nickname) || '';
    return (
      '<div class="sheet-bg" onclick="closeSheetBg()"><div class="sheet" onclick="event.stopPropagation()">' +
      '<h3>닉네임 설정</h3><p class="hint">홈 화면과 주간 리그에 표시되는 이름이에요.</p>' +
      '<input id="homeNickInp" type="text" maxlength="16" placeholder="예: 민수, 지은" value="' +
      esc(S.homeNickVal != null ? S.homeNickVal : cur) +
      '" oninput="S.homeNickVal=this.value" onkeydown="if(event.key===\'Enter\')saveHomeNick()" style="width:100%;box-sizing:border-box;padding:12px 14px;border-radius:12px;border:1.5px solid var(--line);font-size:16px;font-weight:700;background:var(--card);color:var(--ink);margin:6px 0 12px">' +
      '<button class="btn-main" onclick="saveHomeNick()">저장하기</button>' +
      '<button class="btn-main ghost" style="margin-top:8px" onclick="closeSheet()">닫기</button>' +
      '</div></div>'
    );
  }
  if (S.sheet === 'settings') {
    return (
      '<div class="sheet-bg" onclick="closeSheetBg()"><div class="sheet" onclick="event.stopPropagation()">' +
      '<h3>학습 설정</h3><p class="hint">발음과 화면 설정을 바꿀 수 있어요.</p>' +
      '<div class="setrow"><b>화면 모드</b><button class="claim" onclick="cycleMode()">' +
      (prefMode() ? (resolvedMode() === 'dark' ? '다크' : '라이트') : '시스템') +
      '</button></div>' +
      notificationSettings() +
      '<div class="setrow"><b>정답을 맞히면 발음 자동 재생</b>' +
      '<button class="switch' +
      (autoSpeak() ? ' on' : '') +
      '" onclick="toggleAuto()" aria-label="자동 재생"><i></i></button></div>' +
      '<div class="setrow"><b>버튼·정답·오답 효과음</b>' +
      '<button class="switch' +
      (sfxOn() ? ' on' : '') +
      '" onclick="toggleSfx()" aria-label="효과음"><i></i></button></div>' +
      '<p class="hint" style="margin:0 0 2px">효과음은 갤럭시에서 짧은 진동과 함께 재생돼요.</p>' +
      '<div class="setrow"><b>영어 발음 미리 듣기</b>' +
      '<button class="claim" onclick="settingsSpeak()">듣기</button></div>' +
      '<button class="btn-main" style="margin-top:14px" onclick="closeSheet()">닫기</button>' +
      '</div></div>'
    );
  }
  if (S.sheet === 'buy') {
    if (S.buyKind === 'set') {
      var st = setById(S.buyId);
      if (!st) return '';
      var look = emptyPreview();
      for (var i = 0; i < st.pieces.length; i++) {
        var pp = catById(st.pieces[i]);
        if (pp) look[pp.slot] = pp.id;
      }
      return (
        '<div class="sheet-bg" onclick="closeSheetBg()"><div class="sheet" onclick="event.stopPropagation()">' +
        '<div style="display:flex;justify-content:center;margin-bottom:4px">' +
        mascotSVG(112, look, true) +
        '</div>' +
        '<h3 style="text-align:center">' +
        esc(st.name) +
        '</h3>' +
        '<p class="hint" style="text-align:center">' +
        coinSVG(14) +
        ' ' +
        st.price +
        ' 골드 · 지금 ' +
        getGems() +
        '개 보유' +
        ' · 조각 ' +
        st.pieces.length +
        '개를 한 번에 사요</p>' +
        '<button class="btn-main" onclick="confirmBuy()">' +
        coinSVG(15) +
        ' ' +
        st.price +
        ' 골드로 사고 입히기</button>' +
        '<button class="btn-main ghost" style="margin-top:8px" onclick="closeSheet()">취소</button>' +
        '</div></div>'
      );
    }
    var it = catById(S.buyId);
    if (!it) return '';
    var opt = {};
    for (var k in S.preview || {}) if (S.preview.hasOwnProperty(k)) opt[k] = S.preview[k];
    opt[it.slot] = it.id;
    return (
      '<div class="sheet-bg" onclick="closeSheetBg()"><div class="sheet" onclick="event.stopPropagation()">' +
      '<div style="display:flex;justify-content:center;margin-bottom:4px">' +
      mascotSVG(118, opt, true) +
      '</div>' +
      '<h3 style="text-align:center">' +
      esc(it.name) +
      '</h3>' +
      '<p class="hint" style="text-align:center">' +
      coinSVG(14) +
      ' ' +
      it.price +
      ' 골드 · 지금 ' +
      getGems() +
      '개 보유</p>' +
      '<button class="btn-main" onclick="confirmBuy()">' +
      coinSVG(15) +
      ' ' +
      it.price +
      (it.slot === 'animal' ? ' 골드로 사고 함께하기' : ' 골드로 사고 장착하기') +
      '</button>' +
      '<button class="btn-main ghost" style="margin-top:8px" onclick="closeSheet()">취소</button>' +
      '</div></div>'
    );
  }
  if (S.sheet === 'theme') {
    var t = themeById(S.themeId);
    if (!t) return '';
    var mode = S.themeMode || resolvedMode();
    var own = t.price === 0 || LS.get('vl.item.' + t.id) === '1';
    var applied = (LS.get('vl.theme') || 'theme_sky') === t.id;
    return (
      '<div class="modal-bg" onclick="closeSheetBg()"><div class="modal" onclick="event.stopPropagation()">' +
      '<h3>' +
      esc(t.name) +
      '</h3>' +
      '<p class="hint">실제 퀴즈 화면이 이 색으로 보여요</p>' +
      themeMockBig(t, mode) +
      '<div class="modetog" style="margin-top:11px">' +
      '<button class="' +
      (mode === 'light' ? 'on' : '') +
      '" onclick="themeMode(\'light\')">' +
      ic('sun', 15) +
      '라이트</button>' +
      '<button class="' +
      (mode === 'dark' ? 'on' : '') +
      '" onclick="themeMode(\'dark\')">' +
      ic('moon', 15) +
      '다크</button>' +
      '</div>' +
      '<p class="hint" style="margin-bottom:11px">' +
      (t.price === 0
        ? '기본으로 들어 있는 무료 테마예요'
        : own
          ? '이미 가지고 있어요'
          : coinSVG(13) + ' ' + t.price + ' 골드 · 지금 ' + getGems() + '개 보유') +
      '</p>' +
      (applied
        ? '<button class="btn-main" onclick="closeSheet()">지금 쓰고 있어요</button>'
        : own
          ? '<button class="btn-main" onclick="buyTheme(\'' + t.id + '\')">이 테마 적용하기</button>'
          : '<button class="btn-main" onclick="buyTheme(\'' +
            t.id +
            '\')">' +
            coinSVG(15) +
            ' ' +
            t.price +
            ' 골드로 사고 적용</button>') +
      '<button class="btn-main ghost" style="margin-top:8px" onclick="closeSheet()">닫기</button>' +
      '</div></div>'
    );
  }
  return '';
}

function confirmBuy() {
  if (!S.buyId || owned(S.buyId)) {
    closeSheet();
    return;
  }
  if (S.buyKind === 'set') {
    var st = setById(S.buyId);
    if (!st) {
      S.sheet = '';
      render();
      return;
    }
    if (getGems() < st.price) {
      toast('골드 코인이 ' + (st.price - getGems()) + '개 부족해요');
      return;
    }
    setGems(getGems() - st.price);
    LS.set('vl.item.' + st.id, '1');
    for (var i = 0; i < st.pieces.length; i++) {
      var p = catById(st.pieces[i]);
      if (!p) continue;
      LS.set('vl.item.' + p.id, '1');
      setEquip(p.slot, p.id);
      S.preview[p.slot] = p.id;
    }
    LS.set('vl.flag.buy', todayStr());
    S.sheet = '';
    S.buyId = '';
    S.buyKind = '';
    S.selSet = st.id;
    render();
    toast(st.name + ' 구매 완료! 바로 입혔어요');
    return;
  }
  var it = catById(S.buyId);
  if (!it) {
    S.sheet = '';
    render();
    return;
  }
  if (getGems() < it.price) {
    toast('골드 코인이 ' + (it.price - getGems()) + '개 부족해요');
    return;
  }
  setGems(getGems() - it.price);
  LS.set('vl.item.' + it.id, '1');
  setEquip(it.slot, it.id);
  S.preview[it.slot] = it.id;
  LS.set('vl.flag.buy', todayStr());
  S.sheet = '';
  S.buyId = '';
  S.buyKind = '';
  render();
  toast(
    it.slot === 'animal' ? it.name + ' 구매 완료! 이제 함께해요' : it.name + ' 구매 완료! 바로 장착했어요'
  );
}
