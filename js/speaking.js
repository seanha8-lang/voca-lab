function spkSR() {
  return voiceEngine();
}

function spkSeen() {
  const ids = readJSON('vl.spk.ids', []);
  return Array.isArray(ids) ? ids : [];
}
function spkMarkSeen(id) {
  const ids = spkSeen().filter((other) => other !== id);
  ids.push(id);
  LS.set('vl.spk.ids', JSON.stringify(ids));
}
function linkedSpeaking() {
  const ids = readJSON('vl.lastWords', []);
  if (!Array.isArray(ids)) return [];
  const links = ids.flatMap((id) => BY_ID[id]?.speakingIds || []);
  return [...new Set(links)].map((id) => SPEECH_BY_ID[id]).filter(Boolean);
}

// V2 stored 0 = retry, 1 = hesitated, 2 = spoke well. Keep the same order.
function dueSpeech() {
  const prefix = 'vl.spk.self.';
  const day = todayStr();
  return LS.keys(prefix)
    .map((key) => ({
      item: SPEECH_BY_ID[key.slice(prefix.length)],
      review: readJSON(key),
    }))
    .filter(
      ({ item, review }) =>
        item &&
        typeof review?.day === 'string' &&
        review.day < day &&
        !review.resolved &&
        [0, 1].includes(review.score)
    )
    .sort(
      (a, b) =>
        a.review.day.localeCompare(b.review.day) ||
        a.review.score - b.review.score ||
        a.item.id.localeCompare(b.item.id)
    )
    .map((row) => row.item);
}
function spkItems(topic) {
  const selected = Object.hasOwn(SPEECH_BY_ID, topic) && SPEECH_BY_ID[topic];
  if (selected) return [selected];
  const seen = new Map(spkSeen().map((id, index) => [id, index]));
  const due = dueSpeech();
  const linked = topic === 'linked' ? linkedSpeaking() : [];
  const group = SPEECH_TOPICS[topic];
  const usePool = linked.length || group;
  let pool = linked.length
    ? linked
    : group
      ? group.ids.map((n) => SPEECH_BY_ID['s' + String(n).padStart(2, '0')])
      : SPEAK;
  if (!linked.length) {
    const offset = Number(todayStr().replaceAll('-', '')) % pool.length;
    pool = pool.slice(offset).concat(pool.slice(0, offset));
  }
  // Serve unseen items first, then the least recently practiced. Once all
  // prompts are seen, completing a set still rotates it out of the next set.
  const remaining = pool.sort((a, b) => (seen.get(a.id) ?? -1) - (seen.get(b.id) ?? -1));
  // General practice also accepts due vocabulary and expression variants.
  // Explicit topics keep their label and draw only from that topic.
  const priority = usePool ? due.filter((item) => pool.includes(item)) : due;
  return [...new Set([...priority, ...remaining])].slice(0, 3);
}
function spkFeatured() {
  return spkItems()[0];
}
function startSpeak(topic) {
  const items = spkItems(topic);
  if (!items.length) return;
  if (S.spk) {
    clearInterval(S.spk.timer);
    spkRecAbort();
  }
  const label =
    topic === 'linked' && linkedSpeaking().length
      ? '배운 표현 말하기'
      : Object.hasOwn(SPEECH_BY_ID, topic)
        ? '선택한 표현 말하기'
        : SPEECH_TOPICS[topic]?.name || '일반 말하기 연습';
  S.spk = {
    items,
    label,
    i: 0,
    phase: 'ask',
    left: 7,
    token: 1,
    trans: '',
    finals: '',
    grade: null,
    micErr: '',
    restarts: 0,
    spentMs: null,
    timer: null,
    rating: null,
    manual: false,
    results: [],
  };
  Analytics.track('speaking_started', { total: items.length });
  S.screen = 'speak';
  S.sheet = '';
  render();
  scrollTop();
}
function spkConfirmSelf() {
  const st = S.spk;
  if (!st || st.phase !== 'reveal' || st.recognized) return;
  st.manual = !st.manual;
  if (!st.manual) st.rating = null;
  render();
}
function assessSpeech(score) {
  const st = S.spk;
  if (!st || st.phase !== 'reveal' || ![0, 1, 2].includes(score)) return;
  if (score > 0 && !st.recognized && !st.manual) {
    toast('소리 내어 연습했다면 ‘직접 말했어요’를 선택해 주세요.');
    return;
  }
  st.rating = score;
  if (score === 0) st.manual = false;
  const item = st.items[st.i];
  LS.set('vl.spk.self.' + item.id, JSON.stringify({ day: todayStr(), score }));
  render();
}

function spkExit() {
  clearInterval(S.spk?.timer);
  spkRecAbort();
  S.spk = null;
  goHome();
}

function spkRecAbort() {
  voiceAbort();
}
function spkBegin() {
  var st = S.spk;
  if (!st || st.phase === 'listen' || S.screen !== 'speak') return;
  if (spkSR() && !voiceConsented()) return voiceConsent(spkBegin);
  spkRecAbort();
  if (!spkSR()) stopSpeakClip();
  st.manual = false;
  st.startedAt = Date.now();
  st.micReady = !spkSR();
  st.micLive = false;
  st.spentMs = null;
  st.recognized = false;
  st.rating = null;
  st.phase = 'listen';
  st.left = 7;
  st.trans = '';
  st.finals = '';
  st.grade = null;
  st.micErr = '';
  st.micDenied = false;
  st.restarts = 0;
  st.heard = true;
  st.token = (st.token || 0) + 1;
  var token = st.token;
  render();
  scrollTop();
  spkStartRec(token);
  var lastLeft = 7;
  if (st.timer) {
    try {
      clearInterval(st.timer);
    } catch (e) {}
  }
  st.timer = setInterval(function () {
    var cur = S.spk;
    if (cur !== st || cur.token !== token || cur.phase !== 'listen') {
      try {
        clearInterval(st.timer);
      } catch (e) {}
      return;
    }
    const elapsed = Date.now() - st.startedAt;
    if (!st.micReady && !st.micErr && elapsed < 20000) return;
    var left = Math.max(0, 7 - Math.floor(elapsed / 1000));
    if (left === lastLeft) return;
    lastLeft = left;
    cur.left = left;
    var c = document.getElementById('spkCount');
    if (c) {
      c.textContent = left;
      c.classList.remove('pop');
      void c.offsetWidth;
      c.classList.add('pop');
    }
    if (left > 0) {
      sfxTick(left <= 3);
      if (!cur.trans) {
        var lv = document.getElementById('spkLive');
        if (lv && !cur.micErr && spkSR()) lv.textContent = '듣고 있어요…';
      }
    } else {
      spkStop();
    }
  }, 120);
}
function spkStartRec(token) {
  const st = S.spk;
  if (!spkSR() || !st || st.token !== token) return;
  const current = () => S.spk === st && st.token === token && st.phase === 'listen' && S.screen === 'speak';
  const prior = st.finals;
  const indicate = (active) => {
    st.micLive = active;
    const badge = document.getElementById('spkMic');
    if (badge) badge.hidden = !active;
  };
  const show = (message) => {
    const live = document.getElementById('spkLive');
    if (live) live.textContent = message;
  };
  voiceListen({
    seconds: 0, // The existing seven-second clock owns this deadline.
    continuous: true,
    started() {
      if (!current()) return;
      indicate(true);
      if (st.micReady) return;
      st.micReady = true;
      st.startedAt = Date.now();
      show('듣고 있어요…');
    },
    interim(text, final, confidence) {
      if (!current()) return;
      st.trans = (prior + ' ' + text).trim();
      if (voiceTrusted({ text, final, confidence })) st.finals = st.trans;
      show(st.trans || '듣고 있어요…');
    },
    cancel() {
      if (!current()) return;
      indicate(false);
      st.micErr = 'aborted';
      st.trans = st.finals = '';
      show('마이크를 껐어요. 소리 내어 연습한 뒤 직접 평가해 주세요.');
    },
    done(result) {
      if (!current()) return;
      indicate(false);
      if (result.error) {
        st.micErr = result.error;
        st.micDenied = ['not-allowed', 'service-not-allowed', 'audio-capture'].includes(st.micErr);
        st.trans = st.finals = '';
        show('음성을 확인하지 못했어요. 소리 내어 연습한 뒤 직접 평가해 주세요.');
        return;
      }
      // Some engines end continuous mode early. Allow the learner to finish
      // within the original seven seconds. Never restart on errors or exit.
      if (st.left > 0 && st.restarts < 4 && voiceTrusted(result)) {
        st.restarts++;
        setTimeout(() => {
          if (current() && !document.hidden && !narrationActive()) spkStartRec(token);
        }, 120);
      }
    },
  });
}

if (typeof document !== 'undefined') {
  document.addEventListener?.('visibilitychange', () => {
    const st = S.spk;
    if (!document.hidden || S.screen !== 'speak' || st?.phase !== 'listen') return;
    // Revoking the session token also invalidates a pending mobile restart.
    clearInterval(st.timer);
    st.token++;
    spkRecAbort();
    st.phase = 'ask';
    render();
  });
}

function spkStop() {
  if (S.spk?.phase !== 'listen') return;
  if (S.spk.finals !== S.spk.trans) {
    S.spk.micErr = 'uncertain';
    S.spk.trans = '';
  }
  revealSpeech(true);
}
function spkRevealNow() {
  if (S.spk?.phase === 'ask') revealSpeech(false);
}
function revealSpeech(fromMic) {
  const st = S.spk;
  clearInterval(st.timer);
  st.timer = null;
  st.token++;
  spkRecAbort();
  st.phase = 'reveal';
  const it = st.items[st.i];
  const text = fromMic && !st.micErr ? st.trans : '';
  st.recognized = hasSpeech(text);
  st.spentMs = st.recognized && st.startedAt ? Date.now() - st.startedAt : null;
  st.grade = spkGrade(text, it);
  render();
  scrollTop();
  if (st.grade.success) sfxCorrect();
  const token = st.token;
  setTimeout(() => {
    if (
      S.screen === 'speak' && !document.hidden && !narrationActive() &&
      S.spk === st && st.token === token && st.phase === 'reveal' &&
      st.items[st.i] === it && autoSpeak()
    )
      speak(it.native);
  }, 350);
}
function spkAgain() {
  if (S.spk?.phase === 'reveal') spkBegin();
}
function speechResult(st) {
  const attempted = st.rating !== 0 && (st.recognized || (st.manual && st.rating > 0));
  return {
    day: todayStr(),
    mode: st.recognized
      ? 'recognition'
      : st.manual && st.rating > 0
        ? 'self'
        : st.rating === 0
          ? 'retry'
          : 'view',
    rating: st.rating,
    attempted: !!attempted,
    success: !!(attempted && st.recognized && st.grade?.success),
    judgement: st.grade?.kind || 'ungraded',
  };
}

function spkNextItem() {
  const st = S.spk;
  if (!st || st.phase !== 'reveal') return;
  const it = st.items[st.i];
  const result = speechResult(st);
  st.results[st.i] = result;
  // Retain only the outcome, never the transcript or the audio.
  LS.set('vl.spk.last.' + it.id, JSON.stringify(result));
  if (typeof recordSpeechInsight === 'function') recordSpeechInsight(it, result, st.spentMs);
  if (result.attempted) {
    spkMarkSeen(it.id);
    const key = 'vl.spk.self.' + it.id;
    const previous = readJSON(key);
    if (st.rating == null && result.success && previous && previous.score < 2) {
      // A later target match clears a pending drill without altering the old self-rating.
      LS.set(key, JSON.stringify({ ...previous, resolved: result.day }));
    }
  }
  if (st.i + 1 === st.items.length) return spkFinish();
  st.i++;
  Object.assign(st, {
    phase: 'ask',
    left: 7,
    trans: '',
    finals: '',
    grade: null,
    micErr: '',
    rating: null,
    heard: false,
    manual: false,
    recognized: false,
  });
  render();
  scrollTop();
}
function spkFinish() {
  const st = S.spk;
  if (!st || st.phase !== 'reveal' || st.i + 1 !== st.items.length || st.results.length !== st.items.length)
    return;
  const total = st.items.length;
  const answered = st.results.filter((r) => r.attempted).length;
  const targets = st.results.filter((r) => r.success).length;
  const self = st.results.filter((r) => r.mode === 'self').length;
  const complete = answered === total;
  const today = todayStr();
  const first = complete && LS.get('vl.spk.reward') !== today;
  if (complete) {
    const before = activeOn(today);
    bump('s', today);
    Analytics.active(before);
    Analytics.track('speaking_completed', {
      total,
      answered,
      kind: self === total ? 'self' : self ? 'mixed' : 'recognition',
    });
    if (first) {
      addGems(5);
      LS.set('vl.spk.reward', today);
    }
  }
  S.spk = null;
  goHome();
  if (complete) {
    sfxComplete();
    const recap =
      self === total
        ? '직접 연습 ' + self + '개 · 자기 평가 완료'
        : '시도 ' +
          answered +
          '개 · 목표 표현 성공 ' +
          targets +
          '개' +
          (self ? ' · 직접 연습 ' + self + '개' : '');
    toast(recap + (first ? ' · +5골드' : ''));
  } else {
    toast('시도 ' + answered + '/' + total + '개 · 모든 문장을 연습해야 세트가 완료돼요.');
  }
}

// Compare whole, ordered utterances. Contractions that depend on their context
// (e.g. "he's" can mean "he has" or "he is") require a reviewed item variant.
const SPEECH_CONTRACTIONS = new Map(
  Object.entries({
    "i'm": 'i am',
    "i've": 'i have',
    "we've": 'we have',
    "they've": 'they have',
    "you've": 'you have',
    "we're": 'we are',
    "they're": 'they are',
    "you're": 'you are',
    "i'll": 'i will',
    "we'll": 'we will',
    "you'll": 'you will',
    "they'll": 'they will',
    "isn't": 'is not',
    "aren't": 'are not',
    "can't": 'cannot',
    "don't": 'do not',
    "doesn't": 'does not',
    "didn't": 'did not',
    "wasn't": 'was not',
    "weren't": 'were not',
    "won't": 'will not',
    "haven't": 'have not',
    "hasn't": 'has not',
    "wouldn't": 'would not',
    "couldn't": 'could not',
    "shouldn't": 'should not',
    "hadn't": 'had not',
    // Unambiguous short forms only. "he's" or "it's" can hide has/had, so they
    // keep needing a reviewed variant instead of a blanket expansion.
    "there's": 'there is',
    "that's": 'that is',
    "what's": 'what is',
    "let's": 'let us',
    "here's": 'here is',
    "who's": 'who is',
    "where's": 'where is',
    "how's": 'how is',
    "when's": 'when is',
  })
);
function speechLine(input) {
  return String(input ?? '')
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/[.,!?:;“”"…()]/g, ' ')
    .trim()
    .split(/\s+/)
    .map((word) => SPEECH_CONTRACTIONS.get(word) || voiceToken(word))
    .join(' ');
}
function hasSpeech(text) {
  return /\b[a-z]+\b/.test(speechLine(text).replace(/\b(?:uh+|um+|hmm+|er+|ah+)\b/g, ''));
}
// Meaning-preserving differences a learner actually produces: polite modals,
// get/have in requests, shortened forms and the word order that changes who is
// speaking. These compare whole sentences, never a similarity score.
const SPEECH_MODALS = new Set(['can', 'could', 'may', 'would', 'will']);
const SPEECH_GETS = new Set(['get', 'have', 'grab']);
const SPEECH_SOFT = new Set(['please']);
const SPEECH_SKIPPABLE = new Set(['please', 'just', 'really', 'very', 'now', 'still', 'quite']);
const SPEECH_PARTICLES = new Set(['out', 'of', 'up', 'on', 'off', 'in', 'to', 'with', 'at', 'for', 'about', 'over', 'down', 'through', 'into', 'from', 'by']);
const SPEECH_NEGATIVES = new Set(['not', 'never', 'no', "don't", "doesn't", "didn't", "won't", "can't", 'cannot', "isn't", "aren't", "haven't", "hasn't", 'nothing', 'nobody']);
const SPEECH_PRONOUN_SWAP = {
  i: 'you',
  you: 'i',
  my: 'your',
  your: 'my',
  me: 'you',
  myself: 'yourself',
  yourself: 'myself',
  we: 'you',
  our: 'your',
  us: 'you',
  mine: 'yours',
  yours: 'mine',
};

function speechWords(line) {
  return String(line || '')
    .split(' ')
    .filter(Boolean);
}
function withoutSoft(words) {
  const out = words.slice();
  while (out.length && SPEECH_SOFT.has(out[out.length - 1])) out.pop();
  return out;
}
// A request frame keeps its meaning when only the opening modal (can/could/may)
// or get/have changes: "Could I have this to go?" still asks for the same thing.
// Everything else, including every later word, must match exactly.
function sameRequestFrame(targetWords, learnerWords) {
  const a = withoutSoft(targetWords);
  const b = withoutSoft(learnerWords);
  if (a.length !== b.length || !a.length) return false;
  // Get/have are not interchangeable in statements such as 'I have a car.'
  if (!SPEECH_MODALS.has(a[0]) || !SPEECH_MODALS.has(b[0]) || !['i', 'we', 'you'].includes(a[1]))
    return false;
  let changed = false;
  for (let i = 0; i < a.length; i++) {
    if (a[i] === b[i]) continue;
    const pair = [a[i], b[i]];
    const modal = i === 0 && pair.every((word) => SPEECH_MODALS.has(word));
    const verb = i === 2 && a[1] !== 'you' && pair.every((word) => SPEECH_GETS.has(word));
    if (!modal && !verb) return false;
    changed = true;
  }
  return changed;
}
function swapPronouns(words) {
  return words.map((word) => SPEECH_PRONOUN_SWAP[word] || word).join(' ');
}
function withoutNegatives(words) {
  return words.filter((word) => !SPEECH_NEGATIVES.has(word));
}
function hasNegative(words) {
  return words.some((word) => SPEECH_NEGATIVES.has(word));
}
function missingParticles(targetWords, learnerWords) {
  // Removing one or more neighbouring particles from the target must reproduce
  // the learner's line: "we ran time" is missing out/of, not a new sentence.
  const n = targetWords.length;
  const m = learnerWords.length;
  if (m >= n) return '';
  for (let start = 0; start < n; start++) {
    for (let end = start + 1; end <= n; end++) {
      const cut = targetWords.slice(start, end);
      if (cut.length !== n - m) continue;
      if (!cut.every((word) => SPEECH_PARTICLES.has(word))) continue;
      const rest = targetWords.slice(0, start).concat(targetWords.slice(end));
      if (rest.join(' ') === learnerWords.join(' ')) return cut.join(' ');
    }
  }
  return '';
}
function missingSkippable(targetWords, learnerWords) {
  if (learnerWords.length >= targetWords.length) return '';
  let i = 0;
  const skipped = [];
  for (const word of targetWords) {
    if (i < learnerWords.length && learnerWords[i] === word) {
      i++;
      continue;
    }
    if (SPEECH_SKIPPABLE.has(word)) {
      skipped.push(word);
      continue;
    }
    return '';
  }
  if (i !== learnerWords.length) return '';
  return skipped.join(' ');
}
function spkGrade(trans, it) {
  const line = speechLine(trans);
  const words = speechWords(line);
  const result = (kind, title, reason) => ({
    kind,
    title,
    reason,
    success: kind === 'target' || kind === 'natural',
    lvl: kind === 'target' ? 3 : kind === 'natural' || kind === 'alternative' ? 2 : 0,
  });
  if (!hasSpeech(line))
    return result('ungraded', '미판정', '인식한 문장이 없어요. 직접 말한 뒤 스스로 평가할 수 있어요.');
  const targets = [it.native, ...(it.accepted || []), ...(it.recognitionForms || [])].map(speechLine);
  if (targets.includes(line))
    return result('target', '목표 표현 성공', '인식된 문장이 이번 목표 표현과 일치해요.');
  const natural = (it.naturals || []).find((row) => (typeof row === 'string' ? speechLine(row) : speechLine(row.en)) === line);
  if (natural) {
    const note = typeof natural === 'string' ? '' : natural.note;
    return result('natural', '자연스러운 답이에요', note || '같은 뜻으로 통하는 답이에요. 이번 목표 표현도 함께 익혀 두세요.');
  }
  const alt = (it.alts || []).find((form) => speechLine(form) === line);
  if (alt) {
    return result(
      'alternative',
      '자연스러운 다른 표현이에요',
      (it.altNotes && it.altNotes[alt]) || it.alternativeNote || '같은 상황에 쓸 수 있어요. 이번에는 모범 답안의 표현도 연습해 보세요.'
    );
  }
  // please를 붙이거나 빼는 것은 공손함의 차이일 뿐 같은 문장입니다.
  const noPlease = (ws) => ws.filter((word) => word !== 'please');
  if (targets.some((model) => noPlease(speechWords(model)).join(' ') === noPlease(words).join(' '))) {
    return result(
      'natural',
      '같은 문장이에요',
      'please는 붙여도 빼도 뜻이 같아요. 상황에 맞게 공손함만 조절하면 됩니다.'
    );
  }
  // Polite modal and get/have changes inside a request keep the same meaning.
  if (targets.some((model) => sameRequestFrame(speechWords(model), words))) {
    return result(
      'natural',
      '같은 뜻의 정중한 표현이에요',
      'Can·Could, get·have는 부탁하는 상황에서 같은 뜻으로 통하는데, Could는 조금 더 공손하게 들려요.'
    );
  }
  if (it.caution && speechLine(it.caution) === line) {
    return result('caution', '이 표현은 문맥에 주의하세요', it.nuance);
  }
  const swapped = swapPronouns(words);
  if (it.reversed?.some((form) => speechLine(form) === line) || targets.some((model) => swapped === model && swapped !== line)) {
    return result(
      'reversed',
      '누가 누구에게 하는 말인지 확인해 보세요',
      it.roleNote || '주어와 목적어가 모범 답안과 반대예요. 빌리는 사람과 빌려주는 사람을 바꿔 말해 보세요.'
    );
  }
  // Fixed phrases like "no wonder" are not simple polarity flips.
  for (const [part, forms] of Object.entries(it.omissions || {})) {
    if (forms.some((form) => speechLine(form) === line)) {
      return result(
        'missing',
        '필수 표현이 빠졌어요',
        '목표 표현에서 ' + part + ' 부분이 빠졌어요. 단어를 연결해 다시 말해 보세요.'
      );
    }
  }
  const flat = withoutNegatives(words).join(' ');
  const opposite = targets.some((model) => {
    const modelWords = speechWords(model);
    return withoutNegatives(modelWords).join(' ') === flat && hasNegative(modelWords) !== hasNegative(words);
  });
  if (it.opposites?.some((form) => speechLine(form) === line) || opposite) {
    return result(
      'opposite',
      '긍정과 부정을 확인해 보세요',
      '부정 표현 때문에 목표 문장과 반대 의미가 돼요.'
    );
  }
  for (const model of targets) {
    const gap = missingParticles(speechWords(model), words);
    if (gap) {
      return result(
        'missing',
        '필수 표현이 빠졌어요',
        "목표 표현에서 '" + gap + "'가 빠졌어요. 구동사는 한 덩어리로 말해 보세요."
      );
    }
  }
  for (const model of targets) {
    const skipped = missingSkippable(speechWords(model), words);
    if (skipped) {
      return result('natural', '짧게 말해도 같은 뜻이에요', "'" + skipped + "'는 없어도 같은 뜻이에요. 편하게 말해도 괜찮아요.");
    }
  }
  const bag = (s) => s.split(' ').sort().join(' ');
  if (targets.some((model) => bag(model) === bag(line))) {
    return result(
      'ungraded',
      '어순을 확인해 보세요',
      '단어의 순서가 달라요. 누가 누구에게 어떤 행동을 했는지 모범 답안과 비교해 보세요.'
    );
  }
  return result(
    'ungraded',
    '미판정',
    '등록된 문장만 비교할 수 있어요. 다른 표현의 의미는 직접 비교하고 평가해 주세요.'
  );
}
function spkRevealHTML(it, st) {
  const g = st.grade;
  const micMessage = st.micErr
    ? st.micErr === 'uncertain'
      ? '인식이 확실하지 않아 채점하지 않았어요.'
      : '음성을 확인할 수 없어요.'
    : !spkSR()
      ? '이 브라우저는 음성 인식을 지원하지 않아요.'
      : st.heard
        ? '문장을 인식하지 못했어요.'
        : '모범 답안을 열었어요.';
  const buttons = ['말하지 못했어요', '어려웠어요', '잘 말했어요']
    .map(
      (label, i) =>
        `<button aria-pressed="${st.rating === i}" onclick="assessSpeech(${i})">${label}</button>`
    )
    .join('');
  const naturalRows = (it.naturals || []).map((row) => (typeof row === 'string' ? { en: row, note: '' } : row));
  const alternatives = [...(it.accepted || []), ...naturalRows.map((row) => row.en), ...(it.alts || [])];
  const feedback = st.recognized
    ? `<div class="speech-match ${g.kind}" role="status">
        <strong>${esc(g.title)}</strong><p>${esc(g.reason)}</p>
        <small>음성 인식 결과</small><div lang="en">${esc(st.trans)}</div>
        <small>인식된 문장을 등록된 예문과 비교해요. 발음은 평가하지 않아요.</small>
      </div>`
    : `<div class="speech-match">
      <strong>미판정 · ${micMessage}</strong>
      <p>소리 내어 연습했다면 아래에서 직접 말한 사실을 표시한 뒤 스스로 평가해 주세요.</p>
      <button class="speech-self" aria-pressed="${st.manual}" onclick="spkConfirmSelf()">${st.manual ? '✓ ' : ''}직접 말했어요</button>
    </div>`;
  const result = speechResult(st);
  const state = st.rating === 0 || st.rating === 1 ? '내일 우선 연습해요. ' : '';
  const status =
    result.mode === 'self'
      ? '직접 연습으로 기록해요. 음성 인식 결과는 없어요.'
      : st.manual
        ? '자기 평가를 마치면 직접 연습으로 기록해요.'
        : result.attempted
          ? '시도한 문장으로 기록해요.'
          : '다음으로 넘어가면 연습 횟수에 포함되지 않아요.';
  return `<div class="kicker">모범 답안</div>
    <div class="spkmodel">
      <div lang="en">${tapWords(it.native)}</div><small>${esc(it.ko)}</small>
      <button class="spk lg" data-text="${esc(it.native)}" onclick="speakText(this)" aria-label="모범 답안 듣기">${ic('speaker', 20)}</button>
    </div>
    ${feedback}
    <div class="self-grade"><b>어떻게 말했나요?</b>${buttons}</div>
    <p class="speech-summary" role="status">${state}${status}</p>
    <div class="spknuance"><b>표현 팁</b>${esc(it.nuance)}</div>
    ${
      alternatives.length
        ? `<div class="speech-examples"><b>이렇게도 말해요</b>${alternatives
            .map((a) => {
              const note = (it.altNotes && it.altNotes[a]) || (naturalRows.find((row) => row.en === a) || {}).note;
              return `<p lang="en">${esc(a)}</p>${note ? `<p class="altnote">${esc(note)}</p>` : ''}`;
            })
            .join('')}</div>`
        : ''
    }
    ${it.caution ? `<div class="speech-examples warning"><b>이런 직역은 주의하세요</b><p lang="en">${esc(it.caution)}</p></div>` : ''}`;
}
function viewSpeak() {
  const st = S.spk;
  if (!st?.items?.length) return viewHome();
  const it = st.items[st.i];
  const total = st.items.length;
  const last = st.i + 1 === total;
  const graded = st.phase === 'reveal';
  const pct = Math.max(5, Math.round((100 * (st.i + Number(graded))) / total));
  const situation = `<div class="kicker">7초 안에 영어로 말해 보세요</div>
    <div class="situ">${esc(it.sit)}</div><div class="ko">${esc(it.ko)}</div>`;
  let body, actions;
  if (graded) {
    body = spkRevealHTML(it, st);
    const complete = st.results.every((r) => r.attempted) && speechResult(st).attempted;
    const label = last
      ? complete
        ? '완료하기' + (LS.get('vl.spk.reward') !== todayStr() ? ' +5' : '')
        : '마치기'
      : '다음 표현';
    actions = `<div class="tilebar two">
      <button class="tile soft" onclick="spkAgain()">${ic('refresh', 20)}한 번 더 말하기</button>
      <button class="tile" onclick="spkNextItem()">${ic('play', 20)}${label}</button>
    </div>`;
  } else if (st.phase === 'listen') {
    body =
      situation +
      `<div class="spkcount" id="spkCount">${st.left}</div>
      <div class="spkbar run"><i></i></div>
      <div class="voice-live-marker" id="spkMic" ${st.micLive ? '' : 'hidden'}>${ic('mic',16)} 마이크 켜짐</div>
      <div class="sptrans live" id="spkLive" aria-live="polite">${st.trans ? esc(st.trans) : st.micErr || !spkSR() ? '소리 내어 말하고 답안에서 직접 평가해 주세요.' : st.micLive ? '듣고 있어요…' : '마이크를 준비하고 있어요…'}</div>`;
    actions = `<button class="tile soft speech-action" onclick="spkStop()">${ic('check', 20)}말 끝났어요 · 답안 확인</button>`;
  } else {
    body =
      situation +
      `<div class="spkbar idle"><i></i></div>
      <div class="spknote">${spkSR() ? '마이크로 연습하거나, 직접 말한 후 모범 답안과 비교해 보세요.' : '마이크 없이 소리 내어 말한 뒤 모범 답안과 비교해 보세요.'}
      <br>모든 문장을 연습하면 세트가 완료돼요.</div>`;
    actions = `<button class="micbtn" onclick="spkBegin()">${ic('mic', 20)} 7초 말하기</button>
      <button class="tile soft speech-action" onclick="spkRevealNow()">${ic('book', 20)}모범 답안 확인</button>`;
  }
  return `<div class="qbg"><div class="wrap nonav speech-wrap">
    <div class="qtop"><button class="iconbtn" onclick="spkExit()" aria-label="나가기">${ic('back', 20)}</button>
      <div class="qprog">${ic('mic', 17)}<div class="qbar"><i style="width:${pct}%"></i></div>
      <span class="qcount num">${st.i + 1}/${total}</span></div></div>
    <b class="speech-label">${esc(st.label)}</b>
    <section class="spkstage speech-detail">${body}</section>${actions}</div></div>`;
}
