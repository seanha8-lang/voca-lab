/* 실제 음성 발음 — iOS는 탭한 그 순간 안에서 cancel→speak를 바로 불러야 소리가 나요 */
var _enVoice = null,
  _voiceHooked = false;
function enVoiceOf(syn) {
  var vs = [];
  try {
    vs = syn.getVoices ? syn.getVoices() || [] : [];
  } catch (e) {
    vs = [];
  }
  var fallback = null;
  for (var i = 0; i < vs.length; i++) {
    var lg = (vs[i].lang || '').replace('_', '-');
    if (!/^en/i.test(lg)) continue;
    if (/^en-US/i.test(lg)) return vs[i];
    if (!fallback) fallback = vs[i];
  }
  return fallback;
}
function hookVoices(syn) {
  if (_voiceHooked) return;
  _voiceHooked = true;
  try {
    if (syn.addEventListener)
      syn.addEventListener('voiceschanged', function () {
        _enVoice = enVoiceOf(syn) || _enVoice;
      });
    else
      syn.onvoiceschanged = function () {
        _enVoice = enVoiceOf(syn) || _enVoice;
      };
  } catch (e) {}
}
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
function markSpeaking(el, src) {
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
    if (src) {
      src.onended = done;
      src.onerror = done;
    }
    setTimeout(done, 9000);
    return done;
  } catch (e) {}
}
/* ---- 실제 mp3 재생 : 개별 mp3 파일을 바로 재생해요 ---- */
var _vlAudio = null,
  _vlDone = null,
  _vlPlayId = 0;
function vlKey(t) {
  return String(t == null ? '' : t)
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}
function clipOf(t) {
  if (typeof AUDIO_MAP === 'undefined') return null;
  var k = vlKey(t);
  var c = AUDIO_MAP[k];
  // Several recordings were indexed with a space before punctuation.
  if (!c) c = AUDIO_MAP[k.replace(/(\S)([.!?])$/, '$1 $2')];
  if (!c) c = AUDIO_MAP[k.replace(/(\S), /g, '$1 , ')];
  if (!c) c = AUDIO_MAP[k.replace(/[\.!?,;:\u2026]+$/, '')];
  return typeof c === 'string' ? c : null;
}
function audioSrcOf(t) {
  return clipOf(t) || '';
}
function stopSpeakClip() {
  ++_vlPlayId;
  try {
    if (_vlAudio) {
      _vlAudio.onended = null;
      _vlAudio.onerror = null;
      _vlAudio.pause();
    }
  } catch (e) {}
  var d = _vlDone;
  _vlDone = null;
  if (d) {
    try {
      d();
    } catch (e) {}
  }
}
function playClip(src, el, text) {
  if (!src) return false;
  stopSpeakClip();
  const pid = _vlPlayId;
  const fallback = () => {
    // Audio.onerror and play().catch can both fire on a single missing clip.
    if (pid !== _vlPlayId) return;
    stopSpeakClip();
    speakSynth(text, el);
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
    _vlDone = el ? markSpeaking(el, null) : null;
    _vlAudio.onended = function () {
      if (pid === _vlPlayId) stopSpeakClip();
    };
    _vlAudio.onerror = fallback;
    _vlAudio.src = src;
    var pr = _vlAudio.play();
    if (pr && pr.catch) pr.catch(fallback);
    return true;
  } catch (e) {
    stopSpeakClip();
    return false;
  }
}
function speakSynth(t, el) {
  var syn = typeof window !== 'undefined' ? window.speechSynthesis : null;
  if (!syn || typeof SpeechSynthesisUtterance === 'undefined') {
    toast('이 기기에서는 발음이 나오지 않아요');
    return false;
  }
  try {
    hookVoices(syn);
    syn.cancel();
    var u = new SpeechSynthesisUtterance(t);
    u.lang = 'en-US';
    u.rate = 0.92;
    if (!_enVoice) _enVoice = enVoiceOf(syn);
    if (_enVoice) {
      u.voice = _enVoice;
      if (_enVoice.lang) u.lang = String(_enVoice.lang).replace('_', '-');
    }
    const pid = _vlPlayId;
    const done = el && markSpeaking(el, u);
    u.onerror = (event) => {
      if (pid !== _vlPlayId) return;
      if (done) done();
      if (!['canceled', 'interrupted'].includes(event.error))
        toast('영어 음성을 재생하지 못했어요. 기기의 영어 음성과 연결 상태를 확인해 주세요.');
    };
    syn.speak(u);
    return true;
  } catch (e) {
    toast('이 기기에서는 발음이 나오지 않아요');
    return false;
  }
}
function speak(text, el) {
  var t = String(text == null ? '' : text)
    .replace(/\s+/g, ' ')
    .trim();
  if (!t) return false;
  var c = clipOf(t);
  if (c && navigator.onLine !== false) {
    window.speechSynthesis?.cancel();
    if (playClip(c, el, t)) return true;
  }
  stopSpeakClip();
  return speakSynth(t, el);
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
