const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

// 자동 듣기(말하기 탭)는 화면이 꺼지거나 다른 앱으로 가도 이어져야 합니다.
// 그러려면 문장 사이의 쉼도 실제 (무음) 소리로 재생하고, 녹음이 없는 조각은
// 숨겨진 상태에서 기기 음성을 기다리지 않고 건너뛰며, 전화 같은 외부 중단을
// 알려야 합니다.
function player({ hidden = false } = {}) {
  const plays = [];
  const utterances = [];
  const notices = [];
  const speechSynthesis = {
    cancel() {},
    getVoices: () => [{ lang: 'ko_KR' }, { lang: 'en_US' }],
    speak: (utterance) => utterances.push(utterance),
  };
  class Audio {
    style = {};
    paused = true;
    ended = false;
    setAttribute() {}
    pause() {
      this.paused = true;
    }
    play() {
      this.paused = false;
      return new Promise((resolve, reject) => {
        plays.push({ audio: this, src: this.src, end: this.onended, reject, resolve });
      });
    }
  }
  class SpeechSynthesisUtterance {
    constructor(text) {
      this.text = text;
    }
  }
  let blobs = 0;
  const app = vm.createContext({
    document: { body: { appendChild() {} }, hidden },
    navigator: { onLine: true },
    window: { speechSynthesis },
    SpeechSynthesisUtterance,
    Audio,
    Blob,
    URL: { createObjectURL: () => 'blob:silence-' + ++blobs },
    toast: (message) => notices.push(message),
    setTimeout,
    clearTimeout,
  });
  for (const file of ['data/dictionary.js', 'js/audio.js']) {
    vm.runInContext(fs.readFileSync(path.join(__dirname, '..', file), 'utf8'), app, { filename: file });
  }
  return { app, utterances, notices, plays };
}

const milk = 'We ran out of milk.';

test('a background playlist plays its pauses as silence on the same element', async () => {
  const { app, plays } = player();
  const done = app.playNarration([{ lang: 'en', text: milk }, { wait: 3000 }, { lang: 'en', text: milk }], {
    background: true,
  });
  assert.equal(plays.length, 1);
  plays[0].end();
  assert.equal(plays.length, 2, 'the 3-second pause starts at once as audio');
  assert.match(plays[1].src, /^blob:silence/);
  assert.equal(plays[1].audio, plays[0].audio, 'one tap-authorized element for every clip');
  plays[1].end();
  assert.equal(plays[2].src, app.AUDIO_MAP[milk.toLowerCase()]);
  plays[2].end();
  assert.equal(await done, true);
  // The same length of silence is built once.
  assert.equal(app.silenceSrc(3000), plays[1].src);
});

test('a lesson outside auto-listen still waits with a timer', () => {
  const { app, plays } = player();
  app.playNarration([{ lang: 'en', text: milk }, { wait: 3000 }, { lang: 'en', text: milk }]);
  plays[0].end();
  assert.equal(plays.length, 1);
  app.stopNarration();
});

test('a pause from a phone call or Siri is reported, the app’s own pause is not', () => {
  const { app, plays } = player();
  let interrupted = 0;
  app.playNarration([{ lang: 'en', text: milk }], { background: true, onInterrupt: () => interrupted++ });
  const { audio } = plays[0];
  app.pauseNarration();
  audio.onpause?.();
  assert.equal(interrupted, 0);
  app.resumeNarration();
  assert.equal(plays.length, 2, 'resume continues the same clip');
  audio.paused = true;
  audio.onpause();
  assert.equal(interrupted, 1);
  // The pause that precedes ended is not an interruption.
  audio.ended = true;
  audio.onpause();
  assert.equal(interrupted, 1);
  app.stopNarration();
});

test('returning to the app restarts a clip the system paused, never one the learner paused', () => {
  const { app, plays } = player();
  app.playNarration([{ lang: 'en', text: milk }], { background: true });
  plays[0].audio.paused = true;
  app.narrationKick();
  assert.equal(plays.length, 2);
  app.pauseNarration();
  app.narrationKick();
  assert.equal(plays.length, 2);
  app.stopNarration();
});

test('while hidden, an unrecorded fragment is skipped without waiting for device speech', async () => {
  const { app, plays, utterances, notices } = player({ hidden: true });
  const done = app.playNarration(
    [{ lang: 'ko', text: '녹음이 없는 문장' }, { lang: 'en', text: milk }],
    { background: true }
  );
  assert.equal(utterances.length, 0);
  assert.equal(notices.length, 0);
  assert.equal(plays[0].src, app.AUDIO_MAP[milk.toLowerCase()]);
  plays[0].end();
  assert.equal(await done, true);
});

test('every sentence auto-listen can play has a recording in every Korean voice', () => {
  const context = vm.createContext({ console, crypto });
  const html = fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8');
  for (const [, file] of html.matchAll(/script src="([^"]+)/g)) {
    vm.runInContext(fs.readFileSync(path.join(__dirname, '..', file), 'utf8'), context, { filename: file });
  }
  const report = vm.runInContext(
    `(() => {
      const missing = new Set(), files = new Set();
      let steps = 0;
      const rows = Commute.allRows();
      for (const row of rows) for (const step of Commute.steps(row)) {
        if (step.wait != null) continue;
        const text = String(step.text || '').replace(/\\s+/g, ' ').trim();
        if (!text) continue;
        steps++;
        const clip = step.lang === 'ko' ? koClip(text) : termClip(text);
        if (!clip) missing.add(step.lang + ': ' + text);
        else if (step.lang === 'ko') files.add(clip);
      }
      return { rows: rows.length, steps, missing: [...missing], files: [...files] };
    })()`,
    context
  );
  assert.ok(report.rows > 1000, 'speaking topics and every lesson variant');
  assert.deepEqual([...report.missing].slice(0, 10), []);
  const absent = [];
  for (const file of report.files) {
    for (const dir of ['clips/ko/', 'clips/ko-injoon/', 'clips/ko-hyunsu/']) {
      const target = path.join(__dirname, '..', file.replace(/^clips\/ko\//, dir));
      if (!fs.existsSync(target)) absent.push(target);
    }
  }
  assert.deepEqual(absent.slice(0, 10), []);
});
