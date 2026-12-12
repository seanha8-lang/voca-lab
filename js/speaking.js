var _spkRec = null;
function spkSR() {
  try {
    return window.SpeechRecognition || window.webkitSpeechRecognition || null;
  } catch {
    return null;
  }
}

function spkSeen() {
  const ids = readJSON('vl.spk.ids', []);
  return Array.isArray(ids) ? ids : [];
}
function spkMarkSeen(id) {
  const ids = spkSeen().filter((other) => other !== id);
  ids.push(id);
  LS.set('vl.spk.ids', JSON.stringify(ids));
}
function linkedSpeaking() {
  const ids = readJSON('vl.lastWords', []);
  if (!Array.isArray(ids)) return [];
  const links = ids.flatMap((id) => BY_ID[id]?.speakingIds || []);
  return [...new Set(links)].map((id) => SPEECH_BY_ID[id]).filter(Boolean);
}

// V2 stored 0 = retry, 1 = hesitated, 2 = spoke well. Keep the same order.
function dueSpeech() {
  const prefix = 'vl.spk.self.';
  const day = todayStr();
  return LS.keys(prefix)
    .map((key) => ({
      item: SPEECH_BY_ID[key.slice(prefix.length)],
      review: readJSON(key),
    }))
    .filter(
      ({ item, review }) =>
        item &&
        typeof review?.day === 'string' &&
        review.day < day &&
        !review.resolved &&
        [0, 1].includes(review.score)
    )
    .sort(
      (a, b) =>
        a.review.day.localeCompare(b.review.day) ||
        a.review.score - b.review.score ||
        a.item.id.localeCompare(b.item.id)
    )
    .map((row) => row.item);
}
function spkItems(topic) {
  const selected = Object.hasOwn(SPEECH_BY_ID, topic) && SPEECH_BY_ID[topic];
  if (selected) return [selected];
  const seen = new Map(spkSeen().map((id, index) => [id, index]));
  const due = dueSpeech();
  const linked = topic === 'linked' ? linkedSpeaking() : [];
  const group = SPEECH_TOPICS[topic];
  const usePool = linked.length || group;
  let pool = linked.length
    ? linked
    : group
      ? group.ids.map((n) => SPEECH_BY_ID['s' + String(n).padStart(2, '0')])
      : SPEAK;
  if (!linked.length) {
    const offset = Number(todayStr().replaceAll('-', '')) % pool.length;
    pool = pool.slice(offset).concat(pool.slice(0, offset));
  }
  // Serve unseen items first, then the least recently practiced. Once all
  // prompts are seen, completing a set still rotates it out of the next set.
  const remaining = pool.sort((a, b) => (seen.get(a.id) ?? -1) - (seen.get(b.id) ?? -1));
  // General practice also accepts due vocabulary and expression variants.
  // Explicit topics keep their label and draw only from that topic.
  const priority = usePool ? due.filter((item) => pool.includes(item)) : due;
  return [...new Set([...priority, ...remaining])].slice(0, 3);
}
function spkFeatured() {
  return spkItems()[0];
}
function startSpeak(topic) {
  const items = spkItems(topic);
  if (!items.length) return;
  if (S.spk) {
    clearInterval(S.spk.timer);
    spkRecAbort();
  }
  const label =
    topic === 'linked' && linkedSpeaking().length
      ? '배운 표현 말하기'
      : Object.hasOwn(SPEECH_BY_ID, topic)
        ? '선택한 표현 말하기'
        : SPEECH_TOPICS[topic]?.name || '일반 말하기 연습';
  S.spk = {
    items,
    label,
    i: 0,
    phase: 'ask',
    left: 7,
    token: 1,
    trans: '',
    finals: '',
    grade: null,
    micErr: '',
    restarts: 0,
    timer: null,
    rating: null,
    manual: false,
    results: [],
  };
  Analytics.track('speaking_started', { total: items.length });
  S.screen = 'speak';
  S.sheet = '';
  render();
  scrollTop();
}
function spkConfirmSelf() {
  const st = S.spk;
  if (!st || st.phase !== 'reveal' || st.recognized) return;
  st.manual = !st.manual;
  if (!st.manual) st.rating = null;
  render();
}
function assessSpeech(score) {
  const st = S.spk;
  if (!st || st.phase !== 'reveal' || ![0, 1, 2].includes(score)) return;
  if (score > 0 && !st.recognized && !st.manual) {
    toast('소리 내어 연습했다면 ‘직접 말했어요’를 선택해 주세요.');
    return;
  }
  st.rating = score;
  if (score === 0) st.manual = false;
  const item = st.items[st.i];
  LS.set('vl.spk.self.' + item.id, JSON.stringify({ day: todayStr(), score }));
  render();
}

function spkExit() {
  clearInterval(S.spk?.timer);
  spkRecAbort();
  S.spk = null;
  goHome();
}

function spkRecAbort() {
  try {
    if (_spkRec) {
      _spkRec.onresult = null;
      _spkRec.onerror = null;
      _spkRec.onend = null;
      _spkRec.abort();
    }
  } catch (e) {}
  _spkRec = null;
}
function spkBegin() {
  var st = S.spk;
  if (!st || st.phase === 'listen') return;
  spkRecAbort();
  // Do not let model playback from the previous prompt feed the microphone.
  stopSpeakClip();
  if (typeof window !== 'undefined') window.speechSynthesis?.cancel();
  st.manual = false;
  st.recognized = false;
  st.rating = null;
  st.phase = 'listen';
  st.left = 7;
  st.trans = '';
  st.finals = '';
  st.grade = null;
  st.micErr = '';
  st.micDenied = false;
  st.restarts = 0;
  st.heard = true;
  st.token = (st.token || 0) + 1;
  var token = st.token;
  render();
  scrollTop();
  spkStartRec(token);
  var started = Date.now(),
    lastLeft = 7;
  if (st.timer) {
    try {
      clearInterval(st.timer);
    } catch (e) {}
  }
  st.timer = setInterval(function () {
    var cur = S.spk;
    if (cur !== st || cur.token !== token || cur.phase !== 'listen') {
      try {
        clearInterval(st.timer);
      } catch (e) {}
      return;
    }
    var left = Math.max(0, 7 - Math.floor((Date.now() - started) / 1000));
    if (left === lastLeft) return;
    lastLeft = left;
    cur.left = left;
    var c = document.getElementById('spkCount');
    if (c) {
      c.textContent = left;
      c.classList.remove('pop');
      void c.offsetWidth;
      c.classList.add('pop');
    }
    if (left > 0) {
      sfxTick(left <= 3);
      if (!cur.trans) {
        var lv = document.getElementById('spkLive');
        if (lv && !cur.micErr && spkSR()) lv.textContent = '듣고 있어요…';
      }
    } else {
      spkStop();
    }
  }, 120);
}
function spkStartRec(token) {
  var SR = spkSR();
  if (!SR) return;
  const session = S.spk;
  if (!session || session.token !== token) return;
  const prior = session.finals || '';
  var rec;
  try {
    rec = new SR();
  } catch (e) {
    session.micErr = 'not-supported';
    render();
    return;
  }
  rec.lang = 'en-US';
  rec.interimResults = true;
  rec.continuous = true;
  rec.maxAlternatives = 1;
  rec.onresult = function (ev) {
    var st = S.spk;
    if (st !== session || st.token !== token || st.phase !== 'listen') return;
    var txt = '',
      fin = '',
      i;
    for (i = 0; i < ev.results.length; i++) {
      var r = ev.results[i];
      if (r.isFinal) fin += r[0].transcript + ' ';
      else txt += r[0].transcript + ' ';
    }
    // Each result event contains the full cumulative result for this recognizer.
    st.finals = (prior + ' ' + fin).replace(/\s+/g, ' ').trim();
    st.trans = ((st.finals || '') + ' ' + txt).replace(/\s+/g, ' ').trim();
    var el = document.getElementById('spkLive');
    if (el) {
      if (st.trans) {
        el.textContent = st.trans;
        el.className = 'sptrans live';
      } else {
        el.textContent = '듣고 있어요…';
        el.className = 'sptrans live';
      }
    }
  };
  rec.onerror = function (ev) {
    var st = S.spk;
    if (st !== session || st.token !== token || st.phase !== 'listen') return;
    var code = ev && ev.error ? ev.error : 'error';
    if (code === 'no-speech' || code === 'aborted') {
      // A failed recognition invalidates any provisional text from it.
      st.trans = st.finals || '';
      const el = document.getElementById('spkLive');
      if (el) el.textContent = st.trans || '듣고 있어요…';
      return;
    }
    st.micErr = code;
    if (code === 'not-allowed' || code === 'service-not-allowed' || code === 'audio-capture')
      st.micDenied = true;
    var el = document.getElementById('spkLive');
    if (el && !st.trans) {
      el.textContent = '마이크를 쓸 수 없어요. 소리 내어 말해 보세요.';
      el.className = 'sptrans';
    }
  };
  rec.onend = function () {
    var st = S.spk;
    if (st !== session || st.token !== token || st.phase !== 'listen') return;
    if (st.micDenied) return;
    if (st.left > 0 && (st.restarts || 0) < 4) {
      st.restarts = (st.restarts || 0) + 1;
      setTimeout(function () {
        var s2 = S.spk;
        if (s2 === session && s2.token === token && s2.phase === 'listen' && !s2.micDenied)
          spkStartRec(token);
      }, 120);
    }
  };
  _spkRec = rec;
  try {
    rec.start();
  } catch (e) {
    session.micErr = 'unavailable';
    spkRecAbort();
    render();
  }
}

function spkStop() {
  if (S.spk?.phase === 'listen') revealSpeech(true);
}
function spkRevealNow() {
  if (S.spk?.phase === 'ask') revealSpeech(false);
}
function revealSpeech(fromMic) {
  const st = S.spk;
  clearInterval(st.timer);
  st.timer = null;
  st.token++;
  spkRecAbort();
  st.phase = 'reveal';
  const it = st.items[st.i];
  const text = fromMic && !st.micErr ? st.trans : '';
  st.recognized = hasSpeech(text);
  st.grade = spkGrade(text, it);
  render();
  scrollTop();
  if (st.grade.success) sfxCorrect();
  const token = st.token;
  setTimeout(() => {
    if (S.spk === st && st.token === token && st.phase === 'reveal' && st.items[st.i] === it && autoSpeak())
      speak(it.native);
  }, 350);
}
function spkAgain() {
  if (S.spk?.phase === 'reveal') spkBegin();
}
function speechResult(st) {
  const attempted = st.rating !== 0 && (st.recognized || (st.manual && st.rating > 0));
  return {
    day: todayStr(),
    mode: st.recognized
      ? 'recognition'
      : st.manual && st.rating > 0
        ? 'self'
        : st.rating === 0
          ? 'retry'
          : 'view',
    rating: st.rating,
    attempted: !!attempted,
    success: !!(attempted && st.recognized && st.grade?.success),
    judgement: st.grade?.kind || 'ungraded',
  };
}

function spkNextItem() {
  const st = S.spk;
  if (!st || st.phase !== 'reveal') return;
  const it = st.items[st.i];
  const result = speechResult(st);
  st.results[st.i] = result;
  // Retain only the outcome, never the transcript or the audio.
  LS.set('vl.spk.last.' + it.id, JSON.stringify(result));
  if (result.attempted) {
    spkMarkSeen(it.id);
    const key = 'vl.spk.self.' + it.id;
    const previous = readJSON(key);
    if (st.rating == null && result.success && previous && previous.score < 2) {
      // A later target match clears a pending drill without altering the old self-rating.
      LS.set(key, JSON.stringify({ ...previous, resolved: result.day }));
    }
  }
  if (st.i + 1 === st.items.length) return spkFinish();
  st.i++;
  Object.assign(st, {
    phase: 'ask',
    left: 7,
    trans: '',
    finals: '',
    grade: null,
    micErr: '',
    rating: null,
    heard: false,
    manual: false,
    recognized: false,
  });
  render();
  scrollTop();
}
function spkFinish() {
  const st = S.spk;
  if (!st || st.phase !== 'reveal' || st.i + 1 !== st.items.length || st.results.length !== st.items.length)
    return;
  const total = st.items.length;
  const answered = st.results.filter((r) => r.attempted).length;
  const targets = st.results.filter((r) => r.success).length;
  const self = st.results.filter((r) => r.mode === 'self').length;
  const complete = answered === total;
  const today = todayStr();
  const first = complete && LS.get('vl.spk.reward') !== today;
  if (complete) {
    const before = activeOn(today);
    bump('s', today);
    Analytics.active(before);
    Analytics.track('speaking_completed', {
      total,
      answered,
      kind: self === total ? 'self' : self ? 'mixed' : 'recognition',
    });
    if (first) {
      addGems(5);
      LS.set('vl.spk.reward', today);
    }
  }
  S.spk = null;
  goHome();
  if (complete) {
    sfxComplete();
    const recap =
      self === total
        ? '직접 연습 ' + self + '개 · 자기 평가 완료'
        : '시도 ' +
          answered +
          '개 · 목표 표현 성공 ' +
          targets +
          '개' +
          (self ? ' · 직접 연습 ' + self + '개' : '');
    toast(recap + (first ? ' · +5골드' : ''));
  } else {
    toast('시도 ' + answered + '/' + total + '개 · 모든 문장을 연습해야 세트가 완료돼요.');
  }
}

// Compare whole, ordered utterances. Contractions that depend on their context
// (e.g. "he's" can mean "he has" or "he is") require a reviewed item variant.
const SPEECH_CONTRACTIONS = new Map(
  Object.entries({
    "i'm": 'i am',
    "i've": 'i have',
    "we've": 'we have',
    "they've": 'they have',
    "you've": 'you have',
    "we're": 'we are',
    "they're": 'they are',
    "you're": 'you are',
    "i'll": 'i will',
    "we'll": 'we will',
    "you'll": 'you will',
    "they'll": 'they will',
    "isn't": 'is not',
    "aren't": 'are not',
    "can't": 'cannot',
    "don't": 'do not',
    "doesn't": 'does not',
    "didn't": 'did not',
    "wasn't": 'was not',
    "weren't": 'were not',
    "won't": 'will not',
    "haven't": 'have not',
    "hasn't": 'has not',
    "wouldn't": 'would not',
    "couldn't": 'could not',
    "shouldn't": 'should not',
    "hadn't": 'had not',
  })
);
function speechLine(input) {
  return String(input ?? '')
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/[.,!?:;“”"…()]/g, ' ')
    .trim()
    .split(/\s+/)
    .map((word) => SPEECH_CONTRACTIONS.get(word) || word)
    .join(' ');
}
function hasSpeech(text) {
  return /\b[a-z]+\b/.test(speechLine(text).replace(/\b(?:uh+|um+|hmm+|er+|ah+)\b/g, ''));
}
function spkGrade(trans, it) {
  const line = speechLine(trans);
  const result = (kind, title, reason) => ({
    kind,
    title,
    reason,
    success: kind === 'target',
    lvl: kind === 'target' ? 3 : kind === 'alternative' ? 2 : 0,
  });
  if (!hasSpeech(line))
    return result('ungraded', '미판정', '인식한 문장이 없어요. 직접 말한 뒤 스스로 평가할 수 있어요.');
  const targets = [it.native, ...(it.accepted || []), ...(it.recognitionForms || [])].map(speechLine);
  if (targets.includes(line))
    return result('target', '목표 표현 성공', '인식된 문장이 이번 목표 표현과 일치해요.');
  if ((it.alts || []).some((alt) => speechLine(alt) === line)) {
    return result(
      'alternative',
      '자연스러운 다른 표현이에요',
      it.alternativeNote || '같은 상황에 쓸 수 있어요. 이번에는 모범 답안의 표현도 연습해 보세요.'
    );
  }
  if (it.caution && speechLine(it.caution) === line) {
    return result('caution', '이 표현은 문맥에 주의하세요', it.nuance);
  }
  if (it.reversed?.some((form) => speechLine(form) === line)) {
    return result('reversed', '누가 누구에게 하는 말인지 확인해 보세요', it.roleNote);
  }
  const nonnegative = (s) =>
    s
      .replace(/\b(?:never|not)\b/g, '')
      .replace(/\bcannot\b/g, 'can')
      .replace(/\s+/g, ' ')
      .trim();
  if (
    it.opposites?.some((form) => speechLine(form) === line) ||
    targets.some(
      (model) =>
        nonnegative(line) === nonnegative(model) &&
        (nonnegative(line) !== line) !== (nonnegative(model) !== model)
    )
  ) {
    return result(
      'opposite',
      '긍정과 부정을 확인해 보세요',
      '부정 표현 때문에 목표 문장과 반대 의미가 돼요.'
    );
  }
  for (const [part, forms] of Object.entries(it.omissions || {})) {
    if (forms.some((form) => speechLine(form) === line)) {
      return result(
        'missing',
        '필수 표현이 빠졌어요',
        '목표 표현에서 ' + part + ' 부분이 빠졌어요. 단어를 연결해 다시 말해 보세요.'
      );
    }
  }
  const bag = (s) => s.split(' ').sort().join(' ');
  if (targets.some((model) => bag(model) === bag(line))) {
    return result(
      'ungraded',
      '어순을 확인해 보세요',
      '단어의 순서가 달라요. 누가 누구에게 어떤 행동을 했는지 모범 답안과 비교해 보세요.'
    );
  }
  return result(
    'ungraded',
    '미판정',
    '등록된 문장만 비교할 수 있어요. 다른 표현의 의미는 직접 비교하고 평가해 주세요.'
  );
}
function spkRevealHTML(it, st) {
  const g = st.grade;
  const micMessage = st.micErr
    ? '마이크에 연결할 수 없어요.'
    : !spkSR()
      ? '이 브라우저는 음성 인식을 지원하지 않아요.'
      : st.heard
        ? '문장을 인식하지 못했어요.'
        : '모범 답안을 열었어요.';
  const buttons = ['말하지 못했어요', '어려웠어요', '잘 말했어요']
    .map(
      (label, i) =>
        `<button aria-pressed="${st.rating === i}" onclick="assessSpeech(${i})">${label}</button>`
    )
    .join('');
  const alternatives = [...(it.accepted || []), ...(it.alts || [])];
  const feedback = st.recognized
    ? `<div class="speech-match ${g.kind}" role="status">
        <strong>${esc(g.title)}</strong><p>${esc(g.reason)}</p>
        <small>음성 인식 결과</small><div lang="en">${esc(st.trans)}</div>
        <small>인식된 문장을 등록된 예문과 비교해요. 발음은 평가하지 않아요.</small>
      </div>`
    : `<div class="speech-match">
      <strong>미판정 · ${micMessage}</strong>
      <p>소리 내어 연습했다면 아래에서 직접 말한 사실을 표시한 뒤 스스로 평가해 주세요.</p>
      <button class="speech-self" aria-pressed="${st.manual}" onclick="spkConfirmSelf()">${st.manual ? '✓ ' : ''}직접 말했어요</button>
    </div>`;
  const result = speechResult(st);
  const state = st.rating === 0 || st.rating === 1 ? '내일 우선 연습해요. ' : '';
  const status =
    result.mode === 'self'
      ? '직접 연습으로 기록해요. 음성 인식 결과는 없어요.'
      : st.manual
        ? '자기 평가를 마치면 직접 연습으로 기록해요.'
        : result.attempted
          ? '시도한 문장으로 기록해요.'
          : '다음으로 넘어가면 연습 횟수에 포함되지 않아요.';
  return `<div class="kicker">모범 답안</div>
    <div class="spkmodel">
      <div lang="en">${tapWords(it.native)}</div><small>${esc(it.ko)}</small>
      <button class="spk lg" data-text="${esc(it.native)}" onclick="speakText(this)" aria-label="모범 답안 듣기">${ic('speaker', 20)}</button>
    </div>
    ${feedback}
    <div class="self-grade"><b>어떻게 말했나요?</b>${buttons}</div>
    <p class="speech-summary" role="status">${state}${status}</p>
    <div class="spknuance"><b>표현 팁</b>${esc(it.nuance)}</div>
    ${
      alternatives.length
        ? `<div class="speech-examples"><b>이렇게도 말해요</b>${alternatives
            .map((a) => `<p lang="en">${esc(a)}</p>`)
            .join('')}</div>`
        : ''
    }
    ${it.caution ? `<div class="speech-examples warning"><b>이런 직역은 주의하세요</b><p lang="en">${esc(it.caution)}</p></div>` : ''}`;
}
function viewSpeak() {
  const st = S.spk;
  if (!st?.items?.length) return viewHome();
  const it = st.items[st.i];
  const total = st.items.length;
  const last = st.i + 1 === total;
  const graded = st.phase === 'reveal';
  const pct = Math.max(5, Math.round((100 * (st.i + Number(graded))) / total));
  const situation = `<div class="kicker">7초 안에 영어로 말해 보세요</div>
    <div class="situ">${esc(it.sit)}</div><div class="ko">${esc(it.ko)}</div>`;
  let body, actions;
  if (graded) {
    body = spkRevealHTML(it, st);
    const complete = st.results.every((r) => r.attempted) && speechResult(st).attempted;
    const label = last
      ? complete
        ? '완료하기' + (LS.get('vl.spk.reward') !== todayStr() ? ' +5' : '')
        : '마치기'
      : '다음 표현';
    actions = `<div class="tilebar two">
      <button class="tile soft" onclick="spkAgain()">${ic('refresh', 20)}한 번 더 말하기</button>
      <button class="tile" onclick="spkNextItem()">${ic('play', 20)}${label}</button>
    </div>`;
  } else if (st.phase === 'listen') {
    body =
      situation +
      `<div class="spkcount" id="spkCount">${st.left}</div>
      <div class="spkbar run"><i></i></div>
      <div class="sptrans live" id="spkLive" aria-live="polite">${st.trans ? esc(st.trans) : st.micErr || !spkSR() ? '소리 내어 말하고 답안에서 직접 평가해 주세요.' : '듣고 있어요…'}</div>`;
    actions = `<button class="tile soft speech-action" onclick="spkStop()">${ic('check', 20)}말 끝났어요 · 답안 확인</button>`;
  } else {
    body =
      situation +
      `<div class="spkbar idle"><i></i></div>
      <div class="spknote">${spkSR() ? '마이크로 연습하거나, 직접 말한 후 모범 답안과 비교해 보세요.' : '마이크 없이 소리 내어 말한 뒤 모범 답안과 비교해 보세요.'}
      <br>모든 문장을 연습하면 세트가 완료돼요.</div>`;
    actions = `<button class="micbtn" onclick="spkBegin()">${ic('mic', 20)} 7초 말하기</button>
      <button class="tile soft speech-action" onclick="spkRevealNow()">${ic('book', 20)}모범 답안 확인</button>`;
  }
  return `<div class="qbg"><div class="wrap nonav speech-wrap">
    <div class="qtop"><button class="iconbtn" onclick="spkExit()" aria-label="나가기">${ic('back', 20)}</button>
      <div class="qprog">${ic('mic', 17)}<div class="qbar"><i style="width:${pct}%"></i></div>
      <span class="qcount num">${st.i + 1}/${total}</span></div></div>
    <b class="speech-label">${esc(st.label)}</b>
    <section class="spkstage speech-detail">${body}</section>${actions}</div></div>`;
}
