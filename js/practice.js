// V2.2's variant numbers stay in place. Append lessons, never entries in BANKS or SRS.
(function attachPracticeContexts() {
  function writing(situation, ko, answer, format, extra = {}) {
    return { kind: 'say', say: true, situation, ko, answer, format, ...extra };
  }
  for (const q of GRAMMAR) {
    const [rule, example, conversation] = PRACTICE_GRAMMAR[q.id];
    q.reviews[0].explain = rule;
    for (const row of [example, conversation]) {
      const [cue, ko, text, note, ...alternates] = row;
      const tiles = text.split('/');
      const answers = [text, ...alternates].map((s) => s.split('/'));
      const model = answers.map((words) => words.join(' ')).join(' / ');
      const explain = rule + ' ' + note;
      q.reviews.push({
        kind: 'order',
        tiles,
        answers,
        model,
        ko,
        explain,
        pos: '문법',
        ...(row === example ? { situation: cue, format: 'writing' } : { prompt: cue, format: 'dialog' }),
      });
    }
  }
  for (const q of [...VOCAB, ...EXPR]) {
    const speech = SPEECH_BY_ID[q.speakingIds[0]];
    const acceptedAnswers = [
      ...(speech.accepted || []),
      ...(speech.naturals || []).map((n) => (typeof n === 'string' ? n : n.en)),
    ];
    const alternatives = Object.fromEntries(
      (speech.alts || []).map((text) => [
        text,
        speech.altNotes?.[text] ||
          speech.alternativeNote ||
          '뜻이 비슷해요. 배운 표현으로 다시 말해 보세요.',
      ])
    );
    const speechReview = writing(speech.sit, speech.ko, speech.native, 'speech', {
      speechId: speech.id,
      acceptedAnswers,
      alternatives,
      explain: speech.nuance,
    });
    q.reviews.push(speechReview);

    if (q.id[0] === 'v') {
      // The existing example and linked speaking lesson have been reviewed separately.
      // Do not count another milk example or a different sense of a phrasal verb as a new setting.
      if (q.id === 'v45') {
        q.reviews.push(writing('사무실에서 인쇄하다가', q.altKo, q.alt, 'order'));
      } else {
        q.reviews.push(writing('실생활 예문', q.exKo, q.ex, 'dictation'));
      }
    } else {
      const first = q.qs[0].en.replace('{}', q.qs[0].answer);
      const review = q.reviews[0];
      const second = review.model || review.en.replace('{}', review.answer);
      if (![first, second].includes(q.expr) && q.id !== 'e6' && q.id !== 'e51') {
        q.reviews.push(writing(q.sit, q.ko, q.expr, 'order'));
      }
    }
  }
  for (const [id, row] of Object.entries(PRACTICE_TURNS)) {
    const [situation, prompt, ko, en, answer, explain, acceptedAnswers = []] = row;
    BY_ID[id].reviews.push({
      kind: 'dialog',
      format: 'dialog',
      situation,
      ko,
      en,
      answer,
      explain,
      acceptedAnswers,
      dialog: ['A: ' + prompt, 'B: ' + en],
    });
  }
  for (const [id, row] of Object.entries(PRACTICE_PAIRS)) {
    const [situation, ko, en, answer, other, explain] = row;
    BY_ID[id].reviews.push({
      kind: 'contrast',
      format: 'contrast',
      type: 'choice',
      situation,
      ko,
      en,
      answer,
      target: answer,
      options: Number(id.slice(1)) % 2 ? [other, answer] : [answer, other],
      mistakes: { [other]: explain },
      explain,
    });
  }
})();

function practiceKind(q) {
  if (q.format) return q.format;
  if (q.type === 'choice') return 'contrast';
  if (q.dialog) return 'dialog';
  if (q.tiles) return 'order';
  return q.say || q.kind === 'say' ? 'writing' : 'blank';
}

// Keep the situation's original format available, then practise recall in another way.
// The saved queue retains both the chosen situation and format through reloads.
function choosePracticeFormat(q, item, state) {
  const index = item.rev;
  const row = index ? reviewVariants(q)[index - 1] : q.qs?.[item.part || 0] || q;
  let natural = practiceKind(row);
  if (!item.rep) return natural;
  const source = index ? variantAt(q, index) : row;
  const canListen = !!clipOf(modelSentence(source));
  if (!canListen && natural === 'dictation') natural = 'order';
  const modes = ['meaning', 'order', 'writing', 'speech'];
  if (canListen) modes.push('dictation');
  // Different parents on the same review day should not all become translation choices.
  const start = (Number(item.id.slice(1)) + index) % modes.length;
  const options = [...new Set([natural, ...modes.slice(start), ...modes.slice(0, start)])];
  const previous = state.formats?.[index];
  const offset = (options.indexOf(previous) + 1) % options.length;
  const ordered = options.slice(offset).concat(options.slice(0, offset));
  return ordered.find((name) => name !== state.format) || natural;
}

function practiceMeanings(base, q, item) {
  const options = [q.ko];
  // Two translations for the same expression may be interchangeable. Draw the
  // distractors from other items in this bank rather than other uses of this one.
  const examples = BANKS[item.type];
  const index = examples.indexOf(base);
  for (let i = 1; i < examples.length && options.length < 3; i++) {
    const other = examples[(index + item.rev * 3 + i * 13) % examples.length];
    if (other.id !== base.id && !options.includes(other.ko)) options.push(other.ko);
  }
  const offset = (Number(base.id.slice(1)) + item.rev) % options.length;
  return options.slice(offset).concat(options.slice(0, offset));
}

// Build display and grading from the same English sentence, including its contractions.
// Original questions in pre-V2.3 saved queues keep the format shown when they were paused.
function applyPracticeFormat(base, q, item) {
  const original = q.tiles
    ? 'order'
    : q.type === 'choice'
      ? 'contrast'
      : q.dialog
        ? 'dialog'
        : q.say
          ? 'writing'
          : 'blank';
  const format = item.format || q.format || original;
  if (format === original || (format === 'dialog' && q.prompt)) {
    return { ...q, format, prompt: format === 'dialog' ? q.prompt : undefined };
  }
  const sentence = modelSentence(q);
  const options = q.tiles ? q.model.split(' / ').slice(1) : [];
  if (format !== 'dictation' && q.type !== 'choice') {
    for (const text of q.acceptedAnswers || []) options.push(q.en ? q.en.replace('{}', text) : text);
  }
  const out = { ...q, format };
  for (const k of [
    'type',
    'options',
    'target',
    'en',
    'dialog',
    'prompt',
    'cue',
    'model',
    'answers',
    'tiles',
    'wrong',
    'acceptedAnswers',
    'alternatives',
    'mistakes',
    'cmp',
    'say',
    'answer',
  ])
    delete out[k];
  if (format === 'meaning') {
    return {
      ...out,
      kind: 'meaning',
      type: 'choice',
      target: sentence,
      en: sentence,
      answer: q.ko,
      options: practiceMeanings(base, q, item),
    };
  }
  if (format === 'order' && !q.tiles) {
    const tiles = sentence.split(/\s+/);
    return { ...out, kind: 'order', model: sentence, tiles, answers: [tiles], acceptedAnswers: options };
  }
  function fullForms(forms) {
    if (!forms || format === 'dictation' || q.type === 'choice') return;
    if (!q.en?.includes('{}')) return forms;
    return Object.fromEntries(
      Object.entries(forms).map(([form, reason]) => [q.en.replace('{}', form), reason])
    );
  }
  return {
    ...out,
    kind: 'say',
    say: true,
    answer: sentence,
    acceptedAnswers: options,
    alternatives: fullForms(q.alternatives),
    mistakes: fullForms(q.mistakes),
  };
}
// A private, no-microphone alternative in browsers without speech recognition.
// The clock is a pacing aid. Expiry never submits an answer or gives credit.
function practiceTimer(button) {
  const until = Date.now() + 7000;
  button.disabled = true;
  function tick() {
    if (!button.isConnected) return;
    const left = Math.ceil((until - Date.now()) / 1000);
    button.textContent = left > 0 ? '소리 내어 말해 보세요 · ' + left + '초' : '7초 다시 도전';
    if (left > 0) setTimeout(tick, 250);
    else button.disabled = false;
  }
  tick();
}
