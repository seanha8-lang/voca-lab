/* ---------------- 오답노트 ---------------- */
function openNotes(type) {
  S.screen = 'notes';
  if (type) S.noteTab = type;
  S.noteOpen = '';
  S.sheet = '';
  S.delAsk = '';
  LS.set('vl.flag.note', todayStr());
  render();
  scrollTop();
}

function viewNotes() {
  var type = S.noteTab === 'gram' ? 'gram' : 'vocab';
  var list = noteList(type);
  var nV = noteList('vocab').length,
    nG = noteList('gram').length;
  var cards = '';

  for (var i = 0; i < list.length; i++) {
    var n = list[i],
      open = S.noteOpen === n.id + type;
    var title = n.word;
    var sub =
      n.type === 'vocab'
        ? (n.mean || '') + ' · ' + n.count + '번 틀림'
        : '내 문장: ' + (n.my || '') + ' · ' + n.count + '번 틀림';
    var body = '';
    if (open) {
      if (n.type === 'vocab') {
        body =
          '<div class="notebody">' +
          '<div class="kv"><span>문제</span><b>' +
          esc(n.ko) +
          '</b></div>' +
          '<div class="kv"><span>내 답</span><b class="wrong">' +
          esc(n.my) +
          '</b></div>' +
          '<div class="kv"><span>정답</span><b class="right">' +
          tapWords(n.word) +
          ' <span style="color:var(--ink3);font-weight:600">' +
          esc(n.ipa || '') +
          '</span></b></div>' +
          '<div class="kv"><span>뜻</span><b>' +
          esc(n.mean || '') +
          '</b></div>' +
          '<div class="rowbtns">' +
          '<button class="ok" data-text="' +
          esc(n.word) +
          '" onclick="speakText(this)">발음 듣기</button>' +
          '<button class="danger" data-nid="' +
          n.id +
          '" onclick="delNote(this)">' +
          (S.delAsk === n.id ? '정말 삭제할까요?' : '삭제') +
          '</button>' +
          '</div></div>';
      } else {
        body =
          '<div class="notebody">' +
          '<div class="kv"><span>문제</span><b>' +
          esc(n.ko) +
          '</b></div>' +
          '<div class="kv"><span>내 문장</span><b class="wrong">' +
          esc(n.my) +
          '</b></div>' +
          '<div class="kv"><span>모범 답안</span><b class="right">' +
          tapWords(n.model) +
          '</b></div>' +
          '<div class="rowbtns">' +
          '<button class="ok" data-text="' +
          esc((n.model || '').split(' / ')[0]) +
          '" onclick="speakText(this)">발음 듣기</button>' +
          '<button class="danger" data-nid="' +
          n.id +
          '" onclick="delNote(this)">' +
          (S.delAsk === n.id ? '정말 삭제할까요?' : '삭제') +
          '</button>' +
          '</div></div>';
      }
    }
    if (open) {
      const review = noteExplanation(n);
      if (review) body += renderExplanation(review.q, review.fb);
    }
    cards +=
      '<div class="notecard"' +
      (open ? ' style="border-color:var(--purple)"' : '') +
      '>' +
      '<button class="notehead' +
      (open ? ' open' : '') +
      '" data-nid="' +
      n.id +
      '" onclick="toggleNote(this)">' +
      '<div class="nw"><b>' +
      esc(title) +
      '</b><small>' +
      esc(sub) +
      '</small></div>' +
      '<span class="chev">' +
      ic('chev', 16) +
      '</span></button>' +
      body +
      '</div>';
  }

  if (!cards) {
    cards =
      '<div class="empty"><span class="em">' +
      (type === 'vocab' ? '📝' : '✏️') +
      '</span>' +
      '<b>아직 오답이 없어요</b><p>틀린 문제가 생기면 여기에 자동으로 쌓여요.<br>틀린 문장이 가장 좋은 복습 재료예요.</p></div>';
  }

  var reviewBtn = list.length
    ? '<button class="btn-main ghost" style="margin-bottom:12px" onclick="startReview()">' +
      ic('refresh', 18) +
      ' 오답 다시 풀기' +
      (reviewBonusToday() ? ' <small style="font-size:10px">골드 2배</small>' : '') +
      '</button>'
    : '';

  return (
    '<div class="wrap">' +
    topNav(
      '오답노트',
      '<div class="gempill"><span class="gem">📝</span><b class="num">' + (nV + nG) + '</b></div>'
    ) +
    '<div class="tabs"><button class="' +
    (type === 'vocab' ? 'on' : '') +
    '" onclick="setNoteTab(\'vocab\')">어휘 ' +
    nV +
    '</button>' +
    '<button class="' +
    (type === 'gram' ? 'on' : '') +
    '" onclick="setNoteTab(\'gram\')">문법 ' +
    nG +
    '</button></div>' +
    reviewBtn +
    cards +
    '</div>'
  );
}

function startReview() {
  const type = S.noteTab === 'gram' ? 'g' : 'v';
  const queue = noteList(S.noteTab)
    .map((n) => ({ id: n.id, type: n.id[0], rep: true, part: n.id[0] === 'e' && type === 'g' ? 1 : 0 }))
    .filter((row) => findQ(row.type, row.id))
    .slice(0, goalV());
  startQueue(type, queue, { kind: 'review', bonus: reviewBonusToday() });
}
function setNoteTab(t) {
  S.noteTab = t;
  S.noteOpen = '';
  S.delAsk = '';
  render();
}

function toggleNote(el) {
  var id = dset(el, 'nid');
  var key = id + (S.noteTab === 'gram' ? 'gram' : 'vocab');
  S.noteOpen = S.noteOpen === key ? '' : key;
  S.delAsk = '';
  LS.set('vl.flag.note', todayStr());
  render();
}

function delNote(el) {
  var id = dset(el, 'nid');
  if (S.delAsk !== id) {
    S.delAsk = id;
    render();
    return;
  }
  LS.del('vl.note.' + id);
  S.delAsk = '';
  S.noteOpen = '';
  render();
  toast('오답노트에서 지웠어요');
}

/* ---------------- 단어장 ---------------- */
function viewWordbook() {
  var list = wordList();
  var cards = '';
  for (var i = 0; i < list.length; i++) {
    var w = list[i];
    var text = [w.w, w.mean, w.ex].join(' ');
    cards +=
      '<div class="wcard" data-t="' +
      esc(text) +
      '">' +
      '<div class="wtop"><b>' +
      tapWords(w.w) +
      '</b><span class="ipa">' +
      esc(w.ipa || '') +
      '</span>' +
      '<button class="spk" data-text="' +
      esc(w.w) +
      '" onclick="speakText(this)" aria-label="발음 듣기">' +
      ic('speaker', 16) +
      '</button></div>' +
      '<div class="wmean">' +
      esc(w.pos || '') +
      ' · ' +
      esc(w.mean || '') +
      '</div>' +
      (w.ex ? '<div class="wex">' + tapWords(w.ex) + '<br>' + esc(w.exKo || '') + '</div>' : '') +
      '<div class="rowbtns"><button class="danger" data-wid="' +
      esc(w.w) +
      '" onclick="delWord(this)">' +
      (S.delAsk === 'w:' + w.w ? '정말 삭제할까요?' : '삭제') +
      '</button></div>' +
      '</div>';
  }
  if (!cards) {
    cards =
      '<div class="empty"><span class="em">📚</span><b>단어장이 비어 있어요</b>' +
      '<p>퀴즈에서 <b>단어장 저장</b>을 누르면<br>여기에 단어가 쌓여요.</p></div>';
  }

  return (
    '<div class="wrap">' +
    topNav(
      '내 단어장',
      '<div class="gempill"><span class="gem">📚</span><b class="num" id="wbCount">' +
        list.length +
        '</b></div>'
    ) +
    '<div class="searchbox">' +
    ic('search', 18) +
    '<input type="search" placeholder="저장한 단어를 검색해 보세요" oninput="wbFilter(this)" aria-label="단어 검색">' +
    '</div>' +
    cards +
    '<button class="btn-main" style="margin-top:12px" onclick="startVocab()">' +
    ic('book', 18) +
    ' 어휘 학습하기</button>' +
    '</div>'
  );
}

function wbFilter(el) {
  var q = String((el && el.value) || '')
    .toLowerCase()
    .trim();
  var n = 0;
  try {
    var items = document.querySelectorAll('.wcard');
    for (var i = 0; i < items.length; i++) {
      var t = (items[i].getAttribute('data-t') || '').toLowerCase();
      var show = !q || t.indexOf(q) >= 0;
      items[i].style.display = show ? '' : 'none';
      if (show) n++;
    }
  } catch (e) {}
  var c = document.getElementById('wbCount');
  if (c) c.textContent = n;
}

function delWord(el) {
  var w = dset(el, 'wid');
  if (S.delAsk !== 'w:' + w) {
    S.delAsk = 'w:' + w;
    render();
    return;
  }
  LS.del('vl.vocab.' + wordKey(w));
  S.delAsk = '';
  render();
  toast('단어장에서 지웠어요');
}
function reviewCard(schedule = reviewSchedule(), due = srsDueIds(null, schedule)) {
  const byType = (type) => due.filter((row) => row.type === type).length;
  const dv = byType('v'),
    dg = byType('g'),
    de = byType('e'),
    n = due.length;
  const any = schedule.length > 0;
  const next = schedule.find((row) => row.due > todayStr())?.due;
  if (n > 0) {
    const left = Math.max(0, goalV() - dailyCount());
    const saved = savedLesson();
    const planned = saved ? saved.q.slice(saved.qi) : buildDaily(left, due, schedule);
    const scheduled = new Set(planned.map((item) => item.id));
    const extra = due.filter((item) => !scheduled.has(item.id));
    const mistakes = extra.filter((item) => item.stage === 0).length;
    return (
      '<section class="rvc">' +
      '<div class="rvc-top"><span>🔁</span>오늘 복습할 문제 <span class="num">' +
      n +
      '</span>개</div>' +
      '<div class="rvc-sub">어제 틀린 문제와 오래 밀린 복습부터 나와요.</div>' +
      (extra.length
        ? '<div class="rvc-sub">추가로 복습할 문제 ' +
          extra.length +
          '개' +
          (mistakes ? ' · 오답 ' + mistakes + '개 포함' : '') +
          '</div>'
        : '') +
      '<div class="rvc-row"><span class="chip">어휘 ' +
      dv +
      '</span><span class="chip">문법 ' +
      dg +
      '</span><span class="chip">표현 ' +
      de +
      '</span>' +
      '<button class="go" onclick="startSrsReview()">복습 시작</button></div>' +
      '</section>'
    );
  }
  if (!any) {
    return (
      '<section class="rvc">' +
      '<div class="rvc-top"><span>🔁</span>빼먹지 않는 자동 복습</div>' +
      '<div class="rvc-sub">푼 문제는 1일 → 3일 → 7일 → 30일 뒤에 다시 나와요. 틀리면 다음 날 바로 다시 봐요.</div>' +
      '</section>'
    );
  }
  return (
    '<section class="rvc">' +
    '<div class="rvc-top"><span>✅</span>오늘 복습은 다 했어요</div>' +
    '<div class="rvc-sub">1일 → 3일 → 7일 → 30일 간격으로 다시 만나요.</div>' +
    '<div class="quiet">' +
    (next ? '다음 복습 · ' + next.slice(5).replace('-', '/') : '새 문제를 풀면 복습 일정이 잡혀요') +
    '</div>' +
    '</section>'
  );
}
/* ---------------- 유형별 약점 진단 ---------------- */
function reviewCategory(type, q) {
  const category = qCat(type, q);
  if (type !== 'g' || category !== '기타') return category;
  const skill = questionSkills(q, questionInsight(q.id))[0];
  return skill === 'grammar' ? category : WEAKNESS.skills[skill] || category;
}
function catStats(type) {
  var list = type === 'v' ? VOCAB : GRAMMAR;
  var map = {},
    order = [],
    i,
    q,
    a,
    cat;
  for (i = 0; i < list.length; i++) {
    q = list[i];
    cat = reviewCategory(type, q);
    a = questionInsight(q.id);
    if (!map[cat]) {
      map[cat] = { cat: cat, o: 0, n: 0 };
      order.push(cat);
    }
    map[cat].o += a.correct;
    map[cat].n += a.wrong;
  }
  var out = [];
  for (i = 0; i < order.length; i++) {
    var r = map[order[i]];
    if (r.o + r.n > 0) out.push(r);
  }
  out.sort(function (x, y) {
    return x.o / (x.o + x.n) - y.o / (y.o + y.n);
  });
  return out;
}
function weakBars(type) {
  var rows = catStats(type),
    html = '';
  for (var i = 0; i < rows.length; i++) {
    var r = rows[i],
      tot = r.o + r.n,
      pc = Math.round((r.o / tot) * 100);
    var col = pc >= 80 ? 'var(--green)' : pc >= 50 ? 'var(--gold)' : 'var(--red)';
    html +=
      '<div class="wkrow"><span class="nm">' +
      esc(qCatName(type, r.cat)) +
      '</span>' +
      '<div class="track"><i style="width:' +
      pc +
      '%;background:' +
      col +
      '"></i></div>' +
      '<span class="pc">' +
      pc +
      '%<small> ' +
      tot +
      '문제</small></span></div>';
  }
  return html;
}
function weakestOf() {
  var vs = catStats('v'),
    gs = catStats('g'),
    all = [],
    i;
  for (i = 0; i < vs.length; i++) all.push({ type: 'v', cat: vs[i].cat, o: vs[i].o, n: vs[i].n });
  for (i = 0; i < gs.length; i++) all.push({ type: 'g', cat: gs[i].cat, o: gs[i].o, n: gs[i].n });
  all.sort(function (a, b) {
    return a.o / (a.o + a.n) - b.o / (b.o + b.n);
  });
  return all.find((row) => row.o + row.n >= WEAKNESS.minSamples && row.n >= 2) || null;
}
function weakPanel() {
  var vb = weakBars('v'),
    gb = weakBars('g'),
    w = weakestOf(),
    body = '';
  if (!vb && !gb) {
    body =
      '<div class="empty" style="padding:16px"><span class="em">🔍</span><b>아직 진단할 기록이 없어요</b><p>문제를 몇 개 풀면 유형별 정답률이 여기에 바로 보여요.</p></div>';
  } else {
    if (vb)
      body += '<div class="legend"><span><i style="background:#8B72FF"></i>어휘 유형</span></div>' + vb;
    if (gb)
      body +=
        '<div class="legend" style="margin-top:10px"><span><i style="background:#3B82F6"></i>문법 유형</span></div>' +
        gb;
    if (w && w.n > 0 && Math.round((w.o / (w.o + w.n)) * 100) < 90) {
      var tot = w.o + w.n,
        pc = Math.round((w.o / tot) * 100);
      body +=
        '<div class="wkfocus"><b>추천 연습 · ' +
        esc(qCatName(w.type, w.cat)) +
        ' ' +
        pc +
        '%</b>' +
        '<p>기록된 ' +
        tot +
        '문제 중 ' +
        w.o +
        '개를 맞혔어요. 이 유형만 모아서 바로 연습해 볼까요?</p>' +
        '<button class="btn-main" onclick="startWeakSet(\'' +
        w.type +
        "','" +
        w.cat +
        '\')">' +
        ic('play', 17) +
        ' 약점 집중 연습 시작</button></div>';
    } else {
      body +=
        '<div class="wkgood"><b>연습 기록을 더 살펴볼게요</b><p>여러 번 어려웠던 유형이 보이면 연습을 추천해 드려요.</p></div>';
    }
  }
  return (
    '<section class="panel"><div class="panel-head"><h3>유형별 약점 진단</h3><span class="link">풀었던 문제 전체</span></div>' +
    body +
    '</section>' +
    insightSummary()
  );
}
function startWeakSet(type, cat) {
  var list = type === 'v' ? VOCAB : GRAMMAR;
  var items = [],
    i,
    q,
    a;
  for (i = 0; i < list.length; i++) {
    q = list[i];
    if (reviewCategory(type, q) !== cat) continue;
    a = questionInsight(q.id);
    items.push({ id: q.id, rep: !!a.lastDay, score: weaknessScore(weaknessFactors(a)) });
  }
  if (!items.length) {
    toast('이 유형 문제가 아직 없어요');
    return;
  }
  items.sort(function (x, y) {
    return y.score - x.score;
  });
  var queue = [];
  for (i = 0; i < items.length && queue.length < goalV(); i++)
    queue.push({ id: items[i].id, rep: items[i].rep });
  startQueue(type, queue, { kind: 'weak' });
  toast(qCatName(type, cat) + ' 유형 ' + queue.length + '문제를 골랐어요');
}
