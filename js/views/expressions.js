/* ---------------- 오늘의 표현 ---------------- */
function exprById(id) {
  for (var i = 0; i < EXPR.length; i++) if (EXPR[i].id === id) return EXPR[i];
  return null;
}
function exprDone(id) {
  return !!LS.get('vl.expr.done.' + id);
}
function exprNext() {
  var i;
  for (i = 0; i < EXPR.length; i++) if (!exprDone(EXPR[i].id)) return EXPR[i];
  // 전 과정을 마친 뒤에는 현지 날짜를 기준으로 매일 다른 표현을 복습해요.
  const day = Math.floor(Date.parse(todayStr()) / 86400000);
  return EXPR[day % EXPR.length];
}
function exprDoneCount() {
  var n = 0,
    i;
  for (i = 0; i < EXPR.length; i++) if (exprDone(EXPR[i].id)) n++;
  return n;
}
function exprCard() {
  var q = exprNext(),
    done = exprDone(q.id),
    total = exprDoneCount();
  return (
    '<section class="learn expr">' +
    '<div class="learn-row">' +
    '<div>' +
    '<div class="learn-kicker">' +
    ic('speaker', 14) +
    ' 오늘의 표현 · ' +
    total +
    '/' +
    EXPR.length +
    '일 완료</div>' +
    '<div class="learn-title">' +
    esc(q.title) +
    '</div>' +
    '<div class="learn-sub">' +
    (done ? '모든 표현을 배웠어요. 오늘의 복습을 시작해 볼까요?' : esc(q.sit)) +
    '</div>' +
    '</div>' +
    '<div class="exday">DAY<br><b>' +
    q.day +
    '</b></div>' +
    '</div>' +
    '<div class="exquote">' +
    esc(q.expr) +
    '</div>' +
    '<button class="btn-main exprbtn" onclick="startExpr()">' +
    ic('play', 18) +
    ' ' +
    (done ? '오늘의 표현 복습하기' : '오늘 표현 배우기') +
    '</button>' +
    '</section>'
  );
}
function startExpr(id) {
  var q = id ? exprById(id) : exprNext();
  if (!q) return;
  S.exprId = q.id;
  S.exprStage = 'lesson';
  S.exprReward = null;
  S.exprQi = 0;
  S.exprFb = null;
  S.exprTyped = '';
  S.exprPicked = [];
  S.screen = 'expr';
  S.sheet = '';
  S.dict = '';
  render();
  const selected = typeof document !== 'undefined' && document.querySelector?.('.daychips .on');
  if (selected) {
    const strip = selected.parentElement;
    strip.scrollLeft +=
      selected.getBoundingClientRect().left -
      strip.getBoundingClientRect().left -
      (strip.clientWidth - selected.offsetWidth) / 2;
  }
  scrollTop();
}
function exprDayChips() {
  var s = '<div class="daychips" style="text-align:center" role="group" aria-label="표현 학습일 선택">',
    i,
    q;
  for (i = 0; i < EXPR.length; i++) {
    q = EXPR[i];
    s +=
      '<button class="daychip' +
      (S.exprId === q.id ? ' on' : '') +
      (exprDone(q.id) ? ' done' : '') +
      '" aria-label="' +
      q.day +
      '일차 ' +
      esc(q.title) +
      (exprDone(q.id) ? ' 완료' : '') +
      '" aria-pressed="' +
      (S.exprId === q.id) +
      '" onclick="startExpr(\'' +
      q.id +
      '\')">' +
      q.day +
      (exprDone(q.id) ? ' ✓' : '') +
      '</button>';
  }
  return s + '</div>';
}
// Match the introduction's existing cards to the same player as the
// two exercises. The keys and their translations share one highlighted chip.
function expressionReading(q) {
  const line = (id, role, text) => ({ id, role, text });
  return [
    { rows: [
      line('expression', 'sentence', q.expr),
      line('translation', 'translation', q.ko),
      ...q.keys.flatMap((k, i) => [line('key' + i, 'term', k.w), line('key' + i, 'meaning', k.m)]),
      line('nuance', 'note', q.nuance),
    ] },
    { extra: true, rows: [
      line('example', 'example', q.ex),
      line('meaning', 'translation', q.exKo),
      line('tip', 'note', q.tip),
    ] },
  ];
}
function exprKeysHTML(q) {
  var s = '<div class="keychips">',
    i;
  for (i = 0; i < q.keys.length; i++) {
    s +=
      '<button class="keychip" data-reading="key' + i + '" data-w="' +
      esc(q.keys[i].w) +
      '" onclick="tapWord(event,this)">' +
      esc(q.keys[i].w) +
      '<small>' +
      esc(q.keys[i].m) +
      '</small></button>';
  }
  return s + '</div>';
}
function viewExpr() {
  var q = exprById(S.exprId);
  if (!q) q = exprNext();

  var h = '<div class="wrap">';
  h +=
    '<div class="nav"><button class="iconbtn" onclick="goHome()" aria-label="뒤로 가기">' +
    ic('back', 20) +
    '</button>' +
    '<h1>오늘의 표현</h1>' +
    '<div class="gempill"><span class="gem" role="img" aria-label="골드 코인">' +
    coinSVG(16) +
    '</span><b class="num">' +
    getGems() +
    '</b></div></div>';
  h += exprDayChips();
  h +=
    '<section class="exhead"><span class="exbadge">DAY ' +
    q.day +
    '</span>' +
    '<h2 class="jua">' +
    esc(q.title) +
    '</h2><p>' +
    esc(q.sit) +
    '</p></section>';
  h +=
    '<div class="expression-reading"><section class="exprcard">' +
    '<div class="exlabel">핵심 표현</div>' +
    '<div class="exline" data-reading="expression">' +
    tapWords(q.expr) +
    '</div>' +
    '<div class="exipa">' +
    esc(q.ipa) +
    '</div>' +
    '<div class="exko" data-reading="translation">' +
    esc(q.ko) +
    '</div>' +
    narrationControls() +
    '</section>';
  h += exprKeysHTML(q);
  h += '<div class="fbcard fbtip"><h4>표현의 뉘앙스</h4><p data-reading="nuance">' + esc(q.nuance) + '</p></div>';
  h +=
    '<div class="fbcard"><h4>이렇게 써요</h4><div class="exline2" data-reading="example">' +
    tapWords(q.ex) +
    '</div>' +
    '<div class="exko2" data-reading="meaning">' +
    esc(q.exKo) +
    '</div>' +
    '<button class="inlinebtn" data-text="' +
    esc(q.ex) +
    '" onclick="speakText(this)">' +
    ic('speaker', 14) +
    ' 예문 듣기</button></div>';
  h += '<div class="fbcard"><h4>한 번 더 짚어요</h4><p class="exptip" data-reading="tip">' + esc(q.tip) + '</p></div></div>';
  h +=
    '<button class="btn-main" onclick="exprQuizStart()" style="margin-top:4px">' +
    ic('bolt', 18) +
    ' 응용 퀴즈 ' +
    q.qs.length +
    '문제 풀기</button>';
  h +=
    '<p class="exfoot">' +
    (exprDone(q.id)
      ? '응용 퀴즈 두 문제를 한 표현으로 집계해요.'
      : '두 문제에 모두 답하고 처음 완료하면 골드 코인 15개와 리그 점수 20점을 받아요.') +
    '</p>';
  return h + '</div>' + tabBar('learn');
}
function exprQuizStart() {
  const expr = exprById(S.exprId);
  const queue = expr.qs.map((q, part) => ({ type: 'e', id: expr.id, part }));
  startQueue('e', queue, { kind: 'expression' });
}
