function findQ(type, id) {
  return BANKS[type] && typeof id === 'string' && id.startsWith(type) ? BY_ID[id] || null : null;
}

function learnerProfile() {
  return {
    target: LEARNING.levels[prefLevel()] || 6,
    purposes: new Set(LEARNING.purposes[prefPurpose()] || []),
    topics: new Set(prefTopics().flatMap((t) => LEARNING.topics[t] || [])),
  };
}

function recommendation(type, q, profile, insights) {
  const last = LS.get(doneKey(type, q.id));
  const attempts = attGet(type, q.id);
  const wrongRate = attempts.n / Math.max(1, attempts.o + attempts.n);
  const age = last ? Math.max(0, Math.round((Date.parse(todayStr()) - Date.parse(last)) / 86400000)) : 30;
  const record = srsGet(type, q.id);
  const review =
    record && record.due <= todayStr()
      ? 1
      : 0.5 * wrongRate + 0.25 * Math.min(1, attempts.n / 4) + 0.25 * Math.min(1, age / 30);
  const level = Math.max(0, 1 - Math.abs((parseInt(q.level, 10) || 5) - profile.target) / 8);
  const tags = [q.id, type, type === 'e' ? 'expression' : qPack(type, q)];
  if (q.pack) tags.push(q.pack);
  const purpose = Number(tags.some((tag) => profile.purposes.has(tag)));
  const topic = Number(tags.some((tag) => profile.topics.has(tag)));
  const w = LEARNING.weights;
  const focus = insights ? skillPriority(q, insights) : 0;
  return (review + focus) * w.review + level * w.level + purpose * w.purpose + topic * w.topic;
}

function rankedItems(type, pack = 'all', insights = learningInsights(), rotation = 0) {
  const profile = learnerProfile();
  const rows = BANKS[type]
    .filter((q) => pack === 'all' || qPack(type, q) === pack)
    .map((q) => {
      const last = LS.get(doneKey(type, q.id));
      const seenToday = last === todayStr() || srsGet(type, q.id)?.d === todayStr();
      return {
        id: q.id,
        type,
        rep: !!last,
        priority: seenToday ? 2 : Number(!!last),
        score: recommendation(type, q, profile, insights),
      };
    })
    .sort((a, b) => a.priority - b.priority || b.score - a.score);
  // Keep the first plan and every score intact. Rotate only ties among fresh
  // candidates so even an untouched daily set can change at local midnight.
  for (let i = 0; rotation && i < rows.length && !rows[i].priority;) {
    let end = i + 1;
    while (end < rows.length && !rows[end].priority && rows[end].score === rows[i].score) end++;
    const split = i + (rotation % (end - i));
    if (split !== i) rows.splice(i, end - i, ...rows.slice(split, end), ...rows.slice(i, split));
    i = end;
  }
  return rows.map(({ id, type, rep }) => ({ id, type, rep }));
}

function buildSet(type, review = false) {
  const pack = packOf(type);
  const due = srsDueIds(type).filter((r) => pack === 'all' || qPack(type, findQ(type, r.id)) === pack);
  const insights = learningInsights();
  const reviews = prioritizeReviews(orderForReview(due, insights), goalV());
  if (review || reviews.length === goalV()) return reviews;
  const used = new Set(due.map((r) => r.id));
  return reviews.concat(rankedItems(type, pack, insights).filter((q) => !used.has(q.id))).slice(0, goalV());
}

function buildDaily(limit = goalV(), due, schedule = reviewSchedule()) {
  if (limit <= 0) return [];
  const insights = learningInsights();
  due = orderForReview(due ?? srsDueIds(null, schedule), insights);
  const mix = LEARNING.mix[goalV()];
  const reserved = new Set(due.map((r) => r.id));
  const queue = prioritizeReviews(due, reviewSlots(limit, due, schedule));
  if (queue.length >= limit) return queue;
  const chosen = new Set(queue.map((item) => item.id));
  const extra = due.filter((item) => !chosen.has(item.id));
  const pools = {};
  const epoch = Date.parse(LS.get('vl.firstPlanDate'));
  if (!Number.isFinite(epoch)) LS.set('vl.firstPlanDate', todayStr());
  const rotation = Number.isFinite(epoch) ? Math.abs(Date.parse(todayStr()) - epoch) / 86400000 : 0;
  for (const type of Object.keys(BANKS)) {
    pools[type] = rankedItems(type, 'all', insights, rotation).filter(
      (r) => !reserved.has(r.id) && !isDoneToday(type, r.id) && srsGet(type, r.id)?.d !== todayStr()
    );
  }
  // Resume the mix when only one fresh slot fits, so it isn't always vocabulary.
  const offset = schedule.length % mix.length;
  const order = mix.slice(offset) + mix.slice(0, offset) + 'vgvv'.repeat(5);
  for (const type of order) {
    if (queue.length >= limit) break;
    const pool = pools[type];
    const fresh = Object.values(pools).find((items) => items.length && !items[0].rep);
    if (!fresh && extra.length) {
      queue.push(extra.shift());
      continue;
    }
    const next =
      pool.length && !pool[0].rep
        ? pool
        : fresh || (pool.length ? pool : Object.values(pools).find((items) => items.length));
    if (next) queue.push(next.shift());
  }
  return queue;
}

function openDaily() {
  const saved = savedLesson();
  if (saved) return resumeLesson(saved);
  const left = goalV() - dailyCount();
  if (left <= 0) return go('summary');
  const prepared = typeof morningQueue === 'function' && morningQueue(left);
  startQueue('daily', prepared || buildDaily(left), { kind: 'daily' });
}

function startSet(type, bonus, opts = {}) {
  startQueue(type, buildSet(type, opts.review), { bonus, kind: opts.review ? 'review' : type });
}
function startVocab() {
  startSet('v');
  dictTip();
}
function startExample() {
  const due = srsDueIds('v').find((item) => item.id === 'v45');
  startQueue('v', [due || { type: 'v', id: 'v45' }], { kind: 'example' });
}
function startGram() {
  startSet('g');
  dictTip();
}
function startSrsReview() {
  startQueue('review', prioritizeReviews(orderForReview(srsDueIds()), goalV()), {
    kind: 'review',
    bonus: reviewBonusToday(),
  });
}
function startMistakeReview() {
  const mistakes = srsDueIds().filter((row) => row.stage === 0);
  startQueue('review', prioritizeReviews(orderForReview(mistakes), goalV()), {
    kind: 'mistakes',
    bonus: reviewBonusToday(),
  });
}
function startNextSet() {
  if (S.resultType === 'e') return startExpr();
  if (S.resultType === 'loop') return goHome();
  if (S.resultType === 'shared') return finishSharedSet();
  if (S.resultType === 'daily') return dailyCount() < goalV() ? openDaily() : goTab('learn');
  if (S.resultType === 'review') return goTab('review');
  startSet(S.resultType);
}

function startQueue(type, queue, opts = {}) {
  if (!queue.length) return toast('지금 풀 수 있는 문제가 없어요');
  S.q = queue.map((item) => ({ type, ...item }));
  S.qi = 0;
  S.kind = S.chMode ? 'challenge' : opts.kind || type;
  S.resultType = type;
  S.bonus = !!opts.bonus;
  S.run = { ok: 0, no: 0, skipped: 0, gems: 0, pts: 0, learned: [], recovered: [], words: [] };
  S.combo = 0;
  S.sheet = '';
  S.dict = '';
  S.lessonDay = todayStr();
  S.lesson = localUUID();
  S.lessonStart = Date.now();
  S.elapsed = 0;
  S.reviewRun = S.kind === 'review' || S.kind === 'weak' || S.q.some((item) => item.srs);
  if (S.kind !== 'trial') {
    Analytics.track('lesson_started', lessonStats());
    if (S.reviewRun) Analytics.track('review_started', lessonStats());
  }
  showQuestion();
}
function lessonStats() {
  return {
    lesson: S.lesson,
    kind: S.kind,
    total: S.q.length,
    answered: S.run.ok + S.run.no,
    duration: Math.round(lessonElapsed() / 1000),
    review: S.reviewRun,
  };
}

function showQuestion() {
  const item = S.q[S.qi];
  assignVariant(item);
  S.mode = item.type;
  S.repeat = !!item.rep;
  S.hint = 0;
  S.questionAt = lessonElapsed();
  S.typed = '';
  S.retryHint = '';
  S.fb = null;
  S.gramFb = null;
  S.showInfo = false;
  S.alt = false;
  S.picked = [];
  S.screen = curQ().tiles ? 'gram' : 'vocab';
  render();
  scrollTop();
}

function nextQuestion() {
  if (!S.fb && !S.gramFb) return;
  if (S.kind === 'trial') return showPreferences();
  if (++S.qi < S.q.length) return showQuestion();
  LS.del(lessonKey(S.kind));
  Analytics.track('lesson_completed', lessonStats());
  if (S.reviewRun) Analytics.track('review_completed', lessonStats());
  if (S.kind !== 'loopspeak') LS.set('vl.lastWords', JSON.stringify(S.run.words));
  if (S.kind !== 'trial' && typeof Loop !== 'undefined') Loop.noteLearned();
  if (S.chMode) return chFinish();
  S.screen = 'result';
  sfxComplete();
  render();
  scrollTop();
}

const savedFields = [
  'q',
  'qi',
  'mode',
  'kind',
  'lessonDay',
  'lesson',
  'resultType',
  'run',
  'combo',
  'bonus',
  'repeat',
  'reviewRun',
  'hint',
  'questionAt',
  'typed',
  'retryHint',
  'fb',
  'gramFb',
  'picked',
  'alt',
  'showInfo',
  'screen',
  'elapsed',
];
function lessonKey(kind) {
  return 'vl.resume.' + kind;
}
function inLesson() {
  return S.screen === 'vocab' || S.screen === 'gram';
}
function lessonElapsed() {
  return S.elapsed + (S.lessonStart == null ? 0 : Math.max(0, Date.now() - S.lessonStart));
}
function pauseLesson() {
  if (!inLesson()) return;
  S.elapsed = lessonElapsed();
  S.lessonStart = null;
  saveLesson();
}
function activateLesson() {
  updateDay();
  if (inLesson() && S.lessonStart == null) S.lessonStart = Date.now();
}
function saveLesson() {
  if (!inLesson() || S.chMode || S.kind === 'trial' || S.lessonDay !== todayStr()) return;
  const data = { savedAt: Date.now() };
  for (const field of savedFields) data[field] = S[field];
  data.elapsed = lessonElapsed();
  LS.set(lessonKey(S.kind), JSON.stringify(data));
}
function savedLesson() {
  let newest = null;
  for (const key of LS.keys('vl.resume.')) {
    const data = readJSON(key);
    if (
      !data ||
      data.lessonDay !== todayStr() ||
      !Array.isArray(data.q) ||
      !data.q[data.qi] ||
      !data.q.every((item) => item && findQ(item.type, item.id))
    ) {
      LS.del(key);
      continue;
    }
    if (!newest || newest.savedAt < data.savedAt) newest = data;
  }
  return newest;
}
function resumeLesson(data) {
  for (const field of savedFields) S[field] = data[field];
  S.lessonStart = Date.now();
  S.questionAt ??= lessonElapsed();
  S.chMode = null;
  S.sheet = '';
  S.dict = '';
  render();
  scrollTop();
  if (S.fb || S.gramFb) scrollFB();
}
function leaveLesson() {
  if (S.kind === 'trial') return skipOnboarding();
  saveLesson();
  Analytics.track('lesson_abandoned', lessonStats());
  S.chMode = null;
  goHome();
}
function updateDay() {
  if (S.localDate === todayStr()) return false;
  S.localDate = todayStr();
  savedLesson();
  if (inLesson() && !S.chMode && S.kind !== 'trial') {
    Analytics.track('lesson_abandoned', lessonStats());
    goHome();
    toast('새로운 하루의 학습을 준비했어요');
  } else if (['home', 'my', 'review', 'study', 'learn', 'summary', 'quests'].includes(S.screen)) render();
  return true;
}
// Keep word boundaries and contractions. Removing all punctuation would turn
// "can.t" into "cant" and make very different answers appear to match.
function answerKey(value) {
  return String(value ?? '')
    .normalize('NFC')
    .toLowerCase()
    .replace(/[\u0060\u00b4\u2018\u2019\u201b\u02bc\uff07]/g, "'")
    .replace(/[\u2010\u2011]/g, '-')
    .replace(/[.,!?;:"“”()…。！？、，]/g, ' ')
    .trim()
    .replace(/^'(.+)'$/, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

function classifyAnswer(q, value) {
  const key = answerKey(value);
  if (!key) return { kind: 'unknown' };
  const models = q.answers ? q.answers.map((tokens) => tokens.join(' ')) : [q.answer];
  const match = models.concat(q.acceptedAnswers || []).find((model) => answerKey(model) === key);
  if (match) return { kind: 'correct', match };
  const lookup = (entries) => Object.entries(entries || {}).find(([form]) => answerKey(form) === key)?.[1];
  const alternative = lookup(q.alternatives);
  if (alternative) return { kind: 'alternative', reason: alternative };
  const reason = lookup(q.mistakes) || q.cmp?.find((c) => !c.ok && answerKey(c.w) === key)?.d;
  if (reason) return { kind: 'mistake', reason };
  if (q.format === 'speech' && q.speechId && typeof spkGrade === 'function') {
    const prompt = SPEECH_BY_ID[q.speechId];
    if (prompt && prompt.sourceId === q.id && spkGrade(value, prompt).success) {
      return { kind: 'correct', match: q.answer };
    }
  }
  const spoken = typeof voiceMatch === 'function' && voiceMatch(q, value);
  return spoken || { kind: 'unknown' };
}

function answerMatches(q, value) {
  return classifyAnswer(q, value).kind === 'correct';
}

function questionLabel(q) {
  return q.expression || q.expr || q.tag || qWord(q);
}

function recordAnswer(q, feedback) {
  const type = S.mode,
    id = q.id;
  const { ok, skipped } = feedback;
  const previous = srsGet(type, id);
  const before = activeOn(todayStr());
  const wasWrong = previous ? previous.stage === 0 : !!LS.get('vl.note.' + id);
  const learned = !LS.get(doneKey(type, id));
  const fresh = !skipped && solve(type, id);
  const repeat = !!previous || !learned;
  const label = questionLabel(q);
  const firstAttempt = previous?.d !== todayStr() && (fresh || (skipped && !isDoneToday(type, id)));
  if (firstAttempt) {
    attAdd(type, id, ok);
    srsUpdate(type, id, ok);
    if (!ok && !S.run.noteSaved) {
      if (q.tiles) saveGramNote(q, feedback.val);
      else saveVocabNote(q, feedback.val || '정답 확인');
    }
  }
  if (!fresh) {
    if (!ok && previous?.d === todayStr() && previous.stage > 0) srsUpdate(type, id, false);
    return;
  }
  Analytics.active(before);
  if (ok) bumpOk();
  if (type === 'e' && !exprDone(id)) {
    LS.set('vl.expr.done.' + id, todayStr());
    LS.set('vl.expr.today', todayStr());
  }
  const expression = type === 'e' && S.kind === 'expression' && learned;
  const base = expression ? 15 : repeat ? 1 : type === 'g' ? 4 : 3;
  const gold = ok || expression ? rewardText(base) : 0;
  const points = expression ? 20 : ok ? (repeat ? 4 : type === 'g' ? 12 : 10) : type === 'g' ? 3 : 2;
  addGems(gold);
  addPoints(points);
  S.run.gems += gold;
  S.run.pts += points;
  feedback.gold = gold;
  if (expression) postScore('expr');
  else if (ok) postScore('answer', { fresh: true, combo: S.combo });
  if (learned && type !== 'g') {
    S.run.learned.push(label);
    bump('new', todayStr());
  }
  if (wasWrong) {
    bump('reviewed', todayStr());
    if (ok) S.run.recovered.push(label);
  }
  const comboKey = 'vl.dc.' + todayStr() + '.combo';
  LS.set(comboKey, Math.max(dayCount('combo', todayStr()), S.combo));
  const journal = readJSON('vl.today', {});
  if (journal.date !== todayStr()) {
    Object.assign(journal, { date: todayStr(), learned: [], recovered: [], gold: 0 });
  }
  if (learned && type !== 'g') journal.learned.push(label);
  if (wasWrong && ok) journal.recovered.push(label);
  journal.gold += gold;
  LS.set('vl.today', JSON.stringify(journal));
  if (dailyCount() >= goalV() && LS.get('vl.goal.date') !== todayStr()) {
    LS.set('vl.goal.date', todayStr());
    Analytics.track('daily_goal_completed', { goal: goalV() });
    feedback.goal = true;
  }
}

function submitAnswer(value, skipped = false, skipKind = '') {
  if (!inLesson() || S.fb || S.gramFb) return;
  if (updateDay() && !inLesson()) return;
  const q = curQ();
  const verdict = skipped ? { kind: 'skipped' } : classifyAnswer(q, value);
  // An alternative is formative feedback. Finish the attempt only on a
  // target answer, an incorrect response, or an explicit skip/reveal.
  if (verdict.kind === 'alternative') {
    S.retryHint = verdict.reason;
    render();
    scrollFB();
    return;
  }
  S.retryHint = '';
  const ok = verdict.kind === 'correct';
  const feedback = { ok, val: value, skipped, gold: 0 };
  if (q.tiles) S.gramFb = feedback;
  else S.fb = feedback;
  S.run[skipped ? 'skipped' : ok ? 'ok' : 'no']++;
  S.combo = ok ? S.combo + 1 : 0;
  chMark(ok);
  // 오늘의 루프 ③ is practice: it reorders tomorrow's review but leaves the
  // SRS stage, notes, gold, points and per-format records untouched.
  if (S.kind === 'loopspeak') Loop.answered(S.q[S.qi], feedback);
  else if (S.kind !== 'trial') {
    // Keep per-format analytics separate from a unit's once-a-day SRS and rewards.
    recordQuestionInsight(q, feedback, lessonElapsed() - S.questionAt, skipKind);
    if (S.mode !== 'g' && !skipped && !S.run.words.includes(q.id)) S.run.words.push(q.id);
    // A standalone expression has two exercises but counts once, on completion.
    if (S.kind !== 'expression') recordAnswer(q, feedback);
    else if (S.qi !== S.q.length - 1 && !ok && !isDoneToday('e', q.id)) {
      if (q.tiles) saveGramNote(q, value);
      else saveVocabNote(q, value || '정답 확인');
      S.run.noteSaved = true;
    } else if (S.qi === S.q.length - 1) {
      const unit = { ...feedback, ok: !S.run.no && !S.run.skipped, skipped: !!S.run.skipped };
      recordAnswer(q, unit);
      feedback.goal = unit.goal;
      feedback.gold = unit.gold;
    }
    Analytics.track('question_answered', {
      lesson: S.lesson,
      item: q.id,
      type: S.mode,
      ok,
      skip: skipped,
      review: S.repeat,
    });
  }
  if (ok) sfxCorrect();
  else sfxWrong();
  render();
  scrollFB();
  if (typeof autoNarration === 'function') autoNarration(q, feedback);
  else if (ok && autoSpeak()) {
    const sentence = q.tiles || q.format === 'meaning' || q.format === 'contrast';
    speak(sentence ? modelSentence(q, feedback) : q.target || verdict.match);
  }
}
