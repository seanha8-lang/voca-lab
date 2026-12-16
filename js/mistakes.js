/* ---------------- 한국인 실수 유형 ----------------
   틀린 답을 모범 답과 낱말 단위로 견줘, 한국어 습관에서 오는 실수 유형을 찾습니다.
   확실한 경우에만 유형을 붙이고, 판단이 어려우면 아무 유형도 붙이지 않습니다.
   기록: vl.mistakes = { counts: { 유형: 횟수 }, recent: [{ type, day, mine, model }] } */
const MISTAKE_TYPES = {
  order: {
    label: '어순',
    tip: '한국어는 동사가 문장 끝에 오고 꾸미는 말이 앞에 와서 영어 어순이 헷갈리기 쉬워요. 영어는 주어 바로 뒤에 동사가 오고, 시간·장소 표현은 보통 문장 끝에 둬요.',
  },
  article: {
    label: '관사',
    tip: '한국어에는 a/an/the가 없어서 빠뜨리거나 바꿔 쓰기 쉬워요. 셀 수 있는 명사 하나에는 a/an, 서로 아는 대상에는 the를 붙여요.',
  },
  prep: {
    label: '전치사',
    tip: '한국어 조사(-에, -에서, -으로)와 영어 전치사는 1:1로 맞지 않아요. 전치사는 뒤에 오는 말과 한 덩어리로 외우세요.',
  },
  subject: {
    label: '주어 생략',
    tip: '한국어는 주어를 자주 빼지만 영어 문장에는 주어가 꼭 있어야 해요. 날씨·시간·거리처럼 주어가 없어 보일 때는 it을 써요.',
  },
  plural: {
    label: '단수·복수',
    tip: '한국어는 복수를 잘 표시하지 않아서 -s를 빠뜨리기 쉬워요. 셀 수 있는 명사가 둘 이상이면 끝에 -s를 붙여요.',
  },
  tense: {
    label: '시제·동사 형태',
    tip: '한국어는 "-었-" 하나로 과거를 말하지만 영어는 시제에 따라 동사 모양과 have·be 같은 조동사가 달라져요. 언제 일어난 일인지 먼저 확인하세요.',
  },
  spelling: {
    label: '철자',
    tip: '뜻은 맞게 골랐는데 철자가 조금 달라요. 소리 내어 읽으면서 한 번 더 써 보세요.',
  },
};

const Mistakes = (() => {
  const key = 'vl.mistakes';
  const ARTICLE = /^(a|an|the)$/;
  const PREP = /^(at|to|in|on|from|for|by|over|of|with|into|about|during|before|after|until|within|onto|through|under|since|across|toward|towards|around|off|out|up|down)$/;
  const SUBJECT = /^(i|you|he|she|it|we|they|there|this|that)$/;
  const AUX = /^(have|has|had|will|would|was|were|is|am|are|did|do|does|been|be|being|'s|'re|'m|'ve|'d|'ll)$/;
  const IRREGULAR = [
    'go went gone', 'come came', 'see saw seen', 'take took taken', 'give gave given', 'get got gotten',
    'make made', 'say said', 'know knew known', 'think thought', 'buy bought', 'bring brought',
    'tell told', 'find found', 'leave left', 'feel felt', 'keep kept', 'meet met', 'pay paid',
    'run ran', 'sit sat', 'stand stood', 'write wrote written', 'eat ate eaten', 'drink drank drunk',
    'begin began begun', 'break broke broken', 'choose chose chosen', 'speak spoke spoken',
    'forget forgot forgotten', 'lose lost', 'send sent', 'spend spent', 'teach taught', 'catch caught',
    'fall fell fallen', 'hear heard', 'hold held', 'read', 'put', 'cut', 'let', 'set', 'hit',
    'be am is are was were been', 'have has had', 'do does did done',
  ].map((s) => new Set(s.split(' ')));

  const words = (value) =>
    String(typeof answerKey === 'function' ? answerKey(value) : String(value || '').toLowerCase())
      .replace(/[.,!?;:"“”]/g, ' ')
      .split(/\s+/)
      .filter(Boolean);
  const without = (list, re) => list.filter((w) => !re.test(w)).join(' ');
  const stem = (w) => w.replace(/(ies|ied)$/, 'y').replace(/(ing|ed|es|s)$/, '').replace(/(.)\1$/, '$1').replace(/e$/, '');
  const sameVerb = (a, b) =>
    a !== b && ((stem(a) === stem(b) && stem(a).length >= 2) || IRREGULAR.some((set) => set.has(a) && set.has(b)));
  const pluralPair = (a, b) => {
    const [s, l] = a.length < b.length ? [a, b] : [b, a];
    return l === s + 's' || l === s + 'es' || (s.endsWith('y') && l === s.slice(0, -1) + 'ies');
  };
  function distance(a, b) {
    const prev = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
      let diag = prev[0];
      prev[0] = i;
      for (let j = 1; j <= b.length; j++) {
        const keep = prev[j];
        prev[j] = Math.min(prev[j] + 1, prev[j - 1] + 1, diag + (a[i - 1] === b[j - 1] ? 0 : 1));
        diag = keep;
      }
    }
    return prev[b.length];
  }

  // 두 문장이 같은 길이일 때 달라진 낱말 쌍들, 길이가 다르면 null.
  function swaps(mine, target) {
    if (mine.length !== target.length) return null;
    const out = [];
    mine.forEach((w, i) => w !== target[i] && out.push([w, target[i]]));
    return out;
  }

  function classify(mineText, targetText) {
    const mine = words(mineText);
    const target = words(targetText);
    if (!mine.length || !target.length || !/[a-z]/.test(mine.join(''))) return '';
    if (mine.join(' ') === target.join(' ')) return '';
    if (mine.length > 1 && [...mine].sort().join(' ') === [...target].sort().join(' ')) return 'order';
    if (without(mine, ARTICLE) === without(target, ARTICLE)) return 'article';
    if (without(mine, PREP) === without(target, PREP)) return 'prep';
    if (target.length > 1 && SUBJECT.test(target[0]) && mine.join(' ') === target.slice(1).join(' ')) return 'subject';
    const pairs = swaps(mine, target);
    if (pairs && pairs.length && pairs.every(([a, b]) => pluralPair(a, b))) return 'plural';
    // 시제: 같은 동사의 다른 모양, 또는 조동사만 더하거나 빠진 경우.
    if (pairs && pairs.length && pairs.length <= 2 && pairs.every(([a, b]) => sameVerb(a, b) || (AUX.test(a) && AUX.test(b)))) return 'tense';
    if (without(mine, AUX) === without(target, AUX) && mine.length !== target.length) return 'tense';
    const mineCore = without(mine, AUX).split(' ');
    const targetCore = without(target, AUX).split(' ');
    const core = swaps(mineCore, targetCore);
    if (core && core.length === 1 && sameVerb(core[0][0], core[0][1])) return 'tense';
    if (pairs && pairs.length === 1) {
      const [a, b] = pairs[0];
      if (b.length >= 4 && distance(a, b) <= Math.min(2, Math.floor(b.length / 3))) return 'spelling';
    }
    return '';
  }

  // 현재 문항에서 견줄 모범 답: 낱말 수가 가장 비슷한 후보.
  function targetFor(q, value) {
    const n = words(value).length;
    const candidates = [];
    if (q.tiles && q.model) candidates.push(...q.model.split(' / '));
    if (Array.isArray(q.answers)) candidates.push(...q.answers.map((a) => (Array.isArray(a) ? a.join(' ') : a)));
    if (q.answer) candidates.push(q.answer);
    if (n > 1 && typeof modelSentence === 'function') {
      try {
        candidates.push(modelSentence(q));
      } catch (e) {}
    }
    const usable = candidates.filter((c) => typeof c === 'string' && c.trim());
    if (!usable.length) return '';
    return usable.reduce((best, c) =>
      Math.abs(words(c).length - n) < Math.abs(words(best).length - n) ? c : best
    );
  }

  function of(q, fb) {
    if (!q || !fb || fb.ok || fb.skipped || typeof fb.val !== 'string') return null;
    if (q.type === 'choice') return null;
    const target = targetFor(q, fb.val);
    const type = target ? classify(fb.val, target) : '';
    return type ? { type, ...MISTAKE_TYPES[type], mine: fb.val.trim(), model: target } : null;
  }

  function read() {
    try {
      const saved = JSON.parse(LS.get(key) || 'null');
      if (saved && typeof saved.counts === 'object' && Array.isArray(saved.recent)) return saved;
    } catch (e) {}
    return { counts: {}, recent: [] };
  }

  function record(q, fb) {
    const found = of(q, fb);
    if (!found) return null;
    const data = read();
    data.counts[found.type] = (data.counts[found.type] || 0) + 1;
    data.recent.unshift({ type: found.type, day: todayStr(), mine: found.mine.slice(0, 120), model: String(found.model).slice(0, 160) });
    data.recent = data.recent.slice(0, 30);
    LS.set(key, JSON.stringify(data));
    return found;
  }

  function top(n = 3) {
    const { counts, recent } = read();
    return Object.entries(counts)
      .filter(([type, count]) => MISTAKE_TYPES[type] && count > 0)
      .sort((a, b) => b[1] - a[1])
      .slice(0, n)
      .map(([type, count]) => ({ type, count, ...MISTAKE_TYPES[type], example: recent.find((r) => r.type === type) }));
  }

  // 피드백 화면에 붙이는 한 줄 안내. 해설 듣기 목록과 따로 두어 녹음이 없는 문장을 읽지 않습니다.
  function badge(q, fb) {
    const found = of(q, fb);
    if (!found) return '';
    return `<div class="mistake-type" role="note"><span class="mistake-chip">${esc(found.label)} 실수</span><p>${esc(found.tip)}</p></div>`;
  }

  function panel() {
    const list = top(3);
    const body = list.length
      ? list
          .map(
            (m, i) => `<div class="mistake-row"><div class="mistake-head"><b>${i + 1}. ${esc(m.label)}</b><span class="num">${m.count}번</span></div>
        <p>${esc(m.tip)}</p>${m.example ? `<small lang="en"><del>${esc(m.example.mine)}</del> → ${esc(m.example.model)}</small>` : ''}</div>`
          )
          .join('')
      : '<p class="mistake-empty">틀린 답이 쌓이면 내가 자주 하는 실수 유형을 모아 보여 줘요.</p>';
    return `<section class="panel mistake-panel"><div class="panel-head"><h3>나의 실수 TOP 3</h3><span class="link">한국인 실수 유형</span></div>${body}</section>`;
  }

  return { classify, of, record, top, badge, panel, read };
})();
