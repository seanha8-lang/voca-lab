function topHome() {
  const nick = LS.get('vl.nick') || '학습자';
  return `<header class="brand-bar">
    <strong><svg width="31" height="32" viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
      <path d="M1 7Q1 4 4 5L13 9Q15 10 15 13V29L3 24Q1 23 1 20Z"/>
      <path d="M17 13Q17 10 19 9L30 5V20Q30 23 28 24L17 29Z" opacity=".72"/>
      ${star4(22, 5, 5, '#ffb538')}</svg>보카랩</strong>
    <button class="balance" onclick="goTab('study')" aria-label="연속 학습 ${streak()}일">
      <svg width="22" height="24" viewBox="0 0 24 24" aria-hidden="true"><path fill="#ff793c" d="M11 1C9 8 2 9 3 16a9 9 0 0 0 18-2c0-3-2-6-4-8q0 4-2 4Q16 5 11 1"/><path fill="#ffce49" d="M12 11Q11 14 8 16a4.5 4.5 0 1 0 8 2Q16 15 12 11"/></svg>${streak()}일</button>
    <button class="balance" onclick="go('shop')" aria-label="골드 코인 ${getGems()}개, 상점">${coinSVG(23)}${getGems()}</button>
    <button class="my-icon" onclick="goTab('my')" aria-label="${esc(nick)} 프로필">${mascotSVG(48, equipSet(), true)}</button>
  </header>`;
}

function landscape() {
  return `<svg viewBox="0 0 400 240" preserveAspectRatio="none" class="meadow" aria-hidden="true">
    <path fill="var(--hill)" d="M0 155Q50 142 146 198Q282 209 400 135V240H0Z"/>
    <path fill="var(--ground)" d="M0 207Q71 174 218 187T400 169V240H0Z"/>
    <g fill="var(--cloud)"><path d="M0 76Q11 63 20 70C22 39 68 45 67 74Q90 68 93 88H0Z"/><path d="M321 108Q324 94 340 95C344 66 383 70 385 91Q398 89 404 105Z"/></g>
    ${star4(85, 133, 9, '#ffbf41')}${star4(307, 52, 10, '#ffbf41')}${star4(101, 57, 5, 'white')}${star4(329, 135, 7, 'white')}
  </svg>`;
}

function dailyCount(date = todayStr()) {
  return ['v', 'g', 'e'].reduce((n, t) => n + dayCount(t, date), 0);
}

// 마지막 글자의 받침에 따라 '이/가'를 고릅니다. (영어 표현은 끝소리 기준으로 처리)
function afterParticle(word) {
  const text = String(word || '').trim().replace(/[.!?,"'”’)\]]+$/, '');
  const last = text.slice(-1);
  const code = last.charCodeAt(0);
  if (code >= 0xac00 && code <= 0xd7a3) return (code - 0xac00) % 28 ? '이' : '가';
  if (!last) return '가';
  return /[aoiuewylrnmhkgbpdjtcsfxzv]/i.test(last) ? '가' : '이';
}

/* ---------------- 홈 하단 3종 자동 회전 배너 ---------------- */
// 오늘의 표현은 홈 중간의 '오늘의 표현' 바로가기와 겹쳐서, 홈 맨 아래는
// 매일 달라지는 세 가지 행동(대결·상점·자동 듣기)을 4.5초마다 보여 줍니다.
const CAROUSEL_INTERVAL = 4500;
let _carTimer = null;
let _carIndex = 0;

function carouselSlides() {
  const gems = getGems();
  let target = null;
  for (const item of CATALOG) {
    if (!item.price || owned(item.id)) continue;
    if (!target || item.price < target.price) target = item;
  }
  let shopLine;
  let shopSub;
  if (target && gems >= target.price) {
    shopLine = `지금 골드 ${gems}개로 상점 구경하기`;
    shopSub = `「${target.name}」 살 수 있을 만큼 모았어요`;
  } else if (target) {
    shopLine = `${target.price - gems}개만 더 모으면 「${target.name}」 살 수 있어요`;
    shopSub = `지금 골드 ${gems}개 · 오늘 학습하면 금방 모여요`;
  } else {
    shopLine = `지금 골드 ${gems}개로 상점 구경하기`;
    shopSub = '새 꾸미기 아이템이 기다리고 있어요';
  }
  return [
    {
      key: 'league',
      emoji: '⚔️',
      tag: '친구 1:1 대결 · 리그',
      title: '친구에게 5문제 도전장 보내기',
      sub: '지금 리그 순위 확인하기',
      action: "goTab('league')",
      cta: '리그 가기',
      tone: 'violet',
      label: '친구 1:1 대결과 리그',
    },
    {
      key: 'shop',
      emoji: '🪙',
      tag: '캐릭터 상점 목표',
      title: shopLine,
      sub: shopSub,
      action: "go('shop')",
      cta: '상점 가기',
      tone: 'gold',
      label: '캐릭터 상점 목표',
    },
    {
      key: 'commute',
      emoji: '🎧',
      tag: '3분 자동 듣기',
      title: '이동 중·자기 전 틀어두는 복습 듣기',
      sub: '눈 감고 들어도 오늘 배운 표현이 남아요',
      action: "go('commute')",
      cta: '자동 듣기 켜기',
      tone: 'mint',
      label: '3분 자동 듣기',
    },
  ];
}

function homeCarousel() {
  const slides = carouselSlides();
  return `<section class="hcar" id="hcar" aria-roledescription="carousel" aria-label="오늘의 바로가기">
    <div class="hcar-view" id="hcar-view">
      <div class="hcar-track" id="hcar-track">
        ${slides
          .map(
            (s, i) => `<button type="button" class="hcar-slide ${s.tone}" data-slide="${i}" onclick="${s.action}" aria-label="${esc(s.label)}: ${esc(s.title)}" ${i ? 'aria-hidden="true" tabindex="-1"' : ''}>
          <span class="hcar-tag">${s.emoji} ${esc(s.tag)}</span>
          <span class="hcar-title">${esc(s.title)}</span>
          <span class="hcar-sub">${esc(s.sub)}</span>
          <span class="hcar-cta">${esc(s.cta)} →</span>
        </button>`
          )
          .join('')}
      </div>
    </div>
    <div class="hcar-dots" role="group" aria-label="배너 선택">
      ${slides
        .map(
          (s, i) =>
            `<button type="button" class="hcar-dot ${i ? '' : 'on'}" onclick="carouselGo(${i})" aria-label="${esc(
              s.label
            )}" ${i ? '' : 'aria-current="true"'}></button>`
        )
        .join('')}
    </div>
  </section>`;
}

function carouselStop() {
  if (_carTimer) {
    clearInterval(_carTimer);
    _carTimer = null;
  }
}

function carouselPaint() {
  const track = document.getElementById('hcar-track');
  if (!track) return;
  track.style.transform = `translateX(${-_carIndex * 100}%)`;
  const slides = track.querySelectorAll('.hcar-slide');
  const dots = document.querySelectorAll('#hcar .hcar-dot');
  slides.forEach((el, i) => {
    el.classList.toggle('on', i === _carIndex);
    el.setAttribute('aria-hidden', i === _carIndex ? 'false' : 'true');
    el.tabIndex = i === _carIndex ? 0 : -1;
  });
  dots.forEach((el, i) => {
    el.classList.toggle('on', i === _carIndex);
    if (i === _carIndex) el.setAttribute('aria-current', 'true');
    else el.removeAttribute('aria-current');
  });
}

function carouselGo(index) {
  const count = document.querySelectorAll('#hcar .hcar-slide').length || 1;
  _carIndex = ((index % count) + count) % count;
  carouselPaint();
  // 직접 넘기면 4.5초 카운트를 다시 시작해서 곧바로 또 넘어가지 않게 해요.
  carouselArm();
}

function carouselArm() {
  carouselStop();
  if (!document.getElementById('hcar-view')) return;
  _carTimer = setInterval(function () {
    if (document.hidden) return;
    carouselGo((_carIndex + 1) % 3);
  }, CAROUSEL_INTERVAL);
}

// render()가 홈을 다시 그릴 때마다 이전 타이머를 지우고 새로 붙입니다.
// (목록을 다시 그려도 타이머가 쌓이지 않도록 cleanup은 항상 먼저 합니다.)
function carouselMounted() {
  carouselStop();
  const view = document.getElementById('hcar-view');
  if (!view) return;
  carouselPaint();
  carouselArm();
  if (view.dataset.swipe) return;
  view.dataset.swipe = '1';
  let startX = null;
  let startY = null;
  view.addEventListener(
    'touchstart',
    function (e) {
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
    },
    { passive: true }
  );
  view.addEventListener(
    'touchend',
    function (e) {
      if (startX === null) return;
      const dx = e.changedTouches[0].clientX - startX;
      const dy = e.changedTouches[0].clientY - startY;
      startX = null;
      startY = null;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) carouselGo(_carIndex + (dx < 0 ? 1 : -1));
    },
    { passive: true }
  );
}

// 복습 탭(reviewCard)은 그대로 두고, 홈 하단은 세 가지 행동 배너를 씁니다.
// (복습은 복습 탭에서 안내)

function dailyCard(reviews, queue) {
  const goal = goalV(),
    count = dailyCount(),
    left = Math.max(0, goal - count);
  const due = reviews.length;
  const saved = savedLesson();
  const first = !LS.keys('vl.done.').length && !exprDoneCount();
  let cta = first ? '첫 학습 시작하기' : '오늘의 학습 시작하기';
  let savedLine = '';
  const wrong = yesterdayMistakes(reviews).some(morningMistake);
  if (wrong && left) cta = '어제 틀린 표현 다시 풀기';
  else if (due && left) cta = '복습부터 시작하기';
  if (!left) cta = '오늘의 학습 완료';
  if (saved) {
    cta = '이어서 학습하기';
    const labels = {
      daily: '맞춤 학습',
      review: '복습',
      mistakes: '오답 복습',
      weak: '약점 연습',
      expression: '표현 퀴즈',
      example: '표현 연습',
      v: '어휘',
      g: '문법',
    };
    const section = labels[saved.kind] || '학습';
    const progress = saved.qi + 1 + '/' + saved.q.length;
    savedLine = section + ' ' + progress + (saved.fb || saved.gramFb ? ' 해설을 봐요.' : '부터 이어가요!');
  }
  const line = morningGreeting(reviews, queue, left, savedLine, wrong);
  const mood = S.welcome ? 'welcome' : left ? 'idle' : 'goal';
  return `<div class="sky">${landscape()}
    <div class="hero-bubble" aria-live="polite">${line}</div>
    <button class="mascot-btn" onclick="pokeMascot()" aria-label="${esc(animalNameOf(equipSet()))}에게 인사하기">${mascotSVG(260, equipSet(), false, mood)}</button>
    </div><section class="daily surface">
    <div class="pair"><h1>오늘의 맞춤 학습</h1><b>${count}<span> / ${goal}문제</span></b></div>
    <progress value="${Math.min(goal, count)}" max="${goal}" aria-label="오늘 학습 진행률"></progress>
    <div class="pair summary"><span>${left ? '남은 문제 ' + left + '개' : '목표 달성'} · 복습 ${due}개</span>
    ${left ? `<span>${ic('clock', 16)} 약 ${Math.ceil(left * 0.6)}분</span>` : ''}</div>
    <button class="primary daily-start" onclick="openDaily()">${cta} ${ic('chev', 20)}</button>
  </section>`;
}

function weeklyCard() {
  const days = weekDates();
  const marks = days.map((date, i) => {
    const done = activeOn(date) > 0;
    const n = dailyCount(date);
    return `<div class="${date === todayStr() ? 'today' : ''}">${'월화수목금토일'[i]}
      <span class="${done ? 'studied' : ''}" title="${n}문제">${done ? ic('check', 17) : date.slice(-2)}</span></div>`;
  });
  return `<button class="surface weekly" onclick="goTab('study')">
    <div class="pair"><b>이번 주 학습</b><span>${days.filter((d) => activeOn(d) > 0).length} / 7일 ${ic('chev', 16)}</span></div>
    <div class="days">${marks.join('')}</div></button>`;
}

function viewHome() {
  const q = exprNext();
  const schedule = reviewSchedule(),
    due = srsDueIds(null, schedule);
  const queue = prepareMorning(due, schedule);
  const mistakes = due.filter(morningMistake).length;
  return `<main class="wrap dashboard">${topHome()}${loopCard()}${dailyCard(due, queue)}
    ${typeof focusHTML === 'function' ? focusHTML(queue) : ''}
    ${homeChallengeBanner()}
    ${mistakes ? menuRow('refresh', '남은 오답 복습하기', 'startMistakeReview()', mistakes + '개') : ''}
    <button class="surface shortcut" onclick="startSpeak()"><i>${ic('mic', 26)}</i>
      <span><b>7초 영어 말하기</b><small>${esc(spkFeatured().ko)}</small></span>${ic('chev', 20)}</button>
    <button class="surface shortcut phrase" onclick="startExpr()"><i>${ic('chat', 25)}</i>
      <span><em>오늘의 표현 · ${esc(q.title)}</em><b>${esc(q.expr)}</b><small>${esc(q.ko)}</small></span>${ic('chev', 20)}</button>
    ${weeklyCard()}${homeCarousel()}${pwaBanner()}</main>${tabBar('home')}`;
}
