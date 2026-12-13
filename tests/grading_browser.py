"""Run python3 tests/grading_browser.py. All Supabase responses use Browser's fixtures."""
import unittest
import browser_smoke


class GradingBrowser(unittest.TestCase):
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
        self.action = self.app.action

    def submit(self, value):
        self.page.fill('#ansInput', value)
        self.action('checkVocab')

    def test_trial_alternative(self):
        self.app.start(new=True)
        self.assertIn('run out of', self.page.inner_text('.target-cue'))
        self.submit('are out of')
        self.assertIn('지금 우유가 없는 상태', self.page.inner_text('.retry-hint'))
        self.assertEqual(self.page.locator('.fbres.no').count(), 0)
        self.assertEqual(self.ev('[noteCount(), S.run.no, dailyCount()]'), [0, 0, 0])
        self.action('retryAnswer')
        self.assertEqual(self.page.input_value('#ansInput'), '')
        self.submit('RAN OUT OF.')
        self.assertTrue(self.ev('S.fb.ok'))
        self.action('nextQuestion')
        self.assertEqual(self.ev('S.screen'), 'onboard')

    def test_retry_reload_credit_once(self):
        self.app.start()
        self.ev('startExample()')
        before = self.ev('getGems()')
        self.submit('  Are   OUT of! ')
        self.assertEqual(self.ev('[noteCount(), S.run.no, dailyCount(), srsDueCount()]'), [0, 0, 0, 0])
        self.assertIsNone(self.ev("srsGet('v','v45')"))
        self.page.reload()
        self.page.click('.daily-start')
        self.assertIn('run out of', self.page.inner_text('.retry-hint'))
        self.assertEqual(self.page.input_value('#ansInput').strip(), 'Are   OUT of!')
        self.submit('HAVE RUN OUT OF')
        self.assertEqual(self.page.inner_text('.blankdone'), 'have run out of')
        self.assertIn('We have run out of milk.', self.page.inner_text('.solution'))
        self.page.reload()
        self.page.click('.daily-start')
        self.assertEqual(self.page.locator('.retry-hint').count(), 0)
        self.action('nextQuestion')
        self.ev('startExample()')
        self.submit('ran out of')
        self.assertEqual(self.ev('[dailyCount(),noteCount(),getGems()]'), [1, 0, before + 3])
        self.assertEqual(self.ev("srsGet('v','v45').stage"), 1)

    def test_reveal_skip_after_alternative(self):
        self.app.start()
        self.ev("addBag('item_skip',1); startExample()")
        before = self.ev('getGems()')
        self.submit('are out of')
        self.action('skipQuestion')
        self.assertEqual(self.ev("[bagCount('item_skip'),S.screen,dailyCount(),getGems()]"),
                         [0, 'result', 0, before])
        self.assertTrue(self.ev("srsGet('v','v45').due===dateKeyOffset(1)"))
        self.ev("startExample()")
        self.submit('have no')
        self.action('giveUpVocab')
        self.assertEqual(self.page.locator('.retry-hint').count(), 0)
        self.assertNotIn('ran off', self.page.inner_text('.solution'))
        self.assertEqual(self.ev('[dailyCount(),S.fb.skipped,noteCount(),getGems()]'), [0, True, 1, before])

    def test_unknown_and_specific_mistake(self):
        self.app.start()
        self.ev("startExample()")
        self.submit('other')
        self.assertIn('모범 답안과 비교해 보세요', self.page.inner_text('.solution'))
        self.assertNotIn('ran off', self.page.locator('.answer-reason').text_content())
        self.assertIn('ran off', self.page.locator('.fb-details').text_content())
        self.ev("startExample()")
        self.submit('ran off')
        self.assertIn('도망', self.page.inner_text('.answer-reason'))

    def test_tile_selection_restored_by_index(self):
        self.app.start()
        self.ev("startQueue('g',[{id:'g27'}])")
        first = self.page.locator('.tt').first
        word = first.inner_text()
        index = first.get_attribute('data-i')
        first.click()
        self.page.reload()
        self.page.click('.daily-start')
        self.assertEqual(self.page.inner_text('.pchip'), word)
        self.assertEqual(self.page.locator('.tt').first.get_attribute('data-i'), index)
        self.page.click('.pchip')
        self.app.answer()
        self.assertEqual(self.ev('dailyCount()'), 1)


if __name__ == '__main__':
    unittest.main(verbosity=2)
