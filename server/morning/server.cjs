// Run behind a same-origin HTTPS proxy. The only push payload is a wake-up signal.
const http = require('node:http');
const { createHash, createECDH, ECDH } = require('node:crypto');
const { DatabaseSync } = require('node:sqlite');
const webpush = require('web-push');

const clocks = new Map();
function localClock(timeZone, now) {
  if (!clocks.has(timeZone)) {
    clocks.set(
      timeZone,
      new Intl.DateTimeFormat('sv-SE', {
        timeZone,
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        hourCycle: 'h23',
      })
    );
  }
  const fields = Object.fromEntries(
    clocks
      .get(timeZone)
      .formatToParts(now)
      .map((x) => [x.type, x.value])
  );
  const date = `${fields.year}-${fields.month}-${fields.day}`;
  return { date, time: fields.hour + ':' + fields.minute, day: new Date(date).getUTCDay() };
}

function allowedEndpoint(endpoint) {
  if (typeof endpoint !== 'string' || endpoint.length > 2048) return false;
  const url = new URL(endpoint);
  if (url.href !== endpoint || url.protocol !== 'https:' || url.port || url.username || url.password || url.hash) return false;
  // Keep the push relay limited to the providers used by the supported browsers.
  const { hostname, pathname } = url;
  return (
    (hostname === 'fcm.googleapis.com' && /^\/(fcm\/send|wp)\/.+/.test(pathname)) ||
    (hostname === 'updates.push.services.mozilla.com' && pathname.startsWith('/wpush/')) ||
    (/^(?:[a-z0-9-]+\.)?push\.apple\.com$/.test(hostname) && pathname.length > 1) ||
    (/^[a-z0-9-]+\.notify\.windows\.com$/.test(hostname) && pathname.length > 1)
  );
}

function subscriptionOf({ endpoint, keys }) {
  if (
    !allowedEndpoint(endpoint) ||
    typeof keys?.p256dh !== 'string' ||
    typeof keys.auth !== 'string' ||
    !/^[\w-]{87}$/.test(keys.p256dh) ||
    !/^[\w-]{22}$/.test(keys.auth)
  )
    throw Error('subscription');
  const point = Buffer.from(keys.p256dh, 'base64url');
  if (point[0] !== 4) throw Error('point');
  ECDH.convertKey(point, 'prime256v1'); // validate the actual curve point
  return { endpoint, keys: { auth: keys.auth, p256dh: keys.p256dh } };
}

function scheduleOf({ days, time, zone }) {
  if (
    !Array.isArray(days) ||
    !days.length ||
    days.length > 7 ||
    days.some((n) => !Number.isInteger(n) || n < 0 || n > 6)
  )
    throw Error('days');
  if (typeof time !== 'string' || !/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) throw Error('time');
  if (typeof zone !== 'string' || zone.length > 64 || !/^[A-Za-z0-9_+/-]+$/.test(zone)) throw Error('zone');
  const canonical = new Intl.DateTimeFormat('en', { timeZone: zone }).resolvedOptions().timeZone;
  return { days: [...new Set(days)], time, zone: canonical };
}

function createMorning({ filename, origin, publicKey, send }) {
  const db = new DatabaseSync(filename);
  db.exec(`CREATE TABLE IF NOT EXISTS morning (
    id TEXT PRIMARY KEY, endpoint TEXT UNIQUE NOT NULL, subscription TEXT NOT NULL,
    schedule TEXT NOT NULL, lastDate TEXT NOT NULL DEFAULT '', touched INTEGER NOT NULL
  );`);
  const save = db.prepare(`INSERT INTO morning(id, endpoint, subscription, schedule, touched)
      VALUES (?, ?, ?, ?, unixepoch())
      ON CONFLICT(id) DO UPDATE SET subscription=excluded.subscription, endpoint=excluded.endpoint,
        schedule=excluded.schedule, touched=excluded.touched`);
  const erase = db.prepare('DELETE FROM morning WHERE id=?');
  const all = db.prepare('SELECT id, subscription, schedule, lastDate FROM morning');
  const reserve = db.prepare(
    'UPDATE morning SET lastDate=? WHERE id=? AND lastDate<>? AND schedule=? AND subscription=?'
  );
  const expired = db.prepare('DELETE FROM morning WHERE id=? AND subscription=?');
  const stale = db.prepare("DELETE FROM morning WHERE touched < unixepoch('now', '-90 days')");

  async function tick(now = new Date()) {
    stale.run();
    const batch = [];
    for (const row of all.all()) {
      const plan = JSON.parse(row.schedule);
      const { date, time, day } = localClock(plan.zone, now);
      if (date === row.lastDate || plan.time !== time || !plan.days.includes(day)) continue;
      if (!reserve.run(date, row.id, date, row.schedule, row.subscription).changes) continue;
      batch.push(
        send(JSON.parse(row.subscription), JSON.stringify({ kind: 'morning' }), {
          TTL: 900,
          urgency: 'normal',
          timeout: 10000,
        }).catch((error) => {
          if ([404, 410].includes(error.statusCode)) expired.run(row.id, row.subscription);
          else console.warn('Morning delivery failed', Number(error.statusCode) || 'network');
        })
      );
      if (batch.length === 20) await Promise.all(batch.splice(0));
    }
    await Promise.all(batch);
  }

  const server = http.createServer(async (req, res) => {
    function respond(status, data) {
      res.writeHead(status, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
      res.end(JSON.stringify(data));
    }
    if (req.method === 'GET' && req.url === '/config') return respond(200, { publicKey });
    if (
      req.headers.origin !== origin ||
      req.method !== 'POST' ||
      req.headers['content-type']?.split(';')[0] !== 'application/json'
    )
      return respond(403, {});
    try {
      let raw = '';
      for await (const chunk of req) {
        raw += chunk;
        if (raw.length > 8192) return respond(413, {});
      }
      const data = JSON.parse(raw);
      if (typeof data.token !== 'string' || !/^[a-f0-9]{64}$/.test(data.token)) return respond(403, {});
      const id = createHash('sha256').update(data.token).digest('hex');
      if (req.url === '/unsubscribe') erase.run(id);
      else if (req.url === '/subscribe') {
        const plan = scheduleOf(data);
        const sub = subscriptionOf(data.subscription);
        save.run(id, sub.endpoint, JSON.stringify(sub), JSON.stringify(plan));
      } else return respond(404, {});
      respond(200, { ok: true });
    } catch {
      respond(400, { ok: false });
    }
  });
  return { server, tick, close: () => db.close() };
}

if (require.main === module) {
  const { VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY, VAPID_SUBJECT, APP_ORIGIN, MORNING_DB, PORT } = process.env;
  if (!MORNING_DB || !APP_ORIGIN || new URL(APP_ORIGIN).origin !== APP_ORIGIN)
    throw Error('Set MORNING_DB and APP_ORIGIN.');
  const pair = createECDH('prime256v1');
  pair.setPrivateKey(Buffer.from(VAPID_PRIVATE_KEY || '', 'base64url'));
  if (pair.getPublicKey().toString('base64url') !== VAPID_PUBLIC_KEY) throw Error('Mismatched VAPID keys.');
  webpush.setVapidDetails(VAPID_SUBJECT, VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY);
  const app = createMorning({
    filename: MORNING_DB,
    origin: APP_ORIGIN,
    publicKey: VAPID_PUBLIC_KEY,
    send: (...args) => webpush.sendNotification(...args),
  });
  app.server.listen(Number(PORT || 8812), '127.0.0.1');
  const run = () => app.tick().catch(() => console.warn('Morning scheduler unavailable'));
  setInterval(run, 30000);
  run();
}

module.exports = { createMorning, localClock };
