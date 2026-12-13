// Offline structural checks follow the real HTML script order. They complement
// the editorial review; they do not decide whether translations are natural.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { parseArgs } = require('node:util');
const { values } = parseArgs({
  options: {
    partial: { type: 'boolean' },
    baseline: { type: 'string' },
    'audio-list': { type: 'string' },
  },
});
const root = path.resolve(__dirname, '..');
const errors = [];
const check = (ok, id, why) => {
  if (!ok) errors.push(id + ' · ' + why);
};
const present = (text) => typeof text === 'string' && text.trim() && !/\b(?:undefined|NaN)\b/.test(text);
const array = (v) => Array.isArray(v) && v.length;
const read = (dir, name) => fs.readFileSync(path.join(dir, name), 'utf8');
const validFile = (file) =>
  fs.statSync(file, { throwIfNoEntry: false })?.isFile() && fs.statSync(file).size > 0;
function load(dir) {
  const html = read(dir, 'index.html');
  const scripts = [...html.matchAll(/<script[^>]*\bsrc=["']([^"']+)["']/g)].map((m) => m[1]);
  const app = vm.createContext({ crypto, console });
  // V2.2 publishes two optional coverage summaries on window.
  if (dir !== root) Object.assign(app, {window:{},isSecureContext:false});
  for (const file of scripts) vm.runInContext(read(dir, file), app, { filename: file });
  Object.assign(app, vm.runInContext('({BY_ID, SPEECH_BY_ID, SPEECH_TOPICS, LEARNING})', app));
  return app;
}
const app = load(root);
const { VOCAB, GRAMMAR, EXPR, SPEAK, BY_ID, SPEECH_BY_ID, SPEECH_TOPICS, answerKey } = app;
const seen = new Map();
function unique(group, id, text) {
  if (!present(text)) return;
  const key = group + '|' + answerKey(text);
  check(!seen.has(key), id, group + ' 중복 ' + seen.get(key));
  seen.set(key, id);
}
function required(q, id, fields) {
  for (const field of fields) check(present(q[field]), id, field + ' 누락');
}
function validateResources() {
  const worker = vm.createContext({
    self: { registration: { scope: 'https://localhost/voca-lab/' }, addEventListener() {} },
    URL,
  });
  vm.runInContext(read(root, 'sw.js'), worker, { filename: 'sw.js' });
  const assets = vm.runInContext('assets', worker);
  for (const name of assets) {
    check(validFile(path.join(root, name)), name, '서비스 워커 파일 누락');
    check(!/^(?:audio|clips)\//.test(name), name, '초기 캐시에 오디오 포함');
  }
  const html = read(root, 'index.html');
  for (const [, name] of html.matchAll(/<(?:script|link)[^>]*(?:src|href)=["']([^"']+)["']/g)) {
    check(!/^([a-z]+:|\/|\.\.)/.test(name), name, '앱 외부 경로');
    check(assets.includes(name), name, '오프라인 목록에 없음');
  }
  check(Object.keys(app.AUDIO_MAP).length >= 2061, 'AUDIO_MAP', '기존 음원 매핑 감소');
  for (const [key, src] of Object.entries(app.AUDIO_MAP)) {
    check(
      /^(?:audio|clips)\/(?:speech\/)?[\w.-]+\.mp3$/.test(src) && validFile(path.join(root, src)),
      key,
      '음원 파일 없음 ' + src
    );
    check(app.clipOf(key) === src, key, '다른 음원으로 연결됨');
  }
}

const sections = [
  ['v', VOCAB, 155, 300],
  ['g', GRAMMAR, 100, 250],
  ['e', EXPR, 14, 120],
  ['s', SPEAK, 36, 100],
];
function validateIds() {
  const ids = new Set();
  for (const [prefix, rows, original, target] of sections) {
    const min = values.partial ? original : target;
    const format = (n) => prefix + String(n).padStart(prefix === 's' ? 2 : 1, '0');
    check(rows.length >= min, prefix, '최소 ' + min + '개가 필요함');
    const published = new Set(rows.map((row) => row.id));
    for (let n = 1; n <= min; n++) check(published.has(format(n)), format(n), '문항 누락');
    for (const row of rows) {
      const n = Number(row.id?.slice(1));
      check(Number.isInteger(n) && n > 0 && row.id === format(n), row.id, 'ID 형식 오류');
      check(!ids.has(row.id), row.id, 'ID 중복');
      ids.add(row.id);
      if (prefix === 's') {
        check(!row.sourceId && SPEECH_BY_ID[row.id] === row, row.id, '독립 말하기에 변형 문항 포함');
      } else {
        check(app.findQ(prefix, row.id) === row, row.id, '학습 은행과 ID 불일치');
      }
    }
  }
  for (const tags of [app.LEARNING.purposes, app.LEARNING.topics]) {
    for (const id of Object.values(tags).flat()) {
      if (/^[vge]\d+$/.test(id)) check(!!BY_ID[id], id, '추천 설정에 삭제된 문항');
    }
  }
}

function validateGrading(q, id) {
  const forms = q.answers ? q.answers.map((tokens) => tokens.join(' ')) : [q.answer];
  const options = new Set();
  function verify(text, kind) {
    check(
      present(text) && answerKey(text) && app.classifyAnswer(q, text).kind === kind,
      id,
      kind + ' 충돌 ' + text
    );
    check(!options.has(answerKey(text)), id, '정규화 중복 ' + text);
    options.add(answerKey(text));
  }
  for (const model of [...forms, ...(q.acceptedAnswers || [])]) verify(model, 'correct');
  for (const [items, kind] of [
    [q.alternatives, 'alternative'],
    [q.mistakes, 'mistake'],
  ]) {
    for (const [text, reason] of Object.entries(items || {})) {
      verify(text, kind);
      check(present(reason), id, text + ' 안내 누락');
    }
  }
  for (const contrast of q.cmp || []) {
    required(contrast, id, ['w', 'd']);
    if (!contrast.ok)
      check(app.classifyAnswer(q, contrast.w).kind === 'mistake', id, '오답 비교 충돌 ' + contrast.w);
  }
}
function validateBlank(q, id) {
  required(q, id, ['ko', 'en', 'answer', 'mean']);
  if (q.hl) check(q.ko.includes(q.hl), id, '강조된 한국어가 문장에 없음');
  if (q.type === 'choice') {
    const markers = [...q.en.matchAll(/\{@([^}]+)\}/g)];
    check(
      markers.length === 1 && markers[0][1] === q.target && !q.en.includes('{}'),
      id,
      '객관식 표시와 목표 불일치'
    );
    check(array(q.options) && q.options.length >= 2, id, '객관식 선택지 부족');
    const options = q.options || [];
    check(
      options.every(present) && new Set(options.map(answerKey)).size === options.length,
      id,
      '객관식 선택지 중복 또는 빈 값'
    );
    check(
      options.filter((option) => app.answerMatches(q, option)).length === 1,
      id,
      '객관식 정답 개수 오류'
    );
  } else {
    check(
      (q.en.match(/\{\}/g) || []).length === 1 && !/[{}]/.test(q.en.replace('{}', '')),
      id,
      '빈칸은 정확히 하나여야 함'
    );
  }
  validateGrading(q, id);
}
function validateTiles(q, id) {
  required(q, id, ['ko', 'model']);
  check(array(q.tiles) && q.tiles.every(present), id, '타일 누락');
  check(array(q.answers), id, '조립 정답 누락');
  check(!q.acceptedAnswers?.length, id, '조립형 허용 답은 answers에 타일 단위로 등록해야 함');
  for (const answer of q.answers) {
    check(array(answer) && answer.every(present), id, '정답 조각 누락');
    const pool = q.tiles.map(answerKey);
    for (const token of answer) {
      const at = pool.indexOf(answerKey(token));
      if (at < 0) check(false, id, '정답에 필요한 타일 수 부족 ' + token);
      else pool.splice(at, 1);
    }
  }
  for (const sentence of q.model.split(' / ')) {
    check(app.answerMatches(q, sentence), id, '모범 문장과 정답 불일치 ' + sentence);
  }
  validateGrading(q, id);
}
function validateLinks(q, model, review) {
  const ids = q.speakingIds || [];
  check(array(ids) && ids.length === new Set(ids).size, q.id, '말하기 연결 누락 또는 중복');
  for (const id of ids) check(!!SPEECH_BY_ID[id], q.id, '끊긴 말하기 연결 ' + id);
  const linked = ids.map((id) => SPEECH_BY_ID[id]).filter((s) => s?.sourceId === q.id);
  check(linked.length > 0, q.id, '학습 항목에 대응하는 연결 연습 누락');
  for (const s of linked) {
    check(answerKey(s.native) !== answerKey(model), q.id, '학습 문장과 말하기가 같음');
    if (review) check(answerKey(s.native) !== answerKey(review), q.id, '복습과 말하기가 같음');
  }
}
function validateLessons() {
  let reviews = 0;
  for (const type of ['v', 'g']) {
    for (const q of type === 'v' ? VOCAB : GRAMMAR) {
      check(parseInt(q.level, 10) > 0, q.id, '레벨 누락');
      const pack = app.qPack(type, q);
      check(
        app.PACKS[type].some(([key]) => key === pack),
        q.id,
        '주제 팩 누락 ' + pack
      );
      check((type === 'v' ? app.VPACK : app.GPACK)[q.id] || q.pack, q.id, '기본 팩으로만 연결됨');
    }
  }
  for (const q of VOCAB) {
    required(q, q.id, ['ipa', 'pos', 'src', 'ex', 'exKo', 'alt', 'altKo']);
    check(present(app.tipOf(q)), q.id, '팁 누락');
    validateBlank(q, q.id);
    const model = app.modelSentence(q);
    unique('어휘 본문', q.id, model);
    unique('어휘 정답', q.id, q.answer);
    let review;
    if (q.review) {
      reviews++;
      const variant = { ...q, ...q.review };
      check(variant.id === q.id, q.id, '복습 ID 바뀜');
      validateBlank(variant, q.id + '.review');
      review = app.modelSentence(variant);
      check(answerKey(model) !== answerKey(review), q.id, '원문과 같은 복습 문장');
      check(q.ko !== variant.ko, q.id, '원문과 같은 복습 상황');
      unique('어휘 본문', q.id + '.review', review);
    } else if (!values.partial) check(false, q.id, '상황별 복습 문장 누락');
    validateLinks(q, model, review);
  }
  for (const q of GRAMMAR) {
    required(q, q.id, ['tag', 'explain', 'tip']);
    check(array(q.dict?.points) && q.dict.points.every(present), q.id, '보충 설명 누락');
    validateTiles(q, q.id);
    unique('문법 모범 답안', q.id, q.model.split(' / ')[0]);
  }
  const days = new Set();
  for (const q of EXPR) {
    required(q, q.id, ['title', 'ko', 'expr', 'ex', 'exKo', 'nuance', 'tip', 'sit']);
    check(
      Number.isInteger(q.day) && q.day >= 1 && q.day <= EXPR.length && !days.has(q.day),
      q.id,
      '표현 학습일 범위 오류 또는 중복'
    );
    days.add(q.day);
    unique('실전 표현', q.id, q.expr);
    check(array(q.keys) && q.keys.every((k) => present(k.w) && present(k.m)), q.id, '핵심 표현 누락');
    check(
      q.qs?.length === 2 && q.qs[0].kind === 'blank' && q.qs[1].kind === 'order',
      q.id,
      '표현 퀴즈 구조 불일치'
    );
    validateBlank(q.qs[0], q.id + '.blank');
    validateTiles(q.qs[1], q.id + '.order');
    validateLinks(q, q.expr);
  }
  return reviews;
}

function validateSpeech() {
  const groups = new Set();
  for (const [name, topic] of Object.entries(SPEECH_TOPICS)) {
    check(array(topic.ids), name, '말하기 주제의 문항 누락');
    for (const n of topic.ids) {
      const id = 's' + String(n).padStart(2, '0');
      check(SPEECH_BY_ID[id]?.topic === name && !groups.has(id), id, '주제 연결 오류 또는 중복');
      groups.add(id);
    }
  }
  for (const s of SPEAK) {
    check(groups.has(s.id) && Number(s.level) > 0, s.id, '말하기 주제 또는 수준 누락');
  }
  for (const [id, s] of Object.entries(SPEECH_BY_ID)) {
    required(s, id, ['ko', 'sit', 'native', 'nuance']);
    check(s.id === id, id, '말하기 색인 불일치');
    unique('말하기 모범 답안', id, s.native);
    check(array(s.accepted) && array(s.alts), id, '목표 답안·자연스러운 대안 누락');
    check(app.audioSrcOf(s.native)?.startsWith('clips/speech/'), id, '모범 음원 경로 누락');
    check(
      array(s.keys) && s.keys.every((pair) => present(pair[0]) && present(pair[1])),
      id,
      '말하기 핵심 표현 누락'
    );
    if (s.sourceId) check(BY_ID[s.sourceId]?.speakingIds.includes(id), id, '연결된 학습 ID 없음');
    else check(groups.has(id), id, '출처 불명의 변형 말하기');
    check(!s.lit, id, '직역과 대안 분류 필요');
    const targets = [s.native, ...(s.accepted || []), ...(s.recognitionForms || [])];
    for (const line of targets)
      check(app.spkGrade(line, s).kind === 'target', id, '목표 표현 오류 ' + line);
    for (const alt of s.alts || [])
      check(app.spkGrade(alt, s).kind === 'alternative', id, '목표와 자연스러운 대안 충돌 ' + alt);
    if (s.caution) check(app.spkGrade(s.caution, s).kind === 'caution', id, '주의할 표현이 허용됨');
  }
}

// Collect phrases the app can play in full, including accepted answers.
// Stable slots let us distinguish a changed script from a new recording.
function audioSlots(source) {
  const slots = new Map();
  function add(id, role, text) {
    if (present(text)) slots.set(id + '/' + role, { id, role, text, clip: source.clipOf(text) });
  }
  function question(id, label, q) {
    if (q.tiles) {
      q.model.split(' / ').forEach((model, i) => add(id, label + ' 조립 ' + (i + 1), model));
      return;
    }
    add(id, label + ' 문장', source.modelSentence(q));
    add(id, label + ' 표현', source.qWord(q));
    if (q.type === 'choice') return;
    (q.acceptedAnswers || []).forEach((form, i) => {
      add(id, label + ' 허용 문장 ' + (i + 1), q.en.replace('{}', form));
      add(id, label + ' 허용 표현 ' + (i + 1), form);
    });
  }
  for (const q of source.VOCAB) {
    question(q.id, '어휘', q);
    add(q.id, '예문', q.ex);
    if (q.review) question(q.id, '복습', { ...q, ...q.review });
  }
  for (const q of source.GRAMMAR) question(q.id, '문법', q);
  for (const q of source.EXPR) {
    add(q.id, '실전 표현', q.expr);
    add(q.id, '예문', q.ex);
    for (const part of q.qs) question(q.id, '표현 연습', part);
  }
  for (const s of Object.values(source.SPEECH_BY_ID)) add(s.id, '7초 말하기', s.native);
  return slots;
}

function validateAudio() {
  const baseline = values.baseline ? load(path.resolve(values.baseline)) : null;
  const previous = baseline ? audioSlots(baseline) : new Map();
  if (baseline) {
    const prior = vm.runInContext('PREVIOUS_MODEL_TRACKS', app);
    for (const [key, src] of Object.entries(baseline.AUDIO_MAP)) {
      check(app.AUDIO_MAP[key] === src || (prior[key] === src && validFile(path.join(root, src))), key,
        '기존 음원 또는 매핑 손실');
    }
    for (const entry of Object.values(baseline.SPEECH_BY_ID)) {
      check(!!SPEECH_BY_ID[entry.id], entry.id, '기존 말하기 ID 삭제');
    }
  }
  const keyOf = (text) =>
    app
      .vlKey(text)
      .replace(/(\S) , /g, '$1, ')
      .replace(/[.!?,;:…]+$/, '')
      .trimEnd();
  const scripts = new Map(Object.entries(app.AUDIO_MAP).map(([script, src]) => [src, keyOf(script)]));
  const current = audioSlots(app);
  const queue = [];
  for (const [slot, { id, role, text, clip }] of current) {
    check(!/[{}]/.test(text), id, '음성에 빈칸 남음 ' + text);
    if (clip) {
      check(scripts.get(clip) === keyOf(text), id, '재생할 녹음과 대사 불일치 ' + text + ' / ' + clip);
      continue;
    }
    const old = previous.get(slot);
    const status = !baseline ? '미녹음' : old?.clip ? '재녹음 후보' : old ? '기존 미녹음' : '신규';
    queue.push([status, id, role, text, old?.text || '', old?.clip || '']);
  }
  const missing = new Set(queue.map((row) => keyOf(row[3])));
  console.log(
    'audioSlots=' + current.size,
    'fallback=' + queue.length,
    'distinctFallback=' + missing.size,
    'rerecord=' + queue.filter((row) => row[5]).length
  );
  const file = values['audio-list'];
  if (!file || errors.length) return;
  if (!file.endsWith('.csv')) throw new Error('--audio-list requires a .csv path');
  queue.sort((a, b) => Number(!!b[5]) - Number(!!a[5]));
  queue.unshift(['구분', 'ID', '위치', '현재 대사', '기존 대사', '기존 녹음']);
  const csv = queue.map((row) => row.map((cell) => '"' + cell.replaceAll('"', '""') + '"').join(','));
  fs.writeFileSync(file, '\uFEFF' + csv.join('\r\n') + '\r\n');
}

validateResources();
validateIds();
const reviews = validateLessons();
validateSpeech();
validateAudio();
console.log(
  'independent',
  sections.map(([key, rows]) => key + '=' + rows.length).join(' '),
  'reviews=' + reviews,
  'linkedSpeech=' + (Object.keys(SPEECH_BY_ID).length - SPEAK.length),
  'clips=' + Object.keys(app.AUDIO_MAP).length
);
if (errors.length) {
  console.error(errors.join('\n'));
  console.error('FAIL', errors.length);
  process.exitCode = 1;
} else console.log(values.partial ? 'PARTIAL CHECK ONLY · counts and missing reviews not gated' : 'PASS');
