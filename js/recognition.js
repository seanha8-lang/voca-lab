/* One microphone owner for English answers, voice commands and seven-second speech.
 * The browser owns speech recognition. Only finalized text reaches a lesson draft. */
const voiceConsentKey = 'vl.voice.consent.v1';
let voiceSession = null;
let voiceApproved = false;
let lastPlayback = 0;

function voiceAudioStopped() {
  lastPlayback = Date.now();
}

function voiceEngine() {
  try {
    return window.SpeechRecognition || window.webkitSpeechRecognition || null;
  } catch {
    return null;
  }
}
function voiceSupported() {
  return !!voiceEngine();
}
function voiceActive() {
  return !!voiceSession;
}
function voiceConsented() {
  return voiceApproved || LS.get(voiceConsentKey) === '1';
}
function voiceRevoke() {
  voiceAbort();
  voiceApproved = false;
  LS.del(voiceConsentKey);
}
function voiceConsent(start) {
  if (!voiceSupported()) {
    toast('음성 인식을 지원하지 않아요. 직접 입력하거나 소리 내어 연습할 수 있어요.');
    return;
  }
  if (voiceConsented()) return start();
  if (document.getElementById('voice-permission')) return;
  const sheet = document.createElement('dialog');
  sheet.id = 'voice-permission';
  sheet.setAttribute('aria-labelledby', 'voice-title');
  sheet.innerHTML = `<h2 id="voice-title">음성 인식을 사용할까요?</h2>
    <p>브라우저가 마이크 소리를 외부 음성 인식 서버로 보낼 수 있어요. 전송과 처리는 브라우저 제공자의 정책을 따라요.</p>
    <p>보카랩은 답변 음성을 저장하지 않아요. 학습에 입력된 글은 이어하기와 오답노트에 남을 수 있어요. 설정에서 동의를 철회할 수 있어요.</p>
    <button type="button" class="primary" id="voice-agree">동의하고 시작</button>
    <button type="button" class="voice-decline">취소</button>`;
  document.getElementById('app').appendChild(sheet);
  sheet.oncancel = () => sheet.remove();
  sheet.querySelector('.voice-decline').onclick = () => sheet.remove();
  sheet.querySelector('#voice-agree').onclick = () => {
    if (!sheet.isConnected || document.hidden) return;
    sheet.remove();
    voiceApproved = true;
    LS.set(voiceConsentKey, '1');
    start();
  };
  if (sheet.showModal) sheet.showModal();
  else sheet.setAttribute('open', '');
}

function voiceMessage(error) {
  switch (error) {
    case 'not-allowed':
    case 'service-not-allowed':
      return '마이크 권한을 확인해 주세요. 직접 입력해도 돼요.';
    case 'audio-capture':
      return '마이크를 연결할 수 없어요. 입력 장치를 확인하거나 직접 입력해 주세요.';
    case 'network':
      return '음성 인식 연결이 끊겼어요. 다시 시도하거나 직접 입력해 주세요.';
    case 'no-speech':
    case 'nomatch':
      return '음성이 잘 들리지 않았어요. 다시 말하거나 직접 입력해 주세요.';
    case 'playing':
      return '재생이 끝난 뒤 다시 말해 주세요.';
    default:
      return '지금은 음성 인식을 사용할 수 없어요. 직접 입력해 주세요.';
  }
}

// The analyser never connects to speakers or a recorder. Some browsers only
// support a single microphone client. In those cases use an activity animation.
async function voiceMeter(session) {
  const canvas = document.querySelector?.('.voice-answer.listening #voice-wave');
  if (
    !canvas ||
    typeof navigator === 'undefined' ||
    !navigator.mediaDevices?.getUserMedia ||
    !navigator.permissions?.query ||
    !window.AudioContext
  )
    return;
  let stream, context;
  const release = () => {
    stream?.getTracks().forEach((track) => track.stop());
    context?.close().catch(() => {});
    canvas.hidden = true;
  };
  try {
    // Never trigger a second browser permission prompt just for visual feedback.
    const access = await navigator.permissions.query({ name: 'microphone' });
    if (access.state !== 'granted' || session !== voiceSession) return;
    stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true } });
    if (session !== voiceSession) return release();
    context = new AudioContext();
    const source = context.createMediaStreamSource(stream);
    const scope = context.createAnalyser();
    scope.fftSize = 512;
    source.connect(scope);
    const samples = new Uint8Array(scope.fftSize);
    const pen = canvas.getContext('2d');
    pen.lineWidth = 2;
    pen.strokeStyle = getComputedStyle(canvas).color;
    let frame;
    function draw() {
      if (voiceSession !== session) return;
      canvas.hidden = context.state !== 'running';
      scope.getByteTimeDomainData(samples);
      pen.clearRect(0, 0, canvas.width, canvas.height);
      pen.beginPath();
      samples.forEach((s, i) =>
        pen.lineTo((i * canvas.width) / samples.length, canvas.height / 2 + (s - 128))
      );
      pen.stroke();
      frame = requestAnimationFrame(draw);
    }
    session.releaseMeter = () => {
      cancelAnimationFrame(frame);
      release();
    };
    draw();
  } catch {
    release();
  }
}

function voiceClose(session, abort) {
  if (session !== voiceSession) return;
  voiceSession = null;
  if (session.timer) clearTimeout(session.timer);
  session.releaseMeter?.();
  if (abort) {
    try {
      session.rec?.abort();
    } catch {}
  }
}
function voiceAbort() {
  const active = voiceSession;
  if (!active) return;
  voiceClose(active, true);
  active.cancel?.();
}
function voiceStop() {
  const active = voiceSession;
  if (!active || active.stopping) return;
  active.stopping = true;
  if (active.timer) clearTimeout(active.timer);
  // A recognizer may stall if the network disappears. A late or missing
  // onend must not turn a partial transcript into a graded attempt.
  active.timer = setTimeout(() => active.finish('network'), 2400);
  try {
    active.rec.stop();
  } catch {
    active.finish('aborted');
  }
}

function voiceListen({ lang = 'en-US', seconds = 7, continuous = false, interim, done, cancel, started }) {
  voiceAbort();
  const SR = voiceEngine();
  if (!SR || !voiceConsented() || document.hidden) {
    done?.({ error: SR ? 'not-allowed' : 'not-supported', text: '', final: false, confidence: 0 });
    return;
  }
  const playing = typeof narrationActive === 'function' && narrationActive();
  if (typeof stopNarration === 'function') stopNarration();
  else {
    stopSpeakClip();
    window.speechSynthesis?.cancel();
  }
  if (S.screen === 'shadow' && typeof pauseShadow === 'function') pauseShadow();
  const session = { cancel };
  voiceSession = session;
  let text = '',
    confidence = 0,
    final = false;
  session.finish = (error) => {
    if (session !== voiceSession) return;
    voiceClose(session, !!error);
    done?.({ text: error ? '' : text, confidence, final: !error && final, error: error || '' });
  };
  const begin = () => {
    if (session !== voiceSession) return;
    if (
      document.hidden ||
      (typeof narrationActive === 'function' && narrationActive()) ||
      window.speechSynthesis?.speaking
    )
      return session.finish('playing');
    try {
      const rec = new SR();
      session.rec = rec;
      rec.lang = lang === 'ko-KR' ? lang : 'en-US';
      rec.interimResults = true;
      rec.continuous = continuous;
      rec.maxAlternatives = 1;
      rec.onstart = () => {
        if (session !== voiceSession || session.stopping || session.ready) return;
        session.ready = true;
        if (seconds > 0) {
          clearTimeout(session.timer);
          session.timer = setTimeout(voiceStop, seconds * 1000);
        }
        started?.();
        void voiceMeter(session);
      };
      rec.onresult = (event) => {
        if (session !== voiceSession) return;
        // Web Speech sends a cumulative list. Rebuild, never append the whole list twice.
        const rows = Array.from(event.results);
        text = rows
          .map((r) => r[0]?.transcript || '')
          .join(' ')
          .trim()
          .replace(/\s+/g, ' ');
        final = !!text && rows.every((r) => r.isFinal);
        confidence = rows.reduce((n, row) => Math.min(n, Number(row[0]?.confidence) || 0), 1);
        interim?.(text, final, confidence);
      };
      rec.onnomatch = () => session.finish('nomatch');
      rec.onerror = (event) => session.finish(event.error || 'unavailable');
      rec.onend = () => session.finish(text ? '' : 'no-speech');
      // Permission dialogs and device startup must not consume the answer time.
      if (seconds > 0) session.timer = setTimeout(() => session.finish('unavailable'), 20000);
      rec.start();
    } catch {
      session.finish('unavailable');
    }
  };
  // Cancel pending playback and leave an acoustic tail before opening the mic.
  const quiet = playing || S.screen === 'shadow' ? 220 : Math.min(220, lastPlayback + 220 - Date.now());
  if (quiet > 0) session.timer = setTimeout(begin, quiet);
  else begin();
}

if (typeof document !== 'undefined') {
  document.addEventListener?.('visibilitychange', () => {
    if (document.hidden) voiceAbort();
  });
  if (typeof window !== 'undefined') window.addEventListener?.('pagehide', voiceAbort);
}

const voiceSpellings = new Map(
  Object.entries({
    colour: 'color',
    colours: 'colors',
    favourite: 'favorite',
    favourites: 'favorites',
    neighbour: 'neighbor',
    neighbours: 'neighbors',
    neighbourhood: 'neighborhood',
    flavour: 'flavor',
    flavours: 'flavors',
    behaviour: 'behavior',
    honour: 'honor',
    favour: 'favor',
    favours: 'favors',
    labour: 'labor',
    humour: 'humor',
    kilometres: 'kilometers',
    kilometre: 'kilometer',
    centre: 'center',
    centres: 'centers',
    metre: 'meter',
    metres: 'meters',
    theatre: 'theater',
    theatres: 'theaters',
    grey: 'gray',
    travelling: 'traveling',
    travelled: 'traveled',
    traveller: 'traveler',
    cancelled: 'canceled',
    cancelling: 'canceling',
    organise: 'organize',
    organised: 'organized',
    organisation: 'organization',
    realise: 'realize',
    realised: 'realized',
    recognise: 'recognize',
    recognised: 'recognized',
    summarise: 'summarize',
    summarised: 'summarized',
    sceptical: 'skeptical',
  })
);
const voiceNumbers =
  'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(
    ' '
  );
const voiceTens = 'twenty thirty forty fifty sixty seventy eighty ninety'.split(' ');

function voiceToken(token) {
  // Year names in the grammar lessons, e.g. 'nineteen ninety'.
  if (/^(?:19|20)[1-9]\d$/.test(token))
    return voiceToken(token.slice(0, 2)) + ' ' + voiceToken(token.slice(2));
  if (/^(?:0|[1-9]\d?)$/.test(token)) {
    const number = Number(token);
    if (number < 20) return voiceNumbers[number];
    const tens = voiceTens[Math.floor(number / 10) - 2];
    return number % 10 ? tens + ' ' + voiceNumbers[number % 10] : tens;
  }
  if (
    /^(twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety)-(one|two|three|four|five|six|seven|eight|nine)$/.test(
      token
    )
  )
    return token.replace('-', ' ');
  return voiceSpellings.get(token) || token;
}

// Exact word order and grammatical forms still matter. Do not infer the
// user's intention with fuzzy spelling or a similarity percentage.
function voiceMatch(q, value) {
  if (q.format === 'meaning') return null;
  const key = speechLine(value);
  if (!key) return null;
  const models = (q.answers ? q.answers.map((a) => a.join(' ')) : [q.answer]).concat(
    q.acceptedAnswers || []
  );
  const match = models.find((form) => speechLine(form) === key);
  if (match) return { kind: 'correct', match };
  for (const [kind, entries] of [
    ['alternative', q.alternatives],
    ['mistake', q.mistakes],
  ]) {
    const variant = Object.entries(entries || {}).find(([form]) => speechLine(form) === key);
    if (variant) return { kind, reason: variant[1] };
  }
  const words = speechWords(key);
  for (const model of models) {
    const line = speechLine(model);
    const target = speechWords(line);
    if (
      withoutNegatives(words).join(' ') === withoutNegatives(target).join(' ') &&
      hasNegative(words) !== hasNegative(target)
    )
      return {
        kind: 'mistake',
        reason: '부정어 때문에 문장의 의미가 반대가 됐어요. 부정어를 넣을 곳인지 확인해 보세요.',
      };
    const gap = missingParticles(target, words);
    if (gap)
      return {
        kind: 'mistake',
        reason: `필수 표현에서 ‘${gap}’ 부분이 빠졌어요. ‘${model}’로 연결해 보세요.`,
      };
  }
  return null;
}

function voiceExtract(q, text) {
  const raw = String(text || '')
    .trim()
    .replace(/\s+/g, ' ');
  const direct = { value: raw, uncertain: !raw };
  if (q.say || q.tiles || !q.en?.includes('{}')) return direct;
  // A valid standalone phrase can itself start or end with a context word.
  if (classifyAnswer(q, raw).kind !== 'unknown')
    return {
      value: raw.replace(/[.?!,;]+$/, ''),
      uncertain: false,
    };
  const [left, right] = q.en
    .replace(/^[A-B]:\s*/i, '')
    .split('{}')
    .map(speechLine);
  const line = speechLine(raw);
  // A literal possessive ({}'s wedding) is attached to the last answer word.
  const suffix = right.startsWith("'s ") ? right : ' ' + right;
  if ((!left || line.startsWith(left + ' ')) && (!right || line.endsWith(suffix))) {
    const value = line.slice(left.length, line.length - right.length).trim();
    if (value) return { value, uncertain: false };
  }
  // Keep the complete utterance when the speaker changed the subject/object.
  return { value: raw, uncertain: true };
}
function voiceTrusted({ text, confidence, final, error }) {
  return !error && !!text && !!final && confidence >= 0.8 && confidence <= 1;
}

function voiceCommit(result, forceAuto = false) {
  const field = document.getElementById('ansInput');
  if (!inLesson() || !field || S.fb || S.gramFb || S.sheet || S.dict) return false;
  if (result.error || !result.text?.trim()) {
    voiceStatus(voiceMessage(result.error || 'no-speech'));
    return false;
  }
  const q = curQ();
  const { value, uncertain } = voiceExtract(q, result.text);
  field.value = value;
  fitVoiceDraft(field);
  S.typed = value;
  if (q.tiles && S.picked.length) {
    S.picked = [];
    render();
  }
  saveLesson();
  const verdict = classifyAnswer(q, value);
  const auto = forceAuto || voicePrefs().autoGrade;
  const trusted =
    voiceTrusted(result) &&
    !uncertain &&
    verdict.kind !== 'unknown' &&
    hasSpeech(value) &&
    !/[가-힣]/.test(value);
  if (auto && trusted) {
    submitAnswer(value);
    if (S.fb || S.gramFb) {
      if (typeof voiceGraded === 'function') voiceGraded();
      return true;
    }
    return false;
  }
  voiceStatus(
    uncertain
      ? '문맥과 일치하는지 확인해 주세요. 들은 문장 전체를 넣었어요.'
      : trusted
        ? '확인하기 전에 답을 고치거나 다시 말할 수 있어요.'
        : '인식 결과가 확실하지 않아요. 답을 확인한 뒤 직접 제출해 주세요.',
    result.text
  );
  return false;
}

function voiceWave() {
  return `<span class="voice-wave" aria-hidden="true"><canvas id="voice-wave" width="128" height="48" hidden></canvas>
    <span class="voice-pulse"><i></i><i></i><i></i><i></i><i></i></span></span>`;
}
function voiceControls(q, fieldId = 'ansInput') {
  if (q && (S.fb || S.gramFb || S.chMode || q.format === 'meaning')) return '';
  const pref = voicePrefs();
  const supported = voiceSupported();
  const hidden = pref.input === 'keyboard' && !pref.handsFree && q?.format !== 'speech';
  const choice = q?.type === 'choice';
  const ownField = q?.tiles || choice;
  const keyboard = ownField
    ? `<div class="voice-entry">
    <input id="ansInput" value="${esc(S.typed || '')}" placeholder="${choice ? '영어 표현' : '영어 문장 직접 입력'}" aria-label="영어 답안"
      lang="en" spellcheck="false" autocomplete="off" autocorrect="off" oninput="S.typed=this.value;saveLesson()"
      onkeydown="if(!event.isComposing && event.key==='Enter'){${q.tiles ? 'checkGram' : 'checkVocab'}()}">
    ${choice ? '<button type="button" onclick="checkVocab()">확인</button>' : ''}</div>`
    : '';
  if (hidden) return keyboard;
  if (!supported)
    return (
      keyboard + '<p class="voice-unavailable">이 브라우저에서는 음성 인식 대신 직접 입력해 주세요.</p>'
    );
  const seconds = q?.format === 'speech' ? 7 : pref.seconds;
  return (
    keyboard +
    `<div class="voice-answer${pref.input === 'voice' ? ' voice-first' : ''}" id="voice-answer"
      data-field="${esc(fieldId)}" data-seconds="${seconds}">
    <button type="button" class="voice-main">${ic('mic', 22)}${voiceWave()}<span class="voice-label">음성 답변</span></button>
    <p class="voice-status" role="status">한 번 누르거나 길게 누르고 말해 보세요.${seconds ? ' · ' + seconds + '초' : ''}</p>
    <p class="voice-transcript" lang="en" dir="auto"></p>
    <div class="voice-actions" hidden>
      <button type="button" class="voice-again">${ic('refresh', 16)} 다시 말하기</button>
      <button type="button" class="voice-cancel">입력 취소</button>
    </div>
  </div>`
  );
}

function voiceStatus(message, transcript = '') {
  const panel = document.getElementById('voice-answer');
  if (!panel) return;
  panel.querySelector('.voice-status').textContent = message;
  panel.querySelector('.voice-transcript').textContent = transcript;
  panel.querySelector('.voice-actions').hidden = false;
}
// A grammatically correct alternative may be longer than the original blank.
function fitVoiceDraft(field) {
  const wrap = field.closest('.voice-compact');
  if (!wrap) return;
  wrap.classList.toggle('voice-longer', field.value.length > 10);
}
function voiceMounted() {
  const panel = document.getElementById('voice-answer');
  if (!panel || panel.dataset.ready) return;
  const field = document.getElementById(panel.dataset.field);
  if (!field) return;
  panel.dataset.ready = '1';
  const shadow = panel.dataset.field !== 'ansInput';
  const frame = document.createElement('span');
  frame.className = 'voice-answer-field';
  if (field.closest('.blank:not(.long)') && curQ().answer?.length <= 10)
    frame.classList.add('voice-compact');
  const inline = document.createElement('button');
  inline.type = 'button';
  inline.setAttribute('aria-label', '마이크로 입력');
  inline.innerHTML = ic('mic', 19);
  field.before(frame);
  frame.append(field, inline);
  fitVoiceDraft(field);
  const main = panel.querySelector('.voice-main');
  const again = panel.querySelector('.voice-again');
  const undo = panel.querySelector('.voice-cancel');
  const status = panel.querySelector('.voice-status');
  const defaultStatus = status.textContent;
  let prior = field.value;
  let listening = false;
  let attempted = false;

  function showActive(on) {
    listening = on;
    panel.classList.toggle('listening', on);
    inline.setAttribute('aria-pressed', String(on));
    main.setAttribute('aria-pressed', String(on));
    panel.querySelector('.voice-label').textContent = on ? '녹음 중지' : '음성 답변';
  }
  function begin() {
    if (!panel.isConnected || !field.isConnected || document.hidden) return;
    if (!attempted) prior = field.value;
    attempted = true;
    voiceAbort();
    voiceStatus('마이크를 준비하고 있어요…');
    showActive(true);
    voiceListen({
      seconds: Number(panel.dataset.seconds),
      started: () => voiceStatus('듣고 있어요…'),
      interim: (text) => voiceStatus('듣고 있어요…', text),
      cancel: () => {
        showActive(false);
        voiceStatus('음성 입력을 멈췄어요.');
      },
      done: (result) => {
        if (!panel.isConnected) return;
        showActive(false);
        if (result.error || !result.text) {
          voiceStatus(voiceMessage(result.error || 'no-speech'));
          return;
        }
        if (!shadow) return voiceCommit(result);
        field.value = result.text;
        field.dispatchEvent(new Event('input', { bubbles: true }));
        voiceStatus('인식된 문장을 확인하고 필요하면 수정하세요.', result.text);
      },
    });
  }

  function tap() {
    if (listening) voiceStop();
    else voiceConsent(begin);
  }
  function bind(button) {
    let holdTimer;
    let held = false;
    button.addEventListener('pointerdown', (event) => {
      if (!event.isPrimary || event.button !== 0) return;
      held = false;
      if (!voiceConsented() || listening) return;
      button.setPointerCapture(event.pointerId);
      holdTimer = setTimeout(() => {
        held = true;
        begin();
      }, 260);
    });
    button.addEventListener('pointerup', () => {
      clearTimeout(holdTimer);
      if (held && listening) voiceStop();
    });
    button.addEventListener('pointercancel', () => {
      clearTimeout(holdTimer);
      if (held && listening) voiceAbort();
    });
    button.addEventListener('contextmenu', (event) => event.preventDefault());
    button.addEventListener('click', (event) => {
      if (!held || !event.detail) tap();
      held = false;
    });
  }
  bind(main);
  bind(inline);
  again.onclick = () => voiceConsent(begin);
  undo.onclick = () => {
    if (listening) voiceAbort();
    field.value = prior;
    field.dispatchEvent(new Event('input', { bubbles: true }));
    voiceStatus(defaultStatus);
    panel.querySelector('.voice-actions').hidden = true;
    attempted = false;
  };
  field.addEventListener('input', () => {
    fitVoiceDraft(field);
    if (listening) voiceAbort();
  });
}
