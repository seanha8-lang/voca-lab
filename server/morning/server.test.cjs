// Local HTTP + real VAPID encryption, no requests to a push service.
const assert = require('node:assert/strict');
const { test } = require('node:test');
const { randomBytes } = require('node:crypto');
const webpush = require('web-push');
const { createMorning } = require('./server.cjs');

const origin = 'https://app.example.org';
const vapid = webpush.generateVAPIDKeys();
webpush.setVapidDetails('mailto:owner@example.org', vapid.publicKey, vapid.privateKey);
const plan = {
  token: randomBytes(32).toString('hex'),
  subscription: {
    endpoint: 'https://fcm.googleapis.com/fcm/send/test',
    keys: { auth: randomBytes(16).toString('base64url'), p256dh: webpush.generateVAPIDKeys().publicKey },
  },
  days: [1, 3],
  time: '08:00',
  zone: 'Asia/Seoul',
};

async function fixture(t) {
  const calls = [];
  const app = createMorning({
    filename: ':memory:',
    origin,
    publicKey: vapid.publicKey,
    send: async (sub, payload, options) => {
      calls.push(webpush.generateRequestDetails(sub, payload, options));
      if (sub.endpoint.endsWith('expired')) throw { statusCode: 410 };
    },
  });
  await new Promise((resolve) => app.server.listen(0, '127.0.0.1', resolve));
  t.after(() => {
    app.server.close();
    app.close();
  });
  const base = 'http://127.0.0.1:' + app.server.address().port;
  const request = (data = plan, action = '/subscribe', site = origin) =>
    fetch(base + action, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Origin: site },
      body: JSON.stringify(data),
    });
  return { request, tick: (time) => app.tick(new Date(time)), base, calls };
}

test('weekday schedule uses device timezone and sends only an encrypted tick once, can change and cancel', async (t) => {
  const { request, tick, base, calls } = await fixture(t);
  assert.deepEqual(await (await fetch(base + '/config')).json(), { publicKey: vapid.publicKey });
  assert.equal((await request()).status, 200);
  await tick('2026-03-01T22:59Z'); // Monday 07:59 KST
  assert.equal(calls.length, 0);
  await tick('2026-03-01T23:00Z');
  await tick('2026-03-01T23:00:30Z');
  await tick('2026-03-02T23:00Z'); // Tuesday
  assert.equal(calls.length, 1);
  assert.equal(calls[0].headers['Content-Encoding'], 'aes128gcm');
  assert.equal(calls[0].headers.TTL, 900);
  assert.ok(!calls[0].body.includes('morning'));
  assert.equal((await request({ ...plan, time: '09:15' })).status, 200);
  await tick('2026-03-03T23:00Z');
  assert.equal(calls.length, 1);
  await tick('2026-03-04T00:15Z');
  assert.equal(calls.length, 2);
  await request({ token: plan.token }, '/unsubscribe');
  await tick('2026-03-09T00:15Z');
  assert.equal(calls.length, 2);
});

test('DST fall-back does not duplicate a push and an expired subscription is removed', async (t) => {
  const { request, tick, calls } = await fixture(t);
  const sunday = { ...plan, time: '01:30', zone: 'America/New_York', days: [0] };
  await request(sunday);
  await tick('2026-11-01T05:30Z');
  await tick('2026-11-01T06:30Z');
  assert.equal(calls.length, 1);
  await request({
    ...sunday,
    subscription: { ...plan.subscription, endpoint: plan.subscription.endpoint + '-expired' },
  });
  await tick('2026-11-08T06:30Z');
  await tick('2026-11-15T06:30Z');
  assert.equal(calls.length, 2);
});

test('invalid origins, malformed schedules, unknown push hosts and endpoint takeover are refused', async (t) => {
  const { request } = await fixture(t);
  assert.equal((await request(plan, '/subscribe', 'https://elsewhere.example.org')).status, 403);
  assert.equal((await request({ ...plan, token: '123' })).status, 403);
  for (const patch of [
    { days: [] },
    { days: [8] },
    { zone: 'Not_a_zone' },
    { time: '24:00' },
    { subscription: { ...plan.subscription, endpoint: 'https://example.org/fcm/send/test' } },
  ]) {
    assert.equal((await request({ ...plan, ...patch })).status, 400);
  }
  assert.equal((await request()).status, 200);
  assert.equal((await request({ ...plan, token: randomBytes(32).toString('hex') })).status, 400);
});
