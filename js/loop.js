/* ---------------- 오늘의 미션 (코드 이름: Loop) ----------------
   화면에는 '오늘의 미션'으로 보이고, 저장 키는 예전처럼 vl.loop.* 를 씁니다.
   홈 맨 위의 하루 체크리스트입니다.
   ① 표현 3개 배우기: 앱이 그날 아직 안 배운 어휘 1 · 문법 1 · 오늘의 표현 1을 골라
      평소 학습 화면으로 풉니다(하루 목표·복습 일정에 그대로 반영).
   ② 이동 중 머릿속 연습(선택): 한국어를 듣고 2초 뒤 정답을 듣고 맞음/애매/틀림을 고릅니다.
   ③ 배운 표현 말해보기: ①을 끝내면 열립니다. 표현마다 새 상황 2개를 음성으로 답합니다.
   ④ 내일 복습: ①에서 배운 표현은 기존 복습 일정(1→3→7→30일)이 내일로 잡습니다.
   ③에서 못 말했거나 ②에서 애매/틀림을 고른 표현은 다음 날 복습의 맨 앞에 옵니다.

   기록은 새 키에만 씁니다. 기존 vl.* 기록의 형식은 바꾸지 않고, ②·③의 결과는
   복습 순서만 바꿀 뿐 복습 단계·점수·골드에는 반영하지 않습니다.
     vl.loop.<날짜> = { date, picks:[{type,id}], got:['v.v1',…], drill:{done,ratings}, speak:{done,results} }
       (got: 그날 ①에서 실제로 배운 표현. 다음 날 '어제 배운 표현 복습하기'에 씁니다.)
     vl.loop.first  = [{ type, id, since }]  // 다음 복습 때 맨 앞에 둘 표현 */
const Loop = (() => {
  const firstKey = 'vl.loop.first';
  const dayKey = (date) => 'vl.loop.' + date;
  const unit = (p) => p.type + '.' + p.id;
  let drill = null;

  function freshItem(type, taken) {
    const rows = rankedItems(type, 'all', learningInsights());
    const unused = rows.filter((r) => !taken.has(r.id));
    return (unused.find((r) => !r.rep && !srsGet(type, r.id)) || unused[0] || rows[0])?.id;
  }
  // The expression of the day when it is new, otherwise the next new expression.
  function expressionPick(taken) {
    const q = exprNext();
    if (q && !taken.has(q.id) && !srsGet('e', q.id) && !LS.get(doneKey('e', q.id))) return q.id;
    return freshItem('e', taken);
  }
  function pick() {
    const taken = new Set();
    const picks = [];
    for (const type of ['v', 'g', 'e']) {
      const id = type === 'e' ? expressionPick(taken) : freshItem(type, taken);
      if (!id) continue;
      taken.add(id);
      picks.push({ type, id });
    }
    return picks;
  }
  function valid(st, date) {
    return (
      st &&
      st.date === date &&
      Array.isArray(st.picks) &&
      st.picks.length === 3 &&
      st.picks.every((p) => p && findQ(p.type, p.id))
    );
  }
  // The day's picks are chosen once, the first time the home screen needs them.
  function today() {
    const date = todayStr();
    let st = readJSON(dayKey(date), null);
    if (!valid(st, date)) {
      st = { date, picks: pick(), drill: {}, speak: {} };
      LS.set(dayKey(date), JSON.stringify(st));
    }
    st.drill ||= {};
    st.speak ||= {};
    return st;
  }
  function save(st) {
    LS.set(dayKey(st.date), JSON.stringify(st));
  }
  function attempted(p, date) {
    return LS.get(doneKey(p.type, p.id)) === date || srsGet(p.type, p.id)?.d === date;
  }
  // Keeps which picks were learned on the mission's own day (st.got), because a
  // later review moves their 'last solved' date forward.
  function remember(st) {
    const got = new Set(Array.isArray(st.got) ? st.got : []);
    const size = got.size;
    for (const p of st.picks) if (attempted(p, st.date)) got.add(unit(p));
    if (got.size !== size) {
      st.got = [...got];
      save(st);
    }
    return got;
  }
  function learned(st = today()) {
    return st.picks.every((p) => attempted(p, st.date));
  }
  function label(p) {
    const q = findQ(p.type, p.id);
    return q ? questionLabel(q) : p.id;
  }

  /* -------- 다음 날 복습 맨 앞 -------- */
  function firstRows() {
    const rows = readJSON(firstKey, []);
    return Array.isArray(rows) ? rows.filter((r) => r && r.type && r.id && r.since) : [];
  }
  function flag(p) {
    const rows = firstRows().filter((r) => unit(r) !== unit(p));
    rows.push({ type: p.type, id: p.id, since: todayStr() });
    LS.set(firstKey, JSON.stringify(rows));
  }
  function unflag(p) {
    const rows = firstRows();
    const kept = rows.filter((r) => !(unit(r) === unit(p) && r.since === todayStr()));
    if (kept.length !== rows.length) LS.set(firstKey, JSON.stringify(kept));
  }
  // IDs to put first in a review queue: flagged on an earlier day and not
  // reviewed since. An item leaves the list once a review records it.
  function firstIds() {
    const today = todayStr();
    const rows = firstRows();
    const pending = rows.filter((r) => !(srsGet(r.type, r.id)?.d > r.since));
    if (pending.length !== rows.length) LS.set(firstKey, JSON.stringify(pending));
    return new Set(pending.filter((r) => r.since < today).map((r) => r.id));
  }
  function flaggedToday() {
    const today = todayStr();
    return firstRows().filter((r) => r.since === today);
  }

  /* -------- ① 표현 3개 배우기 -------- */
  function learn() {
    savedLesson(); // drops a stale or unfinished-yesterday copy
    const saved = readJSON(lessonKey('loop'), null);
    if (saved) return resumeLesson(saved);
    const st = today();
    const queue = st.picks.filter((p) => !attempted(p, st.date)).map((p) => ({ type: p.type, id: p.id }));
    if (!queue.length) return toast('오늘의 표현 3개를 모두 배웠어요');
    startQueue('loop', queue, { kind: 'loop' });
  }

  /* -------- 어제 배운 3개 복습하기 -------- */
  // Only the expressions yesterday's mission actually taught. The row is hidden
  // when there was no mission yesterday or nothing in it was learned.
  function yesterdayPicks() {
    const date = dateKeyOffset(-1);
    const st = readJSON(dayKey(date), null);
    if (!valid(st, date)) return [];
    const got = remember(st);
    return st.picks.filter((p) => got.has(unit(p)));
  }
  // Done once each of them has been answered today (any lesson counts).
  function reviewed(picks = yesterdayPicks()) {
    const date = todayStr();
    return picks.length > 0 && picks.every((p) => attempted(p, date));
  }
  function review() {
    const picks = yesterdayPicks();
    if (!picks.length) return toast('어제 미션에서 배운 표현이 없어요');
    savedLesson();
    const saved = readJSON(lessonKey('loopreview'), null);
    if (saved) return resumeLesson(saved);
    const due = new Map(srsDueIds().map((row) => [row.id, row]));
    const date = todayStr();
    const left = picks.filter((p) => !attempted(p, date));
    const queue = (left.length ? left : picks).map((p) => due.get(p.id) || { type: p.type, id: p.id });
    startQueue('loop', queue, { kind: 'loopreview' });
  }

  /* -------- ③ 배운 표현 말해보기 -------- */
  // Two situations per expression that differ from the one just learned,
  // interleaved so the same expression does not come twice in a row.
  function speakQueue(st) {
    const day = Math.floor(Date.parse(st.date) / 86400000);
    const rounds = [[], []];
    for (const p of st.picks) {
      const n = reviewVariants(findQ(p.type, p.id)).length;
      if (!n) continue;
      const first = day % n;
      const revs = n > 1 ? [first + 1, ((first + 1) % n) + 1] : [1, 1];
      revs.forEach((rev, i) => rounds[i].push({ type: p.type, id: p.id, rev, format: 'speech', loop: true }));
    }
    return rounds.flat();
  }
  function speak() {
    const st = today();
    if (!learned(st)) return toast('먼저 ① 표현 3개 배우기를 끝내 주세요');
    savedLesson();
    const saved = readJSON(lessonKey('loopspeak'), null);
    if (saved) return resumeLesson(saved);
    st.speak = { results: {} };
    save(st);
    startQueue('loop', speakQueue(st), { kind: 'loopspeak' });
  }
  // Called by submitAnswer instead of recordAnswer: no SRS stage, gold or points.
  function answered(item, feedback) {
    const st = today();
    const results = (st.speak.results ||= {});
    (results[unit(item)] ||= []).push(!!feedback.ok && !feedback.skipped);
    if (S.qi === S.q.length - 1) {
      st.speak.done = true;
      for (const p of st.picks) {
        if ((results[unit(p)] || []).some((ok) => !ok)) flag(p);
      }
    }
    save(st);
  }
  function speakMissed(st = today()) {
    const results = st.speak.results || {};
    return st.picks.filter((p) => (results[unit(p)] || []).some((ok) => !ok));
  }

  /* -------- ② 이동 중 머릿속 연습 -------- */
  function drillRows(st) {
    return st.picks.map((p) => ({ ...p, ...Commute.rowFor(p.type, p.id) }));
  }
  function startDrill() {
    const st = today();
    if (!learned(st)) return toast('먼저 ① 표현 3개 배우기를 끝내 주세요');
    drill = { index: 0, phase: 'ready', seq: 0, rows: drillRows(st), shown: false };
    go('loopdrill');
  }
  async function play() {
    const d = drill;
    if (!d) return;
    const seq = ++d.seq;
    const row = d.rows[d.index];
    d.phase = 'playing';
    d.shown = false;
    render();
    const steps = [...koSteps(row.ko), { wait: 2000, think: true }, { lang: 'en', text: row.en, answer: true }];
    const ok = await playNarration(steps, {
      background: true,
      onStep(step) {
        if (drill !== d || d.seq !== seq || !step.answer) return;
        d.shown = true;
        render();
      },
    });
    if (drill !== d || d.seq !== seq) return;
    d.phase = 'rate';
    d.shown = true;
    if (!ok) toast('음성을 재생하지 못했어요. 문장을 보고 골라 주세요');
    render();
  }
  function rate(value) {
    const d = drill;
    if (!d || d.phase !== 'rate' || !['ok', 'unsure', 'wrong'].includes(value)) return;
    const st = today();
    const row = d.rows[d.index];
    (st.drill.ratings ||= {})[unit(row)] = value;
    if (value === 'ok') {
      // A later correct rating today replaces an earlier one, unless ③ missed it.
      if (!speakMissed(st).some((p) => unit(p) === unit(row))) unflag(row);
    } else flag(row);
    if (d.index + 1 >= d.rows.length) {
      st.drill.done = true;
      save(st);
      d.phase = 'done';
      return render();
    }
    save(st);
    d.index++;
    play();
  }
  function again() {
    if (drill && drill.phase !== 'done') play();
  }
  function leaveDrill() {
    if (drill) drill.seq++;
    drill = null;
    stopNarration();
    goHome();
  }
  function viewDrill() {
    const d = drill;
    if (!d) {
      queueMicrotask(goHome);
      return '<main class="wrap"></main>';
    }
    const row = d.rows[d.index];
    const done = d.phase === 'done';
    const status = {
      ready: '준비되면 시작을 눌러 주세요',
      playing: d.shown ? '정답을 듣고 있어요' : '한국어를 듣고 영어로 떠올려 보세요',
      rate: '떠올린 영어가 맞았나요?',
      done: '연습을 마쳤어요',
    }[d.phase];
    const body = done
      ? `<p class="loop-drill-done">${ic('check', 22)} 애매하거나 틀린 표현은 내일 복습 맨 앞에 둘게요.</p>
         <button class="primary" onclick="Loop.leaveDrill()">홈으로</button>`
      : `<div class="loop-drill-card">
          <small id="loop-drill-status" role="status">${status}</small>
          <p class="loop-drill-ko">${esc(row.ko)}</p>
          <b class="loop-drill-en" lang="en">${d.shown ? esc(row.en) : '···'}</b>
        </div>
        ${
          d.phase === 'ready'
            ? `<button class="primary" onclick="Loop.play()">${ic('play', 20)} 시작</button>`
            : d.phase === 'rate'
              ? `<div class="loop-rate" role="group" aria-label="스스로 채점">
              <button onclick="Loop.rate('ok')">맞음</button>
              <button onclick="Loop.rate('unsure')">애매</button>
              <button onclick="Loop.rate('wrong')">틀림</button></div>
              <button class="loop-again" onclick="Loop.again()">${ic('speaker', 18)} 다시 듣기</button>`
              : ''
        }`;
    return `<main class="wrap loop-drill">
      <div class="nav"><button class="iconbtn" onclick="Loop.leaveDrill()" aria-label="홈으로 돌아가기">${ic('back', 20)}</button>
      <h1>이동 중 머릿속 연습</h1><span class="loop-count">${done ? d.rows.length : d.index + 1} / ${d.rows.length}</span></div>
      ${body}
      <p class="loop-guide">한국어를 들은 뒤 2초 동안 영어로 떠올리고, 정답을 들은 다음 스스로 채점해요. 화면을 꺼도 소리는 이어져요.</p>
    </main>${tabBar('home')}`;
  }

  /* -------- 홈 카드 -------- */
  function card() {
    const st = today();
    remember(st);
    const isLearned = learned(st);
    const spoke = !!st.speak.done;
    const drilled = !!st.drill.done;
    const tomorrow = dateKeyOffset(1);
    const booked = st.picks.filter((p) => srsGet(p.type, p.id)?.due === tomorrow).length;
    const front = flaggedToday().length;
    const past = yesterdayPicks();
    const pastDone = reviewed(past);
    const done = Number(isLearned) + Number(spoke) + Number(isLearned) + Number(past.length > 0 && pastDone);
    const total = past.length ? 4 : 3;
    const names = st.picks.map(label);
    const step = (n, state, title, detail, action, button, optional = false) => {
      const locked = state === 'locked';
      const mark = state === 'done' ? ic('check', 17) : n === 0 ? ic('refresh', 16) : n;
      return `<li class="loop-step ${state}">
        <i aria-hidden="true">${mark}</i>
        <span><b>${title}${optional ? ' <em>선택</em>' : ''}</b><small>${detail}</small></span>
        ${
          action
            ? `<button type="button" onclick="${action}" ${locked ? 'disabled' : ''} aria-label="${title} ${button}">${button}</button>`
            : `<span class="loop-auto">${state === 'done' ? '완료' : '자동'}</span>`
        }</li>`;
    };
    const lock = '① 표현 3개 배우기를 끝내면 열려요';
    return `<section class="surface loop" aria-labelledby="loop-title">
      <div class="pair"><h2 id="loop-title">오늘의 미션</h2><b>${done}<span> / ${total}</span></b></div>
      <ol class="loop-steps">
        ${past.length ? step(0, pastDone ? 'done' : 'open', '어제 배운 ' + past.length + '개 복습하기', esc(past.map(label).join(' · ')), 'Loop.review()', pastDone ? '다시' : '시작') : ''}
        ${step(1, isLearned ? 'done' : 'open', '표현 3개 배우기', esc(names.join(' · ')), isLearned ? '' : 'Loop.learn()', st.picks.some((p) => attempted(p, st.date)) ? '이어서' : '시작')}
        ${step(2, drilled ? 'done' : isLearned ? 'open' : 'locked', '이동 중 머릿속 연습', isLearned ? '한국어를 듣고 2초 뒤 정답 듣기' : lock, 'Loop.startDrill()', drilled ? '다시' : '시작', true)}
        ${step(3, spoke ? 'done' : isLearned ? 'open' : 'locked', '배운 표현 말해보기', isLearned ? (spoke ? '못 말한 표현 ' + speakMissed(st).length + '개' : '표현마다 새 상황 2개 · 6문제') : lock, 'Loop.speak()', spoke ? '다시' : '시작')}
        ${step(4, isLearned ? 'done' : 'locked', '내일 복습', isLearned ? '내일 복습 탭에 ' + booked + '개가 나와요' + (front ? ' · 맨 앞 ' + front + '개' : '') : '①을 끝내면 자동으로 예약돼요', '', '')}
      </ol></section>`;
  }

  return { today, learned, card, learn, review, yesterdayPicks, noteLearned: () => remember(today()), speak, answered, speakQueue, startDrill, play, rate, again, leaveDrill, viewDrill, firstIds, flag, speakMissed };
})();
function loopCard() {
  return Loop.card();
}
function viewLoopDrill() {
  return Loop.viewDrill();
}
function loopFirstIds() {
  return Loop.firstIds();
}
