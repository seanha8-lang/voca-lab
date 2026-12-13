/* Shadowing has its own unscored practice history. No calls to solve(), rewards, or the lesson queue. */
const Shadow = (() => {
  const intro = {
    id: 'shadow-call',
    native: 'I was going to call you, but something came up.',
    w: 'something came up',
    ko: '전화하려고 했는데 갑자기 일이 생겼어.',
    sit: '전화를 못 한 이유를 말할 때',
    file: 'clips/shadow-call.mp3',
    coreStart: 1.62,
  };
  const steps = [
    '영어 문장 듣기',
    '한국어 뜻 확인',
    '느리게 다시 듣기',
    '핵심 구간 반복 듣기',
    '듣고 따라 말하기',
    '내 목소리 녹음',
    '번갈아 듣기',
    '영어를 가리고 말하기',
    '자기 평가와 복습 예약',
  ];
  const speeds = [0.5, 0.75, 0.9, 1, 1.25, 1.5],
    counts = [1, 3, 5, 10, 0],
    gaps = [0, 1, 2, 3, 5];
  const catalog = () => [intro, ...Object.values(SPEECH_BY_ID)];
  const find = (id) => (id === intro.id ? intro : Object.hasOwn(SPEECH_BY_ID, id) && SPEECH_BY_ID[id]);
  const el = (id) => document.getElementById('sh-' + id);
  const clipTime = (n) => Math.max(0, n).toFixed(2) + '초';
  const loopKey = (id) => 'vl.shadow.loop.' + id;
  const reviewKey = (id) => 'vl.shadow.review.' + id;
  const loops = () =>
    catalog().filter((it) => {
      const l = readJSON(loopKey(it.id));
      return l?.text === it.native && Number.isFinite(l.a) && Number.isFinite(l.b) && l.a >= 0 && l.b > l.a;
    });
  function reviews() {
    return catalog()
      .map((it) => ({ it, due: readJSON(reviewKey(it.id))?.due }))
      .filter((r) => /^\d{4}-\d\d-\d\d$/.test(r.due))
      .sort((a, b) => a.due.localeCompare(b.due));
  }
  function settings() {
    const raw = readJSON('vl.shadow.settings', {});
    return {
      en: raw.en !== false,
      ko: raw.ko === true,
      mark: raw.mark !== false,
      time: raw.time !== false,
      auto: raw.auto === true,
      rate: speeds.includes(raw.rate) ? raw.rate : 1,
      count: counts.includes(raw.count) ? raw.count : 1,
      gap: gaps.includes(raw.gap) ? raw.gap : 1,
    };
  }
  let s = null;
  function start(id, autoplay = false) {
    stop();
    if (typeof stopNarration === 'function') stopNarration();
    if (typeof voiceAbort === 'function') voiceAbort();
    const it = find(id) || reviews().find((r) => r.due <= todayStr())?.it || intro;
    const pref = settings(),
      saved = readJSON(loopKey(it.id));
    s = {
      it,
      pref,
      autoplay,
      step: saved?.text === it.native ? 4 : 1,
      en: pref.en,
      ko: pref.ko,
      rate: pref.rate,
      count: pref.count,
      pos: 0,
      a: 0,
      b: 0,
      dur: 0,
      ab: false,
      loading: true,
      completed: 0,
      active: false,
      serial: 0,
      recordId: 0,
      draft: '',
      notice: '',
      abort: new AbortController(),
    };
    go('shadow');
  }
  function next(autoplay = false) {
    const all = catalog();
    start(all[(all.indexOf(s.it) + 1) % all.length].id, autoplay);
  }
  function mounted() {
    if (!s) return;
    captions();
    draw();
    sync();
    if (s.loaded) return;
    s.loaded = true;
    load(s);
  }
  async function load(p) {
    try {
      const src = p.it.file || clipOf(p.it.native);
      if (!src || (location.protocol === 'file:' && !src.startsWith('data:'))) throw Error();
      const Audio = window.AudioContext || window.webkitAudioContext;
      p.ctx = new Audio();
      const response = await fetch(src, { signal: p.abort.signal });
      if (!response.ok) throw Error();
      const buf = await p.ctx.decodeAudioData(await response.arrayBuffer());
      if (p !== s) return;
      p.buf = buf;
      p.dur = p.b = buf.duration;
      const saved = readJSON(loopKey(p.it.id));
      if (
        p.step === 4 &&
        saved?.text === p.it.native &&
        Number.isFinite(saved.a) &&
        Number.isFinite(saved.b) &&
        saved.a >= 0 &&
        saved.b - saved.a >= 0.099 &&
        saved.b <= p.dur + 0.03
      ) {
        p.a = p.pos = Number(saved.a);
        p.b = Math.min(saved.b, p.dur);
        p.ab = true;
        if (readJSON('vl.shadow.settings')?.count == null && p.count === 1) p.count = 3;
      } else if (p.step === 4) preset();
    } catch {
      if (p !== s) return;
      p.notice = '음원을 열 수 없어 기기 영어 음성으로 문장 전체를 반복해요. 구간 선택은 음원이 필요해요.';
    }
    p.loading = false;
    draw();
    sync();
    if (p.autoplay && !document.hidden) resume();
  }
  function stop() {
    if (!s) return;
    pause();
    s.abort.abort();
    if (s.url) URL.revokeObjectURL(s.url);
    s.ctx?.close().catch(() => {});
    s = null;
  }
  function current() {
    if (!s.node) return s.pos;
    return Math.min(s.until, s.offset + (s.ctx.currentTime - s.began) * s.rate);
  }
  function halt() {
    if (s.active && typeof voiceAudioStopped === 'function') voiceAudioStopped();
    s.autoplay = false;
    ++s.serial;
    s.pos = current();
    if (s.node) {
      s.node.onended = null;
      s.node.stop();
      s.node.disconnect();
      s.node = null;
    }
    if (s.mine) {
      s.mine.onended = s.mine.onerror = null;
      s.mine.pause();
      s.mine = null;
    }
    if (s.utter) {
      s.utter.onend = s.utter.onerror = null;
      s.utter = null;
      window.speechSynthesis?.cancel();
    }
    clearTimeout(s.timer);
    cancelAnimationFrame(s.frame);
    s.waiting = false;
    s.active = false;
  }
  // May be called by recognition before starting its microphone. Don't replace the input DOM.
  function pause() {
    if (!s) return;
    halt();
    cancelRecording();
    sync();
  }
  function region() {
    return s.ab ? [s.a, s.b] : [0, s.dur];
  }
  function resume(mode = 'model') {
    if (s.loading || s.recording) return;
    if (typeof voiceAbort === 'function') voiceAbort();
    if (typeof stopNarration === 'function') stopNarration();
    halt();
    const p = s,
      serial = s.serial;
    p.mode = mode;
    p.active = true;
    const live = () => p === s && p.serial === serial;
    const fail = () => {
      if (live()) {
        pause();
        toast('소리가 나오지 않으면 재생을 다시 누르거나 기기 음성을 확인해 주세요.');
      }
    };
    function progress() {
      if (!live() || !p.active) return;
      moveProgress(current());
      p.frame = requestAnimationFrame(progress);
    }
    function done() {
      if (!live()) return;
      if (typeof voiceAudioStopped === 'function') voiceAudioStopped();
      p.completed++;
      const more = p.count === 0 || p.completed < p.count;
      const speakTime =
        p.step === 5 && p.pref.time
          ? Math.max(2, (p.dur || p.it.native.split(' ').length * 0.4) / p.rate)
          : 0;
      if (mode === 'mine' || (!more && !speakTime)) {
        p.active = false;
        sync();
        return;
      }
      p.waiting = true;
      p.turn = !!speakTime;
      sync();
      p.timer = setTimeout(
        () => {
          if (!live()) return;
          p.waiting = false;
          if (!more) {
            p.active = false;
            sync();
            return;
          }
          play();
        },
        Math.max(speakTime, p.pref.gap) * 1000
      );
    }
    function mine() {
      const audio = (p.mine = new Audio(p.url));
      audio.onended = () => {
        if (live()) {
          p.mine = null;
          done();
        }
      };
      audio.onerror = fail;
      audio.play().catch(fail);
      sync();
    }
    function finished() {
      if (!live()) return;
      cancelAnimationFrame(p.frame);
      p.node?.disconnect();
      p.node = p.utter = null;
      p.pos = p.until;
      if (mode === 'compare') mine();
      else done();
    }
    function play() {
      if (mode === 'mine') return mine();
      const [a, b] = region();
      p.offset = p.pos < a || p.pos >= b - 0.001 ? a : p.pos;
      p.pos = p.offset;
      p.until = b;
      if (!p.buf) {
        try {
          const u = (p.utter = new SpeechSynthesisUtterance(p.it.native));
          u.lang = 'en-US';
          u.rate = p.rate;
          const voices = window.speechSynthesis.getVoices?.() || [];
          const voice =
            voices.find((v) => /^en[-_]US/i.test(v.lang)) || voices.find((v) => /^en(?:$|[-_])/i.test(v.lang));
          if (voices.length && !voice) return fail();
          if (voice) {
            u.voice = voice;
            u.lang = voice.lang.replace('_', '-');
          }
          u.onend = finished;
          u.onerror = fail;
          window.speechSynthesis.speak(u);
        } catch {
          fail();
        }
      } else {
        // start(offset, duration) is measured in buffer seconds. The audio thread owns the
        // endpoint even if the UI thread stalls. Never stop at B using a progress timer.
        const n = (p.node = p.ctx.createBufferSource());
        n.buffer = p.buf;
        n.playbackRate.value = p.rate;
        n.connect(p.ctx.destination);
        n.onended = finished;
        p.began = p.ctx.currentTime;
        n.start(0, p.offset, b - p.offset);
        progress();
      }
      sync();
    }
    if (p.buf && p.ctx.state !== 'running') {
      p.ctx
        .resume()
        .then(() => {
          if (live()) play();
        })
        .catch(fail);
      sync();
    } else play();
  }
  function toggle() {
    if (s.active) return pause();
    if (s.count && s.completed >= s.count) s.completed = 0;
    resume(s.mode);
  }
  function replay(mode = 'model') {
    pause();
    s.pos = region()[0];
    s.completed = 0;
    resume(mode);
  }
  function change(value, key) {
    const active = s.active;
    halt();
    s.pref[key] = value;
    if (key === 'count' || key === 'rate') s[key] = value;
    if (key === 'count') s.completed = 0;
    if (key === 'en' || key === 'ko') s[key] = value;
    LS.set('vl.shadow.settings', JSON.stringify(s.pref));
    captions();
    sync();
    if (active) resume(s.mode);
  }
  function seek(to, relative = false) {
    const active = s.active;
    halt();
    const target = Math.max(0, Math.min(s.dur, relative ? s.pos + to : to));
    if (target < s.a || target > s.b) s.ab = false;
    s.pos = target;
    s.completed = 0;
    s.mode = 'model';
    sync();
    if (active && s.pos < s.dur) resume();
  }
  function point(which, t = current()) {
    halt();
    if (which === 'a') s.a = Math.min(s.b - 0.1, Math.max(0, t));
    else s.b = Math.max(s.a + 0.1, Math.min(s.dur, t));
    s.ab = true;
    s.pos = s[which];
    s.completed = 0;
    s.mode = 'model';
    sync();
  }
  function setAB(on, reset = false) {
    halt();
    if (reset) {
      s.a = 0;
      s.b = s.dur;
    }
    s.ab = on;
    s.pos = region()[0];
    s.completed = 0;
    s.mode = 'model';
    if (on && s.count === 1 && readJSON('vl.shadow.settings')?.count == null) s.count = 3;
    sync();
  }
  function drag(e, which) {
    if (!s.buf) return;
    const handle = e.currentTarget;
    const { left, width } = el('wave').getBoundingClientRect();
    handle.setPointerCapture(e.pointerId);
    handle.onpointermove = (ev) => point(which, ((ev.clientX - left) / width) * s.dur);
    handle.onlostpointercapture = () => (handle.onpointermove = null);
  }
  function nudge(e, which) {
    if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
    e.preventDefault();
    point(which, s[which] + (e.key === 'ArrowLeft' ? -0.02 : 0.02));
  }
  function save() {
    if (!s.buf) return;
    const text = JSON.stringify({ text: s.it.native, a: s.a, b: s.b });
    LS.set(loopKey(s.it.id), text);
    toast(
      LS.get(loopKey(s.it.id)) === text ? '복습 탭에 구간을 저장했어요.' : '기기 저장 공간을 확인해 주세요.'
    );
    sync();
  }
  function remove(id) {
    if (find(id)) {
      LS.del(loopKey(id));
      render();
    }
  }
  function preset() {
    if (s.it.coreStart && s.a === 0 && s.b === s.dur) s.a = Math.min(s.it.coreStart, s.dur - 0.1);
    s.ab = true;
    s.pos = s.a;
    if (s.count === 1 && readJSON('vl.shadow.settings')?.count == null) s.count = 3;
  }

  // MediaRecorder blobs stay in this session unless the learner explicitly saves.
  // IDB keeps a single recording per prompt, in a separate database from previews.
  function recordingStore(action, id, blob) {
    return new Promise((resolve, reject) => {
      const dbName = typeof previewStorage !== 'undefined' ? 'vl-shadow-preview' : 'vl-shadow';
      const req = indexedDB.open(dbName, 1);
      req.onupgradeneeded = () => req.result.createObjectStore('clips');
      req.onerror = req.onblocked = () => reject();
      req.onsuccess = () => {
        const db = req.result;
        try {
          const tx = db.transaction('clips', action === 'get' ? 'readonly' : 'readwrite');
          const store = tx.objectStore('clips');
          const op = action === 'put' ? store.put(blob, id) : store[action](id);
          tx.oncomplete = () => resolve(op.result);
          tx.onabort = () => reject();
        } catch (err) {
          reject(err);
        } finally {
          db.close();
        }
      };
    });
  }
  function setMine(blob) {
    if (s.url) URL.revokeObjectURL(s.url);
    s.blob = blob;
    s.url = blob ? URL.createObjectURL(blob) : null;
    s.mode = 'model';
    updateRecord();
  }
  async function recallRecording(p) {
    if (p.checked) return;
    p.checked = true;
    try {
      const blob = await recordingStore('get', p.it.id);
      if (p !== s || !blob) return;
      p.saved = blob;
      if (!p.blob) setMine(blob);
      else updateRecord();
    } catch {
      p.storageUnavailable = true;
      updateRecord();
    }
  }
  async function keep(remove = false) {
    pause();
    const p = s;
    const blob = p.blob;
    try {
      await recordingStore(remove ? 'delete' : 'put', p.it.id, blob);
      if (p !== s) return;
      p.saved = remove ? null : blob;
      if (remove) setMine(null);
      updateRecord();
      toast(remove ? '기기에서 녹음을 삭제했어요.' : '이 브라우저에 저장했어요.');
    } catch {
      toast('기기 저장소에 접근할 수 없어요.');
    }
  }
  function cancelRecording() {
    ++s.recordId;
    clearTimeout(s.cutoff);
    if (!s.recording) return;
    if (s.rec?.state === 'recording') s.rec.stop();
    s.rec?.stream.getTracks().forEach((t) => t.stop());
    s.recording = false;
    s.rec = null;
    updateRecord();
  }
  function finishRecording() {
    if (!s.rec) return;
    clearTimeout(s.cutoff);
    if (s.rec.state === 'recording') s.rec.stop();
    s.rec.stream.getTracks().forEach((t) => t.stop());
  }
  async function record() {
    if (s.recording) return;
    pause();
    if (typeof voiceAbort === 'function') voiceAbort();
    if (typeof stopNarration === 'function') stopNarration();
    const p = s,
      id = ++p.recordId,
      live = () => p === s && id === p.recordId;
    p.recording = true;
    p.recordError = '';
    updateRecord();
    sync();
    let stream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true } });
      if (!live()) {
        stream.getTracks().forEach((t) => t.stop());
        return;
      }
      const recorder = (p.rec = new MediaRecorder(stream));
      const chunks = [];
      recorder.ondataavailable = (e) => {
        if (e.data.size) chunks.push(e.data);
      };
      recorder.onerror = () => {
        if (live()) {
          p.recordError = '녹음을 마칠 수 없어요. 녹음 없이도 이어갈 수 있어요.';
          pause();
        }
      };
      recorder.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        if (!live()) return;
        clearTimeout(p.cutoff);
        p.rec = null;
        p.recording = false;
        if (chunks.length) setMine(new Blob(chunks, { type: recorder.mimeType || chunks[0].type }));
        else p.recordError = '녹음이 너무 짧아요. 한 번 더 시도해 주세요.';
        updateRecord();
        sync();
      };
      recorder.start();
      p.cutoff = setTimeout(() => {
        if (live()) finishRecording();
      }, 30000);
      updateRecord();
    } catch {
      stream?.getTracks().forEach((t) => t.stop());
      if (!live()) return;
      p.recordError = '마이크를 사용할 수 없어요. 녹음 없이 따라 말하고 다음 단계로 이동해 주세요.';
      pause();
    }
  }

  function step(n) {
    if (typeof voiceAbort === 'function') voiceAbort();
    pause();
    const from = s.step;
    s.step = n;
    s.completed = 0;
    s.mode = 'model';
    s.pos = 0;
    s.ab = false;
    s.rate = n === 3 ? 0.75 : s.pref.rate;
    s.count = s.pref.count;
    if (n === 4 && s.buf) preset();
    if (n === 2) s.ko = true;
    if (n === 8) s.en = false;
    if (from === 8) s.en = s.pref.en;
    if (n === 6 || n === 7) recallRecording(s);
    render();
    scrollTop();
  }
  function rate(score) {
    if (s.step !== 9 || s.rated || ![0, 1, 2].includes(score)) return;
    const due = dateKeyOffset([1, 3, 7][score]);
    const row = { day: todayStr(), due, score };
    LS.set(reviewKey(s.it.id), JSON.stringify(row));
    if (readJSON(reviewKey(s.it.id))?.due !== due) return toast('기기 저장소에 복습을 예약하지 못했어요.');
    if (s.it !== intro && typeof recordSpeechInsight === 'function') {
      recordSpeechInsight(s.it, { rating: score, day: row.day, mode: 'shadow', attempted: true, due });
    }
    s.rated = row;
    if (s.pref.auto) {
      next(true);
      toast(due + '에 다시 연습해요.');
    } else render();
  }
  function markedText() {
    const sentence = s.it.native;
    if (!s.pref.mark) return esc(sentence);
    const targets = [s.it.w, ...(s.it.keys || []).map((k) => k[0])].filter(Boolean);
    for (const text of targets) {
      const i = sentence.toLowerCase().indexOf(text.toLowerCase());
      if (i !== -1) {
        const end = i + text.length;
        return (
          esc(sentence.slice(0, i)) +
          '<mark>' +
          esc(sentence.slice(i, end)) +
          '</mark>' +
          esc(sentence.slice(end))
        );
      }
    }
    return esc(sentence);
  }
  function captions() {
    if (!el('text')) return;
    el('text').innerHTML =
      (s.en ? `<b lang="en">${markedText()}</b>` : '') + (s.ko ? `<span>${esc(s.it.ko)}</span>` : '') ||
      '자막을 가렸어요.';
    for (const key of ['en', 'ko', 'mark']) el(key).setAttribute('aria-pressed', s[key] ?? s.pref[key]);
  }
  function draw() {
    if (!el('bars') || !s.buf) return;
    const samples = s.buf.getChannelData(0);
    const bars = 96;
    let lines = '';
    for (let i = 0; i < bars; i++) {
      let peak = 0;
      for (let j = Math.floor((i * samples.length) / bars); j < ((i + 1) * samples.length) / bars; j++)
        peak = Math.max(peak, Math.abs(samples[j]));
      const h = Math.max(0.9, Math.sqrt(peak) * 27);
      lines += `M${i * 3 + 1.5} ${30 - h}V${30 + h}`;
    }
    el('bars').setAttribute('d', lines);
  }
  function moveProgress(t) {
    if (!el('position')) return;
    el('position').textContent = clipTime(t);
    el('cursor').style.left = (100 * t) / (s.dur || 1) + '%';
    el('seek').value = t;
  }
  function sync() {
    if (!el('play')) return;
    const disabled = !s.buf || s.recording;
    for (const control of document.querySelectorAll('[data-sh-clip]')) control.disabled = disabled;
    el('clip').hidden = !s.buf;
    el('play').disabled = el('restart').disabled = !!(s.loading || s.recording);
    el('play').setAttribute('aria-label', s.active ? '일시정지' : '재생');
    el('play').innerHTML = s.active
      ? '<svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>'
      : ic('play', 31);
    el('speed').value = s.rate;
    el('count').value = s.count;
    el('ab').setAttribute('aria-pressed', s.ab);
    el('whole').setAttribute('aria-pressed', !s.ab);
    const state = s.waiting
      ? s.turn
        ? '따라 말해 보세요'
        : '다음 반복 대기 중'
      : s.mine
        ? '내 녹음'
        : s.active
          ? '재생 중'
          : s.loading
            ? '준비 중'
            : s.count && s.completed >= s.count
              ? '재생 완료'
              : s.ab
                ? '구간 반복'
                : '문장 전체';
    el('status').textContent = state;
    el('round').textContent = s.completed + (s.active && !s.waiting ? 1 : 0) + ' / ' + (s.count || '∞');
    el('notice').textContent = s.notice;
    if (!s.buf) return;
    el('seek').max = s.dur;
    el('duration').textContent = clipTime(s.dur);
    el('wave').style.setProperty('--a', (s.a / s.dur) * 100 + '%');
    el('wave').style.setProperty('--b', (s.b / s.dur) * 100 + '%');
    for (const k of ['a', 'b']) {
      el(k).setAttribute('aria-valuemax', s.dur);
      el(k).setAttribute('aria-valuenow', s[k]);
      el('set-' + k).textContent = k.toUpperCase() + ' ' + clipTime(s[k]);
    }
    moveProgress(current());
  }
  function updateRecord() {
    if (el('record')) el('record').innerHTML = recordHTML();
  }
  function recordHTML() {
    const mic = window.MediaRecorder && navigator.mediaDevices?.getUserMedia;
    const missing = '마이크 없이도 따라 말하고 다음 단계로 이동할 수 있어요.';
    if (s.recording)
      return s.rec
        ? '<button class="sh-red" onclick="Shadow.finishRecording()">● 녹음 중 · 중지</button>'
        : '<button onclick="pauseShadow()">마이크 요청 중 · 취소</button>';
    const controls = s.blob
      ? `<div class="sh-row">
        <button onclick="Shadow.replay('mine')">내 녹음 듣기</button>
        <button class="sh-active" onclick="Shadow.replay('compare')">번갈아 듣기</button>
      </div><div class="sh-row">
      ${s.blob !== s.saved && !s.storageUnavailable ? `<button onclick="Shadow.keep()">${s.saved ? '저장한 녹음 교체' : '기기에 저장'}</button>` : ''}
      <button onclick="Shadow.erase()">${s.blob === s.saved ? '저장한 녹음 삭제' : '임시 녹음 삭제'}</button></div>`
      : '';
    return `<p>${s.recordError || (!mic ? missing : s.step === 7 ? '모범 음성과 내 녹음의 강세와 리듬을 비교해 보세요.' : '최대 30초 동안 녹음해요. 저장하지 않으면 문장을 바꾸거나 나갈 때 사라져요.')}</p>
      ${mic ? `<button class="sh-mic" onclick="Shadow.record()">${ic('mic', 19)}${s.blob ? '다시 녹음하기' : '녹음에 동의하고 시작'}</button>` : ''}
      ${controls}${s.storageUnavailable ? '<small>이 환경에서는 녹음을 임시로만 보관해요.</small>' : ''}`;
  }
  function erase() {
    if (s.blob === s.saved) return keep(true);
    pause();
    setMine(s.saved);
  }
  function supplement() {
    if (s.step === 6 || s.step === 7)
      return `<section class="surface sh-plus" id="sh-record" aria-live="polite">${recordHTML()}</section>`;
    if (s.step === 8)
      return `<section class="surface sh-plus">
      <label for="shadow-answer">가린 문장을 말해 보세요</label>
      <input id="shadow-answer" placeholder="직접 입력해도 좋아요" autocomplete="off" lang="en" value="${esc(s.draft)}" oninput="Shadow.draft(this.value)">
      ${typeof voiceControls === 'function' ? voiceControls(null, 'shadow-answer') : ''}
      <p>입력한 문장을 영어 자막과 비교해 보세요. 발음 점수는 매기지 않아요.</p>
      </section>`;
    if (s.step === 9)
      return `<section class="surface sh-plus">${
        s.rated
          ? `<p>${s.rated.due}에 다시 연습해요. 복습 탭의 저장한 반복 구간에서 확인할 수 있어요.</p>`
          : `<p>직접 말해 보니 어땠나요?</p><div class="sh-row">${['어려워요', '머뭇댔어요', '잘했어요'].map((label, i) => `<button onclick="Shadow.rate(${i})">${label}<br><small>${[1, 3, 7][i]}일 후</small></button>`).join('')}</div>`
      }</section>`;
    return '';
  }
  function player() {
    const select = (
      name,
      label,
      key,
      choices,
      format
    ) => `<label>${label}<select id="sh-${name}" onchange="Shadow.change(+this.value,'${key}')">
      ${choices.map((v) => `<option value="${v}" ${s.pref[key] === v ? 'selected' : ''}>${format(v)}</option>`).join('')}</select></label>`;
    return `<section class="surface sh-deck" aria-label="쉐도잉 플레이어">
      <div class="sh-caption" id="sh-text"></div>
      <div class="sh-row sh-caps">
        ${[
          ['en', '영어'],
          ['ko', '한국어'],
          ['mark', '핵심 강조'],
        ]
          .map(
            ([key, name]) =>
              `<button id="sh-${key}" onclick="Shadow.change(this.getAttribute('aria-pressed')!=='true','${key}')">${name}</button>`
          )
          .join('')}
      </div>
      <div id="sh-notice"></div>
      <div id="sh-clip" hidden>
        <div class="sh-wave" id="sh-wave">
          <svg viewBox="0 0 288 60" aria-hidden="true" preserveAspectRatio="none"><path id="sh-bars" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
          <div class="sh-area"></div>
          <input id="sh-seek" type="range" min="0" max="1" step="0.005" value="0" aria-label="재생 위치" oninput="Shadow.seek(+this.value)">
          <div id="sh-cursor"></div>
          ${['a', 'b'].map((k) => `<div id="sh-${k}" role="slider" aria-label="${k === 'a' ? 'A 시작점' : 'B 종료점'}" aria-valuemin="0" tabindex="0" onkeydown="Shadow.nudge(event,'${k}')" onpointerdown="Shadow.drag(event,'${k}')"><b>${k.toUpperCase()}</b></div>`).join('')}
        </div>
        <div class="sh-info"><span id="sh-position"></span><span id="sh-duration"></span></div>
        <div class="sh-row sh-modes">
          <button id="sh-whole" data-sh-clip onclick="Shadow.setAB(false)">문장 전체</button>
          <button id="sh-ab" data-sh-clip onclick="Shadow.setAB(true)">A–B 반복</button>
        </div>
        <div class="sh-row sh-controls">
          <button data-sh-clip id="sh-set-a" aria-label="현재 위치를 A로 설정" onclick="Shadow.point('a')"></button>
          <button data-sh-clip id="sh-set-b" aria-label="현재 위치를 B로 설정" onclick="Shadow.point('b')"></button>
          <button data-sh-clip id="sh-reset" onclick="Shadow.setAB(false,true)">초기화</button>
          <button data-sh-clip onclick="Shadow.save()">구간 저장</button>
        </div>
      </div>
      <div class="sh-row sh-transport">
        <button id="sh-restart" aria-label="처음부터 다시 재생" onclick="Shadow.replay()">${ic('refresh')}</button>
        <button data-sh-clip aria-label="1초 뒤로" onclick="Shadow.seek(-1,true)">−1초</button>
        <button id="sh-play" aria-label="재생" onclick="Shadow.toggle()"></button>
        <button data-sh-clip aria-label="1초 앞으로" onclick="Shadow.seek(1,true)">+1초</button>
        <button aria-label="다음 문장" onclick="Shadow.next()">${ic('skip')}</button>
      </div>
      <div class="sh-info sh-now"><span id="sh-status" role="status"></span><span id="sh-round"></span></div>
      <div class="sh-row sh-options">
        ${select('speed', '재생 속도', 'rate', speeds, (n) => (n === 1 ? '1.0' : n) + '×')}
        ${select('count', '반복 횟수', 'count', counts, (n) => (n ? n + '회' : '무한'))}
        ${select('gap', '반복 간격', 'gap', gaps, (n) => n + '초')}
      </div>
    </section>`;
  }
  function header(title, back) {
    return `<header class="nav"><button class="iconbtn" aria-label="뒤로" onclick="goTab('${back}')">${ic('back')}</button><h1>${title}</h1></header>`;
  }
  function view() {
    const canGo = s.step < 9 || s.rated;
    return `<main class="wrap plain sh-page">
      ${header('쉐도잉 연습', 'talk')}
      <div class="sh-lesson">
        <select class="sh-step" aria-label="연습 단계" onchange="Shadow.step(+this.value)">
        ${steps.map((name, i) => `<option value="${i + 1}" ${i + 1 === s.step ? 'selected' : ''}>${i + 1}/9 · ${name}</option>`).join('')}</select>
        <select class="sh-list" aria-label="연습 문장" onchange="startShadow(this.value)">
          ${catalog()
            .map((it, i) => {
              const label = it === s.it ? it.sit || it.ko : it.ko;
              return `<option value="${it.id}" ${it === s.it ? 'selected' : ''}>${i + 1}. ${esc(label)}</option>`;
            })
            .join('')}
        </select>
      </div>
      ${supplement()}
      ${player()}
      <div class="sh-row sh-steps">
        <button onclick="Shadow.step(${s.step - 1})" ${s.step === 1 ? 'disabled' : ''}>이전</button>
        <button class="primary" onclick="${s.step === 9 ? 'Shadow.next()' : `Shadow.step(${s.step + 1})`}" ${canGo ? '' : 'disabled'}>${s.step === 9 ? '다음 문장' : steps[s.step]}${ic('chev', 19)}</button>
      </div>
      ${s.step === 4 && s.buf ? '<p>파형에서 A와 B를 끌거나 원하는 위치에서 A 또는 B 버튼을 누르세요.</p>' : ''}
      <div class="sh-prefs">${[
        ['time', '5단계에서 따라 말할 시간 주기'],
        ['auto', '평가 후 자동으로 다음 문장 열기'],
      ]
        .map(
          ([key, text]) =>
            `<label><input type="checkbox" ${s.pref[key] ? 'checked' : ''} onchange="Shadow.change(this.checked,'${key}')">${text}</label>`
        )
        .join('')}</div>
      </main>`;
  }
  function viewLoops() {
    const scheduled = reviews(),
      saved = loops();
    return `<main class="wrap sh-page">
      ${header('저장한 반복 구간', 'review')}
      ${
        saved
          .map((it) => {
            const l = readJSON(loopKey(it.id));
            return `<div class="surface sh-saved"><button onclick="startShadow('${it.id}')"><strong lang="en">${esc(it.native)}</strong><br><small>A ${clipTime(l.a)} – B ${clipTime(l.b)} · 구간 연습</small></button><button aria-label="구간 삭제" onclick="Shadow.remove('${it.id}')">${ic('trash')}</button></div>`;
          })
          .join('') || '<p>쉐도잉에서 A와 B를 정하고 구간을 저장해 보세요.</p>'
      }
      <button class="primary" onclick="startShadow()">쉐도잉 연습</button>
      ${scheduled.length ? '<h2>쉐도잉 복습 예약</h2>' + scheduled.map(({ it, due }) => menuRow('play', it.native, `startShadow('${it.id}')`, due <= todayStr() ? '오늘 복습' : due)).join('') : ''}
      </main>${tabBar('review')}`;
  }
  return {
    start,
    view,
    loops,
    viewLoops,
    mounted,
    stop,
    pause,
    toggle,
    seek,
    point,
    setAB,
    nudge,
    drag,
    save,
    remove,
    next,
    step,
    replay,
    record,
    finishRecording,
    keep,
    erase,
    change,
    rate,
    draft: (value) => (s.draft = value),
  };
})();
function startShadow(id) {
  Shadow.start(id);
}
function shadowMounted() {
  Shadow.mounted();
}
function viewShadow() {
  return Shadow.view();
}
function stopShadow() {
  Shadow.stop();
}
function pauseShadow() {
  Shadow.pause();
}
function shadowLoops() {
  return Shadow.loops();
}
function viewLoops() {
  return Shadow.viewLoops();
}
if (typeof window !== 'undefined' && window.addEventListener && typeof document !== 'undefined') {
  window.addEventListener('pagehide', pauseShadow);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) pauseShadow();
  });
}
