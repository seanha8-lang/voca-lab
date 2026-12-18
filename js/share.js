/* ---------------- 표현 세트 공유 링크 ----------------
   앱주소/#set=v45,g12,e3 을 열면 그 표현들로 바로 학습을 시작합니다.
   - 어휘(v)·문법(g)·실전 표현(e) ID만 받고, 없는 ID는 건너뜁니다.
   - 처음 온 사람도 온보딩 없이 바로 풀고, 세트를 마친 뒤에 온보딩을 보여 줍니다.
   - 마이 → 공유 링크 만들기: 표현을 검색해 골라 링크를 복사합니다(인스타 릴스 설명란용).
   새 저장 키는 쓰지 않고, 기존 vl.* 기록은 평소 학습과 똑같이 쌓입니다. */
const SHARE_MAX = 10;

function shareParse(hash) {
  const m = /(?:^#|[#&])set=([^&]*)/.exec(String(hash || ''));
  if (!m) return null;
  let raw = m[1];
  try {
    raw = decodeURIComponent(raw);
  } catch (e) {}
  const seen = new Set();
  const items = [];
  for (const part of raw.split(/[\s,]+/)) {
    const id = part.trim().toLowerCase();
    const type = id[0];
    if (!/^[vge]\d+$/.test(id) || seen.has(id) || !findQ(type, id)) continue;
    seen.add(id);
    items.push({ type, id });
    if (items.length >= SHARE_MAX) break;
  }
  return items;
}

function shareLink(ids) {
  const base = location.origin + location.pathname;
  return base + '#set=' + ids.join(',');
}

function shareClearHash() {
  try {
    history.replaceState(history.state, '', location.pathname + location.search);
  } catch (e) {}
}

// Starts the set in the address bar. Returns true when a set link was handled.
function openSharedFromHash() {
  const items = shareParse(location.hash);
  if (items === null) return false;
  shareClearHash();
  if (!items.length) {
    toast('링크의 표현을 찾지 못했어요');
    return false;
  }
  try {
    Analytics.track('shared_set_opened', { count: items.length, onboarded: !!LS.get('vl.onboarded') });
  } catch (e) {}
  S.chMode = null;
  S.tab = 'learn';
  startQueue('shared', items, { kind: 'shared' });
  return true;
}

// After a shared set: newcomers see onboarding, everyone else goes home.
function finishSharedSet() {
  if (!LS.get('vl.onboarded')) return obStart(false);
  goHome();
}

if (typeof window !== 'undefined') {
  window.addEventListener('hashchange', function () {
    if (/[#&]set=/.test(location.hash)) openSharedFromHash();
  });
}

/* -------- 마이 → 공유 링크 만들기 -------- */
function sharePicked() {
  return (S.sharePick ||= []).filter((id) => findQ(id[0], id));
}
function shareRowFor(id) {
  const q = findQ(id[0], id);
  if (!q) return null;
  lessonIndex ??= makeLessonIndex();
  return lessonIndex.find((row) => row.id === id) || { id, label: '', title: questionLabel(q), subtitle: '' };
}
function shareToggle(id) {
  const picked = sharePicked();
  const at = picked.indexOf(id);
  if (at >= 0) picked.splice(at, 1);
  else if (picked.length >= SHARE_MAX) return toast('한 링크에는 ' + SHARE_MAX + '개까지 담을 수 있어요');
  else if (findQ(id[0], id)) picked.push(id);
  S.sharePick = picked;
  sharePaint();
  shareSearch();
}
function shareClear() {
  S.sharePick = [];
  sharePaint();
  shareSearch();
}
function shareMove(id, step) {
  const picked = sharePicked();
  const at = picked.indexOf(id);
  const to = at + step;
  if (at < 0 || to < 0 || to >= picked.length) return;
  [picked[at], picked[to]] = [picked[to], picked[at]];
  S.sharePick = picked;
  sharePaint();
}
function sharePaint() {
  const picked = sharePicked();
  const list = document.getElementById('share-picked');
  const out = document.getElementById('share-link');
  const count = document.getElementById('share-count');
  if (!list || !out) return;
  count.textContent = picked.length + ' / ' + SHARE_MAX;
  list.innerHTML = picked.length
    ? picked
        .map((id, i) => {
          const row = shareRowFor(id);
          return `<li><span><small>${esc(row.label)} · ${esc(id)}</small><b>${esc(row.title)}</b></span>
          <button type="button" class="iconbtn" onclick="shareMove('${id}',-1)" ${i ? '' : 'disabled'} aria-label="${esc(row.title)} 앞으로">↑</button>
          <button type="button" class="iconbtn" onclick="shareToggle('${id}')" aria-label="${esc(row.title)} 빼기">${ic('reset', 18)}</button></li>`;
        })
        .join('')
    : '<li class="share-empty">아래에서 표현을 검색해 골라 주세요.</li>';
  out.value = picked.length ? shareLink(picked) : '';
  document.getElementById('share-copy').disabled = !picked.length;
  document.getElementById('share-try').disabled = !picked.length;
  document.getElementById('share-reset').hidden = !picked.length;
}
function shareSearch(limit = 15) {
  const input = document.getElementById('share-query');
  const list = document.getElementById('share-results');
  const status = document.getElementById('share-status');
  if (!input || !list) return;
  const query = input.value.trim();
  if (!query) {
    status.textContent = '';
    list.replaceChildren();
    return;
  }
  const picked = new Set(sharePicked());
  const rows = searchLessons(query).filter((row) => findQ(row.id[0], row.id));
  status.textContent = rows.length ? '검색 결과 ' + rows.length + '개' : '검색 결과가 없어요. 다른 단어나 뜻으로 찾아보세요.';
  list.innerHTML =
    rows
      .slice(0, limit)
      .map((row) => {
        const on = picked.has(row.id);
        return `<button type="button" class="lesson-match share-match${on ? ' on' : ''}" aria-pressed="${on}" onclick="shareToggle('${row.id}')">
        <span><small>${esc(row.label)} · ${esc(row.id)}</small><strong>${esc(row.title)}</strong>${esc(row.subtitle)}</span>
        <i aria-hidden="true">${on ? ic('check', 18) : '+'}</i></button>`;
      })
      .join('') +
    (rows.length > limit
      ? `<button type="button" class="lesson-more" onclick="shareSearch(${limit + 15})">더 보기 · ${limit} / ${rows.length}</button>`
      : '');
}
function shareCopy() {
  const out = document.getElementById('share-link');
  const text = out?.value;
  if (!text) return;
  const done = () => toast('링크를 복사했어요. 릴스 설명란에 붙여 넣으세요');
  const fallback = () => {
    out.removeAttribute('readonly');
    out.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (e) {}
    out.setAttribute('readonly', '');
    ok ? done() : toast('길게 눌러 직접 복사해 주세요');
  };
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, fallback);
  else fallback();
}
function shareTry() {
  const picked = sharePicked();
  if (!picked.length) return;
  startQueue('shared', picked.map((id) => ({ type: id[0], id })), { kind: 'shared' });
}
function shareMounted() {
  sharePaint();
  shareSearch();
}
function viewShareLink() {
  return `<main class="wrap share">
    <div class="nav"><button class="iconbtn" onclick="goTab('my')" aria-label="마이로 돌아가기">${ic('back', 20)}</button>
      <h1>공유 링크 만들기</h1></div>
    <p class="share-guide">표현을 골라 링크를 복사해 릴스 설명란에 붙여 넣으세요. 링크를 연 사람은 바로 그 표현들을 풀어요.</p>
    <section class="surface share-box" aria-labelledby="share-title">
      <div class="pair"><h2 id="share-title">고른 표현</h2><span id="share-count">0 / ${SHARE_MAX}</span></div>
      <ol id="share-picked" class="share-picked"></ol>
      <label class="share-label" for="share-link">링크</label>
      <input id="share-link" class="share-link" readonly placeholder="표현을 고르면 링크가 만들어져요" onfocus="this.select()">
      <div class="share-actions">
        <button type="button" id="share-copy" class="primary" onclick="shareCopy()" disabled>${ic('note', 18)} 링크 복사</button>
        <button type="button" id="share-try" onclick="shareTry()" disabled>미리 풀어 보기</button>
      </div>
      <button type="button" id="share-reset" class="share-reset" onclick="shareClear()" hidden>모두 빼기</button>
    </section>
    <section role="search" aria-label="공유할 표현 검색">
      <div class="lesson-search">
        ${ic('search', 20)}
        <input id="share-query" type="search" placeholder="영어 또는 한국어로 검색" autocomplete="off"
          aria-label="공유할 어휘, 문법, 실전 표현 검색" aria-controls="share-results" maxlength="160"
          oninput="shareSearch()" onkeydown="if(event.key==='Enter'&&!event.isComposing)document.querySelector('.share-match')?.focus()">
      </div>
      <div id="share-status" role="status"></div>
      <div id="share-results"></div>
    </section>
  </main>${tabBar('my')}`;
}
