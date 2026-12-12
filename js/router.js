/* ---------------- 라우터 ---------------- */
function view() {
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
  const shop = S.screen === 'shop' && S.shopTab === 'char';
  const tabScroll = shop ? app.querySelector('.fit-tabs')?.scrollLeft || 0 : 0;
  let focusId = shop ? document.activeElement?.id : '';
  if (focusId === 'buy-cancel' || focusId === 'buy-confirm') focusId = 'fit-action';
  app.innerHTML = view() + sheetHTML() + dictHTML();
  if (shop) restoreShop(tabScroll, focusId);
  afterRender();
  saveLesson();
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
function viewLearn() {
  const saved = savedLesson();
  return hub(
    'learn',
    '학습',
    (saved
      ? menuRow('play', '이어서 학습하기', 'openDaily()', saved.qi + 1 + ' / ' + saved.q.length)
      : '') +
      vocabCard() +
      gramCard() +
      exprCard() +
      '<h2>빈칸부터 말하기까지</h2>' +
      menuRow('mic', 'run out of', 'startExample()', '다 써 버리다')
  );
}
function viewReview() {
  return hub(
    'review',
    '복습',
    reviewCard() +
      menuRow('note', '오답노트', 'openNotes("vocab")', noteCount() + '개') +
      menuRow('book', '내 단어장', 'go("wordbook")', wordCount() + '개') +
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
      (related.length
        ? menuRow('refresh', '방금 배운 표현 말하기', 'startSpeak("linked")', related.length + '개')
        : menuRow('book', '학습한 어휘로 말하기', 'goTab("learn")', '어휘 먼저 배우기')) +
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
      menuRow('gear', '화면 · 소리 · 알림 설정', 'openSettings()') +
      menuRow('book', '학습 가이드', 'tutorial()') +
      checkinCard() +
      planPanel() +
      pwaBanner()
  );
}
