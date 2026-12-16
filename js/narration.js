// Keep a whole phrase in the same language together. Never send markup,
// phonetic annotations, button labels or the learner's raw input to the synthesizer.
function spokenText(value) {
  return String(value ?? '')
    .replace(/<[^>]*>/g, ' ')
    .replace(/\/[^/\n]*[əɪʌɑɔæʊɒθðʃʒɹɛˈˌːŋ][^/\n]*\//g, ' ')
    .replace(/\b(?:[vge]\d+|s_\w+|s\d+)\b/g, ' ')
    .replace(/\bp\.p\./gi, '과거분사')
    .replace(/(?:\(\s*X\s*\)|❌|✗|×)/g, ' 잘못된 표현 ')
    .replace(/(?:\(\s*O\s*\)|⭕|✓|○)/g, ' 올바른 표현 ')
    .replace(/~을\s*\/\s*~를|~[을를]/g, '무언가를')
    .replace(/([a-z])\s*\/\s*(?=[a-z])/gi, '$1 또는 ')
    .replace(/[()~《》{}[\]<>→·=/+*|_]/g, ' ')
    .replace(/[^\p{L}\p{N}\s'’“”‘,.:?!%\-]/gu, ' ')
    .replace(/\s+/g, ' ').trim();
}

function koSteps(text) {
  const value = spokenText(text);
  const steps = [];
  function add(lang, line) {
    const part = line.trim().replace(/^[,.:?!‘’“”'"\s-]+|[‘’“”'"\s-]+$/g, '');
    if (/[a-z0-9가-힣]/i.test(part)) steps.push({ lang, text: part });
  }
  let at = 0;
  for (const match of value.matchAll(
    /[a-z]+(?:['’\-][a-z]+)*(?:,?\s+(?:[a-z]+(?:['’\-][a-z]+)*|\d+(?:\.\d+)?))*[.?!]?/gi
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

// Only attribute a documented contrast to a learner who actually submitted it.
function grammarCorrection(q, value) {
  if (q.id[0] !== 'g' || q.reviewContext || q.format === 'meaning') return '';
  const base = findQ('g', q.id);
  const note = GRAMMAR_NOTES[q.id];
  const wrong = base.wrong || note.wrong;
  if (!wrong || answerKey(wrong) !== answerKey(value)) return '';
  return note.correction || {
    g8: '지금도 서울에 살고 있으므로 live를 have lived로 바꿔서 지난 5년과 현재를 연결해요.',
    g9: '다리 한 개를 가리키는 The bridge에는 were 대신 단수형 was가 어울려요.',
    g12: '상대의 입장이라면 어떻게 할지 조언할 때는 If I were you로 시작하고, will 대신 would로 이어 가요.',
    g20: 'should와 see 사이에 있는 to를 빼면 돼요.',
    g23: '직접 물을 때 쓰는 does he live를 문장 안에서는 he lives로 바꿔요.',
  }[q.id];
}

function narrationDifference(q, fb) {
  if (!fb.val || fb.ok || fb.skipped) return '';
  const correction = grammarCorrection(q, fb.val);
  if (correction) return correction;
  const verdict = classifyAnswer(q, fb.val);
  if (verdict.reason && ['mistake', 'alternative'].includes(verdict.kind)) return verdict.reason;
  // No diagnosis from an approximate match. Only describe literal token
  // differences against the displayed answer, or ask the learner to compare.
  const model = q.answers ? q.answers[0].join(' ') : q.answer;
  const target = answerKey(model).split(' ');
  const actual = answerKey(fb.val).split(' ');
  if (q.format === 'meaning') {
    // practiceMeanings takes distractors from different IDs in this bank.
    // Only explain a translation the learner could actually select.
    if (q.options?.includes(fb.val)) {
      const other = BANKS[q.id[0]].find(row => row.id !== q.id && row.ko === fb.val);
      if (other) return '고른 뜻은 이 예문에 해당해요. ' + (other.expr || modelSentence(other));
    }
    // Saved older formats can use another situation from this ID.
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
  return '어떤 점이 다른지 확실하지 않아요. 모범 답안과 비교해 보세요.';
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

// A sentence can contain several language fragments. The player navigates
// by sentence, not by voice changes or individual Korean postpositions.
function explanationSteps(q, fb, overrides = {}) {
  const prefs = { ...voicePrefs(), ...overrides };
  // 해설 듣기는 화면에 바로 보이는 핵심 해설만 읽습니다. 더보기(비교·추가 예문·
  // 실전 팁)는 detail: 'full'을 직접 넘길 때만 읽습니다(음원 생성기, 핸즈프리 "자세히").
  const withExtra = overrides.detail === 'full';
  const steps = [];
  let unit = 0;
  for (const section of lessonExplanation(q, fb)) {
    if (section.extra && !withExtra) continue;
    for (const row of section.rows) {
      if (['mine', 'aside'].includes(row.role)) continue;
      const example = ['sentence', 'example', 'correct'].includes(row.role);
      if (!prefs.korean && !example) continue;
      const english = example || ['term', 'incorrect', 'synonym', 'contrast'].includes(row.role);
      const prefix = { incorrect: '잘못된 표현', correct: '올바른 표현', contrast: '주의할 표현' }[row.role];
      const lines = english ? [row.text] : row.text.split(/(?<=[.?!])\s+(?=[가-힣A-Z“])/);
      for (const line of lines) {
        const chunks = english && !/[가-힣]/.test(line)
          ? [{ lang: 'en', text: spokenText(line) }] : koSteps(line);
        if (prefix && prefs.korean) chunks.unshift({ lang: 'ko', text: prefix });
        if (!chunks.length) continue;
        for (let i = 0; i < (example ? prefs.repeats : 1); i++) {
          for (const chunk of chunks) {
            if (chunk.text) steps.push({ ...chunk, row: row.id, caption: line, unit });
          }
        }
        unit++;
      }
    }
  }
  return steps;
}

function narrationSettings() {
  const pref = voicePrefs();
  const rates = options => options.map(r => [r, (r === 1 ? '1.0' : r) + '배속']);
  const koreanRates = rates([0.8, 0.9, 1, 1.1, 1.2]);
  if (!koreanRates.some(([rate]) => rate === pref.koreanRate)) {
    koreanRates.push([pref.koreanRate, pref.koreanRate + '배속 · 이전 설정']);
  }
  const modes = (key, label, value, choices) => `<label class="vp-field"><span>${label}</span>
    <select id="vp-${key}" onchange="changeNarrationMode('${key}',this.value)">
    ${choices.map(([k, name]) => `<option value="${k}" ${value === k ? 'selected' : ''}>${name}</option>`).join('')}
    </select></label>`;
  return (
    modes('narrate', '해설 재생', pref.explain ? pref.narrate : 'off', [
      ['manual', '버튼을 누를 때만'], ['wrong', '오답만 자동'], ['all', '모든 문제 자동'], ['off', '끄기'],
    ]) +
    modes('detail', '해설 분량', pref.korean ? 'brief' : 'english', [
      ['brief', '핵심 해설 (더보기 제외)'], ['english', '영어 예문만'],
    ]) +
    voiceSelect('koreanRate', '한국어 해설 속도', koreanRates) +
    narrationVoiceSelect() +
    voiceSelect('englishRate', '영어 발음 속도', rates([0.5, 0.75, 0.9, 1, 1.25])) +
    voiceSelect('repeats', '영어 예문 반복', VOICE_OPTIONS.repeats.map(n => [n, n + '회'])) +
    `<label class="vp-field"><span>한국어 기기 음성(녹음이 없을 때)</span><select id="vp-voice" onchange="selectKoreanVoice(this.value)">${voiceChoices()}</select></label>
    <button type="button" class="voice-link" onclick="previewKoreanVoice(this)">${ic('speaker',17)} 한국어 음성 미리 듣기</button>`
  );
}

// 녹음된 해설 성우를 고릅니다. 고른 성우의 파일이 없으면 기본 성우로 돌아가지
// 않고, 파일 목록이 같으므로 세 성우 모두 같은 문장을 같은 이름으로 갖습니다.
function narrationVoiceSelect() {
  const selected = voicePrefs().koreanVoice;
  return `<label class="vp-field"><span>한국어 내레이션 성우</span>
    <select id="vp-koreanVoice" onchange="changeNarrationVoice(this.value)">
    ${VOICE_OPTIONS.koreanVoice.map(key => `<option value="${key}" ${key === selected ? 'selected' : ''}>${KO_VOICE_LABEL[key]}</option>`).join('')}
    </select></label>`;
}
function changeNarrationVoice(value) {
  const voice = VOICE_OPTIONS.koreanVoice.includes(value) ? value : 'sunhi';
  stopNarration();
  LS.set('vl.voice.v23', JSON.stringify({ ...voicePrefs(), koreanVoice: voice }));
  render();
  document.getElementById('vp-koreanVoice')?.focus({ preventScroll: true });
  toast(KO_VOICE_LABEL[voice] + ' 성우로 바꿨어요');
}

// Retain all four V2.3 preference keys, including a user's previous automatic
// playback choice when the explanation switch is off.
function changeNarrationMode(key, value) {
  const pref = voicePrefs();
  if (key === 'detail') {
    pref.korean = value !== 'english';
    if (pref.korean) pref.detail = value;
  } else {
    pref.explain = value !== 'off';
    if (pref.explain) pref.narrate = value;
  }
  LS.set('vl.voice.v23', JSON.stringify(pref));
  stopNarration();
  render();
  document.getElementById('vp-' + key)?.focus({ preventScroll: true });
}

function voiceChoices() {
  const voices = window.speechSynthesis?.getVoices?.() || [];
  const best = narrationVoice(voices, true, '');
  const saved = LS.get('vl.voice.ko');
  return `<option value="">자동${best?.name ? ' · ' + esc(best.name) : ' · 기기 기본'}</option>` +
    voices.filter(v => /^ko(?:[-_]|$)/i.test(v.lang) && v.name).map(v => {
      const id = v.voiceURI || v.name;
      return `<option value="${esc(id)}" ${saved === id ? 'selected' : ''}>${esc(v.name)}</option>`;
    }).join('');
}
function selectKoreanVoice(id) {
  stopNarration();
  if (id) LS.set('vl.voice.ko', id);
  else LS.del('vl.voice.ko');
}
function previewKoreanVoice(el) {
  playNarration([{ lang: 'ko', text: '우유가 다 떨어졌어요. 가지고 있던 것을 다 써서 지금은 남아 있지 않다는 뜻이에요.' }], {el});
}
if (typeof window !== 'undefined') {
  window.speechSynthesis?.addEventListener?.('voiceschanged', () => {
    const select = document.getElementById('vp-voice');
    if (select) select.innerHTML = voiceChoices();
  });
}


let narrationScreen = '',
  narrationLast = 'explain';
function narrationRoute() {
  const key = [
    S.screen,
    S.sheet,
    S.exprId,
    S.noteOpen,
    S.noteTab,
    S.dict,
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
    narrationScreen = key;
  }
}
if (typeof window !== 'undefined' && window.addEventListener) {
  // Auto-listen keeps playing while a home screen app is only in the background.
  window.addEventListener('pagehide', (event) => {
    if (event?.persisted && ['commute', 'loopdrill'].includes(S.screen)) return;
    stopNarration();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && !['commute', 'loopdrill'].includes(S.screen)) stopNarration();
  });
}

function narrationControls() {
  const disabled = !voicePrefs().explain;
  const control = (key, label, shape) =>
    `<button type="button" data-narration-${key} aria-label="${label}" title="${label}" onclick="feedbackCommand('${key}')">
      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
        stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${shape}</svg></button>`;
  return `<div class="narration" role="group" aria-label="해설과 영어 문장 듣기">
    <div class="narration-actions">
      <button type="button" onclick="listenFeedback('explain')" ${disabled ? 'disabled' : ''}>${ic('play',17)}해설 듣기</button>
      <button type="button" onclick="listenFeedback('answer')">${ic('speaker',17)}영어 문장 듣기</button>
    </div>
    ${disabled ? '<small>음성 학습 설정에서 해설을 켤 수 있어요.</small>' : ''}
    <div class="narration-player" hidden>
      <div class="readout"><span data-narration-line></span></div>
      <div class="reader-progress"><progress aria-label="해설 진행률" max="1" value="0"></progress>
        <span class="reader-position"></span>
        <select aria-label="재생 속도" onchange="feedbackSpeed(this.value)">
          <option value="0">기본 속도</option>
          ${[0.5,0.75,0.8,0.9,1,1.1,1.2,1.25].map(rate=>`<option value="${rate}">${rate}배속</option>`).join('')}
        </select>
      </div>
      <div class="narration-tools">
        ${control('again','처음부터 다시 듣기','<path d="M4 5v6h6M4 11a8 8 0 1 1 2 7"/>')}
        ${control('previous','이전 문장','<path d="M5 5v14l0 0M18 5 8 12l10 7z"/>')}
        ${control('pause','일시정지','<path d="M8 5v14M16 5v14"/>')}
        ${control('next','다음 문장','<path d="M19 5v14M6 5l10 7-10 7z"/>')}
        ${control('repeat','현재 문장 반복','<path d="M4 11V9q0-3 3-3h13l-3-3m3 3-3 3M20 13v2q0 3-3 3H4l3 3m-3-3 3-3"/>')}
        ${control('stop','재생 중지','<rect x="5" y="5" width="14" height="14" rx="2"/>')}
      </div>
    </div>
  </div>`;
}

function updateNarrationUI() {
  if (typeof document === 'undefined' || !document.querySelector) return;
  const controls = document.querySelector('.narration');
  if (!controls) return;
  const solution = controls.closest('.solution, .expression-reading');
  const track = narrationJob?.feedback;
  const panel = controls.querySelector('.narration-player');
  panel.hidden = !track;
  const previous = solution.querySelector('[data-reading].is-reading');
  if (previous && String(track?.step?.row) !== previous.dataset.reading) previous.classList.remove('is-reading');
  if (!track?.step) return;
  const { step, starts } = track;
  const line = solution.querySelector('[data-reading="' + step.row + '"]');
  if (line) {
    const details = line.closest('details');
    if (details) details.open = true;
    line.classList.add('is-reading');
  }
  controls.querySelector('[data-narration-line]').textContent = step.caption;
  const bar = panel.querySelector('progress');
  bar.max = starts.length;
  bar.value = step.unit + 1;
  panel.querySelector('.reader-position').textContent = bar.value + ' / ' + starts.length;
  panel.querySelector('[data-narration-previous]').disabled = step.unit === 0;
  panel.querySelector('[data-narration-next]').disabled = step.unit + 1 >= starts.length;
  panel.querySelector('[data-narration-repeat]').setAttribute('aria-pressed', String(track.repeat));
  panel.querySelector('select').value = String(track.rate);
  const pause = panel.querySelector('[data-narration-pause]');
  const paused = narrationPaused();
  pause.setAttribute('aria-label', pause.title = paused ? '이어 듣기' : '일시정지');
  pause.querySelector('path').setAttribute('d', paused ? 'M6 4l13 8-13 8z' : 'M8 5v14M16 5v14');
}

function feedbackCommand(action) {
  const track = narrationJob?.feedback;
  if (!track?.step) return;
  if (action === 'stop') return stopNarration();
  if (action === 'pause') return narrationPaused() ? resumeNarration() : pauseNarration();
  if (action === 'repeat') {
    track.repeat = !track.repeat;
    return updateNarrationUI();
  }
  const unit = action === 'again' ? 0 : track.step.unit + (action === 'previous' ? -1 : 1);
  const start = track.starts[unit];
  if (start === undefined) return;
  narrationJob.seek(start);
  if (action === 'again' && narrationPaused()) resumeNarration();
}

function feedbackSpeed(value) {
  const track = narrationJob?.feedback;
  if (!track?.step) return;
  track.rate = Number(value);
  // Web Speech cannot change the rate of an utterance already in progress.
  narrationJob.seek(track.index);
}

function listenFeedback(action) {
  const current = activeExplanation();
  if (!current) return;
  const { q, fb } = current;
  if (action !== 'again') narrationLast = action;
  if (!voicePrefs().explain && narrationLast !== 'answer') return;
  const sentence = modelSentence(q, fb);
  const steps = narrationLast === 'answer'
    ? [{ lang: 'en', text: sentence, caption: sentence, unit: 0, row: q.study ? 'expression' : 0 }]
    : explanationSteps(q, fb);
  const starts = [];
  steps.forEach((step, i) => { starts[step.unit] ??= i; });
  const track = { starts, repeat: false, rate: 0 };
  return playNarration(steps, {
    feedback: track,
    onStep(step, i) {
      track.index = i;
      track.step = step;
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
