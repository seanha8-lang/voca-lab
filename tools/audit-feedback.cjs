/**
 * Compare the bank as loaded and the feedback HTML it actually produces.
 * Run with Node 22+ in a checkout containing all three historical revisions.
 * --current also measures the working tree. No account or network access.
 */
const { execFileSync } = require('node:child_process');
const { createHash } = require('node:crypto');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const vm = require('node:vm');

const root = join(__dirname, '..');
const revisions = ['78a391e', '3e9b26c', 'a47f436'];
if (process.argv.includes('--current')) revisions.push('working-tree');

function load(rev) {
  function read(file) {
    if (rev === 'working-tree') return readFileSync(join(root, file), 'utf8');
    return execFileSync('git', ['show', rev + ':' + file], { cwd: root, encoding: 'utf8', maxBuffer: 8e6 });
  }
  const localStorage = { getItem: () => null, setItem() {}, removeItem() {}, length: 0 };
  const app = vm.createContext({ crypto, console, window: {}, isSecureContext: false, localStorage });
  for (const [, file] of read('index.html').matchAll(/<script src="([^"]+)"/g))
    vm.runInContext(read(file), app, { filename: file });
  return app;
}

const present = (value) => value !== null && value !== undefined &&
  (typeof value === 'object' ? Object.keys(value).length > 0 : String(value).trim().length > 0);
const count = (rows, fields) => Object.fromEntries(fields.map((key) =>
  [key, rows.filter((row) => present(row[key])).length]
));
const digest = (obj) => createHash('sha256').update(JSON.stringify(obj)).digest('hex');

function inventory({ VOCAB, GRAMMAR, EXPR, TIPS, DICT, LEMMA, qWord, clipOf }) {
  const comparisons = VOCAB.flatMap((v) => v.cmp);
  // Exclude only appended review variants and internal memoized lookups.
  function original(bank) {
    return digest(bank.map(({ reviews, _vlist, _vbase, ...row }) => row));
  }
  return {
    vocab: count(VOCAB, [
      'id', 'ko', 'en', 'answer', 'target', 'expression', 'pos', 'ipa', 'mean', 'ex', 'exKo',
      'alt', 'altKo', 'src', 'altSit', 'nuance', 'explain', 'cmp', 'mistakes', 'alternatives', 'review',
    ]),
    comparisonRows: comparisons.length,
    otherComparisonRows: comparisons.filter((row) => !row.ok).length,
    itemsWithOtherComparisons: VOCAB.filter((q) => q.cmp.some((c) => !c.ok)).length,
    vocabularyTips: VOCAB.filter((q) => TIPS[q.id]).length,
    vocabularyAudioMappings: VOCAB.filter((q) => clipOf(qWord(q))).length,
    grammar: count(GRAMMAR, ['id', 'ko', 'tag', 'model', 'explain', 'dict', 'tip', 'wrong', 'mistakes', 'alternatives']),
    grammarNotes: count(GRAMMAR.map((q) => q.dict), ['title', 'points']),
    pointCount: GRAMMAR.flatMap((q) => q.dict.points).length,
    expressions: count(EXPR, ['id', 'sit', 'title', 'expr', 'ko', 'ipa', 'keys', 'nuance', 'tip', 'ex', 'exKo', 'qs']),
    expressionKeys: EXPR.flatMap((q) => q.keys).length,
    expressionQuestions: EXPR.flatMap((q) => q.qs).length,
    dictionary: count(Object.values(DICT), ['h', 'i', 'p', 'k', 'd']),
    lemmas: Object.keys(LEMMA).length,
    originalBankSha256: {
      vocabulary: original(VOCAB), grammar: original(GRAMMAR), expressions: original(EXPR),
      tips: digest(TIPS), dictionary: digest(DICT), lemmas: digest(LEMMA),
    },
  };
}

// We search text nodes, including expanded details, not data-* or aria-label attributes.
// Record presence only, not whether the same words were repeated or visually prominent.
function text(html) {
  return String(html).replace(/<[^>]+>/g, '').replaceAll('&quot;', '"').replaceAll('&#39;', "'")
    .replaceAll('&lt;', '<').replaceAll('&gt;', '>').replaceAll('&amp;', '&').replace(/\s+/g, ' ').trim();
}
function referenceFields(app, base) {
  switch (base.id[0]) {
    case 'v': return {
      tip: app.tipOf(base),
      examplePair: [base.ex, base.exKo],
      alternatePair: [base.alt, base.altKo],
      pos: base.pos,
      ipa: base.ipa,
      meaning: base.mean,
      targetNote: base.cmp.find((c) => c.ok).d,
      otherNotes: base.cmp.filter((c) => !c.ok).map((c) => c.d),
    };
    case 'g': return {
      tip: base.tip,
      structure: base.dict.title,
      explanation: base.explain,
      allPoints: base.dict.points,
    };
    case 'e': return {
      tip: base.tip,
      examplePair: [base.ex, base.exKo],
      nuance: base.nuance,
      keys: base.keys.flatMap(({ w, m }) => [w, m]),
    };
  }
}

function render(app, cases, ok, current) {
  const counts = { items: cases.length, details: 0, matches: {}, available: {} };
  const { S } = app;
  for (const { base, rev = 0, part = 0 } of cases) {
    const type = base.id[0];
    const review = rev > 0;
    const item = { type, id: base.id, part, rep: review, srs: review, rev };
    // V2.3 treats a queue without a format as an older learner's saved session.
    if (app.choosePracticeFormat) item.format = app.choosePracticeFormat(base, item, {});
    Object.assign(S, { mode: type, qi: 0, q: [item], screen: 'vocab', kind: review ? 'review' : 'daily' });
    const q = app.curQ();
    const val = ok ? (q.tiles ? q.answers[0].join(' ') : q.answer) : 'unrelated input';
    const fb = { ok, val };
    S.screen = q.tiles ? 'gram' : 'vocab';
    S.fb = q.tiles ? null : fb;
    S.gramFb = q.tiles ? fb : null;
    const html = app.feedbackPanel(q);
    if (html.includes('<details')) counts.details++;
    const panel = text(html);
    for (const [key, value] of Object.entries(referenceFields(app, base))) {
      const parts = [].concat(value).filter(present);
      counts.matches[key] ??= 0;
      if (!parts.length) continue;
      counts.available[key] = (counts.available[key] || 0) + 1;
      if (parts.every((part) => panel.includes(text(part)))) counts.matches[key]++;
      else if (current) {
        counts.missing ??= {};
        (counts.missing[key] ??= []).push({ id: base.id, rev, part });
      }
    }
  }
  return counts;
}

const result = {};
for (const rev of revisions) {
  const app = load(rev);
  const report = { inventory: inventory(app), feedbackPanel: {} };
  // Character art is decorative, outside the textual review material.
  app.mascotSVG = () => '';
  for (const [name, bank] of Object.entries({ vocabulary: app.VOCAB, grammar: app.GRAMMAR, expressions: app.EXPR })) {
    const current = rev === 'working-tree';
    const cases = {
      original: bank.map((base) => ({ base })),
      firstReview: bank.map((base) => ({ base, rev: 1 })),
    };
    if (name === 'expressions') cases.secondPart = bank.map((base) => ({ base, part: 1 }));
    if (current) {
      cases.laterReviews = bank.flatMap((base) =>
        app.reviewVariants(base).slice(1).map((_, index) => ({ base, rev: index + 2 }))
      );
    }
    report.feedbackPanel[name] = Object.fromEntries(Object.entries(cases).map(([key, rows]) => [
      key, { correct: render(app, rows, true, current), incorrect: render(app, rows, false, current) },
    ]));
  }
  result[rev] = report;
}
console.log(JSON.stringify(result, null, 2));
if (result['working-tree']) {
  const groups = Object.values(result['working-tree'].feedbackPanel);
  const panels = groups.flatMap((group) => Object.values(group).flatMap((pair) => Object.values(pair)));
  if (panels.some((panel) => panel.missing)) {
    console.error('Reference content missing from feedback panels. Check the missing entries in the JSON report.');
    process.exitCode = 1;
  }
}
