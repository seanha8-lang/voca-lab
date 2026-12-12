/* ---------------- 학습 목표 · 사용법 ---------------- */

var TUT2_TILES = ['I', 'usually', 'in the morning', 'drink', 'coffee'];
var TUT2_ANSWER = ['I', 'usually', 'drink', 'coffee', 'in the morning'];
var TUT3_ITEMS = [
  { id: 'hat_straw', name: '밀짚모자', price: 30 },
  { id: 'hat_wizard', name: '마법사 모자', price: 50 },
];

function obStart(fromHome) {
  if (!fromHome) {
    Analytics.track('onboarding_started');
    startQueue('v', [{ id: 'v45' }], { kind: 'trial' });
    return;
  }
  showPreferences(true);
}
function showPreferences(review = false) {
  S.ob = {
    review,
    goal: goalV(),
    purpose: prefPurpose(),
    level: prefLevel(),
    topics: prefTopics(),
    nick: LS.get('vl.nick') || '',
  };
  S.screen = 'onboard';
  S.sheet = '';
  render();
  scrollTop();
}
function skipOnboarding() {
  if (!LS.get('vl.onboarded')) Analytics.track('onboarding_skipped');
  LS.set('vl.onboarded', 1);
  S.ob = null;
  goHome();
  if (S.pendingCh) {
    S.sheet = 'ch_invite';
    render();
  }
}
function obFinish() {
  const o = S.ob;
  if (!o || o.tutorial) return goTab('my');
  if (o.nick.trim() && o.nick.trim() !== LS.get('vl.nick')) {
    LS.set('vl.nick', o.nick.trim());
    apiPost('api/profile', { nickname: o.nick.trim() }).catch(() => {});
  }
  LS.set('vl.pref.level', o.level);
  LS.set('vl.pref.purpose', o.purpose);
  LS.set('vl.pref.topics', JSON.stringify(o.topics));
  LS.set('vl.pref.dailyGoal', o.goal);
  LS.set('vl.onboarded', 1);
  S.ob = null;
  if (o.review) return goHome();
  Analytics.track('onboarding_completed', { goal: o.goal });
  if (S.pendingCh) {
    goHome();
    S.sheet = 'ch_invite';
    return render();
  }
  openDaily();
}
function obNext() {
  if (S.ob?.tutorial && S.ob.tut < 2) {
    S.ob.tut++;
    render();
    scrollTop();
  } else obFinish();
}
function obBack() {
  if (S.ob?.tutorial && S.ob.tut > 0) {
    S.ob.tut--;
    render();
    scrollTop();
  } else if (S.ob?.review) goTab('my');
  else skipOnboarding();
}
function tutorial() {
  S.ob = {
    review: true,
    tutorial: true,
    tut: 0,
    t1: { typed: '', res: '' },
    t2: { picked: [], res: '' },
    t3: { hat: '', gems: 120, owned: {}, msg: '' },
  };
  go('onboard');
}
function preferenceOptions(name, choices) {
  return `<div class="choices">${choices
    .map((item) => {
      const active = name === 'topics' ? S.ob.topics.includes(item.v) : S.ob[name] === item.v;
      const action =
        name === 'topics'
          ? `obToggleTopic('${item.v}')`
          : `S.ob.${name}=${JSON.stringify(item.v)};render()`;
      return `<button aria-pressed="${active}" onclick="${esc(action)}">${name === 'goal' ? item.v + '문제' : item.label}</button>`;
    })
    .join('')}</div>`;
}
function viewOnboard() {
  const o = S.ob;
  if (o.tutorial)
    return `<div class="wrap"><div class="pair"><button class="iconbtn" onclick="obBack()">${ic('back')}</button>학습 가이드</div>${obSlide()}<button class="primary" onclick="obNext()">${o.tut < 2 ? '다음' : '마치기'}</button></div>`;
  return `<main class="wrap setup">
    <div class="pair"><h1>맞춤 학습 설정</h1><button class="skip-intro" onclick="obBack()">${o.review ? '취소' : '건너뛰기'}</button></div>
    <section class="surface">
      <h2>영어 수준</h2>${preferenceOptions('level', OB_LEVELS)}
      <h2>학습 목적</h2>${preferenceOptions('purpose', OB_PURPOSES)}
      <h2>하루 목표</h2>${preferenceOptions('goal', OB_GOALS)}
      <details ontoggle="if(S.ob)S.ob.more=this.open" ${o.more ? 'open' : ''}>
        <summary>관심 분야와 닉네임 (선택)</summary>${preferenceOptions('topics', OB_TOPICS)}
        <input aria-label="닉네임" placeholder="닉네임" maxlength="14" value="${esc(o.nick)}" oninput="S.ob.nick=this.value">
      </details>
    </section>
    <button class="primary" onclick="obFinish()">${o.review ? '설정 저장' : '첫 학습 시작하기'}</button>
  </main>`;
}

function obToggleTopic(v) {
  if (!S.ob) return;
  var a = S.ob.topics,
    i = a.indexOf(v);
  if (i >= 0) a.splice(i, 1);
  else a.push(v);
  render();
}

function progv(k, v) {
  return '<div class="prow"><span>' + esc(k) + '</span><b>' + v + '</b></div>';
}

function obSlide() {
  var n = S.ob.tut;
  if (n === 0) return obSlide1();
  if (n === 1) return obSlide2();
  return obSlide3();
}
function obSlide1() {
  var t = S.ob.t1,
    fb = '';
  if (t.res) {
    fb =
      '<div class="okline ' +
      (t.res === 'ok' ? 'ok' : 'no') +
      '">' +
      (t.res === 'ok'
        ? '정답! 내가 빌릴 땐 borrow, 빌려줄 땐 lend예요.'
        : '내가 빌릴 땐 borrow예요. lend는 빌려주는 쪽!') +
      '</div>' +
      '<div class="tutmini"><div class="y"><b>정답 borrow</b>내가 남의 것을 잠시 받아 씀</div>' +
      '<div class="n"><b>오답 lend</b>내가 남에게 빌려줌</div></div>';
  }
  return (
    '<section class="tut">' +
    '<div class="tut-hero"><span class="tn">1 / 3 · 어휘</span>' +
    mascotSVG(62, {}) +
    '</div>' +
    '<div class="tut-body">' +
    '<h3>빈칸에 단어를 넣으면 내 것이 돼요</h3>' +
    '<p>문장 속 빈칸을 채워 보세요. 틀리면 <b>유사 표현 비교</b>가 바로 나오고, <b>오답노트</b>에 자동으로 쌓여요.</p>' +
    '<div class="demo">' +
    '<div class="dl">직접 써 보기</div>' +
    '<div class="dq">Can I <input id="t1inp" class="din" value="' +
    esc(t.typed) +
    '" placeholder="정답" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" oninput="tutInput(this)" onkeydown="if(event.key===\'Enter\'){tut1Check()}"> your pen for a second?</div>' +
    '<div class="dbtn"><button class="btn-main" onclick="tut1Check()">' +
    ic('check', 15) +
    ' ' +
    (t.res ? '다시 채점' : '채점하기') +
    '</button></div>' +
    fb +
    '</div>' +
    '</div>' +
    '</section>'
  );
}
function obSlide2() {
  var t = S.ob.t2,
    i,
    used = {},
    slot = '',
    pad = '',
    fb = '';
  for (i = 0; i < t.picked.length; i++) used[t.picked[i]] = 1;
  if (!t.picked.length) slot = '<span class="ph">단어 타일을 차례대로 눌러 보세요</span>';
  for (i = 0; i < t.picked.length; i++)
    slot +=
      '<button class="pchip" data-i="' +
      t.picked[i] +
      '" onclick="tut2Pick(this)">' +
      esc(TUT2_TILES[t.picked[i]]) +
      '</button>';
  for (i = 0; i < TUT2_TILES.length; i++)
    pad +=
      '<button class="tt' +
      (used[i] ? ' used' : '') +
      '" data-i="' +
      i +
      '" onclick="tut2Pick(this)"' +
      (used[i] ? ' disabled' : '') +
      '>' +
      esc(TUT2_TILES[i]) +
      '</button>';
  if (t.res === 'ok') fb = '<div class="okline ok">정답! 보통(usually)은 일반동사 drink 앞에 와요.</div>';
  else if (t.res === 'no')
    fb =
      '<div class="okline no">어순이 조금 달라요. 이 답은 오답노트에 자동으로 저장돼요.</div>' +
      '<div class="tutmini"><div class="y"><b>모범 답안</b>I usually drink coffee in the morning.</div></div>' +
      '<div class="tutmini"><div class="n"><b>오답노트 · 어순</b>내가 만든 문장과 모범 답안을 나란히 저장</div></div>';
  return (
    '<section class="tut">' +
    '<div class="tut-hero"><span class="tn">2 / 3 · 문법</span>' +
    mascotSVG(62, {}) +
    '</div>' +
    '<div class="tut-body">' +
    '<h3>단어 블록을 이어 문장을 만들어요</h3>' +
    '<p>한국어 뜻을 보고 타일을 순서대로 누르세요. 틀린 어순은 <b>오답노트</b>에 자동으로 저장돼요.</p>' +
    '<div class="demo">' +
    '<div class="dl">나는 보통 아침에 커피를 마셔.</div>' +
    '<div class="slot">' +
    slot +
    '</div>' +
    '<div class="pad">' +
    pad +
    '</div>' +
    '<div class="dbtn"><button class="btn-main" onclick="tut2Check()">' +
    ic('check', 15) +
    ' 확인</button></div>' +
    fb +
    '</div>' +
    '</div>' +
    '</section>'
  );
}
function obSlide3() {
  var t = S.ob.t3,
    i,
    items = '',
    wk = '';
  for (i = 0; i < TUT3_ITEMS.length; i++) {
    var it = TUT3_ITEMS[i];
    items +=
      '<button class="titem' +
      (t.hat === it.id ? ' on' : '') +
      '" data-id="' +
      it.id +
      '" onclick="tut3Tap(this)">' +
      '<span>' +
      (t.hat === it.id ? '✔' : '🎩') +
      '</span>' +
      it.name +
      '<b>' +
      (t.owned[it.id] ? '장착 중' : coinSVG(13) + ' ' + it.price) +
      '</b></button>';
  }
  for (i = 0; i < 7; i++) wk += '<i class="' + (i < 5 ? 'd' : '') + '">' + (i < 5 ? '✓' : '') + '</i>';
  return (
    '<section class="tut">' +
    '<div class="tut-hero"><span class="tn">3 / 3 · 보상</span>' +
    mascotSVG(66, { hat: t.hat }) +
    '</div>' +
    '<div class="tut-body">' +
    '<h3>골드 코인으로 캐릭터를 꾸며 보세요</h3>' +
    '<p>문제를 맞히면 골드 코인이 쌓여요. 상점에서 옷과 테마를 바꾸면 홈이 금세 달라져요.</p>' +
    '<div class="demo">' +
    '<div class="tgems">' +
    coinSVG(14) +
    ' ' +
    t.gems +
    '<small>내 골드 코인</small></div>' +
    items +
    (t.msg ? '<div class="okline ok" style="margin-top:8px">' + esc(t.msg) + '</div>' : '') +
    '<div class="dl" style="margin:12px 0 0">연속 학습 기록</div>' +
    '<div class="tstreak">' +
    wk +
    '</div>' +
    '<div class="dl" style="margin:8px 0 0">5일 연속 · 하루 한 문제만 풀어도 이어져요</div>' +
    '</div>' +
    '</div>' +
    '</section>'
  );
}
function tutInput(el) {
  if (S.ob) S.ob.t1.typed = el && el.value ? el.value : '';
}
function tut1Check() {
  if (!S.ob) return;
  var v = S.ob.t1.typed;
  if (!String(v || '').trim()) {
    toast('빈칸에 단어를 하나 넣어 보세요');
    return;
  }
  S.ob.t1.res = norm(v) === 'borrow' ? 'ok' : 'no';
  render();
}
function tut2Pick(el) {
  if (!S.ob) return;
  var i = parseInt(dset(el, 'i'), 10);
  if (isNaN(i)) return;
  var t = S.ob.t2;
  if (t.res) {
    t.picked = [];
    t.res = '';
  }
  var at = t.picked.indexOf(i);
  if (at >= 0) t.picked.splice(at, 1);
  else t.picked.push(i);
  render();
}
function tut2Check() {
  var o = S.ob;
  if (!o) return;
  var p = o.t2.picked,
    mine = [],
    target = [],
    i;
  if (!p.length) {
    toast('단어 타일을 순서대로 눌러 보세요');
    return;
  }
  for (i = 0; i < p.length; i++) mine.push(norm(TUT2_TILES[p[i]]));
  for (i = 0; i < TUT2_ANSWER.length; i++) target.push(norm(TUT2_ANSWER[i]));
  o.t2.res = mine.join(' ') === target.join(' ') ? 'ok' : 'no';
  render();
}
function tut3Tap(el) {
  var o = S.ob;
  if (!o) return;
  var id = dset(el, 'id'),
    it = null,
    i;
  for (i = 0; i < TUT3_ITEMS.length; i++) if (TUT3_ITEMS[i].id === id) it = TUT3_ITEMS[i];
  if (!it) return;
  var t = o.t3;
  if (t.hat === id) {
    t.hat = '';
    t.msg = it.name + '을 벗었어요';
    render();
    return;
  }
  if (!t.owned[id]) {
    if (t.gems < it.price) {
      t.msg = '골드 코인이 ' + (it.price - t.gems) + '개 부족해요';
      render();
      return;
    }
    t.gems -= it.price;
    t.owned[id] = 1;
  }
  t.hat = id;
  t.msg = it.name + ' 장착! 가이드에서 미리 입어 봤어요';
  render();
}
