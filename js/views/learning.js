/* ---------------- 어휘 화면 ---------------- */
function enHTML(q) {
  if (q.type === 'choice' && q.en?.includes('{}')) {
    const [prefix, suffix] = q.en.split('{}');
    return (
      tapWords(prefix) +
      `<span class="blank inline">${S.fb ? esc(q.answer) : '_____'}</span>` +
      tapWords(suffix)
    );
  }
  if (q.dialog && q.en) {
    if (S.fb) return '';
    return `<span class="blank long"><input id="ansInput" value="${esc(S.typed)}" placeholder="대화의 빈칸"
      lang="en" class="ansinp" aria-label="대화의 빈칸" autocomplete="off" autocapitalize="off" autocorrect="off"
      spellcheck="false" enterkeyhint="done" oninput="S.typed=this.value;saveLesson()"
      onkeydown="if(!event.isComposing && event.key==='Enter')checkVocab()"></span>`;
  }
  if (q.type === 'choice') {
    var raw = String(q.en || ''),
      o = '',
      i0 = 0,
      mm,
      rre = /\{@([^}]*)\}/g;
    while ((mm = rre.exec(raw))) {
      o += tapWords(raw.slice(i0, mm.index));
      o +=
        '<span class="target w-tap" data-w="' +
        esc(mm[1]) +
        '" tabindex="0" onclick="tapWord(event,this)" ' +
        'onkeydown="tapKey(event,this)">' +
        esc(mm[1]) +
        '</span>';
      i0 = mm.index + mm[0].length;
    }
    return o + tapWords(raw.slice(i0));
  }
  // 말하기 변형: 덮개 문장 없이 입력칸만 보여 주고, 한국어를 보고 문장 전체를 쓰게 합니다.
  if (q.say || q.en == null) {
    if (S.fb) {
      const filled = submittedModel(q, S.fb);
      return `<span class="blankdone w-tap" data-w="${esc(filled)}" tabindex="0" onclick="tapWord(event,this)" onkeydown="tapKey(event,this)">${esc(filled)}</span>`;
    }
    return (
      '<span class="blank long"><input id="ansInput" class="ansinp" value="' +
      esc(S.typed) +
      '" placeholder="영어 문장" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done" aria-label="영어 문장" onkeydown="if(!event.isComposing && event.key===\'Enter\'){checkVocab()}" oninput="S.typed=this.value;saveLesson()"></span>'
    );
  }
  var parts = q.en.split('{}');
  var before = tapWords(parts[0] || ''),
    after = tapWords(parts[1] || '');
  var mid;
  if (S.fb) {
    const filled = submittedModel(q, S.fb);
    mid =
      '<span class="blankdone w-tap" data-w="' +
      esc(filled) +
      '" tabindex="0" onclick="tapWord(event,this)" ' +
      'onkeydown="tapKey(event,this)">' +
      esc(filled) +
      '</span>';
  } else {
    mid =
      '<span class="blank"><input id="ansInput" class="ansinp" value="' +
      esc(S.typed) +
      '" style="width:' +
      Math.max(5, q.answer.length + 1) +
      'ch" placeholder="' +
      esc(blankPlaceholder(q)) +
      '" autocomplete="off" autocapitalize="off" ' +
      'autocorrect="off" spellcheck="false" enterkeyhint="done" ' +
      'aria-label="영어 정답" onkeydown="if(!event.isComposing && event.key===\'Enter\'){checkVocab()}" ' +
      'oninput="S.typed=this.value;saveLesson()"></span>';
  }
  return before + mid + after;
}

function dialogueHTML(q) {
  const lines = Array.isArray(q.dialog) ? q.dialog : String(q.dialog || '').split('|');
  if (!lines.length) return '';
  return `<div class="qdialog">${lines.map((line) => `<p>${enHTML_line(line)}</p>`).join('')}</div>`;
}
function enHTML_line(line) {
  const text = String(line || '');
  const at = text.indexOf('{}');
  if (at < 0) return esc(text);
  return (
    tapWords(text.slice(0, at)) +
    '<span class="blank inline">' +
    (S.fb ? esc(q_dialogFilled()) : '<i aria-hidden="true">_____</i>') +
    '</span>' +
    tapWords(text.slice(at + 2))
  );
}
function q_dialogFilled() {
  const q = curQ();
  return q ? submittedModel(q, S.fb) : '';
}
function koHTML(q) {
  if (!q.hl) return esc(q.ko);
  var i = q.ko.indexOf(q.hl);
  if (i < 0) return esc(q.ko);
  return esc(q.ko.slice(0, i)) + '<em>' + esc(q.hl) + '</em>' + esc(q.ko.slice(i + q.hl.length));
}

function choiceHTML(q) {
  var letters = ['A', 'B', 'C', 'D', 'E'];
  var s = '<div class="opts">';
  for (var i = 0; i < q.options.length; i++) {
    var cls = 'opt',
      dis = '';
    if (S.fb) {
      dis = ' disabled';
      if (answerMatches(q, q.options[i])) cls += ' ok';
      else if (S.fb.val && answerKey(q.options[i]) === answerKey(S.fb.val)) cls += ' no';
    }
    s +=
      '<button class="' +
      cls +
      '"' +
      dis +
      ' onclick="pickOption(' +
      i +
      ')">' +
      '<span class="key">' +
      letters[i] +
      '</span>' +
      esc(q.options[i]) +
      '</button>';
  }
  return s + '</div>';
}

function rewardText(base) {
  var m = goldMul() * (S.bonus ? 2 : 1);
  return base * m;
}

function maskAlt(alt, ans, word) {
  var s = String(alt || '');
  var targets = [ans, word],
    i;
  for (i = 0; i < targets.length; i++) {
    var t = String(targets[i] || '').trim();
    if (!t || t.length < 2) continue;
    var escRe = t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    var re = new RegExp('\\b' + escRe + '(?:s|es|ed|d|ing)?\\b', 'gi');
    s = s.replace(re, '____');
  }
  return s;
}
function hintCard(q, choice) {
  const answerText = q.tiles && q.answers ? q.answers[0].join(' ') : String(q.answer || '');
  const letters = (answerText.match(/[A-Za-z]/g) || []).length;
  const words = answerText.trim().split(/\s+/).filter(Boolean).length;
  const grammar = q.id?.[0] === 'g';
  const pos = grammar ? '' : String(q.pos || '').trim();
  const extended = S.hint === 2;
  // 오늘의 루프 ③: the first letter of every word of the sentence to say.
  const initials = !choice && S.kind === 'loopspeak' && words > 1;
  const showWord = !initials && (q.tiles || words > 1);
  const lead = showWord ? '첫 단어' : '첫 글자';
  const shown = choice
    ? q.format === 'meaning'
      ? '문장의 첫 부분 · ' + String(q.ko || '').split(' ')[0] + '…'
      : q.cue || q.mean || q.explain || ''
    : initials
      ? answerText.trim().split(/\s+/).map((w) => (w.match(/[A-Za-z0-9]/) || [w[0]])[0] + '…').join(' ')
      : q.tiles
      ? String(q.answers[0][0])
      : showWord
        ? answerText.trim().split(/\s+/)[0] + '…'
        : String(answerText).slice(0, extended ? Math.ceil(answerText.length / 2) : 1) + '…';
  const counts = showWord || initials
    ? words ? words + '단어' : ''
    : letters
      ? letters + '글자'
      : '';
  const ticket = !initials && !choice && !q.tiles && S.hint === 1 && bagCount('item_hint') > 0;
  return `<div class="hintcard" role="status">
    <div class="hintcard-head">
      <span class="hintcard-title">${ic('sparkle', 15)} 힌트</span>
      ${pos ? `<span class="hint-pos">${esc(pos)}</span>` : ''}
      ${counts ? `<span class="hint-count"><b class="num">${esc(counts.replace(/[^0-9]/g, ''))}</b>${esc(counts.replace(/[0-9]/g, ''))}</span>` : ''}
      ${ticket ? '<button class="ticketbtn" onclick="useHintTicket()">추가 힌트 사용</button>' : ''}
    </div>
    <div class="hintcard-body">
      ${choice ? '' : `<span class="hint-lead">${lead}</span>`}
      <span class="hint-word${choice ? ' hint-meaning' : ''}"${choice ? '' : ' lang="en"'}>${esc(shown)}</span>
    </div>
  </div>`;
}

// 힌트를 열면 빈칸의 길이를 밑줄로 보여 준다. 정답 글자 수를 세어 볼 수 있다.
function blankPlaceholder(q) {
  if (!S.hint || S.fb) return '정답';
  const letters = (String(q.answer || '').match(/[A-Za-z]/g) || []).length;
  if (!letters || letters > 15) return '정답';
  return Array.from({ length: letters }, () => '_').join(' ');
}

function lessonHeader(q) {
  const trial = S.kind === 'trial';
  const progress = (S.qi + Number(!!(S.fb || S.gramFb))) / S.q.length;
  const type = { v: '어휘', g: '문법', e: '실전 표현' }[S.mode];
  const context =
    q.situation ||
    (S.mode === 'e'
      ? q.sit
      : S.mode === 'g'
        ? q.tag
        : q.src?.replace('[어휘 출처] ', '') || PACK_LABEL[qPack('v', q)]);
  return `<div class="qbg"><main class="wrap nonav">
    <div class="qtop">
      <button class="iconbtn" onclick="leaveLesson()" aria-label="그만두기">${ic('reset', 20)}</button>
      <div class="qprog"><div class="qbar"><i style="width:${progress * 100}%"></i></div>
      <span class="qcount num">${S.qi + 1}/${S.q.length}</span></div>
      ${
        trial
          ? '<button class="skip-intro" onclick="skipOnboarding()">건너뛰기</button>'
          : `<span class="combo-count">${ic('bolt', 16)} ${S.combo}연속</span>
      <button class="iconbtn" onclick="openSettings()" aria-label="학습 설정">${ic('gear', 19)}</button>`
      }
    </div>
    ${trial ? `<div class="trial">${mascotSVG(125, equipSet())}<div><b>첫 문제를 풀어 볼까요?</b><p>우유가 똑 떨어진 아침이에요.</p></div></div>` : ''}
    <div class="qmeta"><span>${S.repeat ? '복습 · ' : ''}${type}${S.mode === 'e' ? '' : ' · Lv. ' + esc(q.level)}</span>${esc(context)}</div>`;
}

function submittedModel(q, feedback) {
  return (feedback?.ok && classifyAnswer(q, feedback.val).match) || q.answer;
}

function modelSentence(q, feedback) {
  if (q.tiles) {
    const models = q.model.split(' / ');
    return (feedback?.ok && models.find((s) => answerKey(s) === answerKey(feedback.val))) || models[0];
  }
  if (q.say || q.en == null) return (feedback?.ok && submittedModel(q, feedback)) || q.answer;
  return q.en.replace('{}', submittedModel(q, feedback)).replace(/\{@([^}]+)\}/g, '$1');
}

function targetCue(q) {
  if (['meaning', 'contrast', 'dictation', 'speech'].includes(q.format)) return '';
  if (q.cue) return `<div class="target-cue">${esc(q.cue)}</div>`;
  if (!Object.keys(q.alternatives || {}).length) return '';
  if (q.answer && (!q.expression || answerMatches(q, q.expression))) {
    const initials = q.answer
      .split(/\s+/)
      .map((word) => word[0] + '…')
      .join(' ');
    return `<div class="target-cue">목표 표현의 첫 글자 <b lang="en">${esc(initials)}</b></div>`;
  }
  if (!q.expression) return '';
  return `<div class="target-cue">연습할 표현 <b lang="en">${esc(q.expression)}</b></div>`;
}

function alternativeHint() {
  if (!S.retryHint) return '';
  return `<section class="retry-hint" id="fb" role="status">
    <div><b>자연스러운 표현이에요</b>
      <button type="button" onclick="retryAnswer()">${ic('refresh', 17)} 다시 쓰기</button>
    </div>
    <p>${esc(S.retryHint)}</p>
  </section>`;
}

function retryAnswer() {
  if (!inLesson() || S.fb || S.gramFb || !S.retryHint) return;
  S.retryHint = '';
  S.typed = '';
  S.picked = [];
  render();
  const field = document.getElementById('ansInput');
  if (field) field.focus();
  else document.querySelector('.tt')?.focus();
}

function feedbackPanel(q) {
  const fb = S.gramFb || S.fb;
  const mood = !fb.ok ? 'wrong' : fb.goal ? 'goal' : S.combo >= 3 ? 'combo' : 'correct';
  const heading = fb.skipped ? '다음에 다시 도전해요' : fb.ok ? '정답이에요!' : '한 번 더 살펴봐요';
  const noteSaved = !fb.ok && LS.get('vl.note.' + q.id);
  const headline =
    fb.goal && fb.ok ? '오늘 목표 달성!' : S.combo >= 3 ? S.combo + '문제 연속 정답!' : heading;
  return `<section class="fb ${fb.ok ? 'positive' : 'encourage'}" id="fb" aria-live="polite">
    <div class="fbres ${fb.ok ? 'ok' : 'no'}">${mascotSVG(82, equipSet(), false, mood)}
      <div><b>${headline}</b>
      <small>${fb.ok ? (fb.gold ? '골드 코인 +' + fb.gold : '잘했어요!') : noteSaved ? '오답노트에 저장했어요' : '천천히 다시 읽어 봐요.'}</small></div>
    </div>
    ${typeof Mistakes !== 'undefined' ? Mistakes.badge(q, fb) : ''}
    ${reviewPicker(q, fb)}
    ${renderExplanation(q, fb)}</section>`;
}

// 틀린 문제: 다음 복습 시점을 학습자가 고릅니다. 기본값은 내일.
function reviewPicker(q, fb) {
  if (fb.ok || !q?.id || !['v', 'g', 'e'].includes(S.mode) || S.kind === 'trial') return '';
  const now = srsChoice(S.mode, q.id);
  const label = (REVIEW_CHOICES.find(([value]) => value === now) || REVIEW_CHOICES[0])[1];
  return `<details class="review-pick">
    <summary>${ic('refresh', 15)} 복습 날짜 <span id="reviewPickNow">${label}</span> <span class="review-change">바꾸기</span><span class="review-close" aria-label="닫기">✕</span></summary>
    <div class="review-chips" role="group" aria-label="다음 복습 시점">${REVIEW_CHOICES.map(([value, label]) =>
      `<button type="button" data-c="${value}" class="${value === now ? 'on' : ''}" aria-pressed="${value === now}" onclick="pickReview('${value}')">${label}</button>`).join('')}</div>
    <small id="reviewPickNote">${esc(reviewChoiceStatus(now))}</small></details>`;
}

function pickReview(choice) {
  const q = curQ();
  if (!q?.id) return;
  srsChoose(S.mode, q.id, choice);
  document.querySelectorAll('.review-pick button').forEach((b) => {
    const on = b.dataset.c === choice;
    b.classList.toggle('on', on);
    b.setAttribute('aria-pressed', on);
  });
  const note = document.getElementById('reviewPickNote');
  if (note) note.textContent = reviewChoiceStatus(choice);
  const now = document.getElementById('reviewPickNow');
  if (now) now.textContent = (REVIEW_CHOICES.find(([value]) => value === choice) || REVIEW_CHOICES[0])[1];
}

function lessonActions(q) {
  const graded = S.fb || S.gramFb;
  let secondary = '',
    primary = '';
  if (graded) {
    if (!q.tiles && S.mode !== 'g' && S.kind !== 'trial') {
      const saved = LS.get('vl.vocab.' + wordKey(qWord(q)));
      secondary = `<button class="tool" onclick="saveWord()">${ic('book', 18)} ${saved ? '저장됨' : '단어장 저장'}</button>`;
    }
    const label =
      S.kind === 'trial' ? '맞춤 설정하기' : S.qi + 1 === S.q.length ? '결과 보기' : '다음 문제';
    primary = `<button class="primary" onclick="nextQuestion()">${label} ${ic('chev', 18)}</button>`;
  } else {
    if (S.kind !== 'trial' && S.kind !== 'loopspeak' && !S.chMode) {
      secondary = `<button class="tool" onclick="skipQuestion()">건너뛰기 ${bagCount('item_skip')}장</button>`;
    }
    if (q.type === 'choice') {
      primary = '<button class="primary" onclick="giveUpVocab()">모르겠어요</button>';
    } else {
      primary = `<button class="primary" onclick="${q.tiles ? 'checkGram' : 'checkVocab'}()">확인</button>`;
    }
  }
  return `</main><div class="tilebar answer-actions">${secondary}${primary}</div></div>`;
}
function viewVocab() {
  const q = curQ();
  if (!q) return viewResult();
  const choice = q.type === 'choice';
  const hints = bagCount('item_hint');
  const ask = {
    meaning: '영어 문장과 뜻이 같은 한국어를 고르세요',
    contrast: q.en?.includes('{}')
      ? '비슷한 표현을 구별해 빈칸을 채우세요'
      : '밑줄 친 표현과 뜻이 가장 가까운 것을 고르세요',
    speech: '7초 말하기 · 한국어를 보고 영어로 문장을 말해 보세요',
    writing: '한국어를 보고 영어로 문장을 입력하세요',
    dialog: '대화의 빈칸을 채워 보세요',
    dictation: '영어 문장을 듣고 받아쓰세요',
    blank: '빈칸에 알맞은 영어 표현을 입력하세요',
  }[q.format];
  const listening = q.format === 'dictation' && !S.fb;
  let body =
    lessonHeader(q) +
    `<section class="qcard">
    <div class="qask">${ask}</div>
    ${targetCue(q)}
    ${q.dialog ? dialogueHTML(q) : ''}    ${!listening && q.format !== 'meaning' ? `<div class="qko">${koHTML(q)}</div>` : ''}
    ${
      listening
        ? `<div class="practice-listen">
      <button type="button" onclick="speakPractice(this)">${ic('speaker', 22)} 문장 듣기</button>
      <details ontoggle="if(this.open)practiceHint()"><summary>잘 안 들리면 뜻 보기</summary>${esc(q.ko)}</details></div>`
        : ''
    }
    ${q.dialog && S.fb ? '' : `<div class="qen">${enHTML(q)}</div>`}
    ${q.format === 'speech' && !S.fb && !voiceSupported() ? `<button type="button" class="practice-timer" onclick="practiceTimer(this)">${ic('mic', 19)} 혼자 7초 말하기</button>` : ''}
    ${typeof voiceControls === 'function' ? voiceControls(q) : ''}
    ${alternativeHint()}
    ${choice ? choiceHTML(q) : ''}
    ${
      !S.chMode && !S.fb
        ? `<div class="assist">
      <button onclick="hintVocab()">${ic('sparkle', 18)} 힌트</button>
      ${!choice ? '<button onclick="giveUpVocab()">정답 보기</button>' : ''}</div>`
        : ''
    }
    </section>`;
  if (S.hint && !S.fb) body += hintCard(q, choice);
  if (!S.chMode && !S.fb && S.kind !== 'trial') {
    body += `<div class="assist more-tools">
      ${q.alt && !q.say && !choice ? '<button onclick="toggleAlt()">다른 예문</button>' : ''}
      ${q.ipa && !choice ? '<button onclick="toggleInfo()">단어 정보</button>' : ''}
      <button onclick="openNotes('${S.mode === 'g' ? 'gram' : 'vocab'}')">오답노트</button></div>`;
    if (S.alt)
      body += `<div class="surface">${esc(maskAlt(q.alt, q.answer, q.word))}<p>${esc(q.altKo)}</p></div>`;
    if (S.showInfo) body += `<div class="surface">${esc(q.ipa)} · ${esc(q.mean)}</div>`;
  }
  return body + (S.fb ? feedbackPanel(q) : '') + lessonActions(q);
}

// Preserve original tile indices in saved lessons. Shuffling the display only
// keeps the same positions on each tap and after reload.
function tileOrder(q) {
  const indices = q.tiles.map((_, i) => i);
  let seed = 1;
  for (const c of q.id) seed = (Math.imul(seed, 31) + c.charCodeAt(0)) >>> 0;
  for (let i = indices.length - 1; i > 0; i--) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const j = Math.floor(((i + 1) * seed) / 4294967296);
    [indices[i], indices[j]] = [indices[j], indices[i]];
  }
  // A shuffled prefix should not spell out a complete solution.
  for (let turn = 0; turn < indices.length; turn++) {
    if (
      !q.answers.some((answer) =>
        answer.every((token, i) => answerKey(token) === answerKey(q.tiles[indices[i]]))
      )
    )
      break;
    indices.push(indices.shift());
  }
  return indices;
}

function viewGram() {
  const q = curQ();
  const picked = S.picked.map(
    (i) => `<button class="pchip" data-i="${i}" onclick="unpickTile(this)">${esc(q.tiles[i])}</button>`
  );
  const tiles = tileOrder(q).map((i) => {
    const word = q.tiles[i];
    const used = S.picked.includes(i);
    return `<button class="tt${used ? ' used' : ''}" data-i="${i}" onclick="pickTile(this)" ${used || S.gramFb ? 'disabled' : ''}>${esc(word)}</button>`;
  });
  return (
    lessonHeader(q) +
    `<section class="qcard">
    <div class="qask">${q.prompt ? '단어를 순서대로 눌러 대답을 완성하세요' : q.wrong ? '틀린 부분을 고쳐 문장을 완성하세요' : '단어를 순서대로 눌러 문장을 만드세요'}</div>
    ${targetCue(q)}
    ${q.prompt ? `<div class="qdialog" lang="en"><p>A: ${esc(q.prompt)}</p><p>B: ${S.gramFb ? esc(modelSentence(q, S.gramFb)) : '…'}</p></div>` : ''}
    <div class="qko">${esc(q.ko)}</div>
    ${q.wrong ? `<div class="qen"><span class="wrongline">${tapWords(q.wrong)}</span></div>` : ''}
    <div class="answer-area">${S.gramFb && S.typed ? esc(S.gramFb.val) : picked.join('') || '<span class="ph">여기에 문장이 만들어져요</span>'}</div>
    ${typeof voiceControls === 'function' ? voiceControls(q) : ''}
    ${alternativeHint()}
    ${
      !S.gramFb && !S.chMode
        ? `<div class="assist">
      <button onclick="S.hint=1;render()">${ic('sparkle', 18)} 힌트</button>
      <button onclick="revealGram()">정답 보기</button></div>`
        : ''
    }</section>
    ${S.hint && !S.gramFb ? hintCard(q, false) : ''}
    <div class="bank">${tiles.join('')}</div>${S.gramFb ? feedbackPanel(q) : ''}` +
    lessonActions(q)
  );
}

function viewResult(summary = false) {
  const day = todayStr(),
    count = dailyCount();
  const journal = readJSON('vl.today', {});
  const run = summary ? (journal.date === day ? journal : {}) : S.run;
  const total = summary ? count : run.ok + run.no;
  const correct = summary ? dayCount('o', day) : run.ok;
  const pct = total ? Math.round((100 * correct) / total) + '%' : '—';
  const tomorrow = reviewSchedule()
    .filter((row) => row.due === dateKeyOffset(1))
    .map((row) => questionLabel(findQ(row.type, row.id)));
  const due = srsDueCount();
  const goal = count >= goalV();
  const list = (title, items) =>
    `<div class="recap"><b>${title} · ${items?.length || 0}개</b><p>${esc(items?.join(' · ') || '없음')}</p></div>`;
  return `<main class="wrap results">${mascotSVG(162, equipSet(), false, goal ? 'goal' : 'correct')}
    <h1>${goal ? '오늘 목표 달성!' : '한 세트를 마쳤어요'}</h1>
    <p>오늘 ${count}문제 완료 · 연속 학습 ${streak()}일</p>
    <section class="surface">
      <div class="pair"><b>${summary ? '오늘' : '이번 세트'} 정답률 ${pct}</b><b>${coinSVG(18)} +${summary ? run.gold || 0 : run.gems}</b></div>
      ${!summary && run.skipped ? `<p>건너뛴 ${run.skipped}문제는 목표에서 제외했어요.</p>` : ''}
      ${
        !summary && S.kind === 'loopspeak'
          ? list('내일 복습 맨 앞', Loop.speakMissed().map((p) => questionLabel(findQ(p.type, p.id))))
          : list('새로 배운 표현', run.learned) + list('다시 맞힌 표현', run.recovered)
      }${list('내일 복습', tomorrow)}
    </section>
    <button class="primary" onclick="startSpeak('linked')">${ic('mic', 22)} ${linkedSpeaking().length ? '배운 표현 말하기' : '일반 말하기 연습'}</button>
    ${due ? menuRow('refresh', '남은 복습 풀기', 'startSrsReview()', due + '개') : ''}
    ${
      !summary && S.resultType === 'shared'
        ? LS.get('vl.onboarded')
          ? menuRow('book', '더 학습하기', 'goTab("learn")')
          : menuRow('flag', '나에게 맞게 시작하기', 'finishSharedSet()', '1분 설정')
        : menuRow('book', !summary ? '다음 세트' : '더 학습하기', summary ? 'goTab("learn")' : 'startNextSet()')
    }
    ${menuRow('home', '홈으로', 'goHome()')}</main>`;
}

function pickOption(i) {
  const q = curQ();
  if (q && q.options && q.options[i]) submitAnswer(q.options[i]);
}
function checkVocab() {
  const input = document.getElementById('ansInput');
  if (!input || !input.value.trim()) return toast('정답을 입력해 주세요');
  S.typed = input.value;
  submitAnswer(input.value);
}
function giveUpVocab() {
  submitAnswer('', true);
}

function saveVocabNote(q, myAnswer) {
  if (S.mode === 'g') return saveGramNote({ ...q, model: modelSentence(q) }, myAnswer);
  var key = 'vl.note.' + q.id;
  var prev = LS.get(key),
    cnt = 1;
  if (prev) {
    try {
      cnt = (JSON.parse(prev).count || 1) + 1;
    } catch (e) {}
  }
  LS.set(
    key,
    JSON.stringify({
      id: q.id,
      exercise: noteExercise(q),
      type: 'vocab',
      word: q.format === 'meaning' ? modelSentence(q) : q.target || q.answer,
      ko: q.ko,
      my: myAnswer,
      en: String(q.en || q.answer || '')
        .replace('{@', '')
        .replace('{}', '_____')
        .replace('}', ''),
      mean: q.format === 'meaning' ? q.ko : q.mean,
      ipa: q.tiles || q.say || q.format === 'meaning' ? '' : q.ipa,
      pos: q.pos,
      level: q.level,
      at: Date.now(),
      count: cnt,
    })
  );
}

function speakPractice(el) {
  const q = curQ();
  if (q) speak(modelSentence(q), el);
}
function practiceHint() {
  if (!inLesson() || curQ()?.format !== 'dictation' || S.fb) return;
  S.hint ||= 1;
  saveLesson();
}
function hintVocab() {
  S.hint = S.hint ? S.hint : 1;
  S.typed = (document.getElementById('ansInput') || {}).value || S.typed;
  render();
}
function useHintTicket() {
  if (bagCount('item_hint') < 1) {
    toast('힌트 이용권이 없어요');
    return;
  }
  addBag('item_hint', -1);
  S.hint = 2;
  render();
  toast('힌트 이용권을 썼어요');
}
function toggleAlt() {
  S.alt = !S.alt;
  render();
}
function toggleInfo() {
  S.showInfo = !S.showInfo;
  render();
}
function speakWord(el) {
  var q = curQ();
  if (q) speak(q.type === 'choice' ? q.target : q.answer, el);
}
function speakExample(el) {
  var q = curQ();
  if (q) speak(q.ex, el);
}
function speakText(el) {
  var t = dset(el, 'text');
  if (t) speak(t, el);
}

function saveWord() {
  var q = curQ();
  if (!q) return;
  var key = 'vl.vocab.' + wordKey(qWord(q));
  if (LS.get(key)) {
    toast('이미 단어장에 있어요');
    return;
  }
  LS.set(
    key,
    JSON.stringify({
      w: qWord(q),
      ipa: q.ipa,
      pos: q.pos,
      mean: q.mean,
      ex: q.ex || modelSentence(q),
      exKo: q.exKo || q.ko,
      level: q.level,
      at: Date.now(),
    })
  );
  toast('단어장에 저장했어요');
  render();
}

function skipQuestion() {
  var q = curQ();
  if (!q || S.fb) return;
  if (updateDay() || !inLesson() || S.gramFb || S.chMode) return;
  if (bagCount('item_skip') < 1) {
    toast('건너뛰기권이 없어요. 상점에서 살 수 있어요');
    return;
  }
  addBag('item_skip', -1);
  submitAnswer('', true, 'ticket');
  nextQuestion();
  toast('건너뛰기권을 썼어요');
}

/* ---------------- 문법 화면 ---------------- */

function pickTile(el) {
  if (S.gramFb) return;
  var i = parseInt(dset(el, 'i'), 10);
  if (isNaN(i) || S.picked.indexOf(i) >= 0) return;
  S.typed = '';
  S.picked.push(i);
  render();
}
function unpickTile(el) {
  if (S.gramFb) return;
  var i = parseInt(dset(el, 'i'), 10);
  var p = S.picked.indexOf(i);
  if (p >= 0) {
    S.typed = '';
    S.picked.splice(p, 1);
    render();
  }
}

function checkGram() {
  if (S.typed?.trim()) return submitAnswer(S.typed);
  if (!S.picked.length) return toast('단어 타일을 순서대로 눌러 보세요');
  const q = curQ();
  submitAnswer(S.picked.map((i) => q.tiles[i]).join(' '));
}
function revealGram() {
  submitAnswer('', true);
}

function saveGramNote(q, mineText) {
  if (S.mode === 'v') return saveVocabNote({ ...q, answer: modelSentence(q) }, mineText);
  var key = 'vl.note.' + q.id;
  var prev = LS.get(key),
    cnt = 1;
  if (prev) {
    try {
      cnt = (JSON.parse(prev).count || 1) + 1;
    } catch (e) {}
  }
  LS.set(
    key,
    JSON.stringify({
      id: q.id,
      exercise: noteExercise(q),
      type: 'gram',
      word: q.tag || qWord(q),
      ko: q.ko,
      my: mineText || '(정답 보기)',
      model: q.model || modelSentence(q),
      level: '레벨 ' + q.level,
      at: Date.now(),
      count: cnt,
    })
  );
}

function speakGram(el) {
  var q = curQ();
  if (q) speak(q.model.split(' / ')[0], el);
}
/* ---------------- 결과 ---------------- */

/* ---------------- 홈 카드 (팩 선택 포함) ---------------- */
function vocabCard() {
  var sv = solvedToday('v');
  var pct = Math.min(100, Math.round((dailyCount() / goalV()) * 100));
  var label = '어휘 학습 시작';
  var pk = packOf('v');
  var st = packStats('v', pk);
  return (
    '<section class="learn purple">' +
    '<div class="learn-row">' +
    '<div>' +
    '<div class="learn-kicker">' +
    ic('book', 14) +
    ' 어휘 학습</div>' +
    '<div class="learn-title">' +
    (pk === 'all' ? '오늘의 어휘' : esc(PACK_LABEL[pk] || '어휘')) +
    (pk === 'all' ? '' : ' <small>' + st.solved + '/' + st.n + '</small>') +
    '</div>' +
    '<div class="learn-sub">오늘 <b>' +
    sv +
    '개</b> 완료 · 어휘 팩 선택</div>' +
    '</div>' +
    '<div class="ring" aria-label="오늘 전체 학습 진행률">' +
    ringSVG(pct, 'var(--purple)', 60, 7) +
    '<span>' +
    pct +
    '%</span></div>' +
    '</div>' +
    packChips('v') +
    '<button class="btn-main" onclick="startVocab()">' +
    ic('book', 18) +
    ' ' +
    label +
    '</button>' +
    '</section>'
  );
}
function gramCard() {
  var sg = solvedToday('g');
  var pk = packOf('g');
  var st = packStats('g', pk);
  var pct = Math.min(100, Math.round((dailyCount() / goalV()) * 100));
  var label = '문법 학습 시작';
  return (
    '<section class="learn blue">' +
    '<div class="learn-row">' +
    '<div>' +
    '<div class="learn-kicker">' +
    ic('pen', 14) +
    ' 문법 학습</div>' +
    '<div class="learn-title">' +
    (pk === 'all' ? '오늘의 문법' : esc(PACK_LABEL[pk] || '문법')) +
    (pk === 'all' ? '' : ' <small>' + st.solved + '/' + st.n + '</small>') +
    '</div>' +
    '<div class="learn-sub">오늘 <b>' +
    sg +
    '개</b> 완료 · 문법 팩 선택</div>' +
    '</div>' +
    '<div class="ring" aria-label="오늘 전체 학습 진행률">' +
    ringSVG(pct, 'var(--blue)', 60, 7) +
    '<span>' +
    pct +
    '%</span></div>' +
    '</div>' +
    packChips('g') +
    '<button class="btn-main blue" onclick="startGram()">' +
    ic('pen', 18) +
    ' ' +
    label +
    '</button>' +
    '</section>'
  );
}
