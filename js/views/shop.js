/* ---------------- 상점 공통 ---------------- */
function prepShop() {
  S.shopTab = 'char';
  S.cat = 'animal';
  S.buyId = S.buyKind = '';
  S.preview = equipSet();
  S.lastFit = '';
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
  var s = '<div class="shoptabs" role="group" aria-label="상점 메뉴">';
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
  S.sheet = '';
  render();
  scrollTop();
}

// Only the indicated slots change. A fitting always starts from the current
// preview, a transaction always starts from the saved wardrobe.
function piecesOf(product) {
  return product.pieces ? product.pieces.map(catById) : [product];
}
function withProduct(base, product) {
  const look = { ...base };
  for (const it of piecesOf(product)) look[it.slot] = it.id;
  return look;
}
function hasProduct(product) {
  return owned(product.id) || (product.pieces && product.pieces.every(owned)) || false;
}
function wearing(product) {
  return piecesOf(product).every((it) => equipOf(it.slot) === it.id);
}
function sameLook(left, right) {
  return SLOTS.every((sl) => left[sl.id] === right[sl.id]);
}
function choice() {
  return setById(S.selSet) || catById(S.selItem);
}
function rememberFit() {
  S.previewStack.push({
    preview: S.preview,
    lastFit: S.lastFit,
    cat: S.lastFit ? catById(S.lastFit)?.slot || 'set' : S.cat,
    selItem: catById(S.lastFit) ? S.lastFit : '',
    selSet: setById(S.lastFit) ? S.lastFit : '',
    ownedOnly: S.ownedOnly,
  });
  if (S.previewStack.length > 60) S.previewStack.shift();
}
function previewUndo() {
  if (!S.previewStack.length) return;
  Object.assign(S, S.previewStack.pop());
  render();
}
function previewReset() {
  rememberFit();
  S.preview = equipSet();
  S.lastFit = S.selSet = S.selItem = '';
  render();
  toast('저장된 착용 모습으로 돌아왔어요');
}
function toggleOwned() {
  const last = catById(S.lastFit) || setById(S.lastFit);
  if (!S.ownedOnly && last && !hasProduct(last)) {
    rememberFit();
    S.preview = equipSet();
    S.lastFit = S.selSet = S.selItem = '';
  }
  S.ownedOnly = !S.ownedOnly;
  render();
}
function pickCat(id) {
  if (S.cat === id) return;
  S.cat = id;
  S.selSet = id === 'set' && setById(S.lastFit) ? S.lastFit : '';
  S.selItem = catById(S.lastFit)?.slot === id ? S.lastFit : '';
  render();
  const header = document.querySelector('.fit-dock');
  if (header && header.classList.contains('compact')) window.scrollTo(0, header.offsetParent.offsetTop);
}
function tryProduct(it) {
  if (!it || choice() === it) return;
  rememberFit();
  S.preview = withProduct(S.preview || equipSet(), it);
  S.cat = it.slot || 'set';
  S.lastFit = it.id;
  S.selSet = it.pieces ? it.id : '';
  S.selItem = it.pieces ? '' : it.id;
  render();
}
function selectItem(id) {
  tryProduct(catById(id));
}
function selectSet(id) {
  tryProduct(setById(id));
}

function applyProduct(it, remove = false) {
  if (!it || !hasProduct(it) || (remove && !wearing(it))) return;
  for (const piece of piecesOf(it)) setEquip(piece.slot, remove ? '' : piece.id);
  prepShop();
  S.cat = it.slot || 'set';
  if (!remove) {
    S.lastFit = it.id;
    if (it.pieces) S.selSet = it.id;
    else S.selItem = it.id;
  }
  render();
  toast(it.name + (remove ? ' 착용 해제' : ' 장착 완료'));
}
function equipItem(id) {
  applyProduct(catById(id));
}
function unequipItem(id) {
  applyProduct(catById(id), true);
}
function wearSet(id) {
  applyProduct(setById(id));
}
function unwearSet(id) {
  applyProduct(setById(id), true);
}

function shopChar() {
  const look = S.preview;
  const chosen = choice() || catById(S.lastFit) || setById(S.lastFit);
  const preview = !sameLook(look, equipSet());
  const caption = chosen ? chosen.name : animalNameOf(look);
  // Keep the catalog's order for both the visible strip and keyboard traversal.
  const tabs = [...SLOTS, { id: 'set', name: '세트', icon: 'gift' }];
  const cats = tabs
    .map(
      ({ id, name, icon }) =>
        `<button id="slot-${id}" aria-pressed="${S.cat === id}" onclick="pickCat('${id}')">${ic(icon, 17)}${name}</button>`
    )
    .join('');
  const sets = S.cat === 'set';
  const list = (sets ? SETS : slotItems(S.cat)).filter((it) => !S.ownedOnly || hasProduct(it));
  const cards = list.map(sets ? setCard : itemCard).join('');
  return `<section class="boutique">
    <div class="fit-dock">
      <div class="fitting">
        <div class="fit-tag">Lv.${vocaLevel()} · ${esc(ANIMAL_NAME[animalKeyOf(look)])}</div>
        <button class="fit-pet" aria-label="${esc(animalNameOf(look))}에게 인사하기" onclick="mascotShock('.fit-pet .mascot-svg')">${mascotSVG(210, look)}</button>
        <div class="fit-title" aria-live="polite"><b>${esc(caption)}</b><span>${preview ? '미리보기' : '착용 중'}</span></div>
        <div class="fit-tools">
          <button id="fit-back" onclick="previewUndo()" aria-label="되돌리기" ${S.previewStack.length ? '' : 'disabled'}>${ic('undo', 19)}</button>
          <button id="fit-reset" onclick="previewReset()" aria-label="저장된 착용 모습으로 초기화">${ic('refresh', 19)}</button>
        </div>
      </div>
      <div class="fit-tabs" role="group" aria-label="상품 분류">${cats}</div>
    </div>
    <div class="fit-bar"><strong>${sets ? '세트' : slotMeta(S.cat).name} <small>${list.length}</small></strong>
      <button id="fit-owned" aria-pressed="${!!S.ownedOnly}" onclick="toggleOwned()"><i>${S.ownedOnly ? '✓' : ''}</i>보유한 상품만</button>
    </div>
    ${cards ? `<div class="fit-list ${sets ? 'sets' : ''}">${cards}</div>` : `<div class="empty"><b>보유한 상품이 없어요</b><button onclick="toggleOwned()">모든 상품 보기</button></div>`}
  </section>`;
}
function productArt(it) {
  if (GARMENT_DRAW[it.slot]) return garmentSVG(it);
  const face = ['eyes', 'mouth'].includes(it.slot);
  const look = withProduct(emptyPreview(S.preview.animal), it);
  if (face) look.body = S.preview.body;
  const art = mascotSVG(112, look, true);
  return face ? art.replace(/viewBox="[^"]+"/, 'viewBox="-225 121 450 377"') : art;
}
function priceBadge(it) {
  if (hasProduct(it))
    return wearing(it) ? '<span class="fit-on">✓ 장착 중</span>' : '<span class="fit-have">✓ 보유</span>';
  return `<span class="fit-price">${coinSVG(14)} ${it.price} 골드</span>`;
}
function itemCard(it) {
  return `<button class="fit-product" id="fit-${it.id}" aria-pressed="${S.selItem === it.id}" onclick="selectItem('${it.id}')">
    <span class="fit-art">${productArt(it)}</span><b>${esc(it.name)}</b>${priceBadge(it)}</button>`;
}
function setCard(st) {
  const chips = piecesOf(st)
    .map(
      (p) =>
        `<span class="fit-mini ${owned(p.id) ? 'have' : ''}" title="${esc(p.name)}" aria-label="${esc(p.name)} ${owned(p.id) ? '보유' : '미보유'}" role="img">${productArt(p)}<i>${owned(p.id) ? '✓' : '+'}</i></span>`
    )
    .join('');
  return `<button class="fit-product" id="fit-${st.id}" aria-pressed="${S.selSet === st.id}" onclick="selectSet('${st.id}')">
   <span class="fit-art">${mascotSVG(154, withProduct(S.preview, st), true)}</span>
   <span class="set-copy"><b>${esc(st.name)}</b><small>${esc(st.desc)}</small><span class="fit-pieces">${chips}</span>${priceBadge(st)}</span></button>`;
}
function shopCta() {
  if (S.shopTab !== 'char') return '';
  const it = choice();
  if (!it)
    return '<div class="ctabar"><div class="nm"><b>상품을 눌러 미리 입혀 보세요</b><small>구매하거나 장착하면 저장돼요.</small></div></div>';
  const set = !!it.pieces,
    own = hasProduct(it),
    on = wearing(it);
  const target = withProduct(equipSet(), it);
  const label = own ? (on ? '착용 해제' : set ? '전체 장착' : '장착하기') : set ? '세트 구매' : '구매하기';
  const action = own
    ? (set ? (on ? 'unwearSet' : 'wearSet') : on ? 'unequipItem' : 'equipItem') + `('${it.id}')`
    : `askBuy('${set ? 'set' : 'item'}','${it.id}')`;
  const hide = on && it.id === defaultEquip(it.slot);
  return `<div class="ctabar"><div class="nm"><b>${esc(it.name)}</b><small>${priceBadge(it)}${!sameLook(S.preview, target) ? ' · ' + esc(ANIMAL_NAME[animalKeyOf(target)]) + '에 적용' : ''}</small></div>
    ${hide ? '' : `<button id="fit-action" class="btn-main ${on ? 'ghost' : ''}" onclick="${action}">${label}</button>`}</div>`;
}

function purchaseProduct() {
  return S.buyKind === 'set' ? setById(S.buyId) : S.buyKind === 'item' ? catById(S.buyId) : null;
}
function purchaseSheet() {
  const it = purchaseProduct();
  if (!it) return '';
  const target = withProduct(equipSet(), it);
  const extras = !sameLook(S.preview, target);
  const duplicate = piecesOf(it).filter((p) => owned(p.id));
  const balance = getGems() - it.price;
  return `<div class="sheet-bg" onclick="closeSheetBg()"><div role="dialog" aria-modal="true" aria-labelledby="buy-title" class="sheet buy-sheet" onclick="event.stopPropagation()">
   <h3 id="buy-title">${esc(it.name)} 구매</h3>
   <div class="buy-preview">${mascotSVG(146, target, true)}</div>
   <b>구매 후 · ${esc(animalNameOf(target))}</b>
   ${extras ? `<p class="buy-note">${S.preview.animal !== target.animal ? '미리 본 동물(' + esc(animalNameOf(S.preview)) + ')은 포함되지 않아요. ' : ''}저장된 착용 모습에 선택한 상품만 적용해요.</p>` : ''}
   ${
     it.pieces
       ? `<p class="hint">${piecesOf(it)
           .map((p) => esc(p.name))
           .join(' · ')}</p>`
       : ''
   }
   ${duplicate.length ? `<p class="buy-note">이미 보유한 상품은 ${duplicate.map((p) => esc(p.name)).join(', ')}예요. 중복 구성품 차감 없이 ${it.price} 골드 전액을 지불해요.</p>` : ''}
   <p class="buy-price">${coinSVG(16)} ${getGems()} − ${it.price} = ${balance < 0 ? -balance + ' 골드 부족' : balance + ' 골드'}</p>
   <div class="buy-actions"><button id="buy-cancel" class="btn-main ghost" onclick="closeSheet()">취소</button><button id="buy-confirm" class="btn-main" ${balance < 0 ? 'disabled' : ''} onclick="confirmBuy()">${it.price} 골드 구매</button></div>
   </div></div>`;
}
function confirmBuy() {
  if (S.sheet !== 'buy') return;
  const it = purchaseProduct();
  if (!it || hasProduct(it)) return closeSheet();
  if (getGems() < it.price) return toast('골드가 부족해요');
  if (!sameLook(S.buyBase, equipSet())) return closeSheet();
  // LS deliberately tolerates blocked storage. Verify the grant and debit
  // together so quota errors cannot consume a user's balance.
  const keys = [...new Set([it, ...piecesOf(it)].map((p) => 'vl.item.' + p.id))];
  const before = keys.map((key) => LS.get(key));
  const balance = getGems() - it.price;
  for (const key of keys) LS.set(key, '1');
  const granted = keys.every((key) => LS.get(key) === '1');
  if (granted) setGems(balance);
  if (!granted || getGems() !== balance) {
    keys.forEach((key, i) => (before[i] === null ? LS.del(key) : LS.set(key, before[i])));
    return toast('저장 공간을 확인해 주세요. 구매를 취소했어요.');
  }
  S.sheet = S.buyKind = S.buyId = '';
  LS.set('vl.flag.buy', todayStr());
  applyProduct(it);
  toast(it.name + ' 구매 완료! 바로 장착했어요');
}
function syncFitting() {
  if (S.screen !== 'shop') return;
  const dock = document.querySelector('.fit-dock');
  if (!dock) return;
  const cut = Math.max(0, dock.offsetHeight - 160);
  const shift = Math.min(cut, Math.max(0, -dock.getBoundingClientRect().top));
  dock.style.setProperty('--lift', shift + 'px');
  dock.classList.toggle('compact', shift > cut * 0.58);
}
function revealCategory(bar) {
  const tab = bar?.querySelector('[aria-pressed=true]');
  if (!tab) return;
  const edge = tab.getBoundingClientRect(),
    box = bar.getBoundingClientRect();
  if (edge.left < box.left || edge.right > box.right)
    bar.scrollLeft += edge.left - box.left - (box.width - edge.width) / 2;
}
function navigateCategory(event) {
  const tab = event.target;
  if (!tab.matches?.('.fit-tabs button') || event.altKey || event.ctrlKey || event.metaKey) return;
  const bar = tab.parentElement;
  let next;
  if (event.key === 'ArrowLeft') next = tab.previousElementSibling;
  else if (event.key === 'ArrowRight') next = tab.nextElementSibling;
  else if (event.key === 'Home') next = bar.firstElementChild;
  else if (event.key === 'End') next = bar.lastElementChild;
  else return;
  event.preventDefault();
  if (!next) return;
  // render() restores the focused button by id when it replaces the strip.
  next.focus({ preventScroll: true });
  if (next.getAttribute('aria-pressed') === 'true') revealCategory(bar);
  else next.click();
}
function restoreShop(tabScroll, focusId) {
  const bar = document.querySelector('.fit-tabs');
  if (!bar) return;
  bar.scrollLeft = tabScroll;
  revealCategory(bar);
  syncFitting();
  const buy = S.sheet === 'buy';
  for (const el of document.querySelectorAll('.shopwrap,.ctabar')) el.inert = buy;
  const focus = document.getElementById(buy ? 'buy-cancel' : focusId);
  if (focus && !focus.disabled) focus.focus({ preventScroll: true });
}
if (typeof window !== 'undefined' && window.addEventListener) {
  window.addEventListener('scroll', syncFitting, { passive: true });
  window.addEventListener('resize', () => {
    syncFitting();
    revealCategory(document.querySelector('.fit-tabs'));
  });
  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && S.sheet === 'buy') closeSheet();
    else if (S.screen === 'shop' && !S.sheet) navigateCategory(event);
  });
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
