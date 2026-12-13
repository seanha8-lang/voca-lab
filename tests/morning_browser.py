"""Local Chromium calendar + simulated Web Push API. No Supabase or provider writes."""
import os
from pathlib import Path
import unittest

import browser_smoke


class MorningBrowser(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        browser_smoke.Browser.setUpClass()

    @classmethod
    def tearDownClass(cls):
        browser_smoke.Browser.tearDownClass()

    def setUp(self):
        self.app = browser_smoke.Browser('test_offline' if self._testMethodName == 'test_worker_push' else 'runTest')
        self.app.setUp()
        self.addCleanup(self.app.tearDown)
        self.page = self.app.page
        self.page.set_default_timeout(18000)
        self.ev = self.app.ev
        self.page.clock.install(time='2026-03-01T23:00:00Z')  # Monday 8 AM KST
        self.app.start()

    def capture(self, name):
        if directory := os.getenv('VOCA_CAPTURE'):
            self.ev('document.fonts.ready')
            self.page.screenshot(path=Path(directory) / ('morning-' + name + '.png'))

    def test_local_morning_daily_queue_and_afternoon_resume(self):
        self.assertEqual(self.ev('todayStr()'), '2026-03-02')
        self.assertIn('좋은 아침', self.page.inner_text('.hero-bubble'))
        self.assertEqual(self.ev('[dailyCount(),srsDueCount(),savedLesson(),permissionRequests]'), [0, 0, None, 0])
        self.capture('home')
        for goal in [5, 10, 20]:
            self.ev("goal=>{LS.set('vl.pref.dailyGoal',goal);goHome()}", goal)
            self.assertEqual(self.ev('morningReady.queue.length'), goal)
        self.ev("LS.set('vl.pref.dailyGoal',5);goHome()")
        planned = self.ev("morningReady.queue.map(q=>q.id)")
        self.page.click('.daily-start')
        self.assertEqual(self.ev('S.q.map(q=>q.id)'), planned)
        self.ev("submitAnswer('wrong');nextQuestion();leaveLesson()")
        self.page.clock.fast_forward(5*3600*1000)
        self.assertIn('오후', self.page.inner_text('.hero-bubble'))
        self.assertIn('2/5', self.page.inner_text('.hero-bubble'))
        self.capture('afternoon')
        self.page.clock.fast_forward(6*3600*1000)
        self.assertIn('저녁', self.page.inner_text('.hero-bubble'))
        self.ev("setMode('dark')")
        self.capture('evening-dark')
        self.page.clock.fast_forward(13*3600*1000)
        self.assertIn('좋은 아침', self.page.inner_text('.hero-bubble'))
        self.assertEqual(self.ev('todayStr()'), '2026-03-03')
        self.assertIsNone(self.ev('savedLesson()'))
        self.assertIn('어제 틀린 문제 1개', self.ev('morningMessage(morningSnapshot())'))
        self.assertEqual(self.ev('morningReady.queue[0].id'), planned[0])
        self.capture('yesterday')
        self.page.click('.daily-start')
        self.assertEqual(self.ev('[curQ().id,dailyCount()]'), [planned[0], 0])

    def test_untouched_set_refreshes_at_local_midnight(self):
        today = self.ev('morningReady.queue.map(q=>q.id)')
        self.ev('goHome()')
        self.assertEqual(self.ev('morningReady.queue.map(q=>q.id)'), today)
        self.page.clock.fast_forward(16*3600*1000+1000)
        self.assertEqual(self.ev('morningReady.day'), '2026-03-03')
        self.assertNotEqual(self.ev('morningReady.queue.map(q=>q.id)'), today)
        self.assertEqual(self.ev("[LS.keys('vl.rv.').length, dailyCount(), getGems()]"), [0,0,120])
        self.ev("startExample();giveUpVocab();nextQuestion();goHome()")
        self.page.clock.fast_forward(86400000)
        self.assertNotIn('어제 틀린', self.ev('morningMessage(morningSnapshot())'))
        self.assertNotIn('어제 틀린', self.page.inner_text('.daily-start'))
        self.assertIn('복습할 문제가 1개', self.ev('morningMessage(morningSnapshot())'))

    def test_no_server_preference_is_not_a_subscription(self):
        self.ev("openSettings()")
        self.assertEqual(self.page.input_value('.morning-settings input'), '08:00')
        self.assertEqual(self.page.locator('.morning-days [aria-pressed=true]').count(), 7)
        self.assertIn('발송 서버가 연결되지 않았어요', self.page.inner_text('.morning-settings'))
        self.page.fill('.morning-settings input', '07:45')
        for day in [6, 0]:
            self.page.click(f'.morning-days [data-day="{day}"]')
        self.page.reload()
        self.ev('openSettings()')
        self.assertEqual(self.ev('reminderPlan()'),
                         dict(time='07:45', days=[1,2,3,4,5], zone='Asia/Seoul'))
        self.assertEqual(self.ev('permissionRequests'), 0)
        self.capture('settings')
        self.app.action('toggleReminder')
        self.assertEqual(self.ev('permissionRequests'), 1)
        self.assertIsNone(self.ev("LS.get('vl.morning.enabled')"))
        self.assertIn('예약되지 않았어요', self.page.inner_text('.morning-settings'))
        self.page.set_viewport_size(dict(width=320,height=568))
        self.ev("setMode('dark')")
        self.assertTrue(self.ev("document.querySelector('.sheet').scrollWidth<=innerWidth"))
        self.capture('settings-320-dark')

    def test_worker_push(self):
        # Service worker and IndexedDB are real. Replace the system notification and push transport.
        self.page.wait_for_function("navigator.serviceWorker.controller !== null", timeout=45000)
        self.ev("""async () => {
            const reg = await navigator.serviceWorker.ready;
            LS.set('vl.pref.dailyGoal', 20);
            await morningStore(reg.scope, morningSnapshot());
        }""")
        message = self.app.ctx.service_workers[0].evaluate("""async () => {
            let result = null, end;
            self.registration.showNotification = async (title, options) => {result={title, ...options}};
            const e = new Event('push');
            e.data = {json:()=>({kind:'morning'})};
            e.waitUntil = promise => {end = promise};
            self.dispatchEvent(e);
            await end;
            return result;
        }""")
        self.assertIn('20문제', message['body'])
        self.assertEqual(message['icon'], self.app.url+'icon-192.png')
        self.assertTrue(message['tag'].startswith('morning-english:'))

    def test_explicit_consent_registration_change_failure_and_unsubscribe(self):
        sent = []
        def intercept(route):
            if route.request.url.endswith('/config'):
                return route.fulfill(json={'publicKey':'A'*87})
            sent.append((route.request.url.split('/')[-1], route.request.post_data_json))
            return route.fulfill(json={'ok':len(sent) != 3})  # simulate failure on second change
        self.app.ctx.route('**/notify/*', intercept)
        self.ev("""() => {
          const meta = document.createElement('meta');
          meta.name='vocalab-push'; meta.content='/notify/'; document.head.append(meta);
          const subscription={ toJSON:()=>({endpoint:'local',keys:{}}), unsubscribe:async()=>true };
          let subscribed=false;
          const mock={ active:true, scope:new URL('./',location.href).href,
            pushManager:{getSubscription:async()=>subscribed&&subscription,
              subscribe:async()=>{subscribed=true;return subscription;}} };
          Object.defineProperty(navigator.serviceWorker, 'getRegistration', {value: async()=>mock});
          openSettings();
        }""")
        self.assertFalse(sent)
        self.assertEqual(self.ev('permissionRequests'), 0)
        self.app.action('toggleReminder')
        self.page.wait_for_function("!!morningLink.verified")
        self.assertEqual(self.ev('permissionRequests'), 1)
        self.assertIn('예약됨', self.page.inner_text('.morning-settings'))
        self.assertEqual(sent[0][0], 'subscribe')
        self.assertEqual(set(sent[0][1]), {'subscription','zone','time','days','token'})
        self.assertEqual(sent[0][1]['time'], '08:00')
        self.assertEqual(sent[0][1]['zone'], 'Asia/Seoul')
        self.assertEqual(self.ev("morningStore(morningLink.scope)"), self.ev("morningSnapshot()"))
        self.page.click('.morning-days [data-day="6"]')
        self.page.wait_for_function("!morningLink.busy")
        self.assertNotIn(6, sent[-1][1]['days'])
        self.page.fill('.morning-settings input', '09:30')
        self.page.wait_for_function("!morningLink.busy && !!morningLink.notice")
        self.assertNotIn('예약됨', self.page.inner_text('.morning-settings'))
        self.app.action('toggleReminder')
        self.page.wait_for_function("!morningLink.busy")
        self.assertEqual(sent[-1], ('unsubscribe', {'token':sent[0][1]['token']}))
        self.assertIsNone(self.ev("LS.get('vl.morning.enabled')"))


if __name__ == '__main__':
    unittest.main(verbosity=2)
