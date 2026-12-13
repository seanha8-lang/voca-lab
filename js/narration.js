/* 해설은 현재 문항의 모범 문장, 해석과 검수된 설명을 사용합니다.
   보충 예문과 학습할 표현은 같은 ID 안에서 고릅니다. */
function koSteps(text) {
  // Keep individual English phrases together even when a Korean particle
  // immediately follows them (for example "run out of는").
  const steps = [];
  const value = String(text ?? '')
    .replace(/<[^>]*>/g, ' ')
    .replace(/\/[^/]*[əɪʌɑɔæ][^/]*\//g, ' ')
    .replace(/\bp\.p\./gi, '과거분사')
    .replace(/[\s~]+/g, ' ');
  function add(lang, line) {
    const part = line.trim().replace(/^[,./·+‘’“”()'"\s]+|[‘’“”()'"\s]+$/g, '');
    if (/[a-z0-9가-힣]/i.test(part)) steps.push({ lang, text: part });
  }
  let at = 0;
  for (const match of value.matchAll(
    /[a-z]+(?:['’\-][a-z]+)*(?:(?:,?\s+)[a-z]+(?:['’\-][a-z]+)*)*[.?!]?/gi
  )) {
    add('ko', value.slice(at, match.index));
    add('en', match[0]);
    at = match.index + match[0].length;
  }
  add('ko', value.slice(at));
  return steps;
}

function narrationRule(q) {
  const grammar = typeof PRACTICE_GRAMMAR !== 'undefined' && PRACTICE_GRAMMAR[q.id]?.[0];
  if (grammar) return grammar;
  if (q.id === 'v45') return 'run out of는 무언가를 다 써서 더 남지 않았다는 뜻이에요.';
  const source = q.id && findQ(q.id[0], q.id);
  const rule = q.explain || q.nuance || source?.nuance || q.cmp?.find((entry) => entry.ok)?.d;
  if (rule && rule !== q.mean) return rule;
  if (q.mean) {
    const meaning = q.mean
      .replace(/^~을/, '무언가를')
      .replace(/^~를/, '누군가를')
      .replace(/^~와/, '누군가와')
      .replace(/^~에게/, '누군가에게')
      .replace(/^~에/, '무언가에');
    const term = q.entryWord || source?.target || source?.answer || q.target || q.answer;
    return term ? '여기서 ' + term + '는 ‘' + meaning + '’라는 뜻이에요.' : meaning;
  }
  return q.tip || q.tag || '';
}

function narrationDifference(q, fb) {
  if (!fb.val || fb.ok || fb.skipped) return '';
  const verdict = classifyAnswer(q, fb.val);
  if (verdict.reason && ['mistake', 'alternative'].includes(verdict.kind)) return verdict.reason;
  // No diagnosis from an approximate match. Only describe literal token
  // differences against the displayed answer, or ask the learner to compare.
  const model = q.answers ? q.answers[0].join(' ') : q.answer;
  const target = answerKey(model).split(' ');
  const actual = answerKey(fb.val).split(' ');
  if (q.format === 'meaning') {
    const base = findQ(q.id[0], q.id);
    const rows = [base.qs?.[0] || base, ...reviewVariants(base).map((_, i) => variantAt(base, i + 1))];
    const selection = rows.find((row) => row.ko === fb.val);
    if (selection) return '고른 뜻은 이 예문에 해당해요. ' + modelSentence(selection);
  }
  if (target.length === actual.length && [...target].sort().join(' ') === [...actual].sort().join(' '))
    return '같은 단어를 골랐지만 순서가 달라요. 모범 문장의 어순을 확인해 보세요.';
  if (q.tiles && actual.length === target.length) {
    const differences = target.flatMap((word, i) => (word !== actual[i] ? [i] : []));
    const i = differences[0];
    if (differences.length === 1 && q.tiles.some((word) => answerKey(word) === actual[i]))
      return '이 문장에서는 ' + actual[i] + ' 자리에 ' + target[i] + '가 들어가요.';
  }
  if (q.type !== 'choice' && actual.length < target.length && actual[0]) {
    const missing = target.length - actual.length;
    const start = target.findIndex((word, i) => word !== actual[i]);
    if (missing <= 2 && target.slice(start + missing).join(' ') === actual.slice(start).join(' ')) {
      const span = target.slice(start, start + missing).join(' ');
      if (q.id === 'v45' && span === 'of') return '다 쓴 대상을 뒤에 놓을 때는 전치사 of가 필요해요.';
      return '모범 답안과 비교하면 ' + span + ' 부분이 빠져 있어요.';
    }
  }
  return '어떤 점이 다른지 확실하지 않아요. 모범 답안과 내 답을 비교해 보세요.';
}

function narrationExample(q, sentence) {
  const base = findQ(q.id[0], q.id);
  if (!base) return null;
  const candidates = [];
  if (q.id === 'v45') candidates.push(['We ran out of time.', '시간이 다 됐어.']);
  candidates.push([q.ex, q.exKo], [base.ex, base.exKo], [base.alt, base.altKo]);
  if (base.model) candidates.push([base.model.split(' / ')[0], base.ko]);
  if (base.expr) candidates.push([base.expr, base.ko]);
  for (const alt of reviewVariants(base)) {
    if (alt.model) candidates.push([alt.model.split(' / ')[0], alt.ko]);
  }
  return candidates.find(
    ([en, ko]) => en && ko && answerKey(en) !== answerKey(sentence) && answerKey(ko) !== answerKey(q.ko)
  );
}

function explanationSteps(q, fb, overrides = {}) {
  const prefs = { ...voicePrefs(), ...overrides };
  const steps = [];
  const sentence = modelSentence(q, fb);
  function korean(line) {
    if (prefs.korean && line) steps.push(...koSteps(line));
  }
  function english(line) {
    for (let n = 0; n < prefs.repeats; n++) steps.push({ lang: 'en', text: line });
  }
  korean(fb.skipped ? '모범 답안을 들어 보세요.' : fb.ok ? '정답이에요!' : '정답과 달라요.');
  english(sentence);
  korean(q.ko);
  const rule =
    !fb.ok && prefs.detail === 'full' && q.id[0] === 'g' && q.explain ? q.explain : narrationRule(q);
  korean(fb.ok || prefs.detail === 'brief' ? rule.match(/^.*?[.!?](?=\s|$)/)?.[0] || rule : rule);
  korean(narrationDifference(q, fb));
  if (prefs.detail === 'full') {
    const extra = narrationExample(q, sentence);
    if (extra) {
      korean('다른 예문도 들어 볼까요?');
      english(extra[0]);
      korean(extra[1]);
    }
  }
  return steps;
}

function narrationSettings() {
  const rates = (options) =>
    [...options].sort((a, b) => a - b).map((r) => [r, (r === 1 ? '1.0' : r) + '배속']);
  return (
    voiceSelect('explain', '음성 해설', [
      [true, '켜기'],
      [false, '끄기'],
    ]) +
    voiceSelect('narrate', '해설 재생', [
      ['manual', '버튼을 누를 때만'],
      ['wrong', '오답만 자동'],
      ['all', '모든 문제 자동'],
    ]) +
    voiceSelect('korean', '해설 언어', [
      [true, '한국어 설명 포함'],
      [false, '영어 예문만'],
    ]) +
    voiceSelect('detail', '해설 길이', [
      ['brief', '간단하게'],
      ['full', '자세히 · 추가 예문'],
    ]) +
    voiceSelect('englishRate', '영어 발음 속도', rates(VOICE_OPTIONS.englishRate)) +
    voiceSelect('koreanRate', '한국어 해설 속도', rates(VOICE_OPTIONS.koreanRate)) +
    voiceSelect(
      'repeats',
      '영어 예문 반복',
      VOICE_OPTIONS.repeats.map((n) => [n, n + '회'])
    )
  );
}

let narrationScreen = '',
  narrationLast = 'explain',
  narrationLine = '';
function narrationRoute() {
  const key = [
    S.screen,
    S.sheet,
    S.exprId,
    ...(inLesson() ? [S.lesson, S.qi, S.q[S.qi]?.id, !!(S.fb || S.gramFb)] : []),
    ...(S.screen === 'speak' ? [S.spk?.i, S.spk?.token] : []),
  ].join('/');
  if (key !== narrationScreen) {
    stopNarration();
    // Keep the tap-authorized element, not the old network request or buffer.
    if (_vlAudio?.getAttribute?.('src')) {
      _vlAudio.removeAttribute('src');
      _vlAudio.load();
    }
    narrationLast = 'explain';
    narrationLine = '';
    narrationScreen = key;
  }
}
if (typeof window !== 'undefined' && window.addEventListener) {
  window.addEventListener('pagehide', stopNarration);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && S.screen !== 'commute') stopNarration();
  });
}

function narrationControls() {
  const disabled = !voicePrefs().explain;
  return `<div class="narration" role="group" aria-label="정답과 해설 듣기">
    <div>
      <button type="button" onclick="listenFeedback('answer')">${ic('speaker', 17)} 정답 듣기</button>
      <button type="button" onclick="listenFeedback('explain')" ${disabled ? 'disabled' : ''}>${ic('play', 17)} 해설 듣기</button>
    </div>
    <small data-narration-line ${narrationActive() && narrationLine ? '' : 'hidden'}>${esc(narrationLine)}</small>
    <div class="narration-tools">
      <button type="button" onclick="listenFeedback('again')">다시 듣기</button>
      <button type="button" data-narration-pause onclick="narrationPaused()?resumeNarration():pauseNarration()" ${narrationActive() ? '' : 'disabled'}>${narrationPaused() ? '계속 듣기' : '일시정지'}</button>
      <button type="button" data-narration-stop onclick="stopNarration()" ${narrationActive() ? '' : 'disabled'}>재생 중지</button>
    </div>
    ${disabled ? '<small>음성 학습 설정에서 해설을 켤 수 있어요.</small>' : ''}
  </div>`;
}
function updateNarrationUI() {
  if (typeof document === 'undefined' || !document.querySelector) return;
  if (!narrationActive()) narrationLine = '';
  const controls = document.querySelector('.narration');
  if (!controls) return;
  const active = narrationActive();
  const pause = controls.querySelector('[data-narration-pause]');
  pause.disabled = !active;
  pause.textContent = narrationPaused() ? '계속 듣기' : '일시정지';
  controls.querySelector('[data-narration-stop]').disabled = !active;
  const caption = controls.querySelector('[data-narration-line]');
  caption.hidden = !active || !narrationLine;
  caption.textContent = narrationLine;
}

function listenFeedback(action) {
  if (!inLesson() || !(S.fb || S.gramFb)) return;
  const q = curQ(),
    fb = S.fb || S.gramFb;
  if (action !== 'again') narrationLast = action;
  if (!voicePrefs().explain) narrationLast = 'answer';
  const steps =
    narrationLast === 'answer' ? [{ lang: 'en', text: modelSentence(q, fb) }] : explanationSteps(q, fb);
  return playNarration(steps, {
    onStep(step) {
      narrationLine = step.text;
      updateNarrationUI();
    },
  });
}

function autoNarration(q, fb) {
  if (typeof handsFreeActive === 'function' && handsFreeActive()) return;
  const pref = voicePrefs();
  if (pref.explain && (pref.narrate === 'all' || (pref.narrate === 'wrong' && !fb.ok && !fb.skipped))) {
    return listenFeedback('explain');
  }
  // Preserve the existing optional short pronunciation on a correct answer.
  if (fb.ok && autoSpeak() && pref.answerAudio) {
    narrationLast = 'answer';
    speak(q.tiles || q.type === 'choice' ? modelSentence(q, fb) : q.target || submittedModel(q, fb));
  }
}
