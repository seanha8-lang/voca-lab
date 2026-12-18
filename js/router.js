/* ---------------- 라우터 ---------------- */
function view() {
  if (S.screen === 'voice') return voiceSettings();
  if (S.screen === 'shadow') return viewShadow();
  if (S.screen === 'loops') return viewLoops();
  if (S.screen === 'commute') return viewCommute();
  if (S.screen === 'loopdrill') return viewLoopDrill();
  if (S.screen === 'sharelink') return viewShareLink();
  if (S.screen === 'learn') return viewLearn();
  if (S.screen === 'my') return viewMy();
  if (S.screen === 'talk') return viewTalk();
  if (S.screen === 'review') return viewReview();
  if (S.screen === 'summary') return viewResult(true);
  if (S.screen === 'onboard') return viewOnboard();
  if (S.screen === 'expr') return viewExpr();
  if (S.screen === 'chfin') return viewChFin();
  if (S.screen === 'vocab') return viewVocab();
  if (S.screen === 'gram') return viewGram();
  if (S.screen === 'result') return viewResult();
  if (S.screen === 'speak') return viewSpeak();
  if (S.screen === 'shop') return viewShop();
  if (S.screen === 'quests') return viewQuests();
  if (S.screen === 'notes') return viewNotes();
  if (S.screen === 'wordbook') return viewWordbook();
  if (S.screen === 'study') return viewStudy();
  if (S.screen === 'level') return viewLevel();
  if (S.screen === 'league') return viewLeague();
  return viewHome();
}
function render() {
  var app = document.getElementById('app');
  if (!app) return;
  narrationRoute();
  handsFreeRoute();
  if (!(S.screen === 'speak' && S.spk?.phase === 'listen')) voiceAbort();
  if (S.screen !== 'shadow') stopShadow();
  if (S.screen !== 'commute') stopCommute();
  const shop = S.screen === 'shop' && S.shopTab === 'char';
  const tabScroll = shop ? app.querySelector('.fit-tabs')?.scrollLeft || 0 : 0;
  let focusId = shop ? document.activeElement?.id : '';
  if (focusId === 'buy-cancel' || focusId === 'buy-confirm') focusId = 'fit-action';
  carouselStop();
  app.innerHTML = view() + sheetHTML() + dictHTML();
  if (shop) restoreShop(tabScroll, focusId);
  if (S.screen === 'learn') {
    for (const active of app.querySelectorAll('.packs .pk.on')) {
      const strip = active.parentElement;
      const right = active.getBoundingClientRect().right - strip.getBoundingClientRect().right;
      if (right > 0) strip.scrollLeft = right + 12;
    }
  }
  afterRender();
  if (narrationJob?.feedback) updateNarrationUI();
  saveLesson();
  morningRendered();
  voiceMounted();
  if (S.screen === 'shadow') shadowMounted();
  if (S.screen === 'commute') commuteMounted();
  if (S.screen === 'home') carouselMounted();
  if (S.screen === 'sharelink') shareMounted();
  if (inLesson()) handsFreeMounted();
}
function go(scr) {
  if (scr === 'shop') prepShop();
  S.screen = scr;
  S.sheet = '';
  S.dict = '';
  render();
  scrollTop();
}
function goTab(t) {
  if (t === 'league' && !S.lgBusy) lgLoad();
  S.tab = t;
  S.screen = t;
  S.sheet = '';
  S.dict = '';
  render();
  scrollTop();
}
function goHome() {
  S.screen = 'home';
  S.tab = 'home';
  S.sheet = '';
  S.dict = '';
  render();
  scrollTop();
}
/* ---------------- 탭바 (도전장 알림 포함) ---------------- */
function tabBar(active) {
  if (['study', 'level', 'league'].includes(active)) active = 'my';
  var items = [
    ['home', '홈', 'home'],
    ['learn', '학습', 'book'],
    ['talk', '말하기', 'mic'],
    ['review', '복습', 'refresh'],
    ['my', '마이', 'user'],
  ];
  var s = '<nav class="tabbar" aria-label="주요 화면">';
  var inc = S.lg && S.lg.challenges && S.lg.challenges.incoming ? S.lg.challenges.incoming.length : 0;
  for (var i = 0; i < items.length; i++) {
    s +=
      '<button class="tb' +
      (active === items[i][0] ? ' on' : '') +
      '" onclick="goTab(\'' +
      items[i][0] +
      '\')">' +
      ic(items[i][2], 23) +
      '<span>' +
      items[i][1] +
      '</span>' +
      (items[i][0] === 'my' && inc ? '<i class="tbadge">' + inc + '</i>' : '') +
      '</button>';
  }
  return s + '</nav>';
}
function menuRow(icon, title, action, detail = '') {
  return `<button class="row-link" onclick="${esc(action)}">${ic(icon, 22)}<span>${esc(title)}</span><small>${esc(detail)}</small>${ic('chev', 18)}</button>`;
}
function hub(screen, title, content) {
  return `<main class="wrap hub"><h1>${title}</h1>${content}</main>${tabBar(screen)}`;
}
// Keep search local to the Learn tab. Build the index only when first used.
let lessonIndex;
function makeLessonIndex() {
  const rows = [];
  function add(q, label, title, subtitle, fields) {
    const main = [title, subtitle].map(answerKey);
    const extra = fields
      .flat()
      .filter(Boolean)
      .map((text) => ({ text, key: answerKey(text) }));
    rows.push({ id: q.id, label, title, subtitle, main, extra });
  }
  for (const q of VOCAB) {
    add(q, '어휘', q.expression || q.target || q.answer, q.mean, [
      q.answer,
      q.acceptedAnswers || [],
      q.ko,
      modelSentence(q),
      q.ex,
      q.exKo,
      q.situation || q.src?.replace('[어휘 출처] ', ''),
      q.review?.situation,
      PACK_LABEL[qPack('v', q)],
      q.review?.ko,
      q.review && modelSentence({ ...q, ...q.review }),
    ]);
  }
  for (const q of GRAMMAR) add(q, '문법', q.tag, q.ko, [q.model, PACK_LABEL[qPack('g', q)]]);
  for (const q of EXPR)
    add(q, '실전 표현', q.expr, q.ko, [
      q.title,
      q.sit,
      q.ex,
      q.exKo,
      q.keys.flatMap((key) => [key.w, key.m]),
    ]);
  for (const q of Object.values(SPEECH_BY_ID))
    add(q, q.sourceId ? '연계 말하기' : '말하기', q.native, q.ko, [
      q.w,
      q.sit,
      q.alts,
      q.keys.flat(),
      SPEECH_TOPICS[q.topic]?.name,
    ]);
  return rows;
}
function searchLessons(query) {
  const key = answerKey(query);
  if (!key) return [];
  lessonIndex ??= makeLessonIndex();
  const exact = [],
    prefix = [],
    contains = [],
    related = [];
  for (const row of lessonIndex) {
    if (row.main.includes(key)) exact.push(row);
    else if (row.main.some((s) => s.startsWith(key))) prefix.push(row);
    else if (row.main.some((s) => s.includes(key))) contains.push(row);
    else {
      const hit = row.extra.find((s) => s.key.includes(key));
      if (hit) related.push({ ...row, excerpt: hit.text });
    }
  }
  return exact.concat(prefix, contains, related);
}
function openSearchResult(id) {
  if (Object.hasOwn(SPEECH_BY_ID, id)) return startSpeak(id);
  const type = id[0];
  if (!findQ(type, id)) return;
  if (type === 'e') return startExpr(id);
  const due = srsDueIds(type).find((row) => row.id === id);
  startQueue(type, [due || { type, id }], { kind: 'search' });
}
function showLessonResults(limit = 15) {
  const query = document.getElementById('lesson-query').value.trim();
  document.getElementById('lesson-cards').hidden = !!query;
  document.getElementById('lesson-clear').hidden = !query;
  const status = document.getElementById('lesson-status');
  const list = document.getElementById('lesson-results');
  if (!query) {
    status.textContent = '';
    list.replaceChildren();
    return;
  }
  const rows = searchLessons(query);
  status.textContent = rows.length
    ? '검색 결과 ' + rows.length + '개'
    : '검색 결과가 없어요. 다른 단어나 뜻으로 찾아보세요.';
  const cards = rows
    .slice(0, limit)
    .map(
      (row) =>
        `<button class="lesson-match" data-lesson="${esc(row.id)}" onclick="openSearchResult(this.dataset.lesson)">
      <span><small>${esc(row.label)}</small><strong>${esc(row.title)}</strong>${esc(row.subtitle)}
        ${row.excerpt ? `<span class="lesson-excerpt">${esc(row.excerpt)}</span>` : ''}</span>
      ${ic('chev', 18)}</button>`
    )
    .join('');
  list.innerHTML =
    cards +
    (rows.length > limit
      ? `<button class="lesson-more" onclick="showLessonResults(${limit + 15})">더 보기 · ${limit} / ${rows.length}</button>`
      : '');
  if (limit > 15) list.children[limit - 15]?.focus({ preventScroll: true });
}
function clearLessonSearch() {
  const input = document.getElementById('lesson-query');
  input.value = '';
  showLessonResults();
  input.focus();
}
function lessonSearchKeyDown(event) {
  if (event.isComposing) return;
  if (event.key === 'Escape') clearLessonSearch();
  if (event.key === 'Enter') document.querySelector('.lesson-match')?.focus();
}
function lessonSearch() {
  return `<section role="search" aria-label="학습 검색">
    <div class="lesson-search">
      ${ic('search', 20)}
      <input id="lesson-query" type="search" placeholder="영어 또는 한국어로 검색" autocomplete="off"
        aria-label="어휘, 문법, 실전 표현, 말하기 검색" aria-controls="lesson-results" maxlength="160"
        oninput="showLessonResults()" onkeydown="lessonSearchKeyDown(event)">
      <button id="lesson-clear" hidden aria-label="검색어 지우기" onclick="clearLessonSearch()">${ic('reset', 20)}</button>
    </div>
    <div id="lesson-status" role="status"></div>
    <div id="lesson-results"></div>
  </section>`;
}
function viewLearn() {
  const saved = savedLesson();
  return hub(
    'learn',
    '학습',
    lessonSearch() +
      '<div id="lesson-cards">' +
      (saved
        ? menuRow('play', '이어서 학습하기', 'openDaily()', saved.qi + 1 + ' / ' + saved.q.length)
        : '') +
      handsFreeEntry() +
      vocabCard() +
      gramCard() +
      exprCard() +
      '<h2>빈칸부터 말하기까지</h2>' +
      menuRow('mic', 'run out of', 'startExample()', '다 써 버리다') +
      '</div>'
  );
}
function viewReview() {
  return hub(
    'review',
    '복습',
    reviewCard() +
      (typeof Mistakes !== 'undefined' ? Mistakes.panel() : '') +
      weakReviewHTML() +
      menuRow('note', '오답노트', 'openNotes("vocab")', noteCount() + '개') +
      menuRow('book', '내 단어장', 'go("wordbook")', wordCount() + '개') +
      menuRow('refresh', '저장한 반복 구간', 'go("loops")', shadowLoops().length + '개') +
      weakSpeechHTML() +
      weakPanel()
  );
}
function viewTalk() {
  const related = linkedSpeaking();
  return hub(
    'talk',
    '말하기',
    `<div class="surface talk-intro">${ic('mic', 36)}<h2>7초 영어 말하기</h2>
    <p>${esc(spkFeatured().ko)}</p><button class="primary" onclick="startSpeak()">7초 말하기 시작</button></div>` +
      menuRow('speaker', '쉐도잉 연습', 'startShadow()', '듣고 따라 말하기') +
      menuRow('play', '자동 듣기', 'go("commute")', '5~30분') +
      (related.length
        ? menuRow('refresh', '방금 배운 표현 말하기', 'startSpeak("linked")', related.length + '개')
        : menuRow('book', '방금 배운 표현 말하기', 'goTab("learn")', '어휘 먼저 배우기')) +
      '<h2>상황별 영어 말하기</h2>' +
      Object.entries(SPEECH_TOPICS)
        .map(([id, topic]) => menuRow('chat', topic.name, `startSpeak("${id}")`))
        .join('')
  );
}
function viewMy() {
  const invitations = S.lg?.challenges?.incoming?.length || 0;
  return hub(
    'my',
    '마이',
    `<button class="surface who" onclick="openNickSheet()">${mascotSVG(85, equipSet(), true)}
      <span>${esc(LS.get('vl.nick') || '학습자')}<small>누적 학습 ${learningDays().length}일 · 연속 ${streak()}일</small></span>${ic('pen', 19)}</button>` +
      menuRow(
        'league',
        '리그 · 친구 · 1:1 대결',
        'goTab("league")',
        invitations ? '도전장 ' + invitations + '개' : ''
      ) +
      menuRow('store', '상점 · 캐릭터 꾸미기', 'go("shop")', getGems() + ' 골드') +
      menuRow('gift', '데일리 미션 · 성장 보상', 'go("quests")', claimableQuests() + '개 달성') +
      menuRow('chart', '학습 통계', 'goTab("study")') +
      menuRow('level', '내 어휘력', 'goTab("level")') +
      menuRow('flag', '맞춤 학습 설정', 'obStart(true)', '하루 ' + goalV() + '문제') +
      menuRow('mic', '음성 학습 · 해설 설정', 'go("voice")') +
      menuRow('gear', '화면 · 소리 · 알림 설정', 'openSettings()') +
      menuRow('book', '학습 가이드', 'tutorial()') +
      menuRow('sparkle', '공유 링크 만들기', 'go("sharelink")', '릴스 설명란용') +
      checkinCard() +
      planPanel() +
      pwaBanner()
  );
}
