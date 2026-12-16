// Evidence is local to this installation. No transcripts, answer text or recordings.
const insightKey = (id) => 'vl.insight.' + id;
const speechInsightKey = (id) => 'vl.insightSpeak.' + id;
const skillUnit = (x) => Math.min(1, Math.max(0, x || 0));

function newInsight() {
  return {
    attempts: 0,
    correct: 0,
    wrong: 0,
    wrongStreak: 0,
    hints: 0,
    reveals: 0,
    assisted: 0,
    skipped: 0,
    lastDay: '',
    timed: 0,
    totalMs: 0,
    recent: [],
    formats: {},
    evidence: {},
  };
}

function countInsight(row, sample) {
  row.lastDay = sample.day;
  if (sample.skipped) {
    row.skipped++;
    return;
  }
  if (sample.hint) row.hints++;
  if (sample.hint || sample.reveal) row.assisted++;
  if (sample.reveal) row.reveals++;
  else {
    row.attempts++;
    if (sample.ok) {
      row.correct++;
      row.wrongStreak = 0;
    } else {
      row.wrong++;
      row.wrongStreak++;
    }
    if (sample.ms != null) {
      row.timed++;
      row.totalMs += sample.ms;
    }
    if (sample.format) {
      const stats = (row.formats[sample.format] ??= { correct: 0, wrong: 0 });
      stats[sample.ok ? 'correct' : 'wrong']++;
    }
  }
  row.recent.push(sample);
  if (row.recent.length > WEAKNESS.recentSize) row.recent.shift();
}

// Earlier vl.att counts only a day's first submission per unit. Reconstruct the dated
// portion from retained events, then incorporate only the uncovered daily counters.
// The two parts of an expression correspond to a single aggregate vl.att entry.
let historicalAnswers;
function priorInsight(id) {
  if (!historicalAnswers) {
    historicalAnswers = new Map();
    for (const { event_name, details, local_day } of Analytics.events()) {
      if (event_name !== 'question_answered' || !details?.item || !local_day) continue;
      if (!historicalAnswers.has(details.item)) historicalAnswers.set(details.item, []);
      historicalAnswers
        .get(details.item)
        .push({ day: local_day, ok: !!details.ok, reveal: !!details.skip });
    }
  }
  const prior = historicalAnswers.get(id) || [];
  const counts = attGet(id[0], id);
  const row = newInsight();
  const days = new Map();
  for (const sample of prior) {
    countInsight(row, sample);
    if (!days.has(sample.day) || id[0] === 'e') {
      days.set(sample.day, days.get(sample.day) !== false && sample.ok);
    }
  }
  for (const ok of days.values()) counts[ok ? 'o' : 'n']--;
  row.correct += Math.max(0, counts.o);
  row.wrong += Math.max(0, counts.n);
  row.attempts = row.correct + row.wrong;
  row.lastDay ||= LS.get(doneKey(id[0], id)) || '';
  return row;
}

function questionInsight(id) {
  const row = readJSON(insightKey(id));
  const stats = row && Array.isArray(row.recent) && row.formats && row.evidence ? row : priorInsight(id);
  stats.due = srsGet(id[0], id)?.due || '';
  const graded = stats.recent.filter((r) => !r.reveal);
  stats.recentAccuracy = graded.length ? graded.filter((r) => r.ok).length / graded.length : null;
  return stats;
}

// Tag a specific omission only when the rest of the answer is identical.
// No attribution to every grammar point that happens to occur in a sentence.
function errorSkill(q, value) {
  const entered = answerKey(value);
  if (!entered || !/[a-z]/.test(entered)) return '';
  const answer = answerKey(q.answers ? q.answers[0].join(' ') : q.answer);
  if (!answer || answer === entered) return '';
  if (answer.split(' ').sort().join(' ') === entered.split(' ').sort().join(' ')) return 'order';
  const strip = (s, re) =>
    s
      .split(' ')
      .filter((word) => !re.test(word))
      .join(' ');
  for (const [name, re] of [
    ['article', /^(a|an|the)$/],
    ['prep', /^(at|to|in|on|from|for|by|over|of|with|into|about|during|before|after|until|within)$/],
  ]) {
    if (strip(answer, re) === strip(entered, re)) return name;
  }
  return '';
}

function recordQuestionInsight(q, feedback, ms, skipKind) {
  const row = questionInsight(q.id);
  const format = q.format || (q.tiles ? 'order' : q.type === 'choice' ? 'contrast' : 'blank');
  const sample = {
    rev: S.q?.[S.qi]?.rev || 0,
    part: S.q?.[S.qi]?.part || 0,
    format,
    day: todayStr(),
    ok: feedback.ok,
    hint: !!S.hint,
    reveal: !!feedback.skipped && skipKind !== 'ticket',
    skipped: skipKind === 'ticket',
    ms: Number.isFinite(ms) ? Math.max(0, ms) : null,
  };
  if (!sample.ok && !feedback.skipped) {
    const skill = errorSkill(q, feedback.val);
    if (skill) row.evidence[skill] = (row.evidence[skill] || 0) + 1;
    if (typeof Mistakes !== 'undefined') Mistakes.record(q, feedback);
  }
  countInsight(row, sample);
  // The schedule itself remains in vl.srs and may change after this submission.
  delete row.due;
  delete row.recentAccuracy;
  LS.set(insightKey(q.id), JSON.stringify(row));
}

// A speech engine cannot by itself tell us that a learner struggled.
// Only deliberate self-ratings influence the weakness score.
function recordSpeechInsight(it, result, ms = null) {
  if (!it?.id || !result || (!result.attempted && result.rating !== 0)) return;
  const key = speechInsightKey(it.id);
  const row = readJSON(key) || { attempts: 0, matched: 0, ratings: [], timed: 0, totalMs: 0 };
  row.lastDay = result.day || todayStr();
  if (result.attempted) {
    row.attempts++;
    if (result.success) row.matched++;
    if (Number.isFinite(ms) && ms >= 0) {
      row.timed++;
      row.totalMs += ms;
    }
  }
  if ([0, 1, 2].includes(result.rating)) {
    row.ratings = row.ratings.concat(result.rating).slice(-WEAKNESS.recentSize);
    row.selfDay = row.lastDay;
    row.mode = result.mode;
    row.due = result.rating === 2 ? '' : result.due || datePlus(row.lastDay, 1);
  } else if (result.success) row.due = '';
  LS.set(key, JSON.stringify(row));
}

function speechEvidence(id) {
  const row = readJSON(speechInsightKey(id));
  const old = readJSON('vl.spk.self.' + id);
  if (
    row &&
    Array.isArray(row.ratings) &&
    (!old || row.selfDay >= old.day || (row.lastDay >= old.day && !row.due && row.matched))
  )
    return row;
  if (!old?.day || ![0, 1, 2].includes(old.score)) return row;
  return { ratings: [old.score], due: old.resolved || old.score === 2 ? '' : datePlus(old.day, 1) };
}

function weaknessFactors(stats, ratings = []) {
  const timed = stats.recent.filter((r) => !r.reveal && r.ms != null);
  const time = timed.reduce(
    (sum, r) => sum + skillUnit(r.ms / (1000 * (WEAKNESS.seconds[r.format] || 15)) - 1),
    0
  );
  const gap = (Date.parse(todayStr()) - Date.parse(stats.due)) / 86400000;
  return {
    recent:
      stats.recentAccuracy == null ? stats.wrong / Math.max(1, stats.attempts) : 1 - stats.recentAccuracy,
    cumulative: skillUnit(stats.wrong / WEAKNESS.fullWrongCount),
    review: Number.isFinite(gap) ? skillUnit(0.75 + gap / 4) : 0,
    assistance: skillUnit(stats.assisted / Math.max(1, stats.attempts + stats.reveals)),
    time: time / Math.max(1, timed.length),
    speaking:
      ratings.reduce((sum, score) => sum + skillUnit(1 - score / 2), 0) / Math.max(1, ratings.length),
  };
}

function weaknessScore(factors, weights = WEAKNESS.weights) {
  let total = 0,
    score = 0;
  for (const [name, value] of Object.entries(factors)) {
    const weight = Math.max(0, Number(weights[name]) || 0);
    total += weight;
    score += weight * skillUnit(value);
  }
  return total ? score / total : 0;
}

function questionSkills(q, stats) {
  const skills = [];
  const label = q.tag || '';
  if (q.pos === '구동사' || /구동사/.test(label)) skills.push('phrasal');
  if (
    q.pos === '전치사' ||
    /전치사|시각 at|^for |^during |^by |^between |^at night|^on foot|^because of/.test(label)
  )
    skills.push('prep');
  if (/현재|미래|과거|시제/.test(label)) skills.push('tense');
  if (/단수|복수|셀 수|불가산|수 일치/.test(label + q.pos)) skills.push('number');
  if (/어순|도치|간접의문문|위치/.test(label)) skills.push('order');
  if (
    / vs |빌리다와|listen과/.test(label) ||
    (q.id[0] === 'v' && qPack('v', q) === 'nuance') ||
    q.type === 'choice'
  )
    skills.push('contrast');
  if (stats?.formats?.contrast) skills.push('contrast');
  if (stats) for (const [name, n] of Object.entries(stats.evidence)) if (n >= 2) skills.push(name);
  // An article-bearing grammar sentence is suitable for article practice. Its other
  // errors do not become article errors in the historical skill classification.
  if (!stats && q.id[0] === 'g' && /\b(a|an|the)\b/i.test(q.model)) skills.push('article');
  if (!skills.length || q.id[0] === 'e')
    skills.push({ v: 'vocabulary', g: 'grammar', e: 'expression' }[q.id[0]]);
  return [...new Set(skills)];
}

// A single snapshot is shared across all pools in a daily build. Sparse observations
// are allowed to contribute to a skill group, never an item-level diagnosis.
function learningInsights() {
  const items = new Map();
  const groups = new Map();
  for (const q of Object.values(BY_ID)) {
    const stats = questionInsight(q.id);
    const count = stats.attempts + stats.reveals;
    if (!count) continue;
    const ratings = (q.speakingIds || []).flatMap((id) => speechEvidence(id)?.ratings || []);
    const factors = weaknessFactors(stats, ratings);
    const score = weaknessScore(factors);
    const skills = questionSkills(q, stats);
    const ready = count >= WEAKNESS.minSamples;
    items.set(q.id, { q, stats, skills, factors, score, ready });
    for (const skill of skills) {
      const group = groups.get(skill) || { skill, count: 0, wrong: 0, assisted: 0, total: 0 };
      group.count += count;
      group.wrong += stats.wrong;
      group.assisted += stats.assisted;
      group.total += count * score;
      groups.set(skill, group);
    }
  }
  const focus = new Map();
  for (const group of groups.values()) {
    if (group.count < WEAKNESS.minSamples) continue;
    if (group.wrong < 2 && group.assisted < 2) continue;
    const score = group.total / group.count;
    if (score >= 0.22) focus.set(group.skill, score);
  }
  return { items, focus };
}

function skillPriority(q, insights) {
  const own = insights.items.get(q.id);
  const skills = own?.skills || questionSkills(q);
  return Math.max(own?.ready ? own.score : 0, ...skills.map((s) => insights.focus.get(s) || 0));
}

// The existing due-date order, yesterday's misses and reserved overdue seats win.
// Strength of evidence breaks ties within the same date and SRS stage only.
function orderForReview(due, insights = learningInsights()) {
  const rank = (item) => {
    const row = insights.items.get(item.id);
    return row?.ready ? row.score : 0;
  };
  return [...due].sort((a, b) => a.due.localeCompare(b.due) || a.stage - b.stage || rank(b) - rank(a));
}

function frequentMistakes(indices = learningInsights()) {
  return [...indices.items.values()]
    .filter(({ stats, ready }) => ready && stats.wrong >= 2 && stats.recentAccuracy !== 1)
    .sort((a, b) => b.score - a.score)
    .map(({ q }) => q);
}

function weakGrammar(indices) {
  return [...indices.items.values()]
    .filter(
      ({ q, stats, skills, ready, score }) =>
        q.id[0] === 'g' &&
        (stats.wrong || stats.assisted) &&
        ((ready && score >= 0.22) || skills.some((s) => s !== 'grammar' && indices.focus.has(s)))
    )
    .sort((a, b) => b.score - a.score)
    .map(({ q }) => q);
}

function startInsightPractice(kind) {
  const index = learningInsights();
  const pool = kind === 'grammar' ? weakGrammar(index) : frequentMistakes(index);
  if (!pool.length) return toast('연습 기록이 더 쌓이면 문제를 골라 드릴게요.');
  const ids = new Set(pool.map((q) => q.id));
  const due = orderForReview(
    srsDueIds().filter((r) => ids.has(r.id)),
    index
  );
  const priority = prioritizeReviews(due, goalV());
  for (const row of due) ids.delete(row.id);
  const other = pool.filter((q) => ids.has(q.id)).map((q) => ({ id: q.id, type: q.id[0], rep: true }));
  startQueue('review', priority.concat(other).slice(0, goalV()), { kind: 'weak' });
}

function focusHTML(queue) {
  const index = learningInsights();
  const selected = queue || srsDueIds();
  if (!selected.length) return '';
  const counts = new Map();
  for (const { id } of selected) {
    const q = BY_ID[id];
    if (!q) continue;
    const skills = index.items.get(id)?.skills || questionSkills(q);
    const skill = skills.find((s) => index.focus.has(s));
    if (skill) counts.set(skill, (counts.get(skill) || 0) + 1);
  }
  const chips = [...counts]
    .sort((a, b) => index.focus.get(b[0]) - index.focus.get(a[0]))
    .slice(0, 2)
    .map(([s, n]) => WEAKNESS.skills[s] + ' ' + n + '문제');
  const due = selected.filter((r) => r.srs).length;
  if (due) chips.push('복습 예정 ' + due + '개');
  if (!chips.length) return '';
  return `<section class="insight-focus"><b>오늘의 집중 학습</b><div>${chips.map((label) => '<span>' + esc(label) + '</span>').join('')}</div></section>`;
}

function weakReviewHTML() {
  const index = learningInsights();
  const details = (n) => (n ? n + '개' : '기록 수집 중');
  return (
    menuRow(
      'refresh',
      '자주 틀리는 문제',
      'startInsightPractice("frequent")',
      details(frequentMistakes(index).length)
    ) +
    menuRow(
      'chart',
      '나의 취약 문법',
      'startInsightPractice("grammar")',
      details(weakGrammar(index).length)
    )
  );
}

function difficultSpeaking() {
  return Object.values(SPEECH_BY_ID)
    .map((item) => ({ item, row: speechEvidence(item.id) }))
    .filter(({ row }) => row?.due)
    .sort((a, b) => a.row.due.localeCompare(b.row.due));
}

function weakSpeechHTML() {
  const items = difficultSpeaking();
  const label = '어려웠던 말하기 표현';
  if (!items.length) return menuRow('mic', label, 'startSpeak()', '일반 연습');
  return `<details class="insight-speaking"><summary class="row-link">${ic('mic', 22)}<span>${label}</span><small>${items.length}개</small>${ic('chev', 18)}</summary>
  ${items.map(({ item, row }) => menuRow('play', item.ko, 'startSpeak("' + item.id + '")', row.due <= todayStr() ? '복습' : '미리 연습')).join('')}</details>`;
}

function insightSummary() {
  const { items, focus } = learningInsights();
  const formats = new Map();
  let hints = 0,
    reveals = 0,
    ms = 0,
    timed = 0;
  for (const { stats } of items.values()) {
    hints += stats.hints;
    reveals += stats.reveals;
    ms += stats.totalMs;
    timed += stats.timed;
    for (const [format, row] of Object.entries(stats.formats)) {
      const counts = formats.get(format) || { correct: 0, wrong: 0 };
      counts.correct += row.correct;
      counts.wrong += row.wrong;
      formats.set(format, counts);
    }
  }
  if (!formats.size && !reveals) return '';
  const rows = [...formats].map(([name, { correct, wrong }]) => {
    const n = correct + wrong;
    return `<li><span>${esc(WEAKNESS.formats[name])}</span><span>${correct} / ${n}</span><b>${Math.round((100 * correct) / n)}%</b></li>`;
  });
  const titles = [...focus]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([name]) => WEAKNESS.skills[name]);
  return `<details class="surface insight-details">
    <summary>문제 형식별 정답률</summary>
    ${rows.length ? '<ul>' + rows.join('') + '</ul>' : ''}
    <p>힌트 ${hints}회 · 정답 공개 ${reveals}회${timed ? ' · 평균 ' + (ms / timed / 1000).toFixed(1) + '초' : ''}</p>
    <p>${titles.length ? '추천 연습 · ' + titles.join(' · ') : '문제를 더 풀면 추천할 유형을 알려 드려요.'}</p>
    <small>형식이 기록된 답변만 집계해요. 정답 공개와 건너뛰기는 정답률에 넣지 않아요.</small>
  </details>`;
}
