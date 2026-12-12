"""Run python3 tests/adaptive_browser.py. Uses Browser's isolated storage and fake RPC."""
import os
import unittest
from pathlib import Path
import browser_smoke


class AdaptiveBrowser(unittest.TestCase):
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
        self.ev = self.app.ev
        self.page.clock.install(time='2026-03-01T03:00:00Z')
        self.app.start()

    def capture(self, step):
        if directory := os.getenv('VOCA_CAPTURE'):
            self.ev('document.fonts.ready')
            self.page.screenshot(path=Path(directory) / ('review-' + step + '.png'))

    def test_tenth_mistake(self):
        self.page.click('.daily-start')
        for _ in range(9):
            self.app.answer()
        q = self.ev('curQ()')
        if q.get('tiles'):
            self.page.locator('.tt').first.click()
            self.app.action('checkGram')
        elif q.get('options'):
            index = next(i for i, option in enumerate(q['options']) if option != q['answer'])
            self.page.locator('.opt').nth(index).click()
        else:
            self.page.fill('#ansInput', 'wrong')
            self.app.action('checkVocab')
        self.assertFalse(self.ev('(S.fb||S.gramFb).ok'))
        self.app.action('nextQuestion')
        self.assertEqual(self.ev('[S.run.ok,S.run.no,S.screen]'), [9, 1, 'result'])
        self.app.action('goHome')
        self.page.clock.fast_forward(86400000)
        self.assertIn('어제 틀린 표현 다시 풀기', self.page.inner_text('.daily-start'))
        self.capture('home')
        self.page.click('.daily-start')
        self.capture('first')
        self.assertEqual(self.ev('curQ().id'), q['id'])
        self.assertTrue(self.ev('S.q[0].srs'))
        self.page.reload()
        self.assertIn('이어서 학습하기', self.page.inner_text('.daily-start'))
        self.assertIn('맞춤 학습 1/10', self.page.inner_text('.hero-bubble'))
        self.page.click('.daily-start')
        self.assertEqual(self.ev('curQ().id'), q['id'])
        self.app.answer()
        self.assertEqual(self.ev('[dailyCount(),S.run.recovered.length]'), [1, 1])

    def test_absence_and_extra_errors(self):
        self.page.click('.daily-start')
        self.ev("""() => {
            for (let i=0;i<10;i++) {submitAnswer('wrong');nextQuestion();}
            goHome();
        }""")
        self.page.clock.fast_forward(8 * 86400000)
        self.page.reload()
        self.assertEqual(self.ev('todayStr()'), '2026-03-09')
        self.assertEqual(self.ev('srsDueCount()'), 10)
        self.assertNotIn('어제 틀린 표현 다시 풀기', self.page.inner_text('.daily-start'))
        self.page.set_viewport_size(dict(width=320,height=568))
        entry = self.page.locator('[onclick="startMistakeReview()"]')
        self.assertIn('10개', entry.inner_text())
        entry.click()
        self.assertEqual(self.ev('[S.kind,S.q.length]'), ['mistakes', 10])
        self.app.answer()
        self.app.action('leaveLesson')
        self.assertIn('오답 복습 2/10', self.page.inner_text('.hero-bubble'))
        self.assertIn('9개', entry.inner_text())
        self.assertTrue(self.ev('document.documentElement.scrollWidth<=innerWidth'))


if __name__ == '__main__':
    unittest.main(verbosity=2)
