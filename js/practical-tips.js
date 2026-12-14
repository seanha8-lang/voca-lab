// 실전 팁을 데이터에서 조립한다. 원어민이 실제로 쓰는 장면, 자주 같이 쓰는
// 표현(연어), 한국인이 흔히 하는 실수를 문항마다 최대 네 줄로 만든다.
// PRACTICAL_TIPS(data/practical-tips.js)에 손으로 쓴 줄이 있으면 그것을 먼저 쓴다.

function practicalEntry(id) {
  return (typeof PRACTICAL_TIPS !== 'undefined' && id && PRACTICAL_TIPS[id]) || {};
}

// "[어휘 출처] Sex and the City"처럼 붙은 출처 표시를 떼고 읽기 좋은 문장으로 바꾼다.
function practicalSource(src) {
  const value = String(src || '').replace(/^\[[^\]]*\]\s*/, '').trim();
  if (!value) return '';
  if (/[a-z]/i.test(value)) return `${value} 같은 작품에서 실제로 쓰인 표현이에요.`;
  return `${value} 상황에서 자주 쓰는 말이에요.`;
}

function practicalStem(word) {
  return wordFamily(word).base;
}

// 문항의 예문들에서 목표 표현과 함께 쓰인 덩어리를 그대로 뽑는다.
// 새로 지어내지 않고 이미 검수된 예문 안의 결합만 보여 준다.
const TIP_EDGE = new Set(['after', 'before', 'when', 'if', 'because', 'than', 'then', 'while', 'until', 'since',
  'during', 'all', 'any', 'some', 'very', 'about']);
const TIP_STOP = new Set(['a', 'an', 'the', 'of', 'to', 'in', 'on', 'at', 'for', 'with', 'and', 'or', 'but',
  'my', 'your', 'his', 'her', 'their', 'our', 'this', 'that', 'these', 'those', 'is', 'are', 'was', 'were',
  'be', 'been', 'am', 'do', 'does', 'did', 'have', 'has', 'had', 'will', 'would', 'can', 'could', 'should',
  'may', 'might', 'must', 'i', 'you', 'he', 'she', 'it', 'we', 'they', 'me', 'him', 'them', 'us', 'not',
  'so', 'if', 'as', 'by', 'from', 'just', 'very', 'really', 'please', 'there']);

function practicalCollocations(words, sentences, limit = 3) {
  const phrases = words.map((word) => diagnosisKey(word)).filter(Boolean);
  if (!phrases.length) return [];
  const out = [];
  const seen = new Set();
  const windows = [[1, 1], [2, 1], [1, 2], [2, 2], [3, 1], [1, 3]];
  for (const raw of sentences) {
    const text = String(raw || '').replace(/[.?!,;:]+/g, ' ').replace(/\s+/g, ' ').trim();
    if (!text) continue;
    const tokens = text.split(' ');
    const lower = tokens.map((token) => diagnosisKey(token));
    const content = (index) => index >= 0 && index < lower.length && lower[index] && !TIP_STOP.has(lower[index]);
    for (const phrase of phrases) {
      const parts = phrase.split(' ');
      for (let i = 0; i + parts.length <= tokens.length; i++) {
        if (!parts.every((part, k) => lower[i + k] === part)) continue;
        for (const [before, after] of windows) {
          let start = Math.max(0, i - before);
          let end = Math.min(tokens.length - 1, i + parts.length - 1 + after);
          while (start < i && (!content(start) || TIP_EDGE.has(lower[start]))) start++;
          while (end > i + parts.length - 1 && (!content(end) || TIP_EDGE.has(lower[end]))) end--;
          const chunk = tokens.slice(start, end + 1).join(' ').replace(/^[^A-Za-z']+|[^A-Za-z'.]+$/g, '');
          const size = chunk.split(' ').length;
          if (!chunk || size < 2 || size > 4) continue;
          const key = chunk.toLowerCase();
          if (seen.has(key)) break;
          seen.add(key);
          out.push(chunk);
          break;
        }
        if (out.length >= limit) return out;
      }
    }
  }
  return out;
}

function practicalScene(q, base) {
  const entry = practicalEntry(q.id) || practicalEntry(base?.id);
  if (entry.say) return entry.say;
  // 작품·매체에서 온 출처만 원어민 사용 장면으로 쓴다. 한국어 상황은
  // 이미 '이럴 때' 줄에 나오므로 같은 말을 두 번 보여 주지 않는다.
  const src = String(base?.src || q.src || '');
  return /[a-z]/i.test(src.replace(/^\[[^\]]*\]\s*/, '')) ? practicalSource(src) : '';
}

function practicalPitfall(base, q) {
  const entry = practicalEntry(base?.id) || practicalEntry(q.id);
  if (entry.kr) return entry.kr;
  const mistakes = base?.mistakes || q?.mistakes;
  if (mistakes) {
    const [form, reason] = Object.entries(mistakes)[0] || [];
    if (form && reason) return `‘${form}’처럼 쓰면 어색해요. ${reason}`;
  }
  const wrong = base?.wrong;
  if (wrong) return `‘${wrong}’처럼 쓰기 쉬워요. 모범 문장의 형태와 견줘 보세요.`;
  return '';
}

// 어휘: 언제 쓰는 말인지, 원어민 장면, 같이 쓰는 말, 한국인이 흔히 하는 실수.
function vocabularyTips(q, base) {
  const rows = [];
  const words = [q.answer, q.target, base?.answer, base?.target, q.expression].filter(Boolean);
  const unique = [...new Set(words.map((word) => String(word).trim()).filter(Boolean))];
  const entry = practicalEntry(base?.id) || practicalEntry(q.id);

  const situation = [q.situation, base?.altSit].find((value) => value && /[가-힣]/.test(value) && value !== q.ko);
  // 지금 문장의 상황은 화면 위에 이미 나오므로, 다른 예문의 상황을 '다른 상황'으로 보여 준다.
  if (situation) {
    const same = String(q.situation || '').trim() === String(situation).trim();
    rows.push({ label: same ? '이럴 때' : '다른 상황', text: situation });
  }

  const scene = practicalScene(q, base);
  if (scene) rows.push({ label: '원어민은', text: scene });

  const sentences = [
    q.ex, q.alt, base?.ex, base?.alt, base?.review?.en,
    ...(base?.reviews || []).map((row) => row.en),
    ...(base?.qs || []).map((row) => row.en).filter((en) => en && !en.includes('{}')),
  ];
  const found = entry.col ? [entry.col] : practicalCollocations(unique, sentences);
  if (found.length) rows.push({ label: '같이 쓰는 말', text: found.join(' · ') });

  const pitfall = practicalPitfall(base, q);
  if (pitfall) rows.push({ label: '조심', text: pitfall });
  return rows;
}

// 문법: 원어민이 실제로 주고받는 문장과 자주 틀리는 형태.
function grammarTips(q, base) {
  const rows = [];
  const entry = practicalEntry(base?.id) || practicalEntry(q.id);
  if (entry.live) rows.push({ label: '실전 대화', text: entry.live });
  const note = typeof GRAMMAR_NOTES !== 'undefined' ? GRAMMAR_NOTES[base?.id || q.id] : null;
  const wrong = base?.wrong || note?.wrong;
  const pitfall = practicalPitfall(base, q) || (wrong ? `‘${wrong}’처럼 쓰기 쉬워요.` : '');
  if (pitfall) rows.push({ label: '자주 틀려요', text: pitfall });
  const points = base?.dict?.points || [];
  const spoken = points.find((point) => /회화|일상|실제|자주|보통|대화/.test(String(point).replace(/<[^>]*>/g, '')));
  if (spoken) rows.push({ label: '말할 때', text: String(spoken).replace(/<[^>]*>/g, '') });
  if (entry.kr) rows.push({ label: '한국인은', text: entry.kr });
  return rows;
}

// 실전 표현: 어떤 순간에 쓰는 말인지와 원어민이 덧붙이는 말.
function expressionTips(q, base) {
  const rows = [];
  const entry = practicalEntry(base?.id) || practicalEntry(q.id);
  const sit = [q.situation, base?.sit].find((value) => value && /[가-힣]/.test(value));
  if (sit) rows.push({ label: '이럴 때', text: sit });
  if (entry.say) rows.push({ label: '원어민은', text: entry.say });
  if (entry.col) rows.push({ label: '같이 쓰는 말', text: entry.col });
  const pitfall = practicalPitfall(base, q);
  if (pitfall) rows.push({ label: '조심', text: pitfall });
  return rows;
}

function practicalTips(q, base) {
  const type = q.id[0];
  if (type === 'g') return grammarTips(q, base);
  if (type === 'e') return expressionTips(q, base);
  return vocabularyTips(q, base);
}
