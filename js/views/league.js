/* ---------------- 리그 ---------------- */
function lgTab(t) {
  if (S.lgTab === t && S.lg) return;
  S.lgTab = t;
  S.lg = null;
  render();
  lgLoad();
}
function lgLoad() {
  var scope = S.lgTab || 'friends';
  S.lgBusy = true;
  try {
    sbRpc('profile', { avatar: equipOf('animal') || 'animal_duck' }).catch(function () {});
  } catch (e) {}
  apiGet('api/league?scope=' + scope)
    .then(function (d) {
      S.lgBusy = false;
      if (!d || !d.ok) throw new Error('bad');
      d.ok = true;
      S.lg = d;
      S.lgErr = '';
      if (d.me && d.me.nickname && d.me.nickname !== '학습자') {
        var curN = LS.get('vl.nick');
        if (!curN || curN === '학습자') LS.set('vl.nick', d.me.nickname);
      }
      if (['league', 'home', 'my'].includes(S.screen) && !S.sheet) render();
    })
    .catch(function () {
      S.lgBusy = false;
      S.lgErr = 'off';
      if (S.screen === 'league') render();
    });
}
function chNameById(id) {
  var L = S.lg;
  if (!L || !L.challenges) return '';
  var arr = (L.challenges.incoming || []).concat(L.challenges.outgoing || []);
  for (var i = 0; i < arr.length; i++) {
    if (arr[i].id !== id) continue;
    return arr[i].mine ? arr[i].opponent : arr[i].creator;
  }
  return '';
}
function afterRender() {
  try {
    var L = S.lg;
    if (!L || !L.ok) return;
    var els = document.querySelectorAll('[data-lgname]'),
      i;
    for (i = 0; i < els.length; i++) {
      var idx = parseInt(els[i].getAttribute('data-lgname'), 10);
      var r = L.rows[idx];
      if (!r) continue;
      els[i].textContent = r.nickname;
      var row = els[i].parentNode;
      var av = row ? row.querySelector('[data-lginitial]') : null;
      if (av) av.textContent = String(r.nickname || '?').charAt(0);
    }
    var cs = document.querySelectorAll('[data-chname]');
    for (i = 0; i < cs.length; i++) {
      var id = cs[i].getAttribute('data-chname');
      var nm = chNameById(id);
      if (nm) cs[i].textContent = nm;
    }
    var my = document.getElementById('myNickDisplay');
    if (my && L.me) my.textContent = L.me.nickname;

    var picks = document.querySelectorAll('[data-lgpick]');
    var fr = typeof chFriends === 'function' ? chFriends() : [];
    for (i = 0; i < picks.length; i++) {
      var pi = parseInt(picks[i].getAttribute('data-lgpick'), 10);
      if (fr[pi]) picks[i].textContent = fr[pi].nickname;
    }
  } catch (e) {}
}
function lgTop() {
  return (
    '<div class="nav"><h1 class="jua" style="font-size:23px">리그</h1><span class="spacer"></span>' +
    '<div class="gempill"><span class="gem" role="img" aria-label="골드 코인">' +
    coinSVG(16) +
    '</span><b class="num">' +
    getGems() +
    '</b></div></div>'
  );
}
function lgTabs() {
  var t = S.lgTab || 'friends';
  return (
    '<div class="tabs"><button class="' +
    (t === 'friends' ? 'on' : '') +
    '" onclick="lgTab(\'friends\')">친구 리그</button>' +
    '<button class="' +
    (t === 'all' ? 'on' : '') +
    '" onclick="lgTab(\'all\')">전체 리그</button></div>'
  );
}
function lgEmptyTable() {
  var s =
    '<div class="league-row" style="opacity:.65"><span class="rk" style="font-size:11px;color:var(--ink3)">순위</span><span class="nm" style="font-size:11px;color:var(--ink3)">이름</span><span class="pt" style="font-size:11px;color:var(--ink3)">점수</span></div>';
  for (var i = 1; i <= 3; i++) {
    var m = i === 1 ? '🥇' : i === 2 ? '🥈' : '🥉';
    s +=
      '<div class="league-row" style="opacity:.55"><span class="rk top">' +
      m +
      '</span><span class="nm" style="color:var(--ink3)">-</span><span class="pt num" style="color:var(--ink3)">-</span></div>';
  }
  return s;
}
function lgOffline() {
  var s =
    '<div class="panel"><div class="panel-head"><h3>주간 순위</h3><button class="linkbtn" onclick="lgLoad()">새로고침</button></div>' +
    '<p class="lgnote">서버 연결이 필요해요. 기기에 저장한 학습은 계속할 수 있어요.</p>' +
    lgEmptyTable() +
    '</div>';
  s +=
    '<div class="panel"><div class="panel-head"><h3>내 학습 기록</h3></div>' +
    '<div class="statgrid">' +
    '<div class="stat"><span>골드 코인</span><b class="num">' +
    getGems() +
    '</b></div>' +
    '<div class="stat"><span>포인트</span><b class="num">' +
    getPoints() +
    '</b></div>' +
    '<div class="stat"><span>익힌 단어</span><b class="num">' +
    solvedWordCount() +
    '</b></div>' +
    '<div class="stat"><span>익힌 문법</span><b class="num">' +
    solvedGramCount() +
    '</b></div>' +
    '</div></div>';
  return s;
}
function lgHero(L) {
  var me = L.me || {};
  var next = me.next_gap > 0 ? me.next_gap : 0;
  return (
    '<div class="league-hero">' +
    '<div class="lh-top"><span class="lh-badge">' +
    (S.lgTab === 'all' ? '전체 리그' : '친구 리그') +
    '</span>' +
    '<span class="lh-week">' +
    esc(L.week_from || '') +
    ' ~ ' +
    esc(L.week_to || '') +
    '</span></div>' +
    '<div class="lh-main">' +
    '<div><b class="num">' +
    (me.rank || '-') +
    lgDeltaHTML(me.delta) +
    '</b><span>내 순위</span></div>' +
    '<div><b class="num">' +
    (me.points || 0) +
    '</b><span>내 점수</span></div>' +
    '<div><b class="num">' +
    next +
    '</b><span>다음 순위까지</span></div>' +
    '</div>' +
    '<p class="lh-note">새 문제 정답 10점 · 연속 정답 보너스 5점 · 오늘의 표현 20점 · 출석 15점. 매주 월요일 0시에 새 주차가 시작돼요.</p>' +
    '</div>'
  );
}
function lgProfile(L) {
  var me = L.me || {};
  var s =
    '<section class="panel"><div class="panel-head"><h3>내 프로필</h3>' +
    '<button class="link" onclick="nickEdit()">닉네임 바꾸기</button></div>' +
    '<div class="lgnick"><span class="lgava">' +
    mascotSVG(44, equipSet(), true) +
    '</span><b id="myNickDisplay">' +
    esc(me.nickname || '') +
    '</b>' +
    '<button type="button" class="lgcode" onclick="copyMyCode()" style="cursor:pointer;border:0;display:inline-flex;align-items:center;gap:5px" aria-label="내 코드 복사">' +
    esc(me.code || '') +
    ' <span style="font-size:11px;opacity:.75">복사</span></button></div>' +
    '<div class="lgnote">내 코드를 누르면 바로 복사돼요. 친구에게 알려 주면 친구가 나를 추가할 수 있어요.</div>';
  if (S.nickEdit) {
    s +=
      '<div class="lgform"><input id="nickIn" class="lgin" maxlength="14" placeholder="닉네임 (최대 14자)" value="' +
      esc(S.nickInput || '') +
      '" ' +
      'oninput="S.nickInput=this.value" onkeydown="if(event.key===\'Enter\'){saveNick()}" autocomplete="off">' +
      '<button class="lgbtn" onclick="saveNick()">저장</button></div>';
  }
  s += '</section>';
  s +=
    '<section class="panel"><div class="panel-head"><h3>친구 추가</h3><span class="link">' +
    (me.friends || 0) +
    '명</span></div>' +
    '<div class="lgform"><input id="friendIn" class="lgin" maxlength="9" placeholder="친구 코드 VL-XXXX" value="' +
    esc(S.friendInput || '') +
    '" ' +
    'oninput="S.friendInput=this.value" onkeydown="if(event.key===\'Enter\'){addFriendBtn()}" autocomplete="off" autocapitalize="characters">' +
    '<button class="lgbtn" onclick="addFriendBtn()">추가</button></div>' +
    '<div class="lgnote">서로의 코드를 넣으면 두 사람 모두 친구 리그에 보여요.</div></section>';
  return s;
}
function copyMyCode() {
  var code = S.lg && S.lg.me && S.lg.me.code ? String(S.lg.me.code).trim() : '';
  if (!code) {
    toast('코드를 아직 불러오는 중이에요');
    return;
  }
  function fallback() {
    try {
      var ta = document.createElement('textarea');
      ta.value = code;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      ta.setSelectionRange(0, 99999);
      var ok = document.execCommand('copy');
      document.body.removeChild(ta);
      toast(ok ? '내 코드 ' + code + ' 복사했어요!' : '코드: ' + code);
    } catch (e) {
      toast('코드: ' + code);
    }
  }
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(code)
        .then(function () {
          toast('내 코드 ' + code + ' 복사했어요!');
        })
        .catch(fallback);
    } else {
      fallback();
    }
  } catch (e) {
    fallback();
  }
}
function nickEdit() {
  S.nickEdit = !S.nickEdit;
  S.nickInput = '';
  render();
  try {
    var el = document.getElementById('nickIn');
    if (el) el.focus();
  } catch (e) {}
}
function saveNick() {
  var v = String(S.nickInput || '').trim();
  if (!v) {
    toast('닉네임을 입력해 주세요');
    return;
  }
  apiPost('api/profile', { nickname: v })
    .then(function (d) {
      if (d && d.ok) {
        LS.set('vl.nick', v);
        toast('닉네임을 저장했어요');
        S.nickEdit = false;
        S.nickInput = '';
        lgLoad();
      } else {
        toast('저장하지 못했어요. 잠시 뒤 다시 해 주세요');
      }
    })
    .catch(function () {
      toast('지금은 저장할 수 없어요');
    });
}
function addFriendBtn() {
  var v = String(S.friendInput || '')
    .trim()
    .toUpperCase();
  if (!v) {
    toast('친구 코드를 입력해 주세요');
    return;
  }
  apiPost('api/friends', { code: v })
    .then(function (d) {
      if (d && d.ok) {
        toast((d.friend && d.friend.nickname ? d.friend.nickname : '친구') + '님을 추가했어요');
        S.friendInput = '';
        lgLoad();
      } else if (d && d.error === 'not_found') {
        toast('그 코드를 가진 사람이 없어요');
      } else if (d && d.error === 'self') {
        toast('내 코드는 추가할 수 없어요');
      } else {
        toast('추가하지 못했어요');
      }
    })
    .catch(function () {
      toast('지금은 친구를 추가할 수 없어요');
    });
}
function lgDeltaHTML(d) {
  if (d === null || d === undefined)
    return '<span style="font-size:9.5px;font-weight:800;color:var(--purple);margin-left:4px;vertical-align:middle">NEW</span>';
  if (d > 0)
    return (
      '<span style="font-size:10.5px;font-weight:800;color:#0FA968;margin-left:4px;vertical-align:middle">▲' +
      d +
      '</span>'
    );
  if (d < 0)
    return (
      '<span style="font-size:10.5px;font-weight:800;color:#E04F5F;margin-left:4px;vertical-align:middle">▼' +
      Math.abs(d) +
      '</span>'
    );
  return '<span style="font-size:10.5px;font-weight:700;color:var(--ink3);margin-left:4px;vertical-align:middle">-</span>';
}
function lgRows(L) {
  if (!L.rows || !L.rows.length) {
    return lgEmptyTable();
  }
  var s = '',
    i;
  for (i = 0; i < L.rows.length; i++) {
    var r = L.rows[i];
    var medal = i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : '';
    var av = mascotSVG(
      34,
      r.me
        ? equipSet()
        : {
            animal: r.avatar || 'animal_duck',
            body: 'body_natural',
            eyes: 'eyes_default',
            mouth: 'mouth_default',
          },
      true
    );
    s +=
      '<div class="league-row' +
      (r.me ? ' me' : '') +
      '"' +
      (!r.me ? ' onclick="openUserProfile(' + i + ')" style="cursor:pointer"' : '') +
      '>' +
      '<span class="rk' +
      (medal ? ' top' : '') +
      '">' +
      (medal || i + 1) +
      '</span>' +
      '<span class="nav2" style="background:transparent;padding:0;overflow:visible">' +
      av +
      '</span>' +
      '<span class="nm" data-lgname="' +
      i +
      '"></span>' +
      lgDeltaHTML(r.delta) +
      '<span class="pt num">' +
      r.points +
      '점</span>' +
      (!r.me
        ? '<span style="color:var(--ink3);font-size:14px;font-weight:800;margin-left:2px">›</span>'
        : '') +
      '</div>';
  }
  return s;
}
function lgChallenges(L) {
  if (!L || !L.challenges) return '';
  var inc = L.challenges.incoming || [],
    out = L.challenges.outgoing || [],
    doneList = L.challenges.done || [];
  var s =
    '<section class="panel"><div class="panel-head"><h3>1:1 같은 문제 도전장</h3><span class="link">승리 +30 · 패배 -10</span></div>' +
    '<p class="lgdesc">내가 5문제를 푼 기록을 친구에게 보내면, 친구가 똑같은 5문제를 풀어 승패를 가려요. 정답 수가 같으면 더 빨리 푼 사람이 이겨요.</p>';
  s +=
    '<div class="chnew"><span class="chlab">도전장 만들기</span>' +
    '<button class="chip' +
    ((S.chType || 'v') === 'v' ? ' on' : '') +
    '" onclick="chType(\'v\')">어휘 5문제</button>' +
    '<button class="chip' +
    (S.chType === 'g' ? ' on' : '') +
    '" onclick="chType(\'g\')">문법 5문제</button>' +
    '<button class="lgbtn" onclick="startChallengeSet()">' +
    ic('bolt', 15) +
    ' 시작</button></div>' +
    '<div class="chnew" style="margin-top:-2px"><span class="chlab">난이도</span>' +
    '<button class="chip' +
    ((S.chDiff || 'easy') === 'easy' ? ' on' : '') +
    '" onclick="chDiff(\'easy\')">기초</button>' +
    '<button class="chip' +
    (S.chDiff === 'mid' ? ' on' : '') +
    '" onclick="chDiff(\'mid\')">중급</button>' +
    '<button class="chip' +
    (S.chDiff === 'hard' ? ' on' : '') +
    '" onclick="chDiff(\'hard\')">고급</button></div>';
  if (!inc.length && !out.length && !doneList.length) {
    s +=
      '<div class="empty" style="padding:14px"><p>아직 주고받은 도전장이 없어요</p><small>먼저 친구에게 도전장을 보내 보세요</small></div>';
  }
  if (inc.length) {
    s += '<div class="chsub">받은 도전장</div>';
    for (var i = 0; i < inc.length; i++) {
      var c = inc[i];
      s +=
        '<div class="chitem"><div class="chmeta"><b data-chname="' +
        esc(c.id) +
        '">친구</b>' +
        '<span>' +
        (c.qtype === 'v' ? '어휘' : '문법') +
        ' 5문제 · 기록 비공개 (풀면 공개!)</span></div>' +
        '<button class="lgbtn" onclick="openChallenge(\'' +
        esc(c.id) +
        '\')">수락하고 풀기</button></div>';
    }
  }
  var mergedDone = [];
  var seenIds = {};
  var openOut = [];
  for (var j = 0; j < out.length; j++) {
    var o = out[j];
    if (o.status === 'open') openOut.push(o);
    else {
      seenIds[o.id] = 1;
      mergedDone.push(o);
    }
  }
  if (openOut.length) {
    s += '<div class="chsub">보낸 도전장 · 대기 중</div>';
    for (var m = 0; m < openOut.length; m++) {
      var oo = openOut[m];
      s +=
        '<div class="chitem done"><div class="chmeta"><b data-chname="' +
        esc(oo.id) +
        '">친구</b>' +
        '<span>' +
        (oo.qtype === 'v' ? '어휘' : '문법') +
        ' 5문제 · ' +
        myScoreSafe(oo) +
        '</span></div>' +
        '<span class="chstate">기다리는 중</span></div>';
    }
  }
  for (var k = 0; k < doneList.length; k++) {
    if (!seenIds[doneList[k].id]) mergedDone.push(doneList[k]);
  }
  if (mergedDone.length) {
    s += '<div class="chsub">완료된 대결 · 오답 복습</div>';
    for (var d = 0; d < mergedDone.length; d++) {
      var dc = mergedDone[d];
      var otherNm = dc.mine ? dc.opponent || '친구' : dc.creator || '친구';
      var wTitle = chWinnerTitle(dc, '무승부');
      var sc1 = dc.mine ? dc.correct : dc.o_correct == null ? '-' : dc.o_correct;
      var sc2 = dc.mine ? (dc.o_correct == null ? '-' : dc.o_correct) : dc.correct;
      s +=
        '<div class="chitem done"><div class="chmeta"><b>' +
        esc(otherNm) +
        '님과 대결</b>' +
        '<span>' +
        esc(wTitle) +
        ' · ' +
        sc1 +
        ':' +
        sc2 +
        '</span></div>' +
        '<button class="lgbtn" onclick="openChallengeReview(\'' +
        esc(dc.id) +
        '\')">복습</button></div>';
    }
  }
  return s + '</section>';
}
function myScoreSafe(c) {
  return (c.correct || 0) + '/5 · ' + (c.secs || 0) + '초';
}
function chType(t) {
  S.chType = t;
  render();
}
function chDiff(d) {
  S.chDiff = d;
  render();
}
function chMatchDiff(q, d) {
  if (!d || d === 'all') return true;
  var n = parseInt(String((q && q.level) || '5'), 10);
  if (isNaN(n)) n = 5;
  if (d === 'easy') return n <= 5;
  if (d === 'mid') return n >= 6 && n <= 7;
  if (d === 'hard') return n >= 8;
  return true;
}
function viewLeague() {
  var L = S.lg;
  var h = '<div class="wrap">' + lgTop() + lgTabs();
  if (!L || !L.ok) {
    h +=
      S.lgErr === 'off'
        ? lgOffline()
        : '<div class="panel"><div class="empty" style="padding:22px"><p>순위를 불러오는 중…</p><small>잠시만 기다려 주세요</small></div></div>';
  } else {
    h += lgHero(L) + lgProfile(L);
    h += lgChallenges(L);
    h +=
      '<section class="panel"><div class="panel-head"><h3>순위표</h3>' +
      '<span class="link">' +
      (S.lgTab === 'all'
        ? '이번 주 참여 ' + (L.total || 0) + '명'
        : '친구 ' + ((L.me && L.me.friends) || 0) + '명') +
      '</span></div>' +
      lgRows(L) +
      '</section>';
  }
  h += '<p class="lgfoot">순위와 도전장은 서버에 저장돼요. 같은 미니앱을 함께 쓰는 사람끼리만 보여요.</p>';
  return h + '</div>' + tabBar('league');
}

/* ---------------- 1:1 도전장 ---------------- */
function openUserProfile(idx) {
  var L = S.lg;
  if (!L || !L.rows || !L.rows[idx]) return;
  S.profRow = L.rows[idx];
  S.profRank = idx + 1;
  S.profStep = 1;
  S.sheet = 'user_prof';
  render();
}
function profRecord(name) {
  var L = S.lg,
    w = 0,
    l = 0,
    d = 0;
  if (!L || !L.challenges || !name) return { w: 0, l: 0, d: 0, total: 0 };
  var all = (L.challenges.outgoing || []).concat(L.challenges.incoming || []);
  for (var i = 0; i < all.length; i++) {
    var c = all[i];
    if (c.status !== 'done') continue;
    var opp = c.mine ? c.opponent : c.creator;
    if (opp !== name) continue;
    if ((c.mine && c.winner === 'creator') || (!c.mine && c.winner === 'opponent')) w++;
    else if ((c.mine && c.winner === 'opponent') || (!c.mine && c.winner === 'creator')) l++;
    else d++;
  }
  return { w: w, l: l, d: d, total: w + l + d };
}
function startChallengeFromProfile() {
  var pr = S.profRow || {};
  var code = pr.code || '';
  if (!code && S.lg && S.lg.friends) {
    for (var i = 0; i < S.lg.friends.length; i++) {
      var fr = S.lg.friends[i];
      if ((pr.id && fr.id === pr.id) || (pr.nickname && fr.name === pr.nickname)) {
        code = fr.code || '';
        break;
      }
    }
  }
  S.chTarget = code ? { code: code, name: pr.nickname || '친구' } : null;
  S.sheet = '';
  S.profStep = 1;
  startChallengeSet(!!S.chTarget);
}
function startChallengeWith(idx) {
  var L = S.lg;
  if (!L || !L.rows || !L.rows[idx]) return;
  var r = L.rows[idx];
  if (!r.code) {
    toast('상대방 코드를 찾을 수 없어요');
    return;
  }
  S.chTarget = { code: r.code, name: r.nickname || '친구' };
  startChallengeSet(true);
}
function startChallengeSet(keepTarget) {
  var type = S.chType || 'v';
  var diff = S.chDiff || 'easy';
  var list = (type === 'v' ? VOCAB : GRAMMAR).slice();
  var pool = [];
  for (var i = 0; i < list.length; i++) if (chMatchDiff(list[i], diff)) pool.push(list[i]);
  if (pool.length < 5) pool = list;
  // 섞어서 5문제
  for (i = pool.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var t = pool[i];
    pool[i] = pool[j];
    pool[j] = t;
  }
  var ids = [];
  for (i = 0; i < 5; i++) ids.push(pool[i].id);
  S.chMode = { type: type, ids: ids, accept: '' };
  S.chStart = Date.now();
  if (!keepTarget) S.chTarget = null;
  startQueue(
    type,
    ids.map
      ? ids.map(function (x) {
          return { id: x, rep: false };
        })
      : [],
    {}
  );
  toast(
    S.chTarget ? S.chTarget.name + '님에게 보낼 5문제를 시작해요' : '같은 5문제를 친구에게 보낼 준비를 해요'
  );
}
function chMark(ok) {
  if (!S.chMode) return;
  if (!S.chMode.marks) S.chMode.marks = [];
  if (S.chMode.marks.length <= S.qi) S.chMode.marks[S.qi] = ok ? 1 : 0;
}
function chWinnerTitle(c, drawTxt) {
  if (!c || c.winner === 'draw') return drawTxt || '무승부예요';
  var nm = c.winner === 'creator' ? c.creator || '상대' : c.opponent || '나';
  return '🏆 ' + nm + ' 승리!';
}
function chCompareHTML(qtype, ids, myMarks, oppMarks, myName, oppName) {
  if (!ids || !ids.length) return '';
  var s = '<div class="fbcard" style="text-align:left;margin-top:8px"><h4>5문제 정오답 비교</h4>';
  for (var i = 0; i < ids.length; i++) {
    var q = findQ(qtype, ids[i]);
    var label = q ? (qtype === 'v' ? qWord(q) : q.ko || q.model || '문제 ' + (i + 1)) : '문제 ' + (i + 1);
    var m1 = myMarks && myMarks.length > i ? (myMarks[i] ? '✅' : '❌') : '·';
    var m2 = oppMarks && oppMarks.length > i ? (oppMarks[i] ? '✅' : '❌') : '·';
    s +=
      '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 0;border-top:1px solid var(--line);font-size:12.5px">' +
      '<b style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' +
      (i + 1) +
      '. ' +
      esc(label) +
      '</b>' +
      '<span style="flex:none;color:var(--ink2);font-weight:700">' +
      esc(myName || '나') +
      ' ' +
      m1 +
      ' · ' +
      esc(oppName || '상대') +
      ' ' +
      m2 +
      '</span>' +
      '</div>';
  }
  return s + '</div>';
}
function reviewChallengeIds(qtype, onlyWrong) {
  var rc =
    S.revCh ||
    (S.chRes && {
      qtype: S.chRes.type,
      ids: S.chRes.ids,
      mine: !(S.chRes.server && S.chRes.server.challenge && !S.chRes.server.challenge.mine),
      c_marks:
        (S.chRes.server && S.chRes.server.challenge && S.chRes.server.challenge.c_marks) || S.chRes.marks,
      o_marks:
        (S.chRes.server && S.chRes.server.challenge && S.chRes.server.challenge.o_marks) || S.chRes.marks,
    });
  if (!rc || !rc.ids || !rc.ids.length) return;
  var myMarks = rc.mine ? rc.c_marks || [] : rc.o_marks || [];
  var list = [];
  for (var i = 0; i < rc.ids.length; i++) {
    if (onlyWrong && myMarks.length > i && myMarks[i]) continue;
    if (findQ(qtype, rc.ids[i])) list.push({ id: rc.ids[i], rep: true });
  }
  if (!list.length) {
    toast('틀린 문제가 없어요!');
    return;
  }
  S.chMode = null;
  S.chRes = null;
  S.sheet = '';
  S.revCh = null;
  startQueue(qtype, list, { kind: 'review' });
  toast(onlyWrong ? '틀린 문제만 다시 풀어요' : '5문제 전체를 복습해요');
}
function openChallengeReview(id) {
  var L = S.lg;
  if (!L || !L.challenges) return;
  var all = (L.challenges.outgoing || []).concat(L.challenges.done || []);
  for (var i = 0; i < all.length; i++) {
    if (all[i].id === id) {
      S.revCh = all[i];
      S.sheet = 'ch_review';
      render();
      return;
    }
  }
}
function startRevengeChallenge(qtype, oppCode, oppName) {
  S.sheet = '';
  S.revCh = null;
  S.chType = qtype || S.chType || 'v';
  S.chTarget = oppCode ? { code: oppCode, name: oppName || '친구' } : null;
  startChallengeSet(!!S.chTarget);
}
function chFinish() {
  var secs = Math.max(1, Math.round((Date.now() - (S.chStart || Date.now())) / 1000));
  var m = S.chMode || {};
  var marks = m.marks || [];
  var myNick = LS.get('vl.nick') || (S.lg && S.lg.me && S.lg.me.nickname) || '나';
  var res = {
    type: m.type,
    ids: m.ids,
    marks: marks,
    correct: S.run.ok,
    total: S.q.length,
    secs: secs,
    accept: m.accept || '',
    linkOpp: m.linkOpp || null,
    server: null,
  };
  if (res.linkOpp) {
    var opp = res.linkOpp;
    var rlt = 'draw';
    if (res.correct > opp.ok || (res.correct === opp.ok && res.secs < opp.s)) rlt = 'win';
    else if (res.correct < opp.ok || (res.correct === opp.ok && res.secs > opp.s)) rlt = 'lose';
    var bonus = rlt === 'win' ? 30 : rlt === 'lose' ? -10 : 0;
    res.server = {
      ok: true,
      result: rlt,
      bonus: bonus,
      challenge: {
        qtype: res.type,
        ids: res.ids,
        creator: opp.n || '친구',
        creator_code: opp.c || '',
        opponent: myNick,
        correct: opp.ok,
        o_correct: res.correct,
        secs: opp.s,
        o_secs: res.secs,
        c_marks: opp.m || [],
        o_marks: marks,
        winner: rlt === 'win' ? 'opponent' : rlt === 'lose' ? 'creator' : 'draw',
        mine: false,
      },
    };
  }
  S.chMode = null;
  S.chRes = res;
  S.screen = 'chfin';
  render();
  scrollTop();
  if (!res.accept && !res.linkOpp) {
    // 링크로 보낼 수 있도록 서버에 링크 도전장을 미리 만들어 둡니다.
    // (링크를 연 친구가 풀면 결과가 내 리그의 '완료된 대결'에 남습니다.)
    apiPost('api/challenge', {
      qtype: res.type,
      ids: res.ids,
      marks: marks,
      correct: res.correct,
      secs: res.secs,
    })
      .then(function (d) {
        if (d && d.ok && d.id) {
          res.linkId = d.id;
          if (S.chRes === res) S.chRes.linkId = d.id;
        }
      })
      .catch(function () {});
  }
  if (res.accept) {
    apiPost('api/challenge/' + encodeURIComponent(res.accept) + '/result', {
      correct: res.correct,
      secs: res.secs,
      marks: marks,
    })
      .then(function (d) {
        if (d && d.ok) {
          if (S.chRes !== res) return;
          res.server = d;
          S.lg = null;
          render();
        }
      })
      .catch(function () {});
  }
}
function chEncode(obj) {
  var json = JSON.stringify(obj);
  var bytes = new TextEncoder().encode(json);
  var bin = '';
  for (var i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
function chDecode(str) {
  var b64 = String(str || '')
    .replace(/-/g, '+')
    .replace(/_/g, '/');
  while (b64.length % 4) b64 += '=';
  var bin = atob(b64);
  var bytes = new Uint8Array(bin.length);
  for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return JSON.parse(new TextDecoder().decode(bytes));
}
function copyChallengeLink() {
  var r = S.chRes;
  if (!r) return;
  var myNick = LS.get('vl.nick') || (S.lg && S.lg.me && S.lg.me.nickname) || '친구';
  var myCode = (S.lg && S.lg.me && S.lg.me.code) || '';
  var token = chEncode({
    t: r.type,
    ids: r.ids,
    m: r.marks || [],
    ok: r.correct,
    s: r.secs,
    n: myNick,
    c: myCode,
  });
  var base = window.location.origin + window.location.pathname;
  var url = base + '?ch=' + token + (r.linkId ? '&ch_id=' + encodeURIComponent(r.linkId) : '');
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard
      .writeText(url)
      .then(function () {
        toast('도전장 링크를 복사했어요! 카톡에 붙여넣기 하세요');
      })
      .catch(function () {
        fallbackCopy(url);
      });
  } else fallbackCopy(url);
}
function fallbackCopy(txt) {
  try {
    var ta = document.createElement('textarea');
    ta.value = txt;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    toast('도전장 링크를 복사했어요! 카톡에 붙여넣기 하세요');
  } catch (e) {
    toast('링크 복사에 실패했어요');
  }
}
function startLinkChallenge() {
  var pc = S.pendingCh;
  if (!pc || !pc.ids || !pc.ids.length) {
    S.pendingCh = null;
    closeSheet();
    return;
  }
  var ids = [];
  for (var i = 0; i < pc.ids.length; i++) {
    if (!findQ(pc.t, pc.ids[i])) {
      toast('문제를 찾지 못했어요');
      S.pendingCh = null;
      closeSheet();
      return;
    }
    ids.push({ id: pc.ids[i], rep: false });
  }
  S.pendingCh = null;
  S.sheet = '';
  var open = function (accept) {
    S.chMode = { type: pc.t, ids: pc.ids, accept: accept || '', linkOpp: pc, linkId: pc.id || '' };
    S.chStart = Date.now();
    startQueue(pc.t, ids, {});
    toast((pc.n || '친구') + '님의 도전장 · 같은 5문제');
  };
  // 서버에 만들어진 링크 도전장이면 상대(accept)를 받아 두어야 결과가 서버에 저장됩니다.
  if (pc.id) {
    apiGet('api/challenge/' + encodeURIComponent(pc.id))
      .then(function (d) {
        if (d && d.ok && d.challenge && d.challenge.can_play) open(d.challenge.id);
        else open('');
      })
      .catch(function () {
        open('');
      });
    return;
  }
  open('');
}
function chFriends() {
  var L = S.lg;
  if (!L || !L.ok || !L.rows) return [];
  var out = [],
    i;
  for (i = 0; i < L.rows.length; i++) if (!L.rows[i].me && L.rows[i].code) out.push(L.rows[i]);
  return out;
}
function sendChallenge(code) {
  var r = S.chRes;
  if (!r) return;
  apiPost('api/challenge', {
    qtype: r.type,
    ids: r.ids,
    marks: r.marks || [],
    correct: r.correct,
    secs: r.secs,
    to: code,
  })
    .then(function (d) {
      if (d && d.ok) {
        toast('도전장을 보냈어요');
        S.chMode = null;
        S.chRes = null;
        S.screen = 'league';
        S.lg = null;
        render();
        scrollTop();
        lgLoad();
      } else {
        toast('도전장을 보내지 못했어요');
      }
    })
    .catch(function () {
      toast('지금은 보낼 수 없어요');
    });
}
function viewChFin() {
  var r = S.chRes;
  if (!r) {
    S.screen = 'home';
    return viewHome();
  }
  var h = '<div class="wrap"><div class="result">';
  h += '<div style="display:flex;justify-content:center">' + mascotSVG(124, equipSet()) + '</div>';
  var srv = r.server;
  var title = '5문제 완주!';
  if (srv && srv.challenge) title = chWinnerTitle(srv.challenge, '무승부예요');
  else if (srv && srv.result === 'draw') title = '무승부예요';
  h += '<div class="big jua">' + esc(title) + '</div>';
  h +=
    '<div class="sub">' +
    (r.type === 'v' ? '어휘' : '문법') +
    ' 5문제 · ' +
    r.correct +
    '개 정답 · ' +
    r.secs +
    '초</div>';
  if (srv) {
    var ch = srv.challenge || {};
    var bonNum = Number(srv.bonus || 0);
    var bonTxt = bonNum > 0 ? '+' + bonNum : String(bonNum);
    var oppName = ch.creator || '상대';
    var myName = ch.opponent || '나';
    h +=
      '<div class="rgrid">' +
      '<div class="rcell g"><b class="num">' +
      esc(oppName) +
      ' ' +
      ch.correct +
      ' : ' +
      (ch.o_correct === null ? '-' : ch.o_correct) +
      ' ' +
      esc(myName) +
      '</b><span>정답 수</span></div>' +
      '<div class="rcell p"><b class="num">' +
      bonTxt +
      '점</b><span>리그 점수</span></div>' +
      '</div>';
    h +=
      '<div class="exnote">' +
      (srv.result === 'win'
        ? '승리해서 리그 점수 +30점을 얻었어요.'
        : srv.result === 'lose'
          ? '패배해서 리그 점수가 10점 내려갔어요. 바로 설욕전 걸어 보세요!'
          : '정답 수와 시간이 모두 같았어요.') +
      '</div>';
    S.revCh = {
      qtype: r.type,
      ids: r.ids,
      mine: false,
      c_marks: ch.c_marks || [],
      o_marks: ch.o_marks || r.marks || [],
    };
    h += chCompareHTML(r.type, r.ids, ch.o_marks || r.marks || [], ch.c_marks || [], myName, oppName);
    h +=
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:10px 0 9px">' +
      '<button class="btn-main ghost" onclick="reviewChallengeIds(\'' +
      esc(r.type) +
      '\', true)">틀린 문제 복습</button>' +
      '<button class="btn-main" onclick="reviewChallengeIds(\'' +
      esc(r.type) +
      '\', false)">5문제 전체 복습</button>' +
      '</div>';
    if (ch.creator_code) {
      h +=
        '<button class="btn-main" style="margin-bottom:9px" onclick="startRevengeChallenge(\'' +
        esc(r.type) +
        "', '" +
        esc(ch.creator_code) +
        "', '" +
        esc(oppName) +
        '\')">🔥 ' +
        esc(oppName) +
        '님에게 설욕전 걸기</button>';
    }
    h +=
      '<button class="btn-main ghost" onclick="goTab(\'league\')" style="margin-bottom:9px">' +
      ic('league', 18) +
      ' 리그로 돌아가기</button>';
  } else {
    if (S.chTarget && S.chTarget.code) {
      h +=
        '<button class="btn-main" style="margin-bottom:9px" onclick="sendChallenge(\'' +
        esc(S.chTarget.code) +
        '\')">⚔️ ' +
        esc(S.chTarget.name) +
        '님에게 바로 도전장 보내기</button>';
    }
    h +=
      '<button class="btn-main" style="margin-bottom:10px;background:linear-gradient(135deg,#FEE500,#F7D600);color:#191600" onclick="copyChallengeLink()">🔗 카톡/링크로 바로 도전장 보내기</button>';
    var fr = chFriends();
    if (!fr.length) {
      h +=
        '<div class="fbcard"><h4>앱 안에서 바로 보내려면?</h4><p class="exptip">위 링크를 카톡으로 보내면 친구가 누르자마자 자동으로 친구 연결까지 돼요.</p></div>';
    } else {
      h += '<div class="fbcard"><h4>등록된 친구에게 바로 보내기</h4><div class="chpick">';
      for (var i = 0; i < fr.length; i++) {
        h +=
          '<button class="chpickbtn" onclick="sendChallenge(\'' +
          esc(fr[i].code) +
          '\')">' +
          '<b data-lgpick="' +
          i +
          '"></b><span>' +
          fr[i].points +
          '점</span></button>';
      }
      h += '</div></div>';
    }
    h += '<button class="btn-main ghost" onclick="goTab(\'league\')">리그로 돌아가기</button>';
  }
  h += '</div></div>' + tabBar('league');
  return h;
}
function openChallenge(id) {
  apiGet('api/challenge/' + encodeURIComponent(id))
    .then(function (d) {
      if (!d || !d.ok || !d.challenge) {
        toast('도전장을 열 수 없어요');
        return;
      }
      var c = d.challenge;
      if (!c.can_play) {
        toast('이미 끝난 도전장이에요');
        return;
      }
      var okAll = true,
        ids = [];
      for (var i = 0; i < c.ids.length; i++) {
        var q = findQ(c.qtype, c.ids[i]);
        if (!q) okAll = false;
        ids.push({ id: c.ids[i], rep: false });
      }
      if (!okAll) {
        toast('문제를 찾지 못했어요');
        return;
      }
      S.chMode = { type: c.qtype, ids: c.ids, accept: c.id };
      S.chStart = Date.now();
      startQueue(c.qtype, ids, {});
      toast(displaySafe(c.creator) + '님의 도전장 · 같은 5문제');
    })
    .catch(function () {
      toast('지금은 도전장을 열 수 없어요');
    });
}
function displaySafe(s) {
  return String(s || '').replace(/[<>]/g, '');
}
function chSeenIds() {
  try {
    var v = JSON.parse(LS.get('vl.chSeen') || '[]');
    return Array.isArray(v) ? v : [];
  } catch (e) {
    return [];
  }
}
function chMarkSeen(id) {
  var list = chSeenIds();
  if (list.indexOf(id) < 0) {
    list.push(id);
    LS.set('vl.chSeen', JSON.stringify(list.slice(-80)));
  }
}
function homeChallengeOpen(id) {
  chMarkSeen(id);
  openChallengeReview(id);
}
function homeDoneBanner() {
  var done = S.lg && S.lg.challenges && S.lg.challenges.done ? S.lg.challenges.done : [];
  var seen = chSeenIds();
  for (var i = 0; i < done.length; i++) {
    var c = done[i];
    if (!c.mine || c.o_correct == null || seen.indexOf(c.id) >= 0) continue;
    return (
      '<div class="ch-home-ban" onclick="homeChallengeOpen(\'' +
      esc(c.id) +
      '\')">' +
      '<div><b>⚔️ ' +
      esc(c.opponent || '친구') +
      '님이 도전장을 풀었어요</b>' +
      '<small>' +
      (c.qtype === 'v' ? '어휘' : '문법') +
      ' 5문제 · ' +
      esc(chWinnerTitle(c, '무승부')) +
      '</small></div>' +
      '<button class="chgo" type="button">결과 보기</button></div>'
    );
  }
  return '';
}
function homeChallengeBanner() {
  var inc = S.lg && S.lg.challenges && S.lg.challenges.incoming ? S.lg.challenges.incoming : [];
  if (!inc.length) return homeDoneBanner();
  var c = inc[0];
  var extra = inc.length > 1 ? ' 외 ' + (inc.length - 1) + '건' : '';
  return (
    '<div class="ch-home-ban" onclick="openChallenge(\'' +
    esc(c.id) +
    '\')">' +
    '<div><b>⚔️ ' +
    esc(c.creator || '친구') +
    '님이 도전장을 보냈어요!' +
    extra +
    '</b>' +
    '<small>' +
    (c.qtype === 'v' ? '어휘' : '문법') +
    ' 5문제 · 기록 비공개 (풀면 공개!)</small></div>' +
    '<button class="chgo" type="button">바로 풀기</button></div>'
  );
}
