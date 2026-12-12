/* ---------------- 출석 체크판 ---------------- */
var CK_REWARD = [30, 50, 80, 40, 50, 60, 100];
function ckN() {
  return Math.max(0, Math.min(7, num(LS.get('vl.ck.n'), 0)));
}
function ckLast() {
  return LS.get('vl.ck.last') || '';
}
function ckClaimable() {
  return ckN() < 7 && ckLast() !== todayStr() && activeOn(todayStr()) > 0;
}
function ckClaim() {
  if (!ckClaimable()) {
    if (ckN() >= 7) toast('7일 출석을 모두 채웠어요');
    else if (ckLast() === todayStr()) toast('오늘 출석은 이미 받았어요');
    else toast('문제를 한 개 풀면 오늘 출석을 받을 수 있어요');
    return;
  }
  var n = ckN(),
    rew = CK_REWARD[n] || 30;
  addGems(rew);
  LS.set('vl.ck.n', n + 1);
  LS.set('vl.ck.last', todayStr());
  postScore('checkin');
  render();
  toast('출석 ' + (n + 1) + '일차 · 골드 코인 +' + rew + ' 받았어요');
}
/* ---------------- 소지품 · 효과 ---------------- */
function bagCount(id) {
  return num(LS.get('vl.bag.' + id), 0);
}
function addBag(id, n) {
  LS.set('vl.bag.' + id, Math.max(0, bagCount(id) + n));
}
function x2Today() {
  return LS.get('vl.x2') === todayStr();
}
function reviewBonusToday() {
  return LS.get('vl.reviewbonus') === todayStr();
}
function goldMul() {
  return x2Today() ? 2 : 1;
}
/* ---------------- 도전과제 ---------------- */
function missions() {
  const day = todayStr();
  const options = [
    ['new', 5, '새로운 표현 5개 학습', '어휘나 오늘의 표현을 처음 풀어요'],
    ['reviewed', 3, '오답 3개 복습', '전에 틀린 문제를 다시 풀어요'],
    ['s', 1, '말하기 한 세트', '7초 말하기를 끝까지 마쳐요'],
    ['combo', 5, '5문제 연속 정답', '한 세트에서 연속으로 맞혀요'],
  ];
  const newLeft = VOCAB.concat(EXPR).filter((q) => !LS.get(doneKey(q.id[0], q.id))).length;
  const wrongLeft = reviewSchedule().filter((q) => q.stage === 0 && !isDoneToday(q.type, q.id)).length;
  const available = { new: newLeft, reviewed: wrongLeft };
  const daily = options
    .filter(([kind, goal]) => !(kind in available) || available[kind] + dayCount(kind, day) >= goal)
    .map(([kind, goal, title, desc]) => ({
      id: 'day.' + day + '.' + kind,
      icon: ic('flag', 22),
      title,
      desc,
      goal,
      kind,
      reward: 10,
    }));
  const growth = [3, 7, 14, 30, 60, 100].map((goal, i) => ({
    id: 'growth.' + goal,
    icon: ic('paw', 22),
    title: '누적 학습 ' + goal + '일',
    desc: animalNameOf(equipSet()) + ' 성장 ' + (i + 1) + '단계',
    goal,
    kind: 'growth',
    reward: 20 * (i + 1),
  }));
  return daily.concat(growth, QUESTS);
}
function questProgress(kind) {
  if (kind === 'growth') return learningDays().length;
  if (['new', 'reviewed', 'combo', 's'].includes(kind)) return dayCount(kind, todayStr());
  if (kind === 'v') return solvedToday('v');
  if (kind === 'g') return solvedToday('g');
  if (kind === 'note') return LS.get('vl.flag.note') === todayStr() ? 1 : 0;
  if (kind === 'word') return wordCount();
  if (kind === 'buy') return LS.get('vl.flag.buy') === todayStr() ? 1 : 0;
  if (kind === 'streak') return streak();
  return 0;
}
function questClaimed(id) {
  return LS.get('vl.quest.' + id) === '1';
}
function claimableQuests() {
  return missions().filter((q) => !questClaimed(q.id) && questProgress(q.kind) >= q.goal).length;
}
function findQuest(id) {
  return missions().find((q) => q.id === id);
}
function viewQuests() {
  var rows = '';
  const list = missions();
  let prevGroup;
  for (const q of list) {
    const group =
      q.kind === 'growth' ? '누적 성장' : q.id.startsWith('day.') ? '데일리 미션' : '기본 도전과제';
    if (prevGroup !== group) rows += '<h2 class="quest-heading">' + group + '</h2>';
    prevGroup = group;
    var prog = Math.min(q.goal, questProgress(q.kind));
    var claimed = questClaimed(q.id);
    var pct = Math.round((prog / q.goal) * 100);
    var btn;
    if (claimed) btn = '<button disabled class="claim done">받음</button>';
    else if (prog >= q.goal)
      btn = '<button class="claim" data-id="' + q.id + '" onclick="claimQuest(this)">보상 받기</button>';
    else btn = '<button disabled class="claim lock">' + prog + '/' + q.goal + '</button>';

    rows +=
      '<div class="quest">' +
      '<div class="qico">' +
      q.icon +
      '</div>' +
      '<div class="qbody"><h4>' +
      esc(q.title) +
      '</h4><p>' +
      esc(q.desc) +
      ' · ' +
      coinSVG(12) +
      ' ' +
      q.reward +
      '</p>' +
      '<div class="qbar"><i style="width:' +
      pct +
      '%"></i></div></div>' +
      btn +
      '</div>';
  }
  return (
    '<div class="wrap">' +
    topNav(
      '도전과제',
      '<div class="gempill"><span class="gem" role="img" aria-label="골드 코인">' +
        coinSVG(16) +
        '</span><b class="num">' +
        getGems() +
        '</b></div>'
    ) +
    '<div class="heroline"><span style="font-size:24px">🏁</span>' +
    '<div><b>학습 보상</b><small>조건을 채우면 골드 코인을 받을 수 있어요</small></div>' +
    '<span class="big-num num">' +
    claimableQuests() +
    '</span></div>' +
    rows +
    '</div>'
  );
}

function claimQuest(el) {
  var id = dset(el, 'id'),
    q = findQuest(id);
  if (!q || questClaimed(id)) return;
  if (questProgress(q.kind) < q.goal) {
    toast('아직 조건을 채우지 못했어요');
    return;
  }
  LS.set('vl.quest.' + id, '1');
  addGems(q.reward);
  render();
  toast(coinSVG(15) + ' 골드 코인 ' + q.reward + '개 받았어요!', true);
}
