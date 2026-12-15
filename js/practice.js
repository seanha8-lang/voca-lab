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

/* 어휘는 정답 어휘 자리만 빈칸으로 남깁니다. 복습에서 고른 상황이 문장 전체로
   적혀 있어도 그 문장 안의 어휘 자리를 다시 빈칸으로 만들어 물어봅니다. */
var VOCAB_IRREGULAR = {
  ran: 'run', is: 'be', are: 'be', am: 'be', was: 'be', were: 'be', been: 'be',
  got: 'get', gotten: 'get', went: 'go', gone: 'go', came: 'come', took: 'take',
  taken: 'take', gave: 'give', given: 'give', kept: 'keep', hung: 'hang',
  made: 'make', had: 'have', has: 'have', did: 'do', done: 'do', said: 'say',
  saw: 'see', seen: 'see', found: 'find', told: 'tell', thought: 'think',
  brought: 'bring', caught: 'catch', held: 'hold', left: 'leave', lost: 'lose',
  met: 'meet', paid: 'pay', sent: 'send', spent: 'spend', stood: 'stand',
  won: 'win', wrote: 'write', written: 'write', broke: 'break', broken: 'break',
  chose: 'choose', chosen: 'choose', drove: 'drive', driven: 'drive', ate: 'eat',
  eaten: 'eat', fell: 'fall', fallen: 'fall', felt: 'feel', fought: 'fight',
  flew: 'fly', flown: 'fly', forgot: 'forget', forgotten: 'forget', grew: 'grow',
  grown: 'grow', heard: 'hear', knew: 'know', known: 'know', meant: 'mean',
  rode: 'ride', ridden: 'ride', rose: 'rise', risen: 'rise', sold: 'sell',
  sang: 'sing', sung: 'sing', sat: 'sit', slept: 'sleep', spoke: 'speak',
  spoken: 'speak', swam: 'swim', threw: 'throw', thrown: 'throw', wore: 'wear',
  worn: 'wear', woke: 'wake', woken: 'wake', built: 'build', lay: 'lie',
  lain: 'lie', lent: 'lend', learnt: 'learn', sought: 'seek',
};
function vocabStem(word) {
  var w = String(word || '').toLowerCase().replace(/['\u2019]s$/, '').replace(/[^a-z]/g, '');
  if (!w) return '';
  if (VOCAB_IRREGULAR[w]) return VOCAB_IRREGULAR[w];
  if (/(ies|ied)$/.test(w) && w.length > 4) return w.slice(0, -3) + 'y';
  if (/ing$/.test(w) && w.length > 5) return w.slice(0, -3);
  if (/ed$/.test(w) && w.length > 4) return w.slice(0, -2);
  if (/es$/.test(w) && w.length > 4) return w.slice(0, -2);
  if (/s$/.test(w) && w.length > 3) return w.slice(0, -1);
  return w;
}
// 같은 낱말의 다른 형태(apply·applied, stop·stopped)를 한 낱말로 봅니다.
function vocabShape(stem) {
  return String(stem || '').replace(/(.)\1+/g, '$1').replace(/e$/, '');
}
var VOCAB_PRONOUNS = { i: 1, me: 1, my: 1, mine: 1, you: 1, your: 1, yours: 1, he: 1, him: 1, his: 1, she: 1, her: 1, hers: 1, we: 1, us: 1, our: 1, ours: 1, they: 1, them: 1, their: 1, it: 1, its: 1 };
var VOCAB_DETERMINERS = { a: 1, an: 1, the: 1, this: 1, that: 1, these: 1, those: 1, some: 1, any: 1, another: 1, my: 1, your: 1, his: 1, her: 1, their: 1, our: 1, its: 1 };
function vocabSameWord(a, b) {
  // I'm·don't처럼 줄인 말은 앞부분만 비교해요.
  a = String(a || '').split("'")[0];
  b = String(b || '').split("'")[0];
  if (!a || !b) return false;
  if (a === b) return true;
  // 상황이 바뀌면 같은 자리의 대명사·한정사도 달라집니다(you → us, the → my).
  if (VOCAB_PRONOUNS[a] && VOCAB_PRONOUNS[b]) return true;
  if (VOCAB_DETERMINERS[a] && VOCAB_DETERMINERS[b]) return true;
  var sa = vocabStem(a), sb = vocabStem(b);
  if (!sa || !sb) return false;
  return vocabShape(sa) === vocabShape(sb);
}
// 같은 어휘가 다른 형태로 적힌 문장에서도 그 자리를 찾아 빈칸으로 바꿉니다.
// put the event together처럼 사이에 목적어가 끼어도 찾아냅니다.
function vocabGap(sentence, target) {
  var text = String(sentence || '');
  var words = String(target || '').toLowerCase().split(/[^a-z']+/).filter(Boolean);
  if (!words.length) return null;
  var tokens = [...text.matchAll(/[A-Za-z][A-Za-z'\u2019]*/g)].map(function (m) {
    return { word: m[0].replace(/[\u2019]/g, "'").toLowerCase(), start: m.index, end: m.index + m[0].length };
  });
  var n = tokens.length,
    m = words.length,
    best = [],
    i,
    k;
  for (i = 0; i < n; i++) best.push(tokens[i] && vocabSameWord(tokens[i].word, words[0]) ? { skips: 0, from: i } : null);
  for (k = 1; k < m; k++) {
    var next = new Array(n).fill(null);
    for (i = 0; i < n; i++) {
      if (!vocabSameWord(tokens[i].word, words[k])) continue;
      for (var j = i - 1; j >= 0; j--) {
        if (!best[j] || i - j - 1 > 3) continue;
        var skips = best[j].skips + (i - j - 1);
        if (!next[i] || skips < next[i].skips) next[i] = { skips: skips, from: best[j].from };
      }
    }
    best = next;
  }
  var pick = null;
  for (i = 0; i < n; i++) if (best[i] && (!pick || best[i].skips < pick.skips)) pick = { skips: best[i].skips, from: best[i].from, end: i };
  if (!pick) return null;
  var start = tokens[pick.from].start,
    stop = tokens[pick.end].end;
  return { en: text.slice(0, start) + '{}' + text.slice(stop), answer: text.slice(start, stop) };
}

// 어휘 복습에 쓸 수 있는 상황인지 봅니다. 문장 안에 그 어휘가 없으면 빈칸을
// 만들 수 없으므로 그 상황은 복습 목록에서 뺍니다.
function vocabularyVariant(base, v) {
  if ((base.id || '')[0] !== 'v') return true;
  if (v.type === 'choice' || v.dialog || (v.en && v.en.includes('{}'))) return true;
  var sentence = v.model ? String(v.model).split(' / ')[0] : v.answer;
  return !!vocabGap(sentence, qWord(base) || base.answer);
}

/* 어휘 화면은 언제나 어휘 자리 빈칸입니다. 문장 전체 받아쓰기·말하기·어순
   맞추기는 어휘 문제에 쓰지 않고, 고른 상황만 그대로 살립니다. */
function vocabPracticeQuestion(base, q) {
  if (q.type === 'choice' && q.en?.includes('{}')) return { ...q, format: 'contrast' };
  if (q.dialog && q.en?.includes('{}')) return { ...q, format: 'dialog' };
  if (q.en?.includes('{}') && q.answer) return { ...q, format: 'blank' };
  var gap = vocabGap(modelSentence(q), qWord(base) || base.answer || q.answer);
  if (!gap) return { ...base, format: 'blank' };
  var out = { ...q };
  for (var key of ['say', 'tiles', 'model', 'answers', 'alternatives', 'acceptedAnswers', 'type', 'options', 'target', 'wrong', 'cmp', 'mistakes', 'cue'])
    delete out[key];
  return { ...out, en: gap.en, answer: gap.answer, format: 'blank' };
}

// Keep the situation's original format available, then practise recall in another way.
// The saved queue retains both the chosen situation and format through reloads.
function choosePracticeFormat(q, item, state) {
  const index = item.rev;
  const row = index ? reviewVariants(q)[index - 1] : q.qs?.[item.part || 0] || q;
  let natural = practiceKind(row);
  // 어휘는 빈칸(또는 이미 있는 선택지) 그대로 둡니다.
  if ((q.id || '')[0] === 'v' || item.type === 'v') return vocabPracticeQuestion(q, row).format;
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
  // 저장된 예전 문제 형식과 관계없이 어휘는 어휘 자리 빈칸으로 냅니다.
  // 오늘의 루프 ③ asks for the whole sentence aloud, vocabulary included.
  const loopSpeech = item?.loop && item.format === 'speech';
  if (((base.id || '')[0] === 'v' || item?.type === 'v') && !loopSpeech) return vocabPracticeQuestion(base, q);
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
