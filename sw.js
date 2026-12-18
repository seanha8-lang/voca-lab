// Bump this version for each new static bundle. Separate caches per Pages project.
if (typeof importScripts === 'function') importScripts('./push-worker.js');
const scope = self.registration.scope;
const prefix = 'vocalab:' + scope + ':';
const cacheName = prefix + 'v2.9.0';
const assets = [
  'index.html',
  'icon-512.png',
  'fonts/Inter.woff2',
  'fonts/Pretendard.woff2',
  'manifest.json',
  'apple-touch-icon.png',
  'icon-192.png',
  'css/tokens.css',
  'css/base.css',
  'css/components.css',
  'css/learning.css',
  'css/mascot.css',
  'css/home.css',
  'css/responsive.css',
  'css/speech.css',
  'css/shop.css',
  'css/search.css',
  'data/dictionary.js',
  'data/speech-audio.js',
  'data/term-audio.js',
  'data/explain-audio.js',
  'data/ko-audio.js',
  'data/vocabulary.js',
  'data/vocabulary-extra.js',
  'data/vocabulary-notes.js',
  'data/grammar.js',
  'data/grammar-extra.js',
  'data/grammar-notes.js',
  'data/grammar-notes-extra.js',
  'data/expressions.js',
  'data/expressions-extra.js',
  'data/speaking.js',
  'data/speech-accepted.js',
  'data/speaking-legacy.js',
  'data/speaking-extra.js',
  'data/catalog.js',
  'js/storage.js',
  'js/state.js',
  'js/srs.js',
  'js/audio.js',
  'js/wardrobe.js',
  'js/mascot.js',
  'data/learning-config.js',
  'data/review-variants.js',
  'data/review-variants-extra.js',
  'js/analytics.js',
  'js/learning-engine.js',
  'js/rewards.js',
  'js/speaking.js',
  'js/views/learning.js',
  'js/views/expressions.js',
  'js/views/review.js',
  'js/views/profile.js',
  'js/views/shop.js',
  'js/views/sheets.js',
  'js/views/onboarding.js',
  'js/api.js',
  'js/views/league.js',
  'js/views/home.js',
  'js/router.js',
  'css/voice.css',
  'css/morning.css',
  'css/insights.css',
  'css/practice.css',
  'css/shadow.css',
  'css/recognition.css',
  'css/narration.css',
  'css/commute.css',
  'css/loop.css',
  'css/share.css',
  'js/voice.js',
  'js/diagnosis.js',
  'js/practical-tips.js',
  'js/feedback.js',
  'js/narration.js',
  'data/practice.js',
  'js/practice.js',
  'data/weakness-config.js',
  'data/practical-tips.js',
  'js/insights.js',
  'js/mistakes.js',
  'js/recognition.js',
  'js/shadow.js',
  'js/commute.js',
  'js/handsfree.js',
  'js/loop.js',
  'js/share.js',
  'js/morning.js',
  'push-worker.js',
  'js/app.js',
];
const shell = new Set(assets.map((path) => new URL(path, scope).href));
self.addEventListener('install', (event) => {
  // Take over from the old bundle on the next load instead of waiting for
  // every tab to close, which on iOS could be days.
  self.skipWaiting();
  event.waitUntil(
    (async () => {
      const cache = await caches.open(cacheName);
      await cache.addAll([...shell].map((url) => new Request(url, { cache: 'reload' })));
    })()
  );
});
self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys.filter((key) => key.startsWith(prefix) && key !== cacheName).map((key) => caches.delete(key))
      );
      await self.clients.claim();
    })()
  );
});
self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET' || !request.url.startsWith(scope)) return;
  const url = new URL(request.url);
  let key = url.href;
  if (request.mode === 'navigate') {
    url.search = '';
    url.hash = '';
    if (url.href === scope || url.href === scope + 'index.html') key = scope + 'index.html';
  }
  // Never cache a runtime response, including URLs with user-specific parameters.
  if (!shell.has(key)) return;
  event.respondWith(
    caches
      .open(cacheName)
      .then((cache) => cache.match(key))
      .then((hit) => hit || fetch(request))
  );
});
