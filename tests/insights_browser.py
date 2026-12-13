"""Run python3 tests/insights_browser.py. Isolated browser, local clock and mocked RPC."""
import os
from pathlib import Path
import unittest
import browser_smoke


class InsightsBrowser(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        browser_smoke.Browser.setUpClass()

    @classmethod
    def tearDownClass(cls):
        browser_smoke.Browser.tearDownClass()

    def setUp(self):
        self.app = browser_smoke.Browser()
        self.app.setUp()
        self.addCleanup(self.app.tearDown)
        self.page = self.app.page
        self.page.set_default_timeout(15000)
        self.ev = self.app.ev
        self.page.clock.install(time='2026-03-01T00:00:00Z')
        self.app.start()

    def capture(self, name):
        if directory := os.getenv('VOCA_CAPTURE'):
            self.ev('document.fonts.ready')
            self.page.screenshot(path=Path(directory) / ('insights-' + name + '.png'))

    def test_adapts_after_repeated_errors_and_preserves_daily_rewards(self):
        self.assertEqual(self.page.locator('.insight-focus').count(), 0)
        self.assertFalse(self.ev('learningInsights().focus.size'))
        before = self.ev('getGems()')
        for _ in range(3):
            self.ev("startQueue('g',[{id:'g47'}])")
            self.page.locator('.tt').first.click()
            self.app.action('checkGram')
            self.assertFalse(self.ev('S.gramFb.ok'))
            self.app.action('nextQuestion')
        self.app.action('goHome')
        self.assertIn('전치사', self.page.locator('.insight-focus').inner_text())
        self.assertEqual(self.ev('[getGems(),dailyCount(),questionInsight("g47").wrong]'),[before,1,3])
        self.page.clock.fast_forward(86400000)
        self.page.reload()
        self.assertIn('복습 예정 1개', self.page.locator('.insight-focus').inner_text())
        self.capture('morning')
        self.ev("setMode('dark');goTab('review')")
        self.page.set_viewport_size(dict(width=320,height=700))
        self.assertIn('1개', self.page.get_by_role('button',name='나의 취약 문법').inner_text())
        self.page.locator('.insight-details summary').click()
        self.assertIn('0 / 3', self.page.locator('.insight-details').inner_text())
        self.assertTrue(self.ev('document.documentElement.scrollWidth<=innerWidth'))
        self.ev("window.scrollTo({top:document.documentElement.scrollHeight,behavior:'instant'})")
        self.capture('formats-dark')
        self.page.get_by_role('button',name='나의 취약 문법').click()
        self.assertEqual(self.ev('[S.kind,curQ().id,S.q[0].srs]'),['weak','g47',True])
        self.assertGreater(self.ev('S.q[0].rev'),0)
        self.app.answer()
        self.assertEqual(self.ev('[dailyCount(),questionInsight("g47").wrongStreak]'),[1,0])
        self.assertGreaterEqual(self.ev('Object.keys(questionInsight("g47").formats).length'),2)

    def test_speech_is_practiced_without_automatic_skill_inference(self):
        self.ev("startSpeak('s_run_out_01');spkRevealNow();spkNextItem()")
        self.assertEqual(self.ev('difficultSpeaking().length'),0)
        self.ev("startSpeak('s_run_out_01');spkRevealNow();spkConfirmSelf();assessSpeech(1);spkNextItem()")
        self.page.reload()
        self.assertEqual(self.ev("speechEvidence('s_run_out_01').ratings"),[1])
        self.ev("goTab('review')")
        self.page.locator('.insight-speaking summary').click()
        self.page.locator('.insight-speaking button').click()
        self.assertEqual(self.ev("S.spk.items[0].id"), 's_run_out_01')
        self.ev("spkRevealNow();spkConfirmSelf();assessSpeech(2);spkNextItem()")
        self.assertEqual(self.ev('difficultSpeaking().length'),0)
        self.assertEqual(self.ev('dailyCount()'),0)


if __name__ == '__main__':
    unittest.main(verbosity=2)
