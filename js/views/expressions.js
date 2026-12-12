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
  return EXPR[0];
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
    ' 오늘의 표현 · 14일</div>' +
    '<div class="learn-title">' +
    esc(q.title) +
    '</div>' +
    '<div class="learn-sub">' +
    (done ? '오늘은 마쳤어요 · 14일 중 ' + total + '일 완료' : esc(q.sit)) +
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
    (done ? '오늘 표현 다시 보기' : '오늘 표현 배우기') +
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
  scrollTop();
}
function exprDayChips() {
  var s = '<div class="daychips">',
    i,
    q;
  for (i = 0; i < EXPR.length; i++) {
    q = EXPR[i];
    s +=
      '<button class="daychip' +
      (S.exprId === q.id ? ' on' : '') +
      (exprDone(q.id) ? ' done' : '') +
      '" onclick="startExpr(\'' +
      q.id +
      '\')">' +
      q.day +
      (exprDone(q.id) ? ' ✓' : '') +
      '</button>';
  }
  return s + '</div>';
}
function exprKeysHTML(q) {
  var s = '<div class="keychips">',
    i;
  for (i = 0; i < q.keys.length; i++) {
    s +=
      '<button class="keychip" data-w="' +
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
    '<h1>오늘의 표현</h1><span class="spacer"></span>' +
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
    '<section class="exprcard">' +
    '<div class="exlabel">원어민 핵심 표현</div>' +
    '<div class="exline">' +
    tapWords(q.expr) +
    '</div>' +
    '<div class="exipa">' +
    esc(q.ipa) +
    '</div>' +
    '<div class="exko">' +
    esc(q.ko) +
    '</div>' +
    '<button class="explay" data-text="' +
    esc(q.expr) +
    '" onclick="speakText(this)">' +
    ic('speaker', 18) +
    ' 발음 듣기</button>' +
    '</section>';
  h += exprKeysHTML(q);
  h += '<div class="fbcard fbtip"><h4>🗣 Tutor_Jun의 뉘앙스 한 줄</h4><p>' + esc(q.nuance) + '</p></div>';
  h +=
    '<div class="fbcard"><h4>이렇게 써요</h4><div class="exline2">' +
    tapWords(q.ex) +
    '</div>' +
    '<div class="exko2">' +
    esc(q.exKo) +
    '</div>' +
    '<button class="inlinebtn" data-text="' +
    esc(q.ex) +
    '" onclick="speakText(this)">' +
    ic('speaker', 14) +
    ' 예문 듣기</button></div>';
  h += '<div class="fbcard"><h4>한 번 더 짚어요</h4><p class="exptip">' + esc(q.tip) + '</p></div>';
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
      : '두 문제를 마치면 골드 코인 15개와 리그 점수 20점을 받아요.') +
    '</p>';
  return h + '</div>' + tabBar('learn');
}
function exprQuizStart() {
  const expr = exprById(S.exprId);
  const queue = expr.qs.map((q, part) => ({ type: 'e', id: expr.id, part }));
  startQueue('e', queue, { kind: 'expression' });
}
