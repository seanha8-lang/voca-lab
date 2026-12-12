/* ---------------- 상점 공통 ---------------- */
function prepShop() {
  S.preview = equipSet();
  S.previewStack = [];
  S.selItem = '';
  S.selSet = '';
  S.sheet = '';
}
function shopTabs() {
  var tabs = [
    ['char', '캐릭터', 'level'],
    ['theme', '테마', 'sun'],
    ['item', '아이템', 'gift'],
  ];
  var s = '<div class="shoptabs" role="tablist">';
  for (var i = 0; i < tabs.length; i++) {
    s +=
      '<button class="' +
      (S.shopTab === tabs[i][0] ? 'on' : '') +
      '" onclick="shopTab(\'' +
      tabs[i][0] +
      '\')">' +
      ic(tabs[i][2], 16) +
      tabs[i][1] +
      '</button>';
  }
  return s + '</div>';
}
function shopTab(t) {
  S.shopTab = t;
  S.selItem = '';
  S.selSet = '';
  S.sheet = '';
  render();
  scrollTop();
}

function previewUndo() {
  if (!S.previewStack.length) return;
  var last = S.previewStack.pop();
  try {
    S.preview = JSON.parse(last);
  } catch (e) {}
  S.selItem = '';
  render();
}
function previewReset() {
  S.previewStack.push(JSON.stringify(S.preview));
  S.preview = emptyPreview();
  S.selItem = '';
  render();
  toast('미리보기를 처음 모습으로 돌렸어요');
}
function toggleOwned() {
  S.ownedOnly = !S.ownedOnly;
  render();
}

function selectItem(id) {
  var it = catById(id);
  if (!it) return;
  S.previewStack.push(JSON.stringify(S.preview));
  S.preview[it.slot] = id;
  S.selItem = id;
  S.selSet = '';
  render();
}
function equipItem(id) {
  var it = catById(id);
  if (!it || !owned(id)) return;
  setEquip(it.slot, id);
  S.preview[it.slot] = id;
  render();
  toast(it.slot === 'animal' ? it.name + '와(과) 함께하게 됐어요' : it.name + ' 장착했어요');
}
function unequipItem(id) {
  var it = catById(id);
  if (!it) return;
  setEquip(it.slot, '');
  S.preview[it.slot] = defaultEquip(it.slot);
  render();
  toast(it.name + ' 벗었어요');
}

/* ---------------- 캐릭터 탭 ---------------- */
function shopChar() {
  var pv = S.preview || equipSet();
  var sel = S.selItem ? catById(S.selItem) : null;
  var stage =
    '<div class="stage">' +
    '<div class="stage-floor"></div>' +
    '<div class="stage-tools">' +
    '<button class="stage-tool" onclick="previewUndo()" aria-label="되돌리기"' +
    (S.previewStack.length ? '' : ' disabled') +
    '>' +
    ic('undo', 17) +
    '</button>' +
    '<button class="stage-tool" onclick="previewReset()" aria-label="초기화">' +
    ic('refresh', 17) +
    '</button>' +
    '</div>' +
    '<div class="stage-badge">' +
    ic('level', 12) +
    ' Lv.' +
    vocaLevel() +
    ' · ' +
    esc(animalNameOf(pv)) +
    '</div>' +
    '<button class="stage-mascot" onclick="mascotShock(\'.stage-mascot .mascot-svg\')" aria-label="캐릭터, 톡 치면 놀라요">' +
    mascotSVG(178, pv) +
    '</button>' +
    '<div class="stage-name">' +
    (sel ? esc(sel.name) + (owned(sel.id) ? '' : ' · 미리보기') : '지금 입은 모습') +
    '</div>' +
    '</div>';

  var row =
    '<div class="ownedrow"><div style="flex:1">' +
    '<b>보유한 아이템만 보기</b><small>' +
    (S.ownedOnly ? '산 아이템만 모았어요' : '아직 못 산 아이템도 보여요') +
    '</small></div>' +
    '<button class="switch' +
    (S.ownedOnly ? ' on' : '') +
    '" onclick="toggleOwned()" aria-label="보유한 아이템만 보기"><i></i></button>' +
    '</div>';

  var cats = '';
  for (var i = 0; i < SLOTS.length; i++) {
    var sl = SLOTS[i];
    cats +=
      '<button class="cat' +
      (S.cat === sl.id ? ' on' : '') +
      '" onclick="pickCat(\'' +
      sl.id +
      '\')">' +
      ic(sl.icon, 19) +
      sl.name +
      '</button>';
  }
  cats +=
    '<button class="cat' +
    (S.cat === 'set' ? ' on' : '') +
    '" onclick="pickCat(\'set\')">' +
    ic('gift', 19) +
    '세트</button>';
  cats = '<div class="catbar">' + cats + '</div>';

  var body;
  if (S.cat === 'set') {
    body = '';
    for (var j = 0; j < SETS.length; j++) body += setCard(SETS[j]);
  } else {
    var list = slotItems(S.cat),
      cards = '',
      shown = 0;
    for (var k = 0; k < list.length; k++) {
      var it = list[k];
      if (S.ownedOnly && !owned(it.id)) continue;
      cards += itemCard(it);
      shown++;
    }
    body = cards
      ? '<div class="itemgrid">' + cards + '</div>'
      : '<div class="empty" style="padding:26px 12px"><span class="em">🧺</span><b>아직 산 아이템이 없어요</b><p>토글을 끄면 이 칸의 모든 아이템을 볼 수 있어요.</p></div>';
  }

  return stage + row + cats + body;
}

function pickCat(id) {
  S.cat = id;
  S.selSet = '';
  S.selItem = '';
  render();
}

function itemCard(it) {
  var own = owned(it.id),
    sel = S.selItem === it.id;
  var onNow = equipOf(it.slot) === it.id;
  var look = {};
  for (var k in S.preview) if (S.preview.hasOwnProperty(k)) look[k] = S.preview[k];
  look[it.slot] = it.id;
  var price = own
    ? onNow
      ? '<span class="pr own">장착 중</span>'
      : '<span class="pr own">보유</span>'
    : '<span class="pr' + (sel ? '' : ' lock') + '">' + coinSVG(10) + ' ' + it.price + '</span>';
  return (
    '<button class="itemcard' +
    (sel ? ' sel' : '') +
    (own ? '' : ' locked') +
    '" onclick="selectItem(\'' +
    it.id +
    '\')">' +
    (onNow ? '<span class="tick">✓</span>' : '') +
    '<div class="ic">' +
    mascotSVG(62, look, true) +
    '</div>' +
    '<h4>' +
    esc(it.name) +
    '</h4>' +
    price +
    '</button>'
  );
}

function setCard(st) {
  var own = LS.get('vl.item.' + st.id) === '1';
  var sel = S.selSet === st.id;
  var look = emptyPreview(),
    chips = '';
  for (var i = 0; i < st.pieces.length; i++) {
    var p = catById(st.pieces[i]);
    if (!p) continue;
    look[p.slot] = p.id;
    chips += '<span class="piece' + (owned(p.id) ? ' own' : '') + '">' + esc(p.name) + '</span>';
  }
  return (
    '<button class="setcard' +
    (sel ? ' sel' : '') +
    '" onclick="selectSet(\'' +
    st.id +
    '\')">' +
    '<div class="sic">' +
    mascotSVG(72, look, true) +
    '</div>' +
    '<div class="sb"><h4>' +
    esc(st.name) +
    (own ? ' <span class="piece own">보유</span>' : '') +
    '</h4>' +
    '<p>' +
    esc(st.desc) +
    '</p>' +
    '<div class="piecechips">' +
    chips +
    '</div>' +
    '<div class="pr">' +
    (own ? '전체 장착하기' : coinSVG(12) + ' ' + st.price + ' 골드') +
    '</div>' +
    '</div></button>'
  );
}

function selectSet(id) {
  var st = setById(id);
  if (!st) return;
  var look = emptyPreview();
  for (var i = 0; i < st.pieces.length; i++) {
    var p = catById(st.pieces[i]);
    if (p) look[p.slot] = p.id;
  }
  S.previewStack.push(JSON.stringify(S.preview));
  S.preview = look;
  S.selSet = id;
  S.selItem = '';
  render();
}

function shopCta() {
  if (S.shopTab !== 'char') return '';
  if (S.selSet) {
    var st = setById(S.selSet);
    if (!st) return '';
    var ownSet = LS.get('vl.item.' + st.id) === '1';
    return (
      '<div class="ctabar">' +
      '<div class="nm"><b>' +
      esc(st.name) +
      '</b><small>' +
      (ownSet
        ? '모든 조각을 함께 입혀요'
        : coinSVG(12) + ' ' + st.price + ' 골드 · 조각 ' + st.pieces.length + '개') +
      '</small></div>' +
      (ownSet
        ? '<button class="btn-main" onclick="wearSet(\'' + st.id + '\')">전체 장착</button>'
        : '<button class="btn-main" onclick="askBuy(\'set\',\'' + st.id + '\')">세트 구매</button>') +
      '</div>'
    );
  }
  if (!S.selItem) {
    return '<div class="ctabar"><div class="nm"><b>아이템을 눌러 미리 입혀 보세요</b><small>마음에 들면 골드 코인으로 살 수 있어요</small></div></div>';
  }
  var it = catById(S.selItem);
  if (!it) return '';
  var own = owned(it.id),
    on = equipOf(it.slot) === it.id;
  if (it.slot === 'animal' && own && on) {
    return (
      '<div class="ctabar"><div class="nm"><b>' +
      esc(it.name) +
      '</b><small>지금 이 캐릭터와 함께하고 있어요</small></div></div>'
    );
  }
  var right;
  if (!own)
    right =
      '<button class="btn-main" onclick="askBuy(\'item\',\'' +
      it.id +
      '\')">' +
      coinSVG(14) +
      ' ' +
      it.price +
      ' 골드 구매</button>';
  else if (on)
    right = '<button class="btn-main ghost" onclick="unequipItem(\'' + it.id + '\')">착용 해제</button>';
  else right = '<button class="btn-main" onclick="equipItem(\'' + it.id + '\')">장착하기</button>';
  return (
    '<div class="ctabar">' +
    '<div class="nm"><b>' +
    esc(it.name) +
    '</b><small>' +
    (slotMeta(it.slot) ? slotMeta(it.slot).name + ' · ' : '') +
    (own ? (on ? '지금 착용 중' : '보유한 아이템') : coinSVG(11) + ' ' + it.price + ' 골드') +
    '</small></div>' +
    right +
    '</div>'
  );
}

function wearSet(id) {
  var st = setById(id);
  if (!st) return;
  for (var i = 0; i < st.pieces.length; i++) {
    var p = catById(st.pieces[i]);
    if (!p || !owned(p.id)) continue;
    setEquip(p.slot, p.id);
    S.preview[p.slot] = p.id;
  }
  render();
  toast(st.name + ' 장착 완료!');
}

/* ---------------- 테마 탭 ---------------- */
function themeMock(t, mode) {
  var p = t[mode === 'dark' ? 'D' : 'L'];
  return (
    '<div class="tprev" style="background:linear-gradient(180deg,' +
    p.h1 +
    ',' +
    p.h2 +
    ')">' +
    '<div class="tpq" style="background:' +
    p.card +
    ';box-shadow:0 6px 14px rgba(20,20,45,.16)">' +
    '<div class="tpbar" style="width:58%;background:' +
    p.p +
    '"></div>' +
    '<div class="tpline" style="width:92%;background:' +
    p.line +
    '"></div>' +
    '<div class="tpline" style="width:74%;background:' +
    p.line +
    '"></div>' +
    '<div class="tpopt" style="background:' +
    p.card2 +
    ';border-color:' +
    p.line +
    '"></div>' +
    '<div class="tpopt" style="background:' +
    p.card2 +
    ';border-color:' +
    p.line +
    '"></div>' +
    '<div class="tpbtn" style="background:' +
    p.p +
    '"></div>' +
    '</div></div>'
  );
}
function themeMockBig(t, mode) {
  var p = t[mode === 'dark' ? 'D' : 'L'];
  return (
    '<div class="mprev" style="background:linear-gradient(180deg,' +
    p.h1 +
    ',' +
    p.h2 +
    ')">' +
    '<div class="tpq" style="background:' +
    p.card +
    ';box-shadow:0 10px 24px rgba(20,20,45,.2)">' +
    '<div class="tpbar" style="width:58%;background:' +
    p.p +
    '"></div>' +
    '<div class="tpline" style="width:92%;background:' +
    p.line +
    '"></div>' +
    '<div class="tpline" style="width:78%;background:' +
    p.line +
    '"></div>' +
    '<div class="tpline" style="width:64%;background:' +
    p.line +
    '"></div>' +
    '<div class="tpopt" style="background:' +
    p.card2 +
    ';border-color:' +
    p.line +
    '"></div>' +
    '<div class="tpopt" style="background:' +
    p.card2 +
    ';border-color:' +
    p.line +
    '"></div>' +
    '<div class="tpbtn" style="background:' +
    p.p +
    '"></div>' +
    '</div></div>'
  );
}

function shopTheme() {
  var mode = resolvedMode();
  var tog =
    '<div class="modetog">' +
    '<button class="' +
    (mode === 'light' ? 'on' : '') +
    '" onclick="setMode(\'light\')">' +
    ic('sun', 15) +
    '라이트</button>' +
    '<button class="' +
    (mode === 'dark' ? 'on' : '') +
    '" onclick="setMode(\'dark\')">' +
    ic('moon', 15) +
    '다크</button>' +
    '</div>';

  var grid = '<div class="themegrid">';
  var cur = LS.get('vl.theme') || 'theme_sky';
  for (var i = 0; i < THEMES.length; i++) {
    var t = THEMES[i];
    var own = t.price === 0 || LS.get('vl.item.' + t.id) === '1';
    var on = cur === t.id;
    grid +=
      '<button class="themecard' +
      (on ? ' on' : '') +
      '" onclick="openTheme(\'' +
      t.id +
      '\')">' +
      (on ? '<span class="onflag">사용 중</span>' : '') +
      themeMock(t, mode) +
      '<h4>' +
      esc(t.name) +
      '</h4>' +
      '<div class="pr' +
      (t.price === 0 ? ' free' : '') +
      '">' +
      (t.price === 0 ? '무료' : own ? '보유' : coinSVG(11) + ' ' + t.price + ' 골드') +
      '</div></button>';
  }
  grid += '</div>';

  return (
    tog +
    grid +
    '<div class="panel"><div class="panel-head"><h3>테마 안내</h3><span class="link">라이트 · 다크</span></div>' +
    '<p style="margin:0;font-size:11.5px;color:var(--ink3);font-weight:600;line-height:1.6">테마를 바꾸면 홈, 퀴즈 화면, 버튼 색까지 앱 전체가 함께 바뀌어요. 라이트와 다크 모드 모두 색을 따로 갖고 있어요.</p></div>'
  );
}

function openTheme(id) {
  S.themeId = id;
  S.themeMode = resolvedMode();
  S.sheet = 'theme';
  render();
}
function themeMode(m) {
  S.themeMode = m;
  render();
}

function buyTheme(id) {
  var t = themeById(id);
  if (!t) return;
  var own = t.price === 0 || LS.get('vl.item.' + t.id) === '1';
  if (!own) {
    if (getGems() < t.price) {
      toast('골드 코인이 ' + (t.price - getGems()) + '개 부족해요');
      return;
    }
    setGems(getGems() - t.price);
    LS.set('vl.item.' + t.id, '1');
    LS.set('vl.flag.buy', todayStr());
  }
  applyTheme(id);
  S.sheet = '';
  render();
  toast(t.name + ' 테마를 적용했어요');
}

/* ---------------- 아이템 탭 ---------------- */
function shopGoods() {
  var rows = '';
  for (var i = 0; i < GOODS.length; i++) {
    var g = GOODS[i],
      n = bagCount(g.id);
    var note = '';
    if (g.id === 'item_x2' && x2Today()) note = ' <span class="piece own">오늘 적용 중</span>';
    if (g.id === 'item_review' && reviewBonusToday()) note = ' <span class="piece own">오늘 적용 중</span>';
    var canUse = n > 0;
    if (g.id === 'item_hint' || g.id === 'item_skip') canUse = n > 0;
    rows +=
      '<div class="shopitem">' +
      '<div class="si">' +
      ic(g.icon, 22) +
      '</div>' +
      '<div class="sb"><h4>' +
      esc(g.name) +
      (n ? '<span class="countchip">' + n + '개</span>' : '') +
      note +
      '</h4>' +
      '<p>' +
      esc(g.desc) +
      '</p></div>' +
      '<div class="acts">' +
      '<button class="buy" onclick="buyGoods(\'' +
      g.id +
      '\')">' +
      coinSVG(12) +
      ' ' +
      g.price +
      '</button>' +
      (canUse ? '<button class="use" onclick="useGoods(\'' + g.id + '\')">사용</button>' : '') +
      '</div></div>';
  }
  return (
    '<div class="heroline" style="margin-bottom:10px"><span style="font-size:22px">🧰</span>' +
    '<div><b>학습 도우미 아이템</b><small>퀴즈를 풀 때 바로 쓸 수 있어요</small></div></div>' +
    rows
  );
}

function buyGoods(id) {
  var g = goodsById(id);
  if (!g) return;
  if (getGems() < g.price) {
    toast('골드 코인이 ' + (g.price - getGems()) + '개 부족해요');
    return;
  }
  setGems(getGems() - g.price);
  addBag(id, 1);
  LS.set('vl.flag.buy', todayStr());
  render();
  toast(g.name + ' 1개를 샀어요');
}

function useGoods(id) {
  var g = goodsById(id);
  if (!g) return;
  if (bagCount(id) < 1) {
    toast('가지고 있는 수량이 없어요');
    return;
  }
  if (id === 'item_x2') {
    if (x2Today()) {
      toast('오늘은 이미 골드 2배를 쓰고 있어요');
      return;
    }
    addBag(id, -1);
    LS.set('vl.x2', todayStr());
    render();
    toast('오늘 하루 골드 코인 2배!');
    return;
  }
  if (id === 'item_review') {
    if (reviewBonusToday()) {
      toast('오늘은 이미 복습 보너스를 쓰고 있어요');
      return;
    }
    addBag(id, -1);
    LS.set('vl.reviewbonus', todayStr());
    render();
    toast('오답 다시 풀기에서 골드 2배로 받아요');
    return;
  }
  if (id === 'item_streak') {
    var y = dateKeyOffset(-1);
    if (activeOn(y) > 0) {
      toast('어제도 학습을 했어요. 복구할 기록이 없어요');
      return;
    }
    addBag(id, -1);
    LS.set('vl.makeup.' + y, '1');
    render();
    toast('어제 기록을 채워 연속 학습을 이어 줬어요');
    return;
  }
  if (id === 'item_hint') {
    toast('어휘 문제에서 힌트를 한 번 더 볼 때 써요');
    return;
  }
  if (id === 'item_skip') {
    toast('문제 화면의 건너뛰기에 써요');
    return;
  }
}

/* ---------------- 상점 화면 ---------------- */
function viewShop() {
  if (!S.preview) prepShop();
  var body = S.shopTab === 'theme' ? shopTheme() : S.shopTab === 'item' ? shopGoods() : shopChar();
  return (
    '<div class="wrap shopwrap">' +
    topNav(
      '상점',
      '<div class="gempill"><span class="gem" role="img" aria-label="골드 코인">' +
        coinSVG(16) +
        '</span><b class="num">' +
        getGems() +
        '</b></div>'
    ) +
    shopTabs() +
    body +
    '</div>' +
    shopCta()
  );
}
