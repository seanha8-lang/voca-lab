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

// 홈에서만 쓰는 '오늘의 원어민 표현' 호기심 훅 카드.
function exprHookCard() {
  const q = exprNext();
  return `<section class="rvc" style="background:#F3F0FF;border:1px solid #E0D5FF">
    <div class="rvc-top" style="color:#5B21B6"><span style="background:#7C3AED;color:#fff;border-radius:999px;padding:2px 10px;font-size:12px;font-weight:700">오늘의 원어민 표현</span></div>
    <div class="rvc-sub" style="color:#3F1D8A;font-weight:700;font-size:15.5px;margin-top:7px">💬 "${esc(q.expr)}"${afterParticle(q.expr)} 무슨 뜻일까요?</div>
    <div class="rvc-sub" style="color:#6D5AA8">원어민이 매일 쓰는 표현 1개만 보고 가세요</div>
    <div class="rvc-row"><span class="chip" style="background:#EDE6FF;color:#5B21B6">${esc(q.title)}</span>
      <button class="go" style="background:#7C3AED" onclick="startExpr('${esc(q.id)}')">뜻 보기 →</button></div>
  </section>`;
}

// 복습 탭(reviewCard)은 그대로 두고, 홈에서는 복습을 다 마친 자리에만 호기심 훅 카드를 씁니다.
function homeReviewCard(schedule = reviewSchedule(), due = srsDueIds(null, schedule)) {
  if (!due.length && schedule.length) return exprHookCard();
  return reviewCard(schedule, due);
}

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
  return `<main class="wrap dashboard">${topHome()}${dailyCard(due, queue)}
    ${typeof focusHTML === 'function' ? focusHTML(queue) : ''}
    ${homeChallengeBanner()}
    ${mistakes ? menuRow('refresh', '남은 오답 복습하기', 'startMistakeReview()', mistakes + '개') : ''}
    <button class="surface shortcut" onclick="startSpeak()"><i>${ic('mic', 26)}</i>
      <span><b>7초 영어 말하기</b><small>${esc(spkFeatured().ko)}</small></span>${ic('chev', 20)}</button>
    <button class="surface shortcut phrase" onclick="startExpr()"><i>${ic('chat', 25)}</i>
      <span><em>오늘의 표현 · ${esc(q.title)}</em><b>${esc(q.expr)}</b><small>${esc(q.ko)}</small></span>${ic('chev', 20)}</button>
    ${weeklyCard()}${homeReviewCard(schedule, due)}${pwaBanner()}</main>${tabBar('home')}`;
}
