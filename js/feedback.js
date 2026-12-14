// Build text and audio from one ordered set of rows. Only the active exercise
// can explain the learner's answer. Parent data supplies clearly marked references.
function lessonExplanation(q, fb) {
  if (q.study) return expressionReading(q);
  const base = findQ(q.id[0], q.id);
  const type = base.id[0];
  const grammar = type === 'g';
  const expression = type === 'e';
  const word = type === 'v' ? qWord(base) : '';
  const term = word && (base.expression || word);
  const sentence = modelSentence(q, fb);
  const blocks = [];
  const seen = new Set();
  const clean = value => String(value || '').replace(/<[^>]*>/g, '').replace(/&amp;/g, '&').trim();
  function block(title, kind, extra = false) {
    const rows = [];
    blocks.push({ title, kind, extra, rows });
    return (value, role = 'note', options = {}) => {
      const text = clean(value);
      if (!text) return;
      const key = text.toLowerCase().replace(/[’]/g, "'");
      if (!options.allowRepeat && seen.has(key)) return;
      if (role !== 'mine') seen.add(key);
      rows.push({ text, role, ...options });
    };
  }
  const answer = block('', 'model');
  answer(sentence, 'sentence', expression && sentence === base.expr ? { ipa: base.ipa } : {});
  answer(q.ko, 'translation');
  if (fb.ok && q.tiles && answerKey(fb.val) !== answerKey(sentence))
    answer('고른 문장도 정답이에요. 모범 답안과 비교해 보세요.', 'aside');
  if (q.type === 'choice' && q.format !== 'meaning' && !q.en?.includes('{}'))
    answer(q.answer, 'synonym');
  const main = block(grammar ? '핵심 문법' : '핵심 표현', 'focus');
  if (grammar) {
    main(base.tag, 'concept');
    main(base.dict.title, 'structure');
    main(q.explain);
  } else if (expression) {
    const relevant = base.keys.filter(k => answerKey(sentence).includes(answerKey(k.w)));
    const keys = relevant.length ? relevant : base.keys.slice(0, 1);
    for (const k of keys) {
      main(k.w, 'term');
      main(k.m, 'meaning');
    }
    main(q.explain);
    main(base.nuance);
  } else {
    const support = VOCAB_NOTES[q.id];
    main(term, 'term', { pos: base.pos, ipa: base.ipa, form: word });
    main(base.mean, 'meaning');
    main(q.explain);
    main(q.cmp?.find(c => c.ok)?.d);
    if (support) main(support.usage);
    if (!q.reviewContext) main(base.cmp.find(c => c.ok)?.d);
    if (q.id === 'v45') main('우유나 종이처럼 눈에 보이는 물건은 물론 시간, 돈, 인내심이 바닥났을 때도 써요.');
    if (q.reviewContext && !blocks.at(-1).rows.some(r => r.role === 'note')) {
      // Some original explanations refer to a particular verb or subject.
      // Keep that sentence next to its own explanation when studying a new context.
      main(tipOf(base));
    }
  }
  if (!fb.ok && !fb.skipped && fb.val) {
    const difference = block('내 답과의 차이', 'difference');
    difference(fb.val, 'mine');
    // 빈칸형은 학습자가 쓴 낱말, 문장형은 학습자가 쓴 문장과 견준다.
    const compareTarget = q.tiles || q.say || q.en == null || q.format === 'dictation'
      ? sentence
      : q.answer || sentence;
    for (const row of answerDifferenceRows(q, fb, compareTarget)) {
      difference(row.text, row.role || 'reason', { allowRepeat: true, label: row.label });
    }
  }

  const comparison = block(grammar ? '문법 구조와 쓰임' : '비슷한 표현과 차이', 'compare', true);
  if (grammar) {
    if (q.reviewContext) {
      comparison(base.model.split(' / ')[0], 'example');
      comparison(base.ko, 'translation');
      comparison(base.explain);
    }
    for (const point of base.dict.points) comparison(point);
    const note = GRAMMAR_NOTES[q.id];
    if (note) {
      comparison(note.en, 'example');
      comparison(note.ko, 'translation');
      comparison(note.why);
    }
    for (const model of base.model.split(' / ').slice(1)) comparison(model, 'example');
  } else if (expression) {
    comparison(base.expr, 'example', { ipa: base.ipa });
    comparison(base.ko, 'translation');
    for (const k of base.keys) {
      comparison(k.w, 'term');
      comparison(k.m, 'meaning');
    }
  } else {
    if (q.id === 'v45') {
      comparison('We ran out of milk.', 'example', { allowRepeat: true });
      comparison('우유를 다 쓴 일에 초점을 둬요.');
      comparison("We're out of milk.", 'example');
      comparison('지금 우유가 없는 상태를 강조해요.');
    }
    const support = VOCAB_NOTES[q.id];
    if (support) {
      comparison(support.term, 'term');
      comparison(support.difference);
    }
    const current = q.reviewContext ? q.cmp || [] : [];
    for (const row of current.filter(c => !c.ok)) {
      comparison(row.w, 'term');
      comparison(row.d);
    }
    if (q.reviewContext) {
      comparison(modelSentence(base), 'example');
      comparison(base.ko, 'translation');
      comparison(base.cmp.find(c => c.ok)?.d);
    }
    for (const row of base.cmp) {
      if (row.ok && answerKey(row.w) === answerKey(word)) continue;
      comparison(row.w, 'term');
      comparison(row.d);
    }
  }

  const mistakes = block('자주 하는 실수', 'pitfalls', true);
  if (q.id === 'v45') {
    mistakes('We ran out milk.', 'incorrect');
    mistakes('We ran out of milk.', 'correct', { allowRepeat: true });
    mistakes('다 쓴 대상을 바로 뒤에 말할 때는 of가 필요해요.');
  } else if (grammar) {
    const note = GRAMMAR_NOTES[base.id];
    const wrong = base.wrong || note.wrong;
    if (wrong) {
      mistakes(wrong, 'incorrect', { allowRepeat: true });
      mistakes(base.model.split(' / ')[0], 'correct', { allowRepeat: true });
      mistakes(note.correction || grammarCorrection(base, wrong));
    }
  }
  for (const [form, reason] of Object.entries(base.mistakes || {})) {
    if (form === base.wrong || q.id === 'v45') continue;
    mistakes(form, 'contrast');
    mistakes(reason);
  }

  const variants = block('다른 표현으로 말하기', 'alternatives', true);
  // Alternative forms are valid English but may not be the exercise target.
  const alternatives = q.reviewContext ? q.alternatives : base.alternatives;
  const template = q.reviewContext ? q : base;
  for (const [form, reason] of Object.entries(alternatives || {})) {
    variants(template.en?.includes('{}') ? template.en.replace('{}', form) : form, 'example');
    variants(reason);
  }
  const examples = block('추가 예문', 'examples', true);
  const addExample = (en, ko) => {
    if (!en || !ko || answerKey(en) === answerKey(sentence)) return;
    examples(en, 'example');
    examples(ko, 'translation');
  };
  if (q.id === 'v45') {
    addExample("We're running out of time.", '시간이 얼마 남지 않았어.');
    addExample("I'm running out of patience.", '점점 인내심이 바닥나고 있어.');
  }
  addExample(base.ex, base.exKo);
  addExample(base.alt, base.altKo);
  const extra = narrationExample(q, sentence);
  if (extra) addExample(...extra);
  const tip = block('실전 팁', 'tip');
  for (const row of practicalTips(q, base)) {
    tip(row.text, 'practical', { label: row.label, allowRepeat: true });
  }
  tip(q.tip);
  tip(tipOf(base));

  let id = 0;
  const sections = blocks.filter(b => b.rows.length);
  for (const section of sections) {
    for (const row of section.rows) row.id = id++;
  }
  return sections;
}

const VAGUE_DIFFERENCE = '어떤 점이 다른지 확실하지 않아요. 모범 답안과 비교해 보세요.';

// 학습자의 답과 모범 답안을 실제로 견준다. 이미 알고 있는 오답 근거가 있으면
// 그것을 먼저 쓰고, 모르는 답안은 사전과 어형 정보로 한 줄씩 설명한다.
function answerDifferenceRows(q, fb, sentence) {
  const rows = [];
  const push = (text, label) => {
    const value = String(text || '').trim();
    if (!value || rows.some((row) => row.text === value)) return;
    rows.push({ text: value, label });
  };
  const legacy = narrationDifference(q, fb);
  if (legacy && legacy !== VAGUE_DIFFERENCE) push(legacy);
  for (const row of answerComparison(q, fb.val, sentence)) push(row.text, row.label);
  if (!rows.length) {
    const model = String(sentence || q.answer || '').trim();
    push(model
      ? `모범 답안은 ‘${model}’이고, 내가 쓴 답은 ‘${String(fb.val).trim()}’이에요. 두 문장에서 단어와 어순이 다른 곳을 하나씩 견줘 보세요.`
      : '모범 답안과 내 답을 나란히 놓고 다른 부분을 확인해 보세요.');
  }
  return rows.slice(0, 3);
}

function feedbackPronounce(text, caption) {
  return `<button type="button" class="${caption ? 'fb-form-sound' : 'fb-sound'}" data-text="${esc(text)}"
    aria-label="${esc(text)} 발음 듣기" onclick="playTerm(this)">${caption || ic('speaker', 17)}</button>`;
}

function termClip(text) {
  if (typeof AUDIO_MAP !== 'undefined') {
    const direct = clipOf(text);
    if (direct) return direct;
  }
  if (typeof TERM_AUDIO === 'undefined' && typeof EXPLAIN_AUDIO === 'undefined') return null;
  for (const key of clipKeys(text)) {
    const term = typeof TERM_AUDIO === 'undefined' ? null : TERM_AUDIO[key];
    if (typeof term === 'string') return term;
    const extra = typeof EXPLAIN_AUDIO === 'undefined' ? null : EXPLAIN_AUDIO[key];
    if (typeof extra === 'string') return extra;
  }
  return null;
}

function playTerm(button) {
  const text = button.dataset.text;
  playNarration([{ lang: 'en', text, clip: termClip(text) }], { el: button });
}

function renderExplanationRow(row) {
  const { text, role, ipa, pos, form, label: rowLabel } = row;
  const english = ['sentence', 'term', 'example', 'synonym', 'correct', 'incorrect', 'contrast'].includes(role);
  const roleLabel = { incorrect: '잘못된 표현', correct: '올바른 표현', mine: '내 답', contrast: '주의할 표현' }[role];
  const label = rowLabel || roleLabel;
  const prefix = label ? `<small${rowLabel ? ' class="fb-rowlabel"' : ''}>${esc(label)}</small> ` : '';
  const read = ['term', 'example', 'correct'].includes(role) ? feedbackPronounce(text) : '';
  const phonetics = `<span class="fb-ipa">${form && form !== text ? esc(form) + ' ' : ''}/${esc(ipa)}/</span>`;
  const pronunciation = !ipa ? '' : form && form !== text ? feedbackPronounce(form, phonetics) : phonetics;
  const body = role === 'mine' ? `<del>${esc(text)}</del>` : tapWords(text);
  return `<div data-reading="${row.id}" class="fb-line fb-${role}${role === 'reason' ? ' answer-reason' : ''}">
    ${prefix}<span${english ? ' lang="en"' : ''}>${body}</span>${read}
    ${pos ? `<span class="fb-pos">${esc(pos)}</span>` : ''}${pronunciation}</div>`;
}

function renderExplanation(q, fb) {
  const blocks = lessonExplanation(q, fb);
  const section = b => `<div class="fb-topic topic-${b.kind}">
    ${b.title ? `<h4>${esc(b.title)}</h4>` : ''}${b.rows.map(renderExplanationRow).join('')}</div>`;
  const compact = blocks.filter(b => !b.extra).map(section).join('');
  const extra = blocks.filter(b => b.extra).map(section).join('');
  return `<div class="solution">${narrationControls()}${compact}
    ${extra ? '<details class="fb-details"><summary>더보기 · 비교와 예문</summary>' + extra + '</details>' : ''}
    </div>`;
}

// Save only the exercise identity alongside an existing note, never recognition audio.
// Older notes lack this metadata. Use the original situation only when it can be
// identified by its saved text, otherwise leave the legacy note intact.
function noteExercise(q) {
  const item = S.q?.[S.qi];
  if (item?.id === q.id) return { rev: item.rev || 0, part: item.part || 0, format: q.format };
}
function noteExplanation(note) {
  if (typeof note.id !== 'string' || !/^[vge]\d+$/.test(note.id)) return;
  const id = note.id, type = id[0], base = findQ(type, id);
  if (!base) return;
  const candidates = note.exercise ? [note.exercise] : [
    ...(base.qs || [base]).map((_, part) => ({ part })),
    ...reviewVariants(base).map((_, i) => ({ rev: i + 1 })),
  ];
  for (const { part, rev, format } of candidates) {
    const q = questionForItem({ type, id, part, rev, format });
    if (!q || q.ko !== note.ko) continue;
    const skipped = !note.my || ['(정답 보기)', '정답 확인'].includes(note.my);
    return { q, fb: { val: skipped ? '' : note.my, skipped, ok: false } };
  }
}
function activeExplanation() {
  if (S.screen === 'expr') {
    const base = exprById(S.exprId) || exprNext();
    return { q: { ...base, answer: base.expr, say: true, study: true }, fb: {} };
  }
  if (inLesson() && (S.fb || S.gramFb)) return { q: curQ(), fb: S.fb || S.gramFb };
  if (S.screen === 'notes' && S.noteOpen) {
    const type = S.noteTab === 'gram' ? 'gram' : 'vocab';
    const note = noteList(type).find(n => n.id + type === S.noteOpen);
    if (note) return noteExplanation(note);
  }
}
