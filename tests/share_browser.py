"""Chromium check of shared expression-set links (#set=…) and 마이 → 공유 링크 만들기.

    cd tests && python3 -m unittest share_browser
Set SHARE_SCREENS=<folder> to save screenshots.
"""
from pathlib import Path
import os
import unittest

import browser_smoke


class SharedSet(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        browser_smoke.Browser.setUpClass()
        cls.url = browser_smoke.Browser.url

    @classmethod
    def tearDownClass(cls):
        browser_smoke.Browser.tearDownClass()

    def setUp(self):
        self.app = browser_smoke.Browser()
        self.app.setUp()
        self.addCleanup(self.app.tearDown)
        self.page, self.ctx, self.ev, self.click = self.app.page, self.app.ctx, self.app.ev, self.app.click
        self.start, self.answer = self.app.start, self.app.answer

    def shot(self, name):
        if folder := os.getenv('SHARE_SCREENS'):
            self.page.screenshot(path=str(Path(folder) / f'share-{name}.png'))

    def test_newcomer_link_skips_onboarding(self):
        self.page.goto(self.url + '#set=v45,g12,e3')
        self.page.wait_for_function('window.VocaLab!==undefined')
        self.assertEqual(self.ev('[S.kind,S.q.map(x=>x.id)]'), ['shared', ['v45', 'g12', 'e3']])
        self.assertEqual(self.ev("location.hash"), '')
        self.assertIsNone(self.ev("localStorage.getItem('vl.onboarded')"))
        self.assertFalse(self.page.locator('.ob, .onboard').count())
        self.shot('1-first-question')
        for _ in range(3):
            self.answer()
        self.assertEqual(self.ev('S.screen'), 'result')
        self.shot('2-result')
        self.assertEqual(self.ev('dailyCount()'), 3, 'counts as normal study')
        self.page.get_by_role('button', name='나에게 맞게 시작하기').click()
        self.assertEqual(self.ev('S.kind'), 'trial', 'onboarding comes after the set')

    def test_link_while_app_is_open(self):
        self.start()
        self.ev("location.hash = '#set=e3,v45'")
        self.page.wait_for_function("S.kind==='shared'")
        self.assertEqual(self.ev('S.q.map(x=>x.id)'), ['e3', 'v45'])

    def test_bad_link_falls_back(self):
        self.start()
        self.page.goto(self.url + '#set=zz,v99999999')
        self.page.wait_for_function('window.VocaLab!==undefined')
        self.assertEqual(self.ev('S.screen'), 'home')

    def test_make_share_link(self):
        self.ctx.grant_permissions(['clipboard-read', 'clipboard-write'])
        self.start()
        self.ev("goTab('my')")
        self.page.get_by_role('button', name='공유 링크 만들기').click()
        self.assertEqual(self.ev('S.screen'), 'sharelink')
        self.assertTrue(self.page.locator('#share-copy').is_disabled())
        self.page.fill('#share-query', 'run out of')
        self.page.locator('.share-match').first.click()
        first = self.ev("sharePicked()[0]")
        self.page.fill('#share-query', '현재완료')
        self.page.locator('.share-match').first.click()
        picked = self.ev('sharePicked()')
        self.assertEqual(len(picked), 2)
        self.assertEqual(picked[0], first)
        link = self.page.input_value('#share-link')
        self.assertTrue(link.endswith('/voca-lab/#set=' + ','.join(picked)), link)
        self.assertEqual(self.page.locator('#share-picked li').count(), 2)
        self.shot('3-maker')
        self.click('#share-copy')
        self.page.wait_for_function('navigator.clipboard.readText().then(t=>t.includes("#set="))')
        self.assertEqual(self.ev('navigator.clipboard.readText()'), link)
        # Tapping a chosen result again takes it out.
        self.page.locator('.share-match.on').first.click()
        self.assertEqual(len(self.ev('sharePicked()')), 1)
        # The link opens exactly that set.
        self.page.goto(self.page.input_value('#share-link'))
        self.page.wait_for_function("window.VocaLab!==undefined && S.kind==='shared'")
        self.assertEqual(self.ev('S.q.map(x=>x.id)'), [first])


if __name__ == '__main__':
    unittest.main()
