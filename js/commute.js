// Passive practice only. Build a read-only playlist from local progress and
// the original material. This module never starts a lesson or awards points.
const Commute = (() => {
  const sources = [
    ['today', '오늘 배운 영어'],
    ['wrong', '오늘 틀린 문제'],
    ['frequent', '자주 틀리는 영어'],
    ['book', '내 단어장'],
    ['travel', '여행 영어'],
    ['work', '비즈니스 영어'],
    ['daily', '일상 영어'],
    ['grammar', '문법 예문'],
    ['custom', '직접 만든 재생목록'],
  ];
  const durations = [5, 10, 15, 20, 30];
  const customKey = 'vl.listen.custom';
  const $ = (id) => document.getElementById('listen-' + id);
  let player = null;

  function forLesson(base, row) {
    const part = base.qs?.[row?.part || 0];
    const variant = row?.rev ? reviewVariants(base)[row.rev - 1] : null;
    const q = variant
      ? { ...mergeVariant(part || base, variant), id: base.id }
      : part
        ? { ...base, ...part }
        : base;
    return {
      id: base.id,
      en: modelSentence(q),
      ko: q.ko,
      why: narrationRule(q) || base.nuance || base.mean,
    };
  }
  function forSpeech(it) {
    return { id: it.id, en: it.native, ko: it.ko, why: it.nuance || it.keys?.[0]?.[1] };
  }
  function catalog() {
    return [
      ...Object.values(SPEECH_BY_ID).map(forSpeech),
      ...GRAMMAR.map((q) => forLesson(q)),
      ...VOCAB.concat(EXPR).map((q) => forLesson(q)),
    ];
  }
  // Every row auto-listen can play, for the recording generators: speaking
  // topics and each part and review variant of every lesson. The learner's own
  // word book is not known in advance.
  function allRows() {
    const out = Object.values(SPEECH_BY_ID).map(forSpeech);
    for (const base of [...VOCAB, ...GRAMMAR, ...EXPR]) {
      (base.qs || [base]).forEach((_, part) => out.push(forLesson(base, { part })));
      reviewVariants(base).forEach((_, i) => out.push(forLesson(base, { rev: i + 1 })));
    }
    return out;
  }
  function custom() {
    const ids = readJSON(customKey);
    return Array.isArray(ids) ? [...new Set(ids.filter((id) => typeof id === 'string'))] : [];
  }
  function playlist(kind) {
    const date = todayStr();
    if (kind === 'custom') {
      const choices = new Map(catalog().map((row) => [row.id, row]));
      return custom()
        .map((id) => choices.get(id))
        .filter(Boolean);
    }
    if (kind === 'book')
      return wordList()
        .filter((w) => w?.w)
        .map((w) => ({
          en: w.ex && w.exKo ? w.ex : w.w,
          ko: w.ex && w.exKo ? w.exKo : w.mean,
          why: w.mean || w.pos || w.exKo,
        }));
    if (kind === 'grammar') return GRAMMAR.map((q) => forLesson(q));
    if (kind === 'frequent') return frequentMistakes().map((q) => forLesson(q));
    if (kind === 'wrong' || kind === 'today') {
      const out = [];
      for (const base of Object.values(BY_ID)) {
        const id = base.id,
          rec = questionInsight(id);
        const sample = rec.recent.findLast(
          (r) => r.day === date && !r.reveal && (kind === 'today' || !r.ok)
        );
        if (sample || (kind === 'today' && isDoneToday(id[0], id))) out.push(forLesson(base, sample));
      }
      return out;
    }
    return SPEAK.filter((it) => it.topic === kind).map(forSpeech);
  }
  function defaults() {
    const prior = LS.get('vl.listen.list');
    let list = sources.some(([k]) => k === prior) ? prior : 'today';
    let rows = playlist(list);
    if (!prior && !rows.length) {
      list = 'daily';
      rows = playlist(list);
    }
    const mins = Number(LS.get('vl.listen.time'));
    return {
      list,
      rows,
      mins: durations.includes(mins) ? mins : 5,
      index: 0,
      state: 'idle',
      elapsed: 0,
      start: 0,
      seq: 0,
      phase: 0,
    };
  }
  function clock(sec) {
    const n = Math.max(0, Math.ceil(sec));
    return pad2(Math.floor(n / 60)) + ':' + pad2(n % 60);
  }
  function view() {
    const p = (player ??= defaults());
    const item = p.rows[p.index];
    const custom = p.list === 'custom';
    return `<main class="wrap listen-page">
   <div class="nav"><button class="iconbtn" onclick="goTab('talk')" aria-label="말하기로 돌아가기">${ic('back', 20)}</button><h1>자동 듣기</h1>
   <button class="iconbtn" onclick="go('voice')" aria-label="음성 학습 설정">${ic('gear', 20)}</button></div>
   <label class="listen-source"><span>재생목록</span>
    <select id="listen-source" onchange="Commute.choose(this.value)">${sources.map(([key, label]) => `<option value="${key}" ${key === p.list ? 'selected' : ''}>${label}</option>`).join('')}</select></label>
    ${
      custom
        ? `<details id="listen-editor" ${!item ? 'open' : ''}><summary>목록 편집 · <span id="listen-total">${p.rows.length}</span>개</summary>
    <input type="search" id="listen-query" aria-label="재생목록에 넣을 문장 검색" placeholder="영어나 한국어로 문장 찾기" oninput="Commute.filter()">
    <div id="listen-choices"></div></details>`
        : ''
    }
   <section class="surface listen-player">
    <header><div><small>${ic('speaker', 18)} <span id="listen-phase" role="status"></span></small>
    <strong id="listen-number"></strong></div>${mascotSVG(84, equipSet(), true)}</header>
    <div id="listen-lines"><p id="listen-ko"></p><b id="listen-en" lang="en"></b><p id="listen-why"></p></div>
    <div class="listen-clock"><progress id="listen-progress" max="100" value="0"></progress><span id="listen-time"></span></div>
    <div class="listen-controls">
     <button aria-label="이전 문장" id="listen-prev" onclick="Commute.move(-1)">${ic('skip', 22)}</button>
     <button id="listen-play" onclick="Commute.toggle()"></button>
     <button aria-label="다음 문장" id="listen-next" onclick="Commute.move(1)">${ic('skip', 22)}</button>
    </div>
    <button id="listen-end" onclick="Commute.end()">재생 종료</button>
   </section>
   <div class="listen-times" role="group" aria-label="듣기 시간">${durations.map((min) => `<button aria-pressed="${p.mins === min}" onclick="Commute.setTime(${min})">${min}분</button>`).join('')}</div>
   <div class="listen-guide"><b>듣고, 떠올리고, 다시 듣기</b>
   <p>한국어를 들은 뒤 3초 동안 영어로 떠올려 보세요. 영어 문장을 두 번 듣고 해설을 들어요. 선택한 시간이 끝날 때까지 목록을 반복해요.</p>
   <p>듣기는 학습 목표나 보상에 포함되지 않아요. 화면을 끄거나 다른 앱으로 가도 계속 들려요. 전화 등으로 멈추면 잠금 화면이나 이 화면에서 이어서 재생하세요.</p></div></main>${tabBar('talk')}`;
  }
  function elapsed(p) {
    return p.elapsed + (p.state === 'playing' ? Math.max(0, performance.now() - p.start) : 0);
  }
  function tick() {
    const p = player;
    if (!p || !$('progress')) return;
    const ms = elapsed(p);
    if (p.state === 'playing' && ms >= p.mins * 60000) return end(true);
    $('progress').value = ms / (p.mins * 600);
    $('time').textContent = clock((p.mins * 60000 - ms) / 1000) + ' 남음';
  }
  function draw() {
    const p = player;
    if (!p || !$('play')) return;
    const row = p.rows[p.index];
    const playing = p.state === 'playing';
    const active = playing || p.state === 'paused';
    $('number').textContent = row ? p.index + 1 + ' / ' + p.rows.length : '0개';
    $('phase').textContent = playing
      ? ['상황 듣기', '영어로 떠올려 보세요', '정답 듣기', '정답 다시 듣기', '해설 듣기'][p.phase]
      : {
          paused: '잠시 멈춤',
          done: '듣기 완료',
          error: '음성을 재생할 수 없어요',
          idle: row ? '듣기 준비' : '빈 재생목록',
        }[p.state];
    $('play').innerHTML = playing ? '<i></i>' : ic('play', 34);
    $('play').setAttribute(
      'aria-label',
      playing ? '일시정지' : p.state === 'paused' ? '이어서 재생' : '재생'
    );
    for (const id of ['play', 'prev', 'next']) $(id).disabled = !row;
    $('end').hidden = !active;
    $('ko').textContent =
      row?.ko ||
      (p.list === 'custom'
        ? '목록 편집에서 원하는 문장을 선택해 주세요.'
        : '여기에 들을 내용이 아직 없어요. 다른 목록을 선택해 보세요.');
    $('en').textContent = !row ? '' : active && p.phase < 2 ? '···' : row.en;
    $('why').textContent = active && p.phase === 4 ? row?.why || '' : '';
    tick();
  }
  function attachMedia(on) {
    if (!('mediaSession' in navigator)) return;
    const ms = navigator.mediaSession;
    const actions = {
      play: () => {
        if (player?.state === 'paused') toggle();
      },
      pause: () => {
        if (player?.state === 'playing') toggle();
      },
      stop: () => end(),
      nexttrack: () => move(1),
      previoustrack: () => move(-1),
    };
    for (const [action, handler] of Object.entries(actions)) {
      try {
        ms.setActionHandler(action, on ? handler : null);
      } catch {}
    }
    try {
      ms.metadata = on
        ? new MediaMetadata({
            title: sources.find((x) => x[0] === player.list)[1],
            artist: '보카랩 · 자동 듣기',
          })
        : null;
      ms.playbackState = on ? player.state : 'none';
    } catch {}
  }
  function steps(row) {
    const phase = (list, n) => list.map((s) => ({ ...s, phase: n }));
    const en = { text: row.en, lang: 'en' };
    return [
      ...phase(koSteps(row.ko), 0),
      { wait: 3000, phase: 1 },
      { ...en, phase: 2 },
      { wait: 450, phase: 2 },
      { ...en, phase: 3 },
      ...phase(koSteps(row.why), 4),
      { wait: 600, phase: 4 },
    ];
  }
  async function play() {
    const p = player,
      seq = ++p.seq;
    if (!p.rows.length) return;
    const ok = await playNarration(steps(p.rows[p.index]), {
      // Silent gaps play as audio and unrecorded fragments are skipped while
      // hidden, so the list keeps going with the screen off or in another app.
      background: true,
      // A call, Siri or another app took the audio. Show it as paused so the
      // play button here or on the lock screen continues from this sentence.
      onInterrupt() {
        if (p === player && p.seq === seq && p.state === 'playing') toggle();
      },
      onStep(s) {
        if (p === player && p.seq === seq) {
          p.phase = s.phase;
          draw();
        }
      },
    });
    if (player !== p || p.seq !== seq) return;
    if (!ok) {
      end();
      p.state = 'error';
      return draw();
    }
    if (elapsed(p) >= p.mins * 60000) return end(true);
    move(1);
  }
  function move(delta) {
    const p = player;
    if (!p?.rows.length) return;
    ++p.seq;
    const active = p.state === 'playing';
    if (active || p.state === 'paused') stopNarration();
    if (p.state === 'paused') {
      p.state = 'idle';
      attachMedia(false);
    }
    p.index = (p.index + delta + p.rows.length) % p.rows.length;
    p.phase = 0;
    if (active) play();
    else draw();
  }
  function toggle() {
    const p = player;
    if (!p?.rows.length) return;
    if (p.state === 'playing') {
      p.elapsed = elapsed(p);
      p.state = 'paused';
      pauseNarration();
      clearInterval(p.timer);
    } else {
      const resume = p.state === 'paused' && narrationPaused();
      if (p.state === 'done') {
        p.elapsed = 0;
        p.index = 0;
      }
      p.state = 'playing';
      p.start = performance.now();
      p.timer = setInterval(tick, 250);
      if (resume) resumeNarration();
      else play();
    }
    attachMedia(true);
    draw();
  }
  function end(finished = false) {
    const p = player;
    if (!p) return;
    ++p.seq;
    clearInterval(p.timer);
    if (p.state === 'playing' || p.state === 'paused') stopNarration();
    p.state = finished ? 'done' : 'idle';
    p.elapsed = finished ? p.mins * 60000 : 0;
    attachMedia(false);
    draw();
  }
  function leave() {
    if (!player) return;
    end();
    player = null;
  }
  function choose(list) {
    if (!sources.some(([k]) => k === list)) return;
    end();
    LS.set('vl.listen.list', list);
    player = defaults();
    render();
  }
  function setTime(n) {
    if (!durations.includes(n)) return;
    LS.set('vl.listen.time', n);
    player.mins = n;
    if (player.state === 'done') end();
    render();
  }
  function filter() {
    const q = answerKey($('query').value);
    const saved = custom();
    const rows = catalog().filter((row) => !q || answerKey(row.en + ' ' + row.ko).includes(q));
    rows.sort((a, b) => Number(saved.includes(b.id)) - Number(saved.includes(a.id)));
    $('choices').innerHTML =
      rows
        .slice(0, 80)
        .map(
          (
            row
          ) => `<label><input type="checkbox" ${saved.includes(row.id) ? 'checked' : ''} onchange="Commute.edit('${row.id}',this.checked)">
    <span><b lang="en">${esc(row.en)}</b>${esc(row.ko)}</span></label>`
        )
        .join('') || '<p>다른 말로 검색해 보세요.</p>';
  }
  function edit(id, checked) {
    const list = custom().filter((x) => x !== id);
    if (checked) list.push(id);
    LS.set(customKey, JSON.stringify(list));
    end();
    player.rows = playlist('custom');
    player.index = 0;
    $('total').textContent = player.rows.length;
    draw();
  }
  function mounted() {
    if ($('query')) filter();
    draw();
  }
  // Back in front: restart a clip the system paused while hidden, and check
  // the time limit that a throttled timer may have missed.
  function wake() {
    if (player?.state !== 'playing') return;
    narrationKick();
    tick();
  }
  // One learned item as a Korean prompt and its English answer (오늘의 루프 ②).
  function rowFor(type, id) {
    const base = BY_ID[id] || findQ(type, id);
    return base ? forLesson(base) : null;
  }
  return { view, mounted, playlist, allRows, rowFor, choose, filter, edit, setTime, move, toggle, end, leave, steps, wake };
})();
function viewCommute() {
  return Commute.view();
}
function commuteMounted() {
  Commute.mounted();
}
function stopCommute() {
  Commute.leave();
}
if (typeof window !== 'undefined' && typeof document !== 'undefined') {
  // iOS can report pagehide for a home screen app that only moved to the
  // background (persisted). Stop only when the page is really unloading.
  window.addEventListener?.('pagehide', (event) => {
    if (!event?.persisted) Commute.end();
  });
  window.addEventListener?.('pageshow', () => Commute.wake());
  document.addEventListener?.('visibilitychange', () => {
    if (!document.hidden) Commute.wake();
  });
}
