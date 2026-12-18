"""Chromium check of 오늘의 루프 from the home screen: ① → ② → ③ → ④ and the next day.

Speech recognition is simulated (recognition_browser.SPEECH); recordings are real MP3s.
    cd tests && python3 -m unittest loop_browser
Set LOOP_SCREENS=<folder> to save screenshots of the home card and the practice screens.
"""
from pathlib import Path
import os
import unittest

import browser_smoke
from recognition_browser import SPEECH


class DailyLoop(unittest.TestCase):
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
        self.p = self.app.page
        self.p.set_default_timeout(20000)
        self.ev = self.app.ev
        self.click = self.app.click
        self.app.start()
        self.ev(SPEECH)
        self.ev("LS.set('vl.sfx','0')")

    def shot(self, name):
        if folder := os.getenv('LOOP_SCREENS'):
            self.p.screenshot(path=str(Path(folder) / f'loop-{name}.png'))

    def step(self, n):
        return self.p.locator('.loop-step').nth(n - 1)

    def test_whole_loop(self):
        p = self.p
        self.ev('goHome()')
        p.wait_for_selector('.loop')
        self.assertEqual(p.locator('.dashboard > *').nth(1).get_attribute('class'), 'surface loop',
                         'the loop is the first card under the header')
        self.assertEqual(p.locator('.loop-step').count(), 4)
        self.assertTrue(self.step(2).locator('button').is_disabled())
        self.assertTrue(self.step(3).locator('button').is_disabled())
        self.shot('1-home-start')
        tabs = self.ev("[...document.querySelectorAll('.tabbar .tb span')].map(x=>x.textContent)")
        self.assertEqual(tabs, ['홈', '학습', '말하기', '복습', '마이'])

        # ① A normal lesson with the three picks.
        picks = self.ev('Loop.today().picks')
        self.step(1).locator('button').click()
        self.assertEqual(self.ev('S.kind'), 'loop')
        self.assertEqual(self.ev('S.q.map(x=>x.id)'), [x['id'] for x in picks])
        gold = self.ev('getGems()')
        for _ in range(3):
            self.ev("(()=>{const q=curQ(); submitAnswer(q.tiles ? q.answers[0].join(' ') : q.answer)})()")
            self.assertTrue(self.ev('!!(S.fb || S.gramFb)'))
            self.ev('nextQuestion()')
        self.assertEqual(self.ev('S.screen'), 'result')
        self.assertGreater(self.ev('getGems()'), gold, '① is ordinary learning with its usual rewards')
        self.ev('goHome()')
        self.assertIn('done', self.step(1).get_attribute('class'))
        self.assertFalse(self.step(2).locator('button').is_disabled())
        self.assertFalse(self.step(3).locator('button').is_disabled())
        self.assertIn('내일 복습 탭에 3개가 나와요', self.step(4).inner_text())

        # ② Korean, a 2-second gap, the English answer, then a self-rating.
        self.step(2).locator('button').click()
        p.wait_for_selector('.loop-drill')
        self.shot('2-drill-ready')
        self.click('.loop-drill .primary')
        for rating in ['ok', 'unsure', 'wrong']:
            p.wait_for_selector('.loop-rate')
            self.assertNotEqual(p.inner_text('.loop-drill-en'), '···')
            if rating == 'unsure':
                self.shot('3-drill-rate')
            p.click(f'.loop-rate button:nth-child({["ok", "unsure", "wrong"].index(rating) + 1})')
        p.wait_for_selector('.loop-drill-done')
        self.click('.loop-drill-done + .primary')
        self.assertIn('done', self.step(2).get_attribute('class'))

        # ③ Six spoken answers with the existing recognizer. The first pick is missed.
        self.step(3).locator('button').click()
        self.assertEqual(self.ev('S.kind'), 'loopspeak')
        self.assertEqual(self.ev('S.q.length'), 6)
        before = self.ev("[getGems(), getPoints(), JSON.stringify(Object.keys(localStorage).filter(k=>k.startsWith('vl.srs.')).map(k=>localStorage[k]))]")
        missed = picks[0]['id']
        for i in range(6):
            self.assertEqual(self.ev('curQ().format'), 'speech')
            if i == 0:
                self.click('.assist button')
                p.wait_for_selector('.hintcard')
                self.assertIn('첫 글자', p.inner_text('.hintcard'))
                self.shot('4-speak-hint')
            said = 'banana bread' if self.ev('S.q[S.qi].id') == missed else self.ev('curQ().answer')
            self.click('.voice-main')
            if p.locator('#voice-agree').count():
                self.click('#voice-agree')
            p.wait_for_function('voiceActive() && window.mic && !mic.aborted && !mic.stopped')
            self.ev('(text)=>mic.finish(text)', said)
            # An uncertain result stays in the answer box until the learner confirms it.
            if not self.ev('!!S.fb'):
                self.assertEqual(p.input_value('#ansInput'), said)
                self.click('[onclick="checkVocab()"]')
            p.wait_for_function('!!S.fb')
            self.assertEqual(self.ev('S.fb.ok'), said != 'banana bread')
            self.ev('stopNarration(); nextQuestion()')
        self.assertEqual(self.ev('S.screen'), 'result')
        self.assertIn('내일 복습 맨 앞', p.inner_text('.results'))
        after = self.ev("[getGems(), getPoints(), JSON.stringify(Object.keys(localStorage).filter(k=>k.startsWith('vl.srs.')).map(k=>localStorage[k]))]")
        self.assertEqual(after, before, '③ changes no gold, points or review stages')
        self.ev('goHome()')
        self.assertIn('done', self.step(3).get_attribute('class'))
        self.assertIn('맨 앞', self.step(4).inner_text())
        self.shot('5-home-done')

        # ④ Tomorrow: missed in ③ and unsure/wrong in ② lead the review queue.
        tomorrow = self.ev("dateKeyOffset(1)")
        lead = self.ev("(d)=>{const real=todayStr; todayStr=()=>d; try { return prioritizeReviews(srsDueIds(), 3).map(r=>r.id) } finally { todayStr=real }}", tomorrow)
        flagged = {missed, picks[1]['id'], picks[2]['id']}
        self.assertEqual(set(lead), flagged)
        self.assertEqual(lead[0] in flagged, True)


if __name__ == '__main__':
    unittest.main()
