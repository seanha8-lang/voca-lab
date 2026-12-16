/* ---------------- 설정 시트 ---------------- */
function openSettings() {
  S.sheet = 'settings';
  render();
}
function closeSheet() {
  S.sheet = '';
  S.buyId = '';
  S.themeId = '';
  render();
}
function closeSheetBg() {
  closeSheet();
}
function toggleAuto() {
  LS.set('vl.pref.auto', autoSpeak() ? '0' : '1');
  render();
}
function settingsSpeak() {
  if (S.screen === 'gram') speakGram();
  else if (S.screen === 'vocab') speakWord();
  else speak('This is how the mascot sounds.');
}

function topNav(title, right) {
  return (
    '<div class="nav">' +
    '<button class="iconbtn" onclick="goHome()" aria-label="뒤로 가기">' +
    ic('back', 20) +
    '</button>' +
    '<h1>' +
    title +
    '</h1>' +
    (right || '') +
    '</div>'
  );
}
function isStandaloneApp() {
  try {
    return (
      (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
      window.navigator.standalone === true
    );
  } catch (e) {
    return false;
  }
}
function pwaBanner() {
  if (isStandaloneApp() || LS.get('vl.pwa.hide') === '1') return '';
  return (
    '<div class="pwa-ban">' +
    '<img class="pwa-ico" src="icon-192.png" alt="보카 랩 아이콘">' +
    '<div class="pwa-txt"><b>홈 화면에 앱으로 추가하기</b><span>주소창 없이 전체 화면으로 바로 열려요</span></div>' +
    '<button class="pwa-go" onclick="openPwaGuide()">방법 보기</button>' +
    '<button class="pwa-x" onclick="dismissPwaBanner()" aria-label="안내 닫기">×</button>' +
    '</div>'
  );
}
function openPwaGuide() {
  S.sheet = 'pwa';
  render();
}
function dismissPwaBanner() {
  LS.set('vl.pwa.hide', '1');
  render();
}

function checkinCard() {
  var n = ckN(),
    ready = ckClaimable(),
    todayStudied = activeOn(todayStr()) > 0;
  var cells = '';
  for (var i = 0; i < 7; i++) {
    var done = i < n,
      now = i === n && ready;
    cells +=
      '<div class="ckcell' +
      (done ? ' done' : '') +
      (now ? ' now' : '') +
      '">' +
      '<b>' +
      (done ? '✓' : '+' + CK_REWARD[i]) +
      '</b><span>' +
      (i + 1) +
      '일</span></div>';
  }
  var btn;
  if (n >= 7) btn = '<button class="btn-main ghost ckbtn" disabled>7일 출석 완료!</button>';
  else if (ckLast() === todayStr())
    btn = '<button class="btn-main ghost ckbtn" disabled>오늘 출석 완료</button>';
  else if (ready)
    btn =
      '<button class="btn-main ckbtn" onclick="ckClaim()">' +
      ic('check', 18) +
      ' 출석 받기 · +' +
      CK_REWARD[n] +
      '골드</button>';
  else
    btn =
      '<button class="btn-main ghost ckbtn" disabled>' +
      (todayStudied ? '오늘 출석을 받을 수 있어요' : '문제 1개 풀면 출석 가능') +
      '</button>';
  return (
    '<section class="panel">' +
    '<div class="panel-head"><h3>7일 출석 체크판</h3><span class="link">' +
    n +
    '/7</span></div>' +
    '<div class="ckgrid">' +
    cells +
    '</div>' +
    '<div class="cknote">매일 한 문제만 풀어도 출석이 쌓여요. 1일차 +30 · 2일차 +50 · 3일차 +80골드</div>' +
    btn +
    '</section>'
  );
}
/* ---------------- 학습 기록 ---------------- */
function viewStudy() {
  var d = last7(),
    total7 = 0,
    max = 1,
    counts = [],
    i;
  for (i = 0; i < 7; i++) {
    counts.push(dailyCount(d[i]));
    total7 += counts[i];
    if (counts[i] > max) max = counts[i];
  }

  var rows = '';
  for (var j = 13; j >= 0; j--) {
    var dd = dateKeyOffset(-j),
      n = dailyCount(dd);
    var w = n ? Math.max(6, Math.round((n / max) * 100)) : 0;
    var parts = dd.split('-');
    rows +=
      '<div class="drow' +
      (dd === todayStr() ? ' today' : '') +
      '">' +
      '<span class="dd">' +
      num(parts[1], 1) +
      '/' +
      num(parts[2], 1) +
      ' <em>' +
      weekLabel(dd) +
      '</em></span>' +
      '<div class="dbar"><i style="width:' +
      w +
      '%"></i></div>' +
      '<b class="num">' +
      n +
      '</b></div>';
  }

  return (
    '<div class="wrap">' +
    '<div class="nav"><h1 class="jua" style="font-size:23px">학습 기록</h1><span class="spacer"></span>' +
    '<div class="gempill"><span class="gem" role="img" aria-label="골드 코인">' +
    coinSVG(16) +
    '</span><b class="num">' +
    getGems() +
    '</b></div></div>' +
    '<div class="heroline"><span style="font-size:24px">🔥</span>' +
    '<div><b>연속 학습 ' +
    streak() +
    '일째</b><small>' +
    (streak() ? '오늘도 이어가면 기록이 늘어나요' : '오늘 한 문제면 기록이 시작돼요') +
    '</small></div>' +
    '<span class="big-num num">' +
    streak() +
    '</span></div>' +
    '<div class="statgrid">' +
    '<div class="stat"><span>누적 학습 문제</span><b class="num">' +
    (solvedWordCount() + solvedGramCount() + exprDoneCount()) +
    '<i>개</i></b></div>' +
    '<div class="stat"><span>최근 정답률</span><b class="num">' +
    accuracyPct() +
    '<i>%</i></b></div>' +
    '<div class="stat"><span>최근 7일 문제</span><b class="num">' +
    total7 +
    '<i>개</i></b></div>' +
    '<div class="stat"><span>모은 골드 코인</span><b class="num">' +
    getGems() +
    '<i>' +
    coinSVG(14) +
    '</i></b></div>' +
    '</div>' +
    '<section class="panel">' +
    '<div class="panel-head"><h3>오늘의 학습</h3><span class="link">' +
    todayStr().slice(5).replace('-', '/') +
    '</span></div>' +
    '<div class="trow"><span><i style="background:#8B72FF"></i>어휘</span><b class="num">' +
    solvedToday('v') +
    '</b><em>문제</em></div>' +
    '<div class="trow"><span><i style="background:#3B82F6"></i>문법</span><b class="num">' +
    solvedToday('g') +
    '</b><em>문제</em></div>' +
    '<div class="trow"><span>실전 표현</span><b class="num">' +
    solvedToday('e') +
    '</b><em>문제</em></div>' +
    '<div class="trow"><span>말하기</span><b class="num">' +
    solvedToday('s') +
    '</b><em>세트</em></div>' +
    '<div class="trow"><span><i style="background:#0FA968"></i>정답</span><b class="num">' +
    num(LS.get('vl.dc.' + todayStr() + '.o'), 0) +
    '</b><em>문제</em></div>' +
    '</section>' +
    (typeof Mistakes !== 'undefined' ? Mistakes.panel() : '') +
    '<section class="panel">' +
    '<div class="panel-head"><h3>최근 14일</h3><span class="link">문제 수</span></div>' +
    rows +
    '</section>' +
    '</div>' +
    tabBar('study')
  );
}

/* ---------------- 내 어휘력 ---------------- */
function planPanel() {
  var head =
    '<div class="panel-head"><h3>나의 학습 플랜</h3>' +
    '<button class="link" onclick="obStart(true)">' +
    (LS.get('vl.onboarded') ? '다시 보기' : '설정하기') +
    ' ' +
    ic('chev', 12) +
    '</button></div>';
  if (!LS.get('vl.onboarded')) {
    return (
      '<section class="panel">' +
      head +
      '<p style="margin:0;font-size:11.5px;color:var(--ink3);font-weight:600;line-height:1.6">하루 목표와 관심 분야를 고르면 홈과 학습 화면이 내게 맞춰져요.</p></section>'
    );
  }
  var tps = prefTopics(),
    tp = [],
    lb,
    i;
  for (i = 0; i < tps.length; i++) {
    lb = obLabel(OB_TOPICS, tps[i]);
    if (lb) tp.push(lb);
  }
  return (
    '<section class="panel">' +
    head +
    progv('하루 목표', '문제 ' + goalV() + '개 · 약 ' + goalMinutes(goalV()) + '분') +
    progv(
      '주된 목적',
      prefPurpose()
        ? obEmoji(OB_PURPOSES, prefPurpose()) + ' ' + esc(obLabel(OB_PURPOSES, prefPurpose()))
        : '아직 없음'
    ) +
    progv('현재 수준', prefLevel() ? esc(obLabel(OB_LEVELS, prefLevel())) : '아직 없음') +
    progv('관심 분야', tp.length ? esc(tp.join(' · ')) : '아직 없음') +
    '</section>'
  );
}
function viewLevel() {
  var solved = solvedWordCount(),
    target = VOCAB.length;
  var pct = Math.min(100, Math.round((solved / target) * 100));
  var lv = vocaLevel();

  var levels = [],
    seen = {},
    i,
    q;
  for (i = 0; i < VOCAB.length; i++) {
    q = VOCAB[i];
    if (!seen[q.level]) {
      seen[q.level] = { lv: q.level, total: 0, done: 0 };
      levels.push(seen[q.level]);
    }
    seen[q.level].total++;
    if (LS.get(doneKey('v', q.id))) seen[q.level].done++;
  }
  levels.sort(function (a, b) {
    return a.lv - b.lv;
  });
  var lvRows = '';
  for (i = 0; i < levels.length; i++) {
    var L = levels[i],
      p = Math.round((L.done / L.total) * 100);
    lvRows +=
      '<div class="lvline"><span class="lvl">레벨 ' +
      L.lv +
      '</span>' +
      '<div class="track"><i style="width:' +
      p +
      '%"></i></div>' +
      '<b class="num">' +
      L.done +
      '/' +
      L.total +
      '</b></div>';
  }

  return (
    '<div class="wrap">' +
    '<div class="nav"><h1 class="jua" style="font-size:23px">내 어휘력</h1><span class="spacer"></span>' +
    '<div class="gempill"><span class="gem" role="img" aria-label="골드 코인">' +
    coinSVG(16) +
    '</span><b class="num">' +
    getGems() +
    '</b></div></div>' +
    '<div class="gauge">' +
    '<div class="gwrap">' +
    ringSVG(pct, 'var(--purple)', 92, 9) +
    '<div><b class="num">' +
    pct +
    '%</b><small>어휘력</small></div></div>' +
    '<div class="gbody"><h3>Lv.' +
    lv +
    ' · ' +
    (lv < 4 ? '새싹 학습자' : lv < 8 ? '단어 수집가' : '어휘 사냥꾼') +
    '</h3>' +
    '<p>' +
    (solved ? '지금까지 ' + solved + '단어를 내 것으로 만들었어요.' : '첫 단어를 익히면 여기에 기록돼요.') +
    '</p>' +
    '<div class="lvrow"><span>다음 레벨</span><div class="track"><i style="width:' +
    pct +
    '%"></i></div>' +
    '<span class="num">' +
    solved +
    '/' +
    target +
    '</span></div></div>' +
    '</div>' +
    '<div class="statgrid">' +
    '<div class="stat"><span>익힌 단어</span><b class="num">' +
    solved +
    '<i>개</i></b></div>' +
    '<div class="stat"><span>저장한 단어</span><b class="num">' +
    wordCount() +
    '<i>개</i></b></div>' +
    '<div class="stat"><span>익힌 문법</span><b class="num">' +
    solvedGramCount() +
    '<i>개</i></b></div>' +
    '<div class="stat"><span>오답노트</span><b class="num">' +
    noteCount() +
    '<i>개</i></b></div>' +
    '</div>' +
    planPanel() +
    weakPanel() +
    '<section class="panel">' +
    '<div class="panel-head"><h3>레벨별 어휘</h3><span class="link">푼 문제 기준</span></div>' +
    (lvRows || '<div class="empty" style="padding:18px"><p>아직 기록이 없어요</p></div>') +
    '</section>' +
    '<button class="btn-main" onclick="startVocab()" style="margin-bottom:9px">' +
    ic('book', 18) +
    ' 어휘 학습하기</button>' +
    '<button class="btn-main ghost" onclick="go(\'wordbook\')">' +
    ic('book', 18) +
    ' 내 단어장 열기</button>' +
    '</div>' +
    tabBar('level')
  );
}
function openNickSheet() {
  S.homeNickVal = LS.get('vl.nick') || (S.lg && S.lg.me && S.lg.me.nickname) || '';
  S.sheet = 'nick';
  render();
  setTimeout(function () {
    try {
      var el = document.getElementById('homeNickInp');
      if (el) el.focus();
    } catch (e) {}
  }, 60);
}
function saveHomeNick() {
  var v = String(S.homeNickVal || '').trim();
  if (!v) {
    toast('닉네임을 입력해 주세요');
    return;
  }
  LS.set('vl.nick', v);
  closeSheet();
  toast(v + '님으로 바꿨어요');
  try {
    apiPost('api/profile', { nickname: v })
      .then(function (d) {
        if (d && d.ok) lgLoad();
      })
      .catch(function () {});
  } catch (e) {}
}
function cycleMode() {
  const current = prefMode();
  setMode(current === 'dark' ? '' : current === 'light' ? 'dark' : 'light');
}
function notificationSettings() {
  const { time, days, zone } = reminderPlan();
  const configured = !!morningApi();
  const supported = window.isSecureContext && 'Notification' in window;
  const blocked = !supported || Notification.permission === 'denied';
  const push = configured && 'serviceWorker' in navigator && 'PushManager' in window;
  const active = LS.get('vl.morning.enabled') === '1';
  const { verified, busy, notice } = morningLink;
  const on =
    active &&
    push &&
    !blocked &&
    Notification.permission === 'granted' &&
    verified === JSON.stringify({ time, days, zone });
  let status = notice;
  if (busy) status = '서버에서 예약을 확인하고 있어요.';
  else if (!supported) status = '이 브라우저에서는 알림을 지원하지 않아요. 시간과 요일만 저장돼요.';
  else if (blocked) status = '사이트 설정에서 알림을 허용해 주세요. 발송을 확인할 수 없어요.';
  else if (!notice) {
    if (!configured) status = '발송 서버가 연결되지 않았어요. 시간과 요일만 이 기기에 저장돼요.';
    else if (!push) status = 'Web Push를 지원하지 않아요. iPhone에서는 홈 화면에 앱을 추가해 주세요.';
    else if (on) status = `예약됨 · 기기 시간 기준 ${time} · ${days.map((day) => '일월화수목금토'[day]).join(' ')}`;
    else if (active) status = '기존 예약을 확인할 수 없어요.';
    else status = '예약 전이에요. 동의하면 구독 정보와 시간대, 요일, 시간을 서버에 보내요. 복습 개수가 잠금 화면에 표시될 수 있어요.';
  }
  return `<section class="morning-settings" aria-label="아침 영어 알림">
    <label class="setrow"><b>아침 영어 알림</b><input type="time" value="${time}" required
      onchange="changeMorning(this)" aria-label="알림 시간" ${busy ? 'disabled' : ''}></label>
    <div class="morning-days" role="group" aria-label="알림 요일">${[1, 2, 3, 4, 5, 6, 0]
      .map(
        (day) =>
          `<button aria-pressed="${days.includes(day)}" data-day="${day}" aria-label="${'일월화수목금토'[day]}요일"
         onclick="changeMorning(this)" ${busy ? 'disabled' : ''}>${'일월화수목금토'[day]}</button>`
      )
      .join('')}</div>
    <p role="status">${esc(status)}</p>
    <div class="morning-action">
      ${active && !on && !blocked && push && !busy ? '<button onclick="syncMorning(true)">다시 연결</button>' : ''}
      <button onclick="toggleReminder()" ${busy || (!active && (blocked || (configured && !push))) ? 'disabled' : ''}>
        ${active ? '예약 해제' : configured ? '동의하고 알림 예약' : '권한 허용 후 알림 미리보기'}</button>
    </div>
  </section>`;
}
