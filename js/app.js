/* ---------------- 시작 ---------------- */
(function () {
  if (typeof document === 'undefined' || !document.getElementById('app')) return;
  migrateV2();
  S.localDate = todayStr();
  const previousOpen = LS.get('vl.lastOpen');
  S.welcome = !!previousOpen && previousOpen <= dateKeyOffset(-3);
  LS.set('vl.lastOpen', todayStr());
  const days = learningDays();
  if (!LS.get('vl.cohort') && days.length) LS.set('vl.cohort', days[0]);
  Analytics.track('app_open');
  window.addEventListener('pageshow', activateLesson);
  window.addEventListener('pagehide', pauseLesson);
  document.addEventListener('visibilitychange', () => (document.hidden ? pauseLesson() : activateLesson()));
  function scheduleMidnight() {
    const next = new Date();
    next.setHours(24, 0, 0, 50);
    setTimeout(
      () => {
        updateDay();
        scheduleMidnight();
      },
      Math.max(100, next.getTime() - Date.now())
    );
  }
  scheduleMidnight();
  if (navigator.hardwareConcurrency <= 2 || navigator.deviceMemory <= 2 || navigator.connection?.saveData) {
    document.documentElement.classList.add('low-power');
  }
  applyLook();
  try {
    if (window.matchMedia) {
      var mq = window.matchMedia('(prefers-color-scheme: dark)');
      var onChg = function () {
        if (!prefMode()) {
          applyLook();
          render();
        }
      };
      if (mq.addEventListener) mq.addEventListener('change', onChg);
      else if (mq.addListener) mq.addListener(onChg);
    }
  } catch (e) {}
  try {
    document.addEventListener(
      'pointerdown',
      function (ev) {
        var t = ev && ev.target;
        while (t && t !== document.body && t.nodeType === 1) {
          if (
            t.tagName === 'BUTTON' ||
            t.tagName === 'A' ||
            (t.hasAttribute && t.hasAttribute('onclick'))
          ) {
            if (S.screen === 'shadow' || voiceActive()) return;
            sfxCtxOf();
            sfxTap();
            return;
          }
          t = t.parentNode;
        }
      },
      true
    );
  } catch (e) {}
  S.packV = LS.get('vl.pack.v') || 'all';
  S.packG = LS.get('vl.pack.g') || 'all';
  try {
    var usp = new URLSearchParams(window.location.search);
    var chTok = usp.get('ch');
    if (chTok) {
      var pc = chDecode(chTok);
      if (pc && pc.ids && pc.ids.length) {
        var chId = usp.get('ch_id');
        if (chId) pc.id = chId;
        S.pendingCh = pc;
        if (pc.c) {
          try {
            apiPost('api/friends', { code: pc.c }).catch(function () {});
          } catch (e) {}
        }
        try {
          window.history.replaceState({}, '', window.location.pathname);
        } catch (e) {}
      }
    }
  } catch (e) {}
  // 공유 링크(#set=…)는 온보딩보다 먼저: 처음 온 사람도 바로 그 세트를 풉니다.
  var sharedStarted = false;
  if (!S.pendingCh) {
    try {
      sharedStarted = openSharedFromHash();
    } catch (e) {}
  }
  if (sharedStarted);
  else if (!LS.get('vl.onboarded') && !S.pendingCh) obStart(false);
  else {
    if (S.pendingCh) S.sheet = 'ch_invite';
    render();
  }
  try {
    lgLoad();
  } catch (e) {}
  try {
    document.addEventListener('visibilitychange', function () {
      if (!document.hidden && (S.screen === 'league' || S.screen === 'home')) {
        try {
          lgLoad();
        } catch (e) {}
      }
    });
  } catch (e) {}
})();

if (typeof window !== 'undefined') {
  window.VocaLab = {
    S: S,
    VOCAB: VOCAB,
    GRAMMAR: GRAMMAR,
    CATALOG: CATALOG,
    SETS: SETS,
    THEMES: THEMES,
    GOODS: GOODS,
    QUESTS: QUESTS,
    SLOTS: SLOTS,
    render: render,
    view: view,
    go: go,
    goTab: goTab,
    goHome: goHome,
    startVocab: startVocab,
    startGram: startGram,
    startNextSet: startNextSet,
    startReview: startReview,
    startSpeak: startSpeak,
    spkBegin: spkBegin,
    spkNextItem: spkNextItem,
    spkRevealNow: spkRevealNow,
    spkStop: spkStop,
    spkAgain: spkAgain,
    spkGrade: spkGrade,
    spkItems: spkItems,
    toggleSfx: toggleSfx,
    sfxOn: sfxOn,
    startSrsReview: startSrsReview,
    startWeakSet: startWeakSet,
    ckClaim: ckClaim,
    tipOf: tipOf,
    srsDueIds: srsDueIds,
    srsUpdate: srsUpdate,
    catStats: catStats,
    weakPanel: weakPanel,
    checkVocab: checkVocab,
    pickOption: pickOption,
    nextQuestion: nextQuestion,
    saveWord: saveWord,
    skipQuestion: skipQuestion,
    hintVocab: hintVocab,
    useHintTicket: useHintTicket,
    checkGram: checkGram,
    pickTile: pickTile,
    unpickTile: unpickTile,
    revealGram: revealGram,
    shopTab: shopTab,
    pickCat: pickCat,
    selectItem: selectItem,
    equipItem: equipItem,
    askBuy: askBuy,
    confirmBuy: confirmBuy,
    selectSet: selectSet,
    wearSet: wearSet,
    openTheme: openTheme,
    themeMode: themeMode,
    buyTheme: buyTheme,
    buyGoods: buyGoods,
    useGoods: useGoods,
    setMode: setMode,
    previewUndo: previewUndo,
    previewReset: previewReset,
    toggleOwned: toggleOwned,
    equipOf: equipOf,
    owned: owned,
    getGems: getGems,
    getPoints: getPoints,
    streak: streak,
    solvedToday: solvedToday,
    isDoneToday: isDoneToday,
    LS: LS,
    norm: norm,
    mascotSVG: mascotSVG,
    activeTheme: activeTheme,
    applyLook: applyLook,
    bagCount: bagCount,
    obStart: obStart,
    obNext: obNext,
    obBack: obBack,
    obFinish: obFinish,
    goalV: goalV,
    tut1Check: tut1Check,
    tut2Check: tut2Check,
    tut3Tap: tut3Tap,
    openNotes: openNotes,
    claimQuest: claimQuest,
    closeSheet: closeSheet,
  };
}
if (typeof window !== 'undefined') {
  if (window.visualViewport) {
    const viewport = window.visualViewport;
    function adjustKeyboard() {
      const inset = Math.max(0, innerHeight - viewport.height - viewport.offsetTop);
      document.documentElement.style.setProperty('--keyboard', (viewport.scale === 1 ? inset : 0) + 'px');
    }
    function keepInputVisible() {
      adjustKeyboard();
      const field = document.getElementById('ansInput');
      const bar = document.querySelector('.answer-actions');
      if (!field || document.activeElement !== field || !bar || viewport.scale !== 1) return;
      const bounds = field.getBoundingClientRect();
      if (bounds.bottom > bar.getBoundingClientRect().top - 8 || bounds.top < viewport.offsetTop) {
        field.scrollIntoView({ block: 'center' });
      }
    }
    viewport.addEventListener('resize', keepInputVisible);
    document.addEventListener('focusin', keepInputVisible);
    viewport.addEventListener('scroll', adjustKeyboard);
    adjustKeyboard();
  }
  if (isSecureContext && location.protocol !== 'file:' && 'serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      // A new bundle calls skipWaiting and claims this page. Reload once, and
      // only when this page was already controlled, so a first install does
      // not restart the app under the learner.
      const hadController = !!navigator.serviceWorker.controller;
      let renewed = false;
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (!hadController || renewed) return;
        renewed = true;
        location.reload();
      });
      navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).catch(() => {
        // Static hosting without worker support still runs online.
      });
    });
  }
}
