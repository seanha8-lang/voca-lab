// Audio and recognition take turns. No command, imitation or review of the previous
// card can call submitAnswer except an explicit skip or the answer phase.
let hfSession = null;
let voiceAdvance = 0;
const hfCommands = [
  '다시 들려줘',
  '다시 말할게',
  '정답 알려줘',
  '해설 들려줘',
  '천천히 말해줘',
  '한 번 더',
  '다음 문제',
  '이전 문제',
  '힌트',
  '일시정지',
  '계속하기',
  '학습 종료',
];
function handsFreeActive() {
  return !!hfSession;
}
function handsFreeEntry() {
  return menuRow(
    'mic',
    '음성 전용 학습',
    voicePrefs().handsFree ? 'startHandsFree()' : 'go("voice")',
    voicePrefs().handsFree ? '오늘의 세트' : '설정하기'
  );
}
function startHandsFree() {
  if (!voicePrefs().handsFree) return go('voice');
  if (S.chMode || (inLesson() && S.kind === 'trial')) return;
  voiceConsent(() => {
    sfxCtxOf();
    hfSession = { serial: 0, past: [], status: '시작하는 중', step: 'start', echo: 0 };
    if (!inLesson()) openDaily();
    else render();
  });
}
function endHandsFree() {
  if (!hfSession) return;
  hfSession = null;
  voiceAbort();
  stopNarration();
}
function hfHere(h, n) {
  return h === hfSession && n === h.serial && inLesson() && h.index === S.qi && !document.hidden;
}
function hfReset(h) {
  ++h.serial;
  voiceAbort();
  stopNarration();
  return h.serial;
}
function hfStatus(step, status, mic = false) {
  const h = hfSession;
  if (!h) return;
  h.step = step;
  h.status = status;
  const el = document.querySelector('.hf-panel');
  if (!el) return;
  el.classList.toggle('live', mic);
  el.querySelector('[role=status]').textContent = status;
  el.querySelector('.hf-toggle').textContent = step === 'paused' ? '계속하기' : '일시정지';
  el.querySelector('.hf-stop').hidden = !mic;
}
function handsFreeRoute() {
  ++voiceAdvance;
  const h = hfSession;
  if (!h) return;
  if (
    !inLesson() ||
    S.sheet ||
    S.dict ||
    S.chMode ||
    S.kind === 'trial' ||
    (h.lesson && h.lesson !== S.lesson)
  )
    return endHandsFree();
  h.lesson = S.lesson;
  if (h.index !== S.qi) {
    hfReset(h);
    h.index = S.qi;
    h.echo = 0;
    h.step = 'start';
    // A resumed session can revisit the saved variants without replaying their rewards.
    for (let i = 0; i < h.index; i++) {
      if (h.past[i]) continue;
      const item = S.q[i],
        base = findQ(item.type, item.id);
      const part = base.qs?.[item.part || 0] || base;
      h.past[i] = item.rev ? mergeVariant(part, reviewVariants(base)[item.rev - 1] || {}) : part;
    }
    h.past[h.index] = curQ();
  }
}
function handsFreeMounted() {
  if (S.chMode || S.kind === 'trial' || S.sheet || S.dict || !voicePrefs().handsFree) return;
  const card = document.querySelector('.qcard');
  if (!card) return;
  const h = hfSession;
  if (!h) {
    card.insertAdjacentHTML(
      'beforebegin',
      '<button class="voice-link hf-start" onclick="startHandsFree()">' +
        ic('mic', 18) +
        '음성 전용 학습 시작</button>'
    );
    return;
  }
  card.insertAdjacentHTML(
    'beforebegin',
    `<section class="hf-panel">
  <div><b>${ic('mic', 17)} 음성 전용</b><span role="status" aria-live="polite"></span></div>
  <button class="hf-toggle" onclick="hfCommand(hfSession.step==='paused'?'계속하기':'일시정지')"></button>
  <button onclick="hfListen('command')">한국어 명령</button>
  <button class="hf-stop" onclick="voiceStop()" hidden>말하기 종료</button>
  <details><summary>음성 명령 · 직접 조작</summary>
  <p>‘한국어 명령’을 누르면 한국어만 들어요. 영어 답변 중에는 기기가 한국어로 인식한 명령만 실행해요.</p>
  ${hfCommands.map((x) => `<button onclick="hfCommand('${x}')">${x}</button>`).join('')}
  <button onclick="endHandsFree();render()">직접 입력으로 전환</button></details>
  </section>`
  );
  const voicePanel = document.querySelector('#voice-answer');
  if (voicePanel)
    voicePanel.querySelector('.voice-status').textContent = '인식된 답은 직접 고칠 수 있어요.';
  hfStatus(h.step, h.status);
  // Commit and route changes render synchronously. Run only the last render's continuation.
  const revision = voiceAdvance;
  queueMicrotask(() => {
    if (revision !== voiceAdvance || h !== hfSession || document.hidden) return;
    const feedback = S.fb || S.gramFb;
    if (feedback && feedback !== h.feedback) {
      h.feedback = feedback;
      hfFeedback();
    } else if (h.step === 'start') {
      hfPrompt();
    }
  });
}
function hfAwait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
async function hfPlay(steps, status, after) {
  const h = hfSession,
    n = hfReset(h);
  hfStatus('playing', status);
  const ok = await playNarration(steps);
  if (!hfHere(h, n)) return;
  if (!ok) return hfStatus('paused', '재생이 멈췄어요. 계속하거나 직접 답해 주세요.');
  if (after) after();
  else hfStatus('paused', '원하는 명령을 선택하세요.');
}
function hfPrompt(slow = false) {
  const q = curQ();
  if (q.format === 'meaning') {
    return hfPlay(
      [
        ...koSteps('뜻이 맞는 보기를 골라 주세요.'),
        { lang: 'en', text: modelSentence(q) },
        ...q.options.flatMap((option, i) => koSteps(i + 1 + '번. ' + option)),
        ...koSteps('영어로 번호를 말해 주세요.'),
      ],
      '보기의 번호를 영어로 말해 주세요.',
      () => hfListen('choice')
    );
  }
  const context = q.situation || q.sit || q.src?.replace('[어휘 출처] ', '') || q.tag;
  const task =
    q.format === 'contrast'
      ? '알맞은 영어 표현을 말해 주세요.'
      : q.en?.includes('{}') && !q.say
        ? '영어 문장 전체나 빈칸에 들어갈 말을 해 주세요.'
        : '영어로 말해 보세요.';
  const lead = q.prompt || (Array.isArray(q.dialog) ? q.dialog[0] : q.dialog?.split('|')[0]);
  const steps =
    q.format === 'dictation'
      ? [...koSteps('영어 문장을 듣고 그대로 말해 보세요.'), { lang: 'en', text: modelSentence(q) }]
      : [
          ...koSteps(context || '오늘의 영어'),
          ...(q.format === 'dialog' && lead && !lead.includes('{}')
            ? [{ lang: 'en', text: lead.replace(/^[AB]:\s*/, '') }]
            : []),
          ...koSteps(q.ko),
          ...koSteps(task),
        ];
  hfPlay(slow ? steps.map((s) => ({ ...s, rate: 0.75 })) : steps, '문제를 듣고 신호음 뒤에 답하세요.', () =>
    hfListen('answer')
  );
}
function hfFeedback(slow = false, details = false) {
  const q = curQ(),
    fb = S.fb || S.gramFb;
  const pref = voicePrefs();
  const steps = explanationSteps(q, fb, {
    korean: pref.korean && pref.explain,
    detail: details ? 'full' : pref.detail,
  });
  const result = fb.skipped ? '정답을 확인해 볼게요.' : fb.ok ? '정답이에요.' : '오답이에요.';
  if (!pref.korean || !pref.explain) steps.unshift(...koSteps(result));
  const parts = pref.answerAudio ? steps : koSteps(result);
  hfPlay(slow ? parts.map((s) => ({ ...s, rate: 0.75 })) : parts, result, () => hfEcho());
}
function hfEcho() {
  const h = hfSession,
    pref = voicePrefs();
  if (h.echo >= pref.echo || !pref.answerAudio || S.fb?.skipped || S.gramFb?.skipped) return hfFinish();
  hfPlay(koSteps('이번에는 따라 말해 보세요.'), '따라 말하기 · ' + (h.echo + 1) + ' / ' + pref.echo, () =>
    hfListen('echo')
  );
}
function hfFinish() {
  const h = hfSession;
  if (!voicePrefs().advance) return hfStatus('paused', '다음 문제를 선택해 주세요.');
  hfPlay(
    koSteps(h.index + 1 < S.q.length ? '다음 문제입니다.' : '학습이 끝났어요.'),
    '다음으로 이동해요.',
    () => nextQuestion()
  );
}
async function hfListen(mode) {
  const h = hfSession;
  if (!h) return;
  const n = hfReset(h);
  const command = mode === 'command';
  const label = command ? '한국어 명령' : mode === 'echo' ? '따라 말하기' : '영어 답변';
  hfStatus('cue', label + ' 준비');
  await hfAwait(220);
  if (!hfHere(h, n)) return;
  sfxNote(880, 0.09, 0.075, 'sine');
  await hfAwait(200);
  if (!hfHere(h, n)) return;
  const listening = label + ' · 듣고 있어요';
  hfStatus(mode, listening, true);
  voiceListen({
    lang: command ? 'ko-KR' : 'en-US',
    seconds: mode === 'answer' && curQ().format === 'speech' ? 7 : voicePrefs().seconds,
    interim: (text) => {
      if (hfHere(h, n)) hfStatus(mode, listening + ' · ' + text, true);
    },
    cancel: () => {
      if (hfHere(h, n)) hfStatus('paused', '마이크를 멈췄어요.');
    },
    done: (r) => {
      if (!hfHere(h, n)) return;
      hfStatus('processing', '인식 결과 확인 중');
      if (r.error || !r.text) return hfStatus('paused', voiceMessage(r.error || 'no-speech'));
      const cmd = hfCommands.find((x) => x.replaceAll(' ', '') === r.text.replace(/[\s.!?,。？！]/g, ''));
      if (cmd && voiceTrusted(r)) return hfCommand(cmd);
      if (command || /[가-힣]/.test(r.text))
        return hfStatus('paused', '명령을 확인할 수 없어요. 아래에서 직접 골라 주세요.');
      if (mode === 'echo') {
        if (!r.final || !hasSpeech(r.text)) return hfStatus('paused', '소리가 잘 들리지 않았어요.');
        h.echo++;
        return hfEcho();
      }
      if (mode === 'choice') {
        const idx = ['one', 'two', 'three', 'four', 'five'].findIndex((word, i) =>
          [word, String(i + 1)].includes(answerKey(r.text))
        );
        const option = curQ().options?.[idx];
        if (!voiceTrusted(r) || !option) return hfStatus('paused', '보기 번호를 직접 확인해 주세요.');
        return submitAnswer(option);
      }
      if (!voiceCommit(r, true))
        hfStatus(
          'paused',
          S.retryHint
            ? '다른 자연스러운 답이에요. 목표 표현으로 다시 말해 보세요.'
            : '입력된 답을 직접 확인해 주세요.'
        );
    },
  });
}
function hfCommand(name) {
  const h = hfSession;
  if (!h || !inLesson() || !hfCommands.includes(name)) return;
  const fb = S.fb || S.gramFb;
  const q = curQ();
  hfReset(h);
  const listen = () => hfListen(q.format === 'meaning' ? 'choice' : 'answer');
  switch (name) {
    case '학습 종료':
      endHandsFree();
      return leaveLesson();
    case '일시정지':
      return hfStatus('paused', '마이크와 재생을 멈췄어요.');
    case '이전 문제': {
      // Revisit the exact model and situation without moving the scored cursor.
      const prev = h.past[h.index - 1];
      if (!prev) return hfStatus('paused', '이 학습에서 들은 이전 문제가 없어요.');
      h.previous = true;
      return hfPlay(
        [...koSteps(prev.ko), { wait: 2000 }, { lang: 'en', text: modelSentence(prev) }],
        '이전 문제 · ' + prev.ko,
        () => hfStatus('paused', '이전 문제 · ' + modelSentence(prev) + ' · 다음 문제로 돌아가세요.')
      );
    }
    case '다음 문제':
      if (!h.previous) {
        if (!fb) {
          submitAnswer('', true);
          if (!inLesson() || !(S.fb || S.gramFb)) return;
        }
        return nextQuestion();
      }
      h.previous = false;
      return fb ? hfFeedback() : hfPrompt();
    case '정답 알려줘':
    case '해설 들려줘':
      if (!fb) return submitAnswer('', true);
      return hfFeedback(false, name === '해설 들려줘');
    case '힌트': {
      if (fb) return hfFeedback();
      S.hint = Math.max(1, S.hint);
      saveLesson();
      const first = String(q.tiles ? q.answers[0][0] : q.answer)
        .trim()
        .slice(0, 1);
      const tip =
        q.format === 'meaning' ? '문장 속 상황을 떠올려 보세요.' : '첫 글자는 ' + first + ' 입니다.';
      return hfPlay(koSteps(tip), '힌트 · ' + tip, listen);
    }
    case '다시 말할게':
      return fb ? hfListen('echo') : listen();
    case '계속하기':
      h.previous = false;
      return fb ? hfFeedback() : hfPrompt();
    case '다시 들려줘':
    case '천천히 말해줘':
    case '한 번 더': {
      const slow = name === '천천히 말해줘';
      if (fb) {
        h.echo = 0;
        return hfFeedback(slow);
      }
      return hfPrompt(slow);
    }
  }
}

// Standard voice-answer auto advance is independent of hands-free mode. A
// navigation, pause, playback interruption or later render invalidates it.
async function voiceGraded() {
  if (hfSession || !inLesson()) return;
  const pref = voicePrefs(),
    revision = voiceAdvance,
    fb = S.fb || S.gramFb;
  if (!fb) return;
  if (!narrationActive() && pref.answerAudio) {
    const q = curQ();
    playNarration([{ lang: 'en', text: modelSentence(q, fb) }]);
  }
  if (!pref.advance) return;
  const ok = await narrationDone();
  await hfAwait(1100);
  if (
    ok &&
    revision === voiceAdvance &&
    !document.hidden &&
    inLesson() &&
    fb === (S.fb || S.gramFb) &&
    !narrationActive() &&
    !voiceActive()
  )
    nextQuestion();
}

if (typeof document !== 'undefined' && typeof window !== 'undefined') {
  const pauseVoiceLesson = () => {
    ++voiceAdvance;
    if (hfSession) hfCommand('일시정지');
  };
  document.addEventListener?.('visibilitychange', () => {
    if (document.hidden) pauseVoiceLesson();
  });
  window.addEventListener?.('pagehide', pauseVoiceLesson);
}
