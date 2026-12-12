const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

// A controlled Audio double lets a blocked play() finish after a second tap.
// Promise rejection and the media error event can arrive in either order.
function player() {
  const plays = [];
  const utterances = [];
  const notices = [];
  const speechSynthesis = {
    cancel() {},
    getVoices: () => [{ lang: 'ko_KR' }, { lang: 'en_GB' }, { lang: 'en_US' }],
    speak: (utterance) => utterances.push(utterance),
  };
  class Audio {
    style = {};
    setAttribute() {}
    pause() {}
    play() {
      return new Promise((resolve, reject) => {
        plays.push({ src: this.src, fail: this.onerror, end: this.onended, reject, resolve });
      });
    }
  }
  class SpeechSynthesisUtterance {
    constructor(text) {
      this.text = text;
    }
  }
  const app = vm.createContext({
    document: { body: { appendChild() {} } },
    navigator: { onLine: true },
    window: { speechSynthesis },
    SpeechSynthesisUtterance,
    Audio,
    toast: (message) => notices.push(message),
  });
  for (const file of ['data/dictionary.js', 'js/audio.js']) {
    vm.runInContext(fs.readFileSync(path.join(__dirname, '..', file), 'utf8'), app, { filename: file });
  }
  return { app, utterances, notices, plays };
}

const milk = 'We ran out of milk.';

test('uses the exact recording and retains the apostrophe in a contraction', () => {
  const { app, utterances, plays } = player();
  assert.ok(app.speak('  We   ran out of MILK.  '));
  assert.equal(plays[0].src, app.AUDIO_MAP[milk.toLowerCase()]);
  plays[0].end();
  assert.equal(app.clipOf('milk!'), app.AUDIO_MAP.milk);
  assert.equal(app.clipOf('we’re'), app.AUDIO_MAP["we're"]);
  assert.notEqual(app.clipOf("we're"), app.clipOf('were'));
  delete app.AUDIO_MAP["we're"];
  assert.ok(app.clipOf('were'));
  assert.equal(app.clipOf("we're"), null);
  assert.equal(app.clipOf('constructor'), null);
  app.speak('we’re');
  assert.equal(plays.length, 1);
  assert.equal(utterances[0].text, 'we’re');
});

test('offline or missing recordings use the current line and an English voice', () => {
  const { app, utterances, plays } = player();
  const revised = 'We have run out of milk.';
  delete app.AUDIO_MAP[revised.toLowerCase()];
  app.speak(revised);
  app.navigator.onLine = false;
  app.speak(milk);
  assert.deepEqual(
    utterances.map((u) => u.text),
    [revised, milk]
  );
  assert.equal(utterances[0].lang, 'en-US');
  assert.equal(plays.length, 0);
});

test('recovers old final punctuation spacing without substituting a changed line', () => {
  const { app } = player();
  const old = 'the work is ahead of schedule .';
  assert.ok(app.AUDIO_MAP[old]);
  assert.equal(app.clipOf('The work is ahead of schedule.'), app.AUDIO_MAP[old]);
  assert.notEqual(app.clipOf('The work is behind schedule.'), app.AUDIO_MAP[old]);
});

test('v105 and v142 retain their recordings after removing a space before a comma', () => {
  const { app } = player();
  for (const line of ['For here, please.', 'The sentence is redundant, so you can delete it.']) {
    const old = line.toLowerCase().replace(', ', ' , ');
    assert.ok(app.AUDIO_MAP[old]);
    assert.equal(app.clipOf(line), app.AUDIO_MAP[old]);
  }
});

test('a failed clip synthesizes once even when both error signals arrive', async () => {
  for (const eventFirst of [true, false]) {
    const { app, utterances, plays } = player();
    app.speak(milk);
    const clip = plays[0];
    if (eventFirst) clip.fail();
    clip.reject(new Error('playback failed'));
    await Promise.resolve();
    if (!eventFirst) clip.fail();
    assert.deepEqual(
      utterances.map((u) => u.text),
      [milk]
    );
  }
});

test('a superseded or stopped clip cannot interrupt a newer request', async () => {
  const { app, utterances, plays, notices } = player();
  app.speak(milk);
  app.speak('milk');
  plays[0].end();
  plays[0].fail();
  plays[0].reject(new Error('superseded'));
  await Promise.resolve();
  assert.equal(utterances.length, 0);
  plays[1].fail();
  assert.deepEqual(
    utterances.map((u) => u.text),
    ['milk']
  );
  app.speak(milk);
  app.stopSpeakClip();
  plays[2].fail();
  plays[2].reject(new Error('stopped'));
  await Promise.resolve();
  assert.equal(utterances.length, 1);
  assert.equal(notices.length, 0);
});

test('synchronous player failure also falls back to synthesis', () => {
  const { app, utterances } = player();
  app.Audio.prototype.play = () => {
    throw new Error('unsupported codec');
  };
  app.speak(milk);
  assert.deepEqual(
    utterances.map((u) => u.text),
    [milk]
  );
});

test('a usable recording still plays without speech synthesis, and missing support is announced', () => {
  for (const unsupported of ['synthesis', 'utterance']) {
    const { app, plays, notices } = player();
    if (unsupported === 'synthesis') delete app.window.speechSynthesis;
    else delete app.SpeechSynthesisUtterance;
    assert.ok(app.speak(milk));
    assert.equal(notices.length, 0);
    plays[0].fail();
    assert.match(notices[0], /발음이 나오지 않아요/);
    app.navigator.onLine = false;
    assert.equal(app.speak(milk), false);
    assert.equal(notices.length, 2);
    assert.equal(app.speak('   '), false);
    assert.equal(notices.length, 2);
  }
});

test('synthesis errors notify the learner, explicit cancellation is silent', () => {
  const { app, utterances, notices } = player();
  app.navigator.onLine = false;
  for (const error of ['canceled', 'interrupted', 'language-unavailable']) {
    app.speak(milk);
    utterances.at(-1).onerror({ error });
  }
  assert.equal(notices.length, 1);
  assert.match(notices[0], /영어 음성/);
});

test('a stale synthesis failure cannot report an error on a later request', () => {
  const { app, utterances, notices } = player();
  app.navigator.onLine = false;
  app.speak(milk);
  app.speak('milk');
  utterances[0].onerror({ error: 'synthesis-failed' });
  assert.equal(notices.length, 0);
  utterances[1].onerror({ error: 'synthesis-failed' });
  assert.equal(notices.length, 1);
});
