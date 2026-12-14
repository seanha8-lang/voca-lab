// '내 답과의 차이'에서 학습자의 답과 모범 답안을 실제로 견주기 위한 도구.
// 어휘(DICT·LEMMA)로 뜻과 품사를 확인하고, 어형·철자·어순·누락을 구분해
// 왜 다른지 한국어로 한 줄씩 돌려준다. 채점에는 관여하지 않는다.

function diagnosisKey(value) {
  return String(value || '')
    .normalize('NFC')
    .toLowerCase()
    .replace(/[\u2018\u2019\u02bc]/g, "'")
    .replace(/[\u2010\u2011]/g, '-')
    .replace(/[^a-z'\- ]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

// 받침 여부로 조사를 고른다. 영어 낱말은 마지막 소리가 한국어로 옮겨질 때
// 받침이 생기는지로 어림한다.
function hasFinalConsonant(word) {
  const value = String(word || '').trim();
  if (!value) return false;
  const last = value[value.length - 1];
  const code = last.charCodeAt(0);
  if (code >= 0xac00 && code <= 0xd7a3) return (code - 0xac00) % 28 !== 0;
  if (/[0-9]$/.test(value)) return ['0', '1', '3', '6', '7', '8'].includes(last);
  const lower = value.toLowerCase();
  if (/(?:ng|[kpmnlgb])$/.test(lower)) return true;
  return false;
}

function josa(word, withFinal, withoutFinal) {
  return hasFinalConsonant(word) ? withFinal : withoutFinal;
}

function dictEntry(value) {
  const key = diagnosisKey(value);
  if (!key || typeof DICT === 'undefined' || !DICT[key]) return null;
  const entry = DICT[key];
  return { word: key, base: key, pos: entry.p || '', mean: entry.k || '', note: entry.d || '' };
}

function lemmaEntry(value) {
  const key = diagnosisKey(value);
  if (!key || typeof LEMMA === 'undefined' || !LEMMA[key]) return null;
  const [base, label] = LEMMA[key];
  const entry = DICT[base];
  return {
    word: key,
    base,
    label: label || '',
    pos: entry?.p || '',
    mean: entry?.k || '',
    note: entry?.d || '',
  };
}

// 어형만 다른 한 낱말(easy·easily, go·went, book·books)인지 확인한다.
// 다른 뜻을 가진 표제어(bed 등)를 어형 변화로 잘못 묶지 않도록, 표제어로
// 등록되지 않은 형태에만 활용 정보를 적용한다.
function wordFamily(value) {
  const key = diagnosisKey(value);
  if (!key) return { key, base: key, label: '' };
  if (typeof DICT !== 'undefined' && DICT[key]) return { key, base: key, label: '' };
  const lemma = lemmaEntry(key);
  if (lemma) return { key, base: lemma.base, label: lemma.label };
  for (const suffix of ['ingly', 'edly', 'ies', 'ied', 'ing', 'est', 'er', 'ly', 'es', 'ed', 's']) {
    if (key.length > suffix.length + 2 && key.endsWith(suffix)) {
      const base = suffix === 'ies' || suffix === 'ied' ? key.slice(0, -3) + 'y' : key.slice(0, -suffix.length);
      if (typeof DICT !== 'undefined' && DICT[base]) return { key, base, label: '' };
    }
  }
  return { key, base: key, label: '' };
}

function editDistance(a, b) {
  const s = String(a || ''), t = String(b || '');
  if (s === t) return 0;
  if (!s.length || !t.length) return Math.max(s.length, t.length);
  let prev = Array.from({ length: t.length + 1 }, (_, i) => i);
  for (let i = 1; i <= s.length; i++) {
    const row = [i];
    for (let j = 1; j <= t.length; j++) {
      row[j] = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + (s[i - 1] === t[j - 1] ? 0 : 1));
    }
    prev = row;
  }
  return prev[t.length];
}

function answerWords(value) {
  return diagnosisKey(value).split(' ').filter(Boolean);
}

function isSpellingSlip(mine, target) {
  const a = diagnosisKey(mine), b = diagnosisKey(target);
  if (!a || !b || a === b) return false;
  if (a.includes(' ') || b.includes(' ')) return false;
  const limit = Math.max(1, Math.min(2, Math.floor(b.length / 4)));
  return editDistance(a, b) <= limit;
}

function spellingLine(mine, target) {
  return `철자가 조금 달라요. 정답은 ‘${target}’${josa(target, '이에요', '예요')}. 내가 쓴 ‘${mine}’${josa(mine, '은', '는')} 철자가 한두 글자 달라요.`;
}

// 단수·복수, 시제, 부사형처럼 형태 차이를 짚어 준다.
function formNote(mine, target, mineLabel, targetLabel) {
  const a = diagnosisKey(mine), b = diagnosisKey(target);
  if (b === a + 's' || b === a + 'es') return '이 자리에는 복수형이 필요해요.';
  if (a === b + 's' || a === b + 'es') return '이 자리에는 단수형이 필요해요.';
  if (/(?:ing)$/.test(a) !== /(?:ing)$/.test(b)) return '-ing 형태와 원형을 바꿔 썼어요.';
  if (/(?:ed|d)$/.test(a) !== /(?:ed|d)$/.test(b)) return '시제에 맞는 형태를 골라야 해요.';
  if (/(?:ly)$/.test(a) !== /(?:ly)$/.test(b)) return '부사형과 형용사를 구분해야 해요.';
  if (targetLabel) return `‘${b}’${josa(b, '은', '는')} ${targetLabel} 형태예요.`;
  if (mineLabel) return `‘${a}’${josa(a, '은', '는')} ${mineLabel} 형태예요.`;
  return '';
}

function meaningLine(mineEntry, targetEntry) {
  if (!targetEntry) return '';
  if (mineEntry && mineEntry.mean && targetEntry.mean && mineEntry.mean !== targetEntry.mean) {
    return `‘${mineEntry.word}’${josa(mineEntry.word, '은', '는')} ‘${mineEntry.mean}’${josa(mineEntry.mean, '이라는', '라는')} 뜻이고, 여기에서 필요한 ‘${targetEntry.word}’${josa(targetEntry.word, '은', '는')} ‘${targetEntry.mean}’${josa(targetEntry.mean, '이라는', '라는')} 뜻이에요.`;
  }
  if (targetEntry.note) {
    return `정답 ‘${targetEntry.word}’${josa(targetEntry.word, '은', '는')} ${targetEntry.note}`;
  }
  return '';
}

// 한 낱말 답안(어휘 빈칸)에서 학습자가 쓴 말과 정답을 견준다.
function singleWordDifference(q, mine, target) {
  const rows = [];
  const mineKey = diagnosisKey(mine), targetKey = diagnosisKey(target);
  const mineEntry = dictEntry(mineKey);
  const targetEntry = dictEntry(targetKey);
  const mineFamily = wordFamily(mineKey);
  const targetFamily = wordFamily(targetKey);
  const targetPos = targetEntry?.pos || String(q.pos || '').replace(/\s*\(.*\)/, '').trim();

  if (mineFamily.base === targetFamily.base && mineKey !== targetKey) {
    const note = formNote(mineKey, targetKey, mineFamily.label, targetFamily.label);
    rows.push({
      label: '어형',
      text: `형태가 달라요. ${note ? note + ' ' : ''}정답은 ‘${targetKey}’${josa(targetKey, '이에요', '예요')}.`,
    });
    return rows;
  }

  if (isSpellingSlip(mineKey, targetKey)) {
    rows.push({ label: '철자', text: spellingLine(mineKey, targetKey) });
    return rows;
  }

  if (mineEntry && targetEntry) {
    if (mineEntry.pos && targetEntry.pos && mineEntry.pos !== targetEntry.pos) {
      rows.push({
        label: '문법',
        text: `‘${mineKey}’${josa(mineKey, '은', '는')} ${mineEntry.pos}, ‘${targetKey}’${josa(targetKey, '은', '는')} ${targetEntry.pos}예요. 이 자리에는 ${targetEntry.pos} ‘${targetKey}’${josa(targetKey, '이', '가')} 어울려요.`,
      });
    }
    const meaning = meaningLine(mineEntry, targetEntry);
    if (meaning) rows.push({ label: '뜻', text: meaning });
    if (!rows.length) {
      rows.push({
        label: '뜻',
        text: `‘${mineKey}’${josa(mineKey, '은', '는')} ‘${mineEntry.mean}’라는 뜻이라 이 문장과 맞지 않아요. 여기에는 ‘${targetKey}’${josa(targetKey, '이', '가')} 필요해요.`,
      });
    }
    return rows;
  }

  if (targetEntry) {
    rows.push({
      label: '어휘',
      text: `‘${mineKey}’${josa(mineKey, '은', '는')} 이 문장에서 쓰는 말이 아니에요. 정답 ‘${targetKey}’${josa(targetKey, '은', '는')} ${targetPos ? targetPos + '로 ' : ''}‘${targetEntry.mean}’라는 뜻이고, ${targetEntry.note}`,
    });
    return rows;
  }

  rows.push({
    label: '어휘',
    text: `이 빈칸에는 ‘${targetKey}’${josa(targetKey, '이', '가')} 들어가요. ‘${mineKey}’${josa(mineKey, '은', '는')} 같은 자리에 쓰지 않는 말이에요.`,
  });
  return rows;
}

// 두 낱말 배열을 순서대로 맞춰 보고 바뀐·빠진·들어간 자리를 나눈다.
function alignWords(target, mine) {
  const n = target.length, m = mine.length;
  const dp = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) {
    for (let j = m - 1; j >= 0; j--) {
      dp[i][j] = target[i] === mine[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
    }
  }
  const ops = [];
  let i = 0, j = 0;
  while (i < n && j < m) {
    if (target[i] === mine[j]) { ops.push({ type: 'same', target: target[i] }); i++; j++; }
    else if (dp[i + 1][j] >= dp[i][j + 1]) { ops.push({ type: 'missing', target: target[i] }); i++; }
    else { ops.push({ type: 'extra', mine: mine[j] }); j++; }
  }
  while (i < n) { ops.push({ type: 'missing', target: target[i] }); i++; }
  while (j < m) { ops.push({ type: 'extra', mine: mine[j] }); j++; }
  // 맞은 낱말 사이에 빠진 것과 들어간 것이 나란히 있으면 같은 자리 교체로 본다.
  const merged = [];
  for (const op of ops) {
    const prev = merged[merged.length - 1];
    if (op.type === 'extra' && prev?.type === 'missing') { merged[merged.length - 1] = { type: 'swap', target: prev.target, mine: op.mine }; continue; }
    if (op.type === 'missing' && prev?.type === 'extra') { merged[merged.length - 1] = { type: 'swap', target: op.target, mine: prev.mine }; continue; }
    merged.push(op);
  }
  return merged;
}

// 문장 답안(타일 조립·영작)에서 어긋난 위치를 찾아 설명한다.
function sentenceDifference(q, mine, target) {
  const rows = [];
  const targetWords = answerWords(target);
  const mineWords = answerWords(mine);
  if (!mineWords.length) return rows;

  if (targetWords.length === mineWords.length && [...targetWords].sort().join(' ') === [...mineWords].sort().join(' ')) {
    const swapped = targetWords.map((word, i) => ({ word, wrong: mineWords[i] })).find((row) => row.word !== row.wrong);
    if (swapped) {
      rows.push({
        label: '어순',
        text: `같은 낱말을 모두 썼지만 순서가 달라요. 모범 문장에서는 ‘${swapped.word}’${josa(swapped.word, '이', '가')} ‘${swapped.wrong}’보다 먼저 와요.`,
      });
      return rows;
    }
  }

  if (isSpellingSlip(mine, target)) {
    rows.push({ label: '철자', text: spellingLine(diagnosisKey(mine), diagnosisKey(target)) });
    return rows;
  }

  const ops = alignWords(targetWords, mineWords);
  const swaps = ops.filter((op) => op.type === 'swap');
  const missing = ops.filter((op) => op.type === 'missing').map((op) => op.target);
  const extra = ops.filter((op) => op.type === 'extra').map((op) => op.mine);

  for (const swap of swaps.slice(0, 2)) {
    const mineEntry = dictEntry(swap.mine);
    const targetEntry = dictEntry(swap.target);
    const mineFamily = wordFamily(swap.mine);
    const targetFamily = wordFamily(swap.target);
    if (mineFamily.base === targetFamily.base) {
      const note = formNote(swap.mine, swap.target, mineFamily.label, targetFamily.label);
      rows.push({
        label: '어형',
        text: `형태가 달라요. ${note ? note + ' ' : ''}‘${swap.mine}’ 대신 ‘${swap.target}’${josa(swap.target, '을', '를')} 써야 해요.`,
      });
    } else if (mineEntry && targetEntry && mineEntry.pos !== targetEntry.pos) {
      rows.push({
        label: '문법',
        text: `‘${swap.mine}’${josa(swap.mine, '은', '는')} ${mineEntry.pos}, ‘${swap.target}’${josa(swap.target, '은', '는')} ${targetEntry.pos}예요. 이 자리에는 ‘${swap.target}’${josa(swap.target, '가', '이')} 와야 해요.`,
      });
    } else if (mineEntry && targetEntry) {
      rows.push({
        label: '뜻',
        text: `‘${swap.mine}’${josa(swap.mine, '은', '는')} ‘${mineEntry.mean}’, ‘${swap.target}’${josa(swap.target, '은', '는')} ‘${targetEntry.mean}’이에요. 이 문장에는 ‘${swap.target}’${josa(swap.target, '가', '이')} 맞아요.`,
      });
    } else {
      rows.push({ label: '어휘', text: `‘${swap.mine}’ 대신 ‘${swap.target}’${josa(swap.target, '을', '를')} 써야 해요.` });
    }
  }
  if (missing.length && rows.length < 2) {
    const shown = missing.slice(0, 2).map((word) => `‘${word}’`).join(', ');
    rows.push({ label: '빠짐', text: `모범 문장과 견주면 ${shown}${josa(missing[0], '이', '가')} 빠져 있어요.` });
  }
  if (extra.length && rows.length < 2) {
    const shown = extra.slice(0, 2).map((word) => `‘${word}’`).join(', ');
    rows.push({ label: '군더더기', text: `모범 문장에는 없는 ${shown}${josa(extra[0], '이', '가')} 들어 있어요.` });
  }
  if (!rows.length) {
    rows.push({ label: '어순', text: '쓴 낱말은 같지만 배열이 모범 문장과 달라요.' });
  }
  return rows;
}

// 완성된 답안 하나에 대해 최대 두 줄의 비교 설명을 만든다.
function answerComparison(q, value, model) {
  const mine = String(value || '').trim();
  const target = String(model || '').trim();
  if (!mine || !target) return [];
  if (answerKey(mine) === answerKey(target)) return [];
  const targetWords = answerWords(target);
  const mineWords = answerWords(mine);
  if (targetWords.length === 1) {
    if (mineWords.length > 1) {
      const entry = dictEntry(targetWords[0]);
      return [{
        label: '빈칸',
        text: `이 빈칸에는 한 낱말 ‘${targetWords[0]}’만 들어가요.${entry?.mean ? ` ‘${targetWords[0]}’${josa(targetWords[0], '은', '는')} ‘${entry.mean}’${josa(entry.mean, '이라는', '라는')} 뜻이에요.` : ''}` ,
      }];
    }
    return singleWordDifference(q, mine, target).slice(0, 2);
  }
  return sentenceDifference(q, mine, target).slice(0, 2);
}
