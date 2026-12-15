function stopSpeakMark() {
  try {
    var els = document.querySelectorAll('.speaking');
    for (var i = 0; i < els.length; i++) {
      els[i].classList.remove('speaking');
      var lb = els[i].querySelector('.spklabel');
      if (lb && lb._orig !== undefined) lb.textContent = lb._orig;
    }
  } catch (e) {}
}
function markSpeaking(el) {
  try {
    stopSpeakMark();
    el.classList.add('speaking');
    var lb = el.querySelector('.spklabel');
    if (lb) {
      if (lb._orig === undefined) lb._orig = lb.textContent;
      lb.textContent = '재생 중';
    }
    var done = function () {
      try {
        el.classList.remove('speaking');
        if (lb && lb._orig !== undefined) lb.textContent = lb._orig;
      } catch (e) {}
    };
    return done;
  } catch (e) {}
}
/* ---- 실제 mp3 재생 : 개별 mp3 파일을 바로 재생해요 ---- */
var _vlAudio = null;
function vlKey(t) {
  return String(t == null ? '' : t)
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}
// Several recordings were indexed with a space before punctuation or with a
// closing period the learner's sentence does not have. Try the exact key
// first, then those recorded variants, so a near-identical sentence still
// finds its clip instead of dropping to device speech.
function clipKeys(t) {
  var k = vlKey(t);
  var keys = [k];
  var variants = [
    k.replace(/(\S)([.!?])$/, '$1 $2'),
    k.replace(/(\S), /g, '$1 , '),
    k.replace(/[\.!?,;:\u2026]+$/, ''),
  ];
  for (var i = 0; i < variants.length; i++) {
    if (variants[i] && keys.indexOf(variants[i]) < 0) keys.push(variants[i]);
  }
  return keys;
}
function clipOf(t) {
  if (typeof AUDIO_MAP === 'undefined') return null;
  var keys = clipKeys(t);
  for (var i = 0; i < keys.length; i++) {
    var c = AUDIO_MAP[keys[i]];
    if (typeof c === 'string') return c;
  }
  return null;
}
function audioSrcOf(t) {
  return clipOf(t) || '';
}
// 한국어 해설도 미리 녹음한 음원으로 재생합니다. 등록되지 않은 문장만 기기 음성을
// 씁니다(iOS 사파리·홈화면 앱에서 영어 mp3 뒤에 기기 음성이 막히는 문제).
// 세 성우는 같은 문장 목록·같은 파일 이름을 쓰고 폴더만 다릅니다.
var KO_VOICE_DIR = { sunhi: 'clips/ko/', injoon: 'clips/ko-injoon/', hyunsu: 'clips/ko-hyunsu/' };
function koreanVoiceKey() {
  var voice = typeof voicePrefs === 'function' ? voicePrefs().koreanVoice : 'sunhi';
  return KO_VOICE_DIR[voice] ? voice : 'sunhi';
}
function koClip(t) {
  if (typeof KO_AUDIO_MAP === 'undefined') return null;
  var keys = clipKeys(t),
    file = null;
  for (var i = 0; i < keys.length; i++) {
    var c = KO_AUDIO_MAP[keys[i]];
    if (typeof c === 'string') {
      file = c;
      break;
    }
  }
  if (!file) return null;
  var voice = koreanVoiceKey();
  return voice === 'sunhi' ? file : file.replace(/^clips\/ko\//, KO_VOICE_DIR[voice]);
}
// Cache the next sentence in the queue while the current one plays. iOS then
// starts the following Korean or English clip without a network stall, which
// used to read as a long pause at a language switch.
var _vlPreload = [];
function preloadClip(src) {
  if (!src || typeof Audio === 'undefined' || String(src).startsWith('data:')) return;
  for (var i = 0; i < _vlPreload.length; i++) if (_vlPreload[i].key === src) return;
  try {
    var audio = new Audio();
    audio.preload = 'auto';
    audio.setAttribute('playsinline', '');
    audio.src = src;
    if (audio.load) audio.load();
    _vlPreload.push({ key: src, audio: audio });
    if (_vlPreload.length > 6) _vlPreload.shift();
  } catch (e) {}
}
// A pause in a background playlist is played as real silence through the same
// audio element. A setTimeout gap leaves nothing playing, so iOS suspends the
// page when the screen is off or another app is in front and the next sentence
// never starts. A continuously playing element keeps the page awake and lets
// each clip start from the previous clip's ended event.
var _vlSilence = {};
function silenceSrc(ms) {
  ms = Math.max(50, Math.round(Number(ms) || 0));
  if (_vlSilence[ms]) return _vlSilence[ms];
  if (typeof Blob === 'undefined' || typeof URL === 'undefined' || !URL.createObjectURL) return null;
  try {
    // 16-bit mono PCM at the clips' 22.05 kHz: every iOS version plays it,
    // and the output does not switch sample rate between voice and silence.
    var rate = 22050,
      n = Math.round((rate * ms) / 1000),
      bytes = n * 2,
      buf = new ArrayBuffer(44 + bytes),
      v = new DataView(buf),
      text = function (at, str) {
        for (var i = 0; i < str.length; i++) v.setUint8(at + i, str.charCodeAt(i));
      };
    text(0, 'RIFF');
    v.setUint32(4, 36 + bytes, true);
    text(8, 'WAVEfmt ');
    v.setUint32(16, 16, true);
    v.setUint16(20, 1, true);
    v.setUint16(22, 1, true);
    v.setUint32(24, rate, true);
    v.setUint32(28, rate * 2, true);
    v.setUint16(32, 2, true);
    v.setUint16(34, 16, true);
    text(36, 'data');
    v.setUint32(40, bytes, true);
    return (_vlSilence[ms] = URL.createObjectURL(new Blob([buf], { type: 'audio/wav' })));
  } catch (e) {
    return null;
  }
}
// After the page returns to the front, restart a clip that the system paused
// while it was hidden. Does nothing for a job the learner paused.
function narrationKick() {
  const job = narrationJob;
  if (job && !job.paused) job.kick();
}
// A single owner covers clips, Web Speech, and silent intervals. Starting the
// first step synchronously inside the tap matters on browsers with autoplay
// restrictions. Callbacks belong to one step only, including a late rejection
// from play() after the media error event or a cancellation.
let narrationJob = null;
function narrationActive() {
  return !!narrationJob;
}
function narrationPaused() {
  return !!narrationJob?.paused;
}
function narrationDone() {
  return narrationJob?.promise || Promise.resolve(true);
}
function stopNarration() {
  narrationJob?.finish(false);
}
function stopSpeakClip() {
  stopNarration();
}
function pauseNarration() {
  const job = narrationJob;
  if (job && !job.paused) {
    job.paused = true;
    job.pause();
    job.update();
  }
}
function resumeNarration() {
  const job = narrationJob;
  if (job?.paused) {
    if (typeof voiceAbort === 'function') voiceAbort();
    job.paused = false;
    job.resume();
    job.update();
  }
}
function playNarration(steps, options = {}) {
  return beginNarration(steps, options).promise;
}

// Prefer the user's own Korean voice, then an appropriate high-quality
// local or platform voice. Never substitute an English reader for Korean.
function narrationVoice(voices, korean, selected) {
  const pattern = korean ? /^ko(?:[-_]|$)/i : /^en(?:[-_]|$)/i;
  const candidates = voices.filter(v => pattern.test(v.lang));
  if (!korean) return candidates.find(v => /^en[-_]US/i.test(v.lang)) || candidates[0];
  if (selected === undefined && typeof LS !== 'undefined') selected = LS.get('vl.voice.ko');
  const preferred = candidates.find(v => selected && (v.voiceURI || v.name) === selected);
  if (preferred) return preferred;
  function quality(v) {
    const name = v.name || '';
    return (/ko[-_]KR/i.test(v.lang) ? 10 : 0) +
      (/natural|neural|enhanced|premium|고급|자연스러운/i.test(name) ? 8 : 0) +
      (/yuna|sunhi|heami|jiyoung|유나|선히|혜미|지영|여성|female/i.test(name) ? 5 : 0) +
      (v.localService ? 2 : 0) + (v.default ? 1 : 0);
  }
  return candidates.sort((a, b) => quality(b) - quality(a))[0];
}

function beginNarration(steps, options) {
  if (typeof voiceAbort === 'function') voiceAbort();
  if (typeof pauseShadow === 'function' && S.screen === 'shadow') pauseShadow();
  stopNarration();
  let resolve;
  const promise = new Promise((done) => {
    resolve = done;
  });
  const pref = typeof voicePrefs === 'function' ? voicePrefs() : {};
  const syn = typeof window !== 'undefined' ? window.speechSynthesis : null;
  const clearMark = options.el && markSpeaking(options.el);
  const warned = new Set();
  const noop = () => {};
  let timer,
    id = 0,
    index = 0;
  const job = {
    promise,
    feedback: options.feedback,
    seek(to) {
      if (narrationJob !== job || !steps[to]) return;
      index = to;
      if (!job.paused) return advance();
      release();
      options.onStep?.(steps[to], to);
      job.resume = advance;
    },
    paused: false,
    started: false,
    pause: noop,
    resume: noop,
    clear: noop,
    kick: noop,
    update() {
      if (typeof updateNarrationUI === 'function') updateNarrationUI();
    },
    finish(ok) {
      if (narrationJob !== job) return;
      narrationJob = null;
      release();
      if (typeof voiceAudioStopped === 'function') voiceAudioStopped();
      clearMark?.();
      resolve(ok);
      job.update();
    },
  };
  narrationJob = job;
  // Ignore callbacks before cancelling audio. Several mobile synths fire
  // "interrupted" or even "end" synchronously when cancel() is called.
  function release() {
    id++;
    if (timer != null) clearTimeout(timer);
    const clear = job.clear;
    job.clear = job.pause = job.resume = job.kick = noop;
    clear();
  }
  function warn(lang, message) {
    if (warned.has(lang)) return;
    warned.add(lang);
    if (typeof toast === 'function') toast(message);
  }
  // One place decides which recording a step plays, for playback and preload.
  function stepSource(step, text, ko) {
    if (ko) return koClip(text);
    // termClip() tries the sentence recordings first, then the term and
    // explanation recordings. Auto-listen used clipOf() alone and sent about
    // a third of its English to device speech although a recording existed.
    const terms = (job.feedback || options.background) && typeof termClip === 'function';
    return step.clip || (terms ? termClip(text) : clipOf(text));
  }
  function waitFor(ms) {
    const waitId = id;
    let remaining = Math.max(0, Number(ms) || 0),
      started;
    job.pause = () => {
      clearTimeout(timer);
      remaining = Math.max(0, remaining - (Date.now() - started));
    };
    job.resume = () => {
      started = Date.now();
      timer = setTimeout(() => {
        if (waitId === id && !job.paused) advance();
      }, remaining);
    };
    job.started = true;
    job.resume();
  }
  // Play one file on the shared, tap-authorized element. `failed` runs at most
  // once for this step: a media error, a rejected play() or a long stall.
  function playSource(src, rate, finished, failed) {
    const token = id;
    const fallback = () => {
      if (token === id) failed();
    };
    try {
      if (!_vlAudio) {
        _vlAudio = new Audio();
        _vlAudio.preload = 'auto';
        _vlAudio.setAttribute('playsinline', '');
        _vlAudio.setAttribute('webkit-playsinline', '');
        _vlAudio.style.display = 'none';
        if (document.body) document.body.appendChild(_vlAudio);
      }
      const audio = _vlAudio;
      job.clear = () => {
        audio.onended = audio.onerror = audio.onplaying = audio.onwaiting = audio.onpause = null;
        audio.pause();
      };
      const guard = () => {
        if (typeof setTimeout !== 'function') return;
        clearTimeout(timer);
        timer = setTimeout(fallback, 12000);
      };
      audio.onended = () => {
        if (token === id) finished();
      };
      audio.onerror = fallback;
      audio.onplaying = () => clearTimeout(timer);
      audio.onwaiting = guard;
      // iOS pauses media for a phone call, Siri, another app's audio or
      // unplugged headphones without an ended event. Without this the
      // playlist waited forever. A pause the app asked for, the pause that
      // precedes ended, and a stale event from the previous clip are ignored.
      audio.onpause = () => {
        if (token !== id || job.paused || audio.ended || !audio.paused) return;
        clearTimeout(timer);
        options.onInterrupt?.();
      };
      audio.src = src;
      audio.playbackRate = rate;
      let attempt = 0;
      job.pause = () => {
        attempt++;
        if (timer != null) clearTimeout(timer);
        audio.pause();
      };
      job.resume = () => {
        try {
          guard();
          const current = ++attempt;
          audio.play()?.catch(() => {
            if (attempt === current) fallback();
          });
          job.started = true;
        } catch {
          fallback();
        }
      };
      job.kick = () => {
        if (token === id && audio.paused && !audio.ended) job.resume();
      };
      job.resume();
    } catch {
      fallback();
    }
  }
  function advance() {
    release();
    if (job.paused) {
      job.resume = advance;
      return;
    }
    const step = steps[index++];
    if (!step) return job.finish(job.played || (!job.failed && job.started));
    options.onStep?.(step, index - 1);
    if (narrationJob !== job) return;
    if (step.wait != null) {
      const quiet = options.background && silenceSrc(step.wait);
      if (quiet) {
        job.started = true;
        return playSource(quiet, 1, advance, () => {
          release();
          waitFor(step.wait);
        });
      }
      return waitFor(step.wait);
    }
    const text = String(step.text || '')
      .replace(/\s+/g, ' ')
      .trim();
    if (!text) return advance();
    const ko = step.lang === 'ko';
    const rate = Number(job.feedback?.rate || step.rate || (ko ? pref.koreanRate : pref.englishRate)) || 1;
    function done() {
      job.played = true;
      if (!job.feedback || typeof setTimeout === 'undefined') return advance();
      const next = steps[index];
      if (next?.unit === step.unit) return advance();
      if (job.feedback.repeat) index = job.feedback.starts[step.unit];
      else if (!next) return advance();
      // Leave a short breath between sentences, never between a word
      // and the Korean particle after it. Seeking invalidates this timer.
      release();
      const cursor = id;
      job.pause = () => {
        clearTimeout(timer);
        job.resume = advance;
      };
      timer = setTimeout(() => {
        if (id === cursor && narrationJob === job && !job.paused) advance();
      }, 165);
    }
    function synthesize() {
      release();
      if (job.paused) {
        job.resume = synthesize;
        return;
      }
      const token = id;
      const fail = (code) => {
        if (token !== id) return;
        job.failed = true;
        if (!['canceled', 'interrupted', 'hidden'].includes(code)) {
          const label = ko ? '한국어' : '영어';
          warn(
            label,
            code === 'unsupported'
              ? '이 기기에서는 발음이 나오지 않아요'
              : label + ' 음성을 재생하지 못했어요. 기기의 ' + label + ' 음성과 연결 상태를 확인해 주세요.'
          );
        }
        advance();
      };
      if (!syn || typeof SpeechSynthesisUtterance === 'undefined') return fail('unsupported');
      // Device speech does not run behind a locked screen or another app.
      // Skip the unrecorded fragment instead of stalling for its timeout.
      if (options.background && typeof document !== 'undefined' && document.hidden) return fail('hidden');
      try {
        const utterance = new SpeechSynthesisUtterance(text);
        const voices = syn.getVoices?.() || [];
        const voice = narrationVoice(voices, ko);
        if (voices.length && !voice) return fail('language-unavailable');
        if (voice) utterance.voice = voice;
        utterance.lang = voice?.lang.replace('_', '-') || (ko ? 'ko-KR' : 'en-US');
        utterance.rate = rate;
        utterance.volume = 1;
        utterance.onend = () => {
          if (token === id) {
            job.clear = noop;
            done();
          }
        };
        utterance.onerror = (event) => fail(event.error);
        job.clear = () => {
          utterance.onend = utterance.onerror = noop;
          try {
            syn.cancel();
          } catch {}
        };
        // Android engines may ignore pause(). Restart only the current
        // fragment on resume instead of risking speech during a mic turn.
        job.pause = () => {
          release();
          job.resume = synthesize;
        };
        if (syn.paused) syn.resume?.();
        if (typeof setTimeout === 'function') {
          // A missing voice or an interrupted Web Speech backend sometimes
          // emits neither end nor error. Never leave the learner stuck.
          const deadline = Date.now() + 6000 + (text.length * 420) / rate;
          const check = () => {
            if (token !== id) return;
            if ((!syn.speaking && !syn.pending) || Date.now() > deadline) fail('timeout');
            else timer = setTimeout(check, 1000);
          };
          timer = setTimeout(check, 2200);
        }
        syn.speak(utterance);
        job.started = true;
      } catch {
        fail('synthesis-failed');
      }
    }
    const src = stepSource(step, text, ko);
    const ahead = steps[index];
    if (ahead && ahead.text) preloadClip(stepSource(ahead, String(ahead.text || '').replace(/\s+/g, ' ').trim(), ahead.lang === 'ko'));
    if (!src || typeof navigator === 'undefined' || (navigator.onLine === false && !src.startsWith('data:'))) return synthesize();
    playSource(src, rate, () => done(), () => synthesize());
  }
  job.update();
  advance();
  return job;
}

function speak(text, el) {
  const line = String(text ?? '').trim();
  return !!line && beginNarration([{ lang: 'en', text: line }], { el }).started;
}
function autoSpeak() {
  return LS.get('vl.pref.auto') !== '0';
}

/* ---------------- 손맛 효과음 (Web Audio) + 진동 ---------------- */
var _sfx = null,
  _sfxTapAt = 0;
function sfxOn() {
  return LS.get('vl.sfx') !== '0';
}
function toggleSfx() {
  var on = !sfxOn();
  LS.set('vl.sfx', on ? '1' : '0');
  render();
  if (on) {
    sfxCorrect();
    toast('효과음을 켰어요');
  } else toast('효과음을 껐어요');
}
function sfxCtxOf() {
  if (!sfxOn()) return null;
  try {
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!_sfx) _sfx = new AC();
    if (_sfx.state === 'suspended' && _sfx.resume) {
      try {
        _sfx.resume();
      } catch (e) {}
    }
    return _sfx;
  } catch (e) {
    return null;
  }
}
function sfxVib(p) {
  try {
    if (navigator.vibrate && sfxOn()) navigator.vibrate(p);
  } catch (e) {}
}
function sfxNote(freq, dur, vol, type, delay, glide) {
  var c = sfxCtxOf();
  if (!c) return;
  try {
    var t0 = c.currentTime + (delay || 0);
    var o = c.createOscillator(),
      g = c.createGain();
    o.type = type || 'sine';
    o.frequency.setValueAtTime(freq, t0);
    if (glide) o.frequency.exponentialRampToValueAtTime(Math.max(40, glide), t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol || 0.06), t0 + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g);
    g.connect(c.destination);
    o.start(t0);
    o.stop(t0 + dur + 0.04);
  } catch (e) {}
}
function sfxTap() {
  if (!sfxOn()) return;
  var now = Date.now();
  if (now - _sfxTapAt < 40) return;
  _sfxTapAt = now;
  sfxNote(720, 0.045, 0.05, 'triangle');
  sfxVib(7);
}
function sfxCorrect() {
  if (!sfxOn()) return;
  sfxNote(523.25, 0.22, 0.07, 'sine', 0);
  sfxNote(659.25, 0.22, 0.075, 'sine', 0.085);
  sfxNote(783.99, 0.3, 0.08, 'sine', 0.17);
  sfxVib(20);
}
function sfxWrong() {
  if (!sfxOn()) return;
  sfxNote(210, 0.13, 0.09, 'sine', 0, 140);
  sfxNote(160, 0.16, 0.085, 'sine', 0.14, 120);
  sfxVib([16, 55, 16]);
}
function sfxComplete() {
  if (!sfxOn()) return;
  sfxNote(523.25, 0.2, 0.07, 'sine', 0);
  sfxNote(659.25, 0.2, 0.075, 'sine', 0.1);
  sfxNote(783.99, 0.22, 0.08, 'sine', 0.2);
  sfxNote(1046.5, 0.42, 0.085, 'sine', 0.32);
  sfxVib([14, 45, 14, 45, 28]);
}
function sfxTick(hi) {
  sfxNote(hi ? 1180 : 880, 0.035, 0.038, 'triangle');
}
