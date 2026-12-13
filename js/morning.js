// Morning English. Time, progress, goals and review queues use the device's local calendar.
let morningReady = null;
function prepareMorning(due, schedule) {
  const saved = savedLesson();
  const left = goalV() - dailyCount();
  morningReady = null;
  if (saved) return saved.q.slice(saved.qi);
  if (left <= 0) return [];
  const queue = buildDaily(left, due, schedule);
  morningReady = { day: todayStr(), left, queue };
  return queue;
}

function morningQueue(left) {
  const ready = morningReady;
  morningReady = null;
  if (S.screen !== 'home' || !ready || ready.day !== todayStr() || ready.left !== left) return null;
  return ready.queue;
}

// Both skipped and failed attempts enter the SRS. Only report a mistake with evidence.
function morningMistake(row) {
  if (row.stage !== 0 || !row.d) return false;
  const attempts = questionInsight(row.id).recent.filter((sample) => sample.day === row.d);
  if (!attempts.length) return LS.get(doneKey(row.type, row.id)) === row.d;
  return attempts.some((sample) => !sample.ok && !sample.reveal && !sample.skipped);
}

function morningGreeting(due, queue, left, savedLine, wrong) {
  const hour = new Date().getHours();
  const greeting = hour < 12 ? '좋은 아침!' : hour < 18 ? '오후 영어' : '저녁 영어';
  if (savedLine) return `${greeting} ${savedLine}`;
  if (!left)
    return hour >= 18 && due.length
      ? `목표 달성! 복습 ${due.length}개가 남았어요.`
      : '해냈어요! 오늘 목표 달성!';
  if (hour >= 18) {
    if (due.length) return `하루를 마치며 복습 ${due.length}개 어때요?`;
    return `오늘이 가기 전 ${left}문제만 더 풀어요!`;
  }
  if (hour >= 12)
    return dailyCount() ? `오후에도 이어가요! ${left}문제 남았어요.` : `오후엔 ${left}문제로 영어 한 걸음!`;
  if (wrong) return '좋은 아침! 어제 틀린 문제부터 풀어요.';
  if (due.length) return '좋은 아침! 복습부터 시작해요.';
  const first = queue[0];
  const pack = first && qPack(first.type, findQ(first.type, first.id));
  const topic =
    first?.type === 'g'
      ? '문법'
      : first?.type === 'e'
        ? '실전 표현'
        : { travel: '여행 영어', biz: '업무 영어', daily: '일상 영어' }[pack] || '어휘';
  return `좋은 아침! ${topic}부터 시작해요.`;
}

function reminderPlan() {
  const row = readJSON('vl.morning.plan', {});
  const days = [1, 2, 3, 4, 5, 6, 0];
  const selected = days.filter((day) => Array.isArray(row?.days) && row.days.includes(day));
  return {
    time: /^([01]\d|2[0-3]):[0-5]\d$/.test(row?.time) ? row.time : '08:00',
    days: selected.length ? selected : days,
    zone: Intl.DateTimeFormat().resolvedOptions().timeZone,
  };
}

// This aggregate remains on the device. Do not send the answer history to the push server.
function morningSnapshot() {
  const due = {},
    mistakes = {};
  for (const row of reviewSchedule()) {
    if (row.due <= todayStr() && isDoneToday(row.type, row.id)) continue;
    due[row.due] = (due[row.due] || 0) + 1;
    if (morningMistake(row)) {
      mistakes[row.d] = (mistakes[row.d] || 0) + 1;
    }
  }
  return { date: todayStr(), goal: goalV(), completed: dailyCount(), due, mistakes };
}

// Called in a worker too. Make date keys at local noon, including on DST boundaries.
function morningMessage(snapshot, now = new Date()) {
  if (!snapshot) return '오늘의 맞춤 영어 학습이 준비됐어요.';
  const key = (d) =>
    [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((n) => String(n).padStart(2, '0')).join('-');
  const today = key(now);
  const previous = key(new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1, 12));
  const wrong = snapshot.mistakes[previous] || 0;
  const due = Object.entries(snapshot.due).reduce((n, [day, count]) => n + (day <= today ? count : 0), 0);
  const left = Math.max(0, snapshot.goal - (snapshot.date === today ? snapshot.completed : 0));
  if (!left)
    return due
      ? `오늘 목표 달성! 복습할 문제가 ${due}개 남았어요.`
      : '오늘 목표 달성! 가볍게 영어로 말해 볼까요?';
  if (wrong) return `어제 틀린 문제 ${wrong}개가 있어요. 복습부터 시작할까요?`;
  if (due) return `오늘 복습할 문제가 ${due}개 있어요. 함께 풀어 봐요!`;
  return left === snapshot.goal
    ? `오늘의 맞춤 영어 ${left}문제가 준비됐어요.`
    : `목표까지 ${left}문제 남았어요. 이어서 풀어 볼까요?`;
}

function morningStore(scope, value) {
  return new Promise((resolve, reject) => {
    const open = indexedDB.open('vocalab-morning:' + scope, 1);
    open.onupgradeneeded = () => open.result.createObjectStore('device');
    open.onerror = () => reject(open.error);
    open.onsuccess = () => {
      const db = open.result;
      const writing = value !== undefined;
      const tx = db.transaction('device', writing ? 'readwrite' : 'readonly');
      const store = tx.objectStore('device');
      const request = !writing
        ? store.get('summary')
        : value
          ? store.put(value, 'summary')
          : store.delete('summary');
      tx.oncomplete = () => resolve(request.result);
      tx.onabort = () => reject(tx.error);
      db.close();
    };
  });
}

const morningLink = { busy: false, verified: '', notice: '', scope: '', summary: '', checked: false };
function morningApi() {
  const path = document.querySelector('meta[name="vocalab-push"]')?.content;
  if (!path || !path.startsWith('/') || !window.isSecureContext) return '';
  const url = new URL(path, location.href);
  return url.origin === location.origin && url.pathname.endsWith('/') ? url.pathname : '';
}

async function morningRequest(action, data) {
  const base = morningApi();
  if (!base) throw Error('server');
  const control = new AbortController();
  const timer = setTimeout(() => control.abort(), 8000);
  try {
    const response = await fetch(base + action, {
      signal: control.signal,
      credentials: 'omit',
      redirect: 'error',
      cache: 'no-store',
      ...(data && {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      }),
    });
    if (!response.ok) throw Error('server');
    const result = await response.json();
    if (data && result.ok !== true) throw Error('registration');
    return result;
  } finally {
    clearTimeout(timer);
  }
}

function morningRefresh() {
  const box = document.querySelector('.morning-settings');
  if (box) box.outerHTML = notificationSettings();
}

function changeMorning(control) {
  const plan = reminderPlan();
  if (control.type === 'time') {
    if (!control.value) {
      control.value = plan.time;
      return;
    }
    plan.time = control.value;
  } else {
    const day = Number(control.dataset.day);
    if (plan.days.includes(day) && plan.days.length === 1) return toast('요일을 하나 이상 선택해 주세요.');
    plan.days = plan.days.includes(day) ? plan.days.filter((n) => n !== day) : [...plan.days, day];
    control.setAttribute('aria-pressed', String(plan.days.includes(day)));
  }
  LS.set('vl.morning.plan', JSON.stringify(plan));
  morningLink.notice = '';
  if (LS.get('vl.morning.enabled') === '1') syncMorning();
  else if (control.type !== 'time') {
    const day = control.dataset.day;
    morningRefresh();
    document.querySelector(`.morning-days [data-day="${day}"]`)?.focus({ preventScroll: true });
  }
}

function morningToken() {
  let token = LS.get('vl.morning.token');
  if (!token) {
    token = [...crypto.getRandomValues(new Uint8Array(32))]
      .map((n) => n.toString(16).padStart(2, '0'))
      .join('');
    LS.set('vl.morning.token', token);
    if (LS.get('vl.morning.token') !== token) throw Error('storage');
  }
  return token;
}

async function syncMorning(interactive = false) {
  if (morningLink.busy || (!interactive && LS.get('vl.morning.enabled') !== '1')) return;
  morningLink.busy = morningLink.checked = true;
  morningLink.verified = morningLink.notice = '';
  morningRefresh();
  try {
    if (Notification.permission !== 'granted') throw Error('permission');
    const { publicKey } = await morningRequest('config');
    if (!/^[\w-]{87}$/.test(publicKey)) throw Error('vapid');
    const reg = await navigator.serviceWorker.getRegistration();
    if (!reg?.active || !reg.pushManager) throw Error('worker');
    const token = morningToken();
    const applicationServerKey = Uint8Array.from(
      atob(publicKey.replace(/-/g, '+').replace(/_/g, '/') + '='),
      (c) => c.charCodeAt(0)
    );
    const subscription =
      (await reg.pushManager.getSubscription()) ||
      (interactive &&
        (await reg.pushManager.subscribe({
          userVisibleOnly: true,
          applicationServerKey,
        })));
    // A rotated VAPID key cannot deliver to a subscription created with the old one.
    const oldKey = new Uint8Array(subscription?.options?.applicationServerKey);
    if (oldKey.length && applicationServerKey.some((byte, i) => byte !== oldKey[i])) throw Error('key');
    if (!subscription) throw Error('subscription');
    const plan = reminderPlan();
    await morningRequest('subscribe', { token, ...plan, subscription: subscription.toJSON() });
    LS.set('vl.morning.enabled', '1');
    morningLink.scope = reg.scope;
    morningLink.verified = JSON.stringify(plan);
    morningLink.summary = '';
    saveMorningSummary();
  } catch {
    morningLink.notice =
      LS.get('vl.morning.enabled') === '1'
        ? '예약을 확인할 수 없어요. 이전 일정이 남아 있을 수 있어요.'
        : '예약을 완료하지 못했어요. 알림 권한과 서버 연결을 확인해 주세요.';
  } finally {
    morningLink.busy = false;
    morningRefresh();
  }
}

async function disableMorning() {
  if (morningLink.busy) return;
  morningLink.busy = true;
  morningLink.verified = '';
  morningRefresh();
  try {
    const token = LS.get('vl.morning.token');
    if (!token) throw Error('token');
    await morningRequest('unsubscribe', { token });
    LS.del('vl.morning.enabled');
    morningLink.notice = '예약 알림을 껐어요.';
    const reg = await navigator.serviceWorker?.getRegistration().catch(() => null);
    if (reg) {
      await morningStore(reg.scope, null).catch(() => {});
      const subscription = await reg.pushManager?.getSubscription().catch(() => null);
      if (subscription) await subscription.unsubscribe().catch(() => {});
    }
    morningLink.scope = morningLink.summary = '';
  } catch {
    morningLink.notice = '해제를 확인할 수 없어요. 다시 시도하거나 사이트 알림 권한을 꺼 주세요.';
  } finally {
    morningLink.busy = false;
    morningRefresh();
  }
}

async function toggleReminder() {
  if (morningLink.busy) return;
  if (LS.get('vl.morning.enabled') === '1') return disableMorning();
  if (!window.isSecureContext || !('Notification' in window)) return;
  try {
    let permission = Notification.permission;
    if (permission === 'default') permission = await Notification.requestPermission();
    if (permission !== 'granted') {
      morningLink.notice = '알림 허용이 필요해요. 예약된 알림은 없어요.';
    } else if (morningApi()) {
      return syncMorning(true);
    } else {
      // A single local preview, only when requested. It never marks scheduling as active.
      const body = morningMessage(morningSnapshot());
      const reg = await navigator.serviceWorker?.getRegistration().catch(() => null);
      if (reg?.active && reg.showNotification) {
        await reg.showNotification('보카랩 · 알림 미리보기', { body, tag: 'morning-preview' });
      } else toast(body);
      morningLink.notice = '미리보기예요. 발송 서버가 연결되지 않아 예약되지 않았어요.';
    }
  } catch {
    morningLink.notice = '미리보기를 표시할 수 없어요. 알림은 예약되지 않았어요.';
  }
  morningRefresh();
}

function saveMorningSummary() {
  if (!morningLink.verified || !morningLink.scope) return;
  const snapshot = morningSnapshot();
  const serialized = JSON.stringify(snapshot);
  if (morningLink.summary === serialized) return;
  morningLink.summary = serialized;
  morningStore(morningLink.scope, snapshot).catch(() => {
    morningLink.summary = '';
  });
}

function morningRendered() {
  if (LS.get('vl.morning.enabled') !== '1' || !morningApi()) return;
  if (!morningLink.checked) syncMorning();
  else if (S.screen === 'home' || S.fb || S.gramFb || S.screen === 'result') saveMorningSummary();
}

if (typeof window !== 'undefined' && typeof document !== 'undefined') {
  if (window.isSecureContext && location.protocol !== 'file:')
    navigator.serviceWorker?.addEventListener('message', (event) => {
      if (
        event.data?.kind !== 'show-morning' ||
        S.sheet ||
        !['home', 'learn', 'my', 'talk', 'review', 'study'].includes(S.screen)
      )
        return;
      goHome();
    });
  window.addEventListener('storage', () => {
    morningReady = null;
  });
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && S.screen === 'home' && !S.sheet) render();
    if (!document.hidden && LS.get('vl.morning.enabled') === '1' && morningApi()) syncMorning();
  });
  // Keep a dashboard left open across noon or sunset current without replacing active dialogs.
  let period = Math.floor(new Date().getHours() / 6);
  setInterval(() => {
    const current = Math.floor(new Date().getHours() / 6);
    if (current !== period && !document.hidden && S.screen === 'home' && !S.sheet) render();
    period = current;
  }, 60000);
}
