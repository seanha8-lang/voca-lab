"""Exercise the vocabulary blank rule and all eight formats through the real lesson UI."""
import os
from pathlib import Path
import unittest

import browser_smoke


class Practice(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        browser_smoke.Browser.setUpClass()

    @classmethod
    def tearDownClass(cls):
        browser_smoke.Browser.tearDownClass()

    def setUp(self):
        app = browser_smoke.Browser()
        app.setUp()
        self.addCleanup(app.tearDown)
        self.app = app
        self.page = app.page
        self.ev = app.ev
        self.captures = os.getenv('V23_SCREENS')
        self.shown = set()

    def capture(self, name, fmt):
        if self.captures and fmt not in self.shown:
            self.ev('document.fonts.ready')
            self.page.screenshot(path=Path(self.captures) / ('practice-' + name + '.png'))
        self.shown.add(fmt)

    def test_vocabulary_asks_for_the_word_in_a_blank(self):
        app, page, ev = self.app, self.page, self.ev
        page.set_default_timeout(15000)
        app.start()
        shown = set()
        for pos, item in enumerate(['v45', 'v1']):
            initial_gold = ev('getGems()')
            page.set_viewport_size(dict(width=390 if not pos else 320, height=844))
            for n in range(ev('id => variantCount(BY_ID[id]) + 1', item)):
                ev("""([id,rep]) => startQueue('v',[{id,type:'v',rep}],{kind:'review'})""", [item, n > 0])
                q = ev('curQ()')
                fmt = q['format']
                # 어휘는 문장 전체가 아니라 정답 어휘 자리만 빈칸으로 물어봅니다.
                self.assertIn(fmt, ('blank', 'dialog', 'contrast'), q['id'])
                if fmt == 'contrast':
                    ev("setMode('dark')")
                if fmt == 'dialog':
                    self.assertTrue(page.locator('.qdialog .blank.inline').count())
                    self.assertEqual(page.locator('#ansInput').get_attribute('placeholder'), '대화의 빈칸')
                if fmt == 'blank':
                    self.assertIn('{}', q['en'])
                    self.assertTrue(q['answer'])
                    self.assertEqual(page.locator('#ansInput').get_attribute('placeholder'), '정답')
                self.assertFalse(ev('document.documentElement.scrollWidth > innerWidth+1'))
                self.assertNotRegex(page.inner_text('#app'), 'undefined|NaN')
                self.capture(fmt + '-' + item, fmt)
                shown.add(fmt)
                app.answer()
                if n == 0:
                    self.assertGreater(ev('getGems()'), initial_gold)
                    earned = ev('getGems()')
                else:
                    self.assertEqual(ev('getGems()'), earned)
                self.assertEqual(ev('dailyCount()'), pos + 1)
            self.assertGreater(len(ev("id => Object.keys(questionInsight(id).formats)", item)), 1)
            ev("setMode('light')")
        self.assertEqual(shown, {'blank', 'dialog', 'contrast'})
        self.assertEqual(ev('reviewSchedule().length'), 2)

    def test_all_eight_formats(self):
        app, page, ev = self.app, self.page, self.ev
        page.set_default_timeout(15000)
        app.start()
        # 표현 복습은 상황마다 형식을 바꿔 여덟 가지를 모두 냅니다.
        ev("""() => {
          window.played = [];
          document.body.addEventListener('playing', e => {
            if (e.target.tagName === 'AUDIO') played.push(e.target.getAttribute('src'));
          }, true);
        }""")
        shown = set()
        for n in range(12):
            ev("""rep => startQueue('e',[{id:'e1',type:'e',rep}],{kind:'review'})""", n > 0)
            q = ev('curQ()')
            fmt = q['format']
            if fmt == 'contrast':
                ev("setMode('dark')")
            if fmt == 'meaning':
                page.set_viewport_size(dict(width=1366, height=768))
                self.assertEqual(page.locator('.qko').count(), 0)
            if fmt == 'speech':
                app.click('.practice-timer')
                self.assertTrue(page.locator('.practice-timer').is_disabled())
            if fmt == 'dictation':
                self.assertFalse(page.locator('.qko').count())
                src = ev('clipOf(modelSentence(curQ()))')
                self.assertTrue(src)
                app.click('.practice-listen button')
                page.wait_for_function('src => played.includes(src)', arg=src)
                app.click('.practice-listen summary')
                self.assertIn(q['ko'], page.inner_text('.practice-listen'))
                page.wait_for_function('() => S.hint === 1')
            if fmt == 'dialog':
                self.assertTrue(page.locator('.qdialog .blank.inline').count())
            self.assertFalse(ev('document.documentElement.scrollWidth > innerWidth+1'))
            self.assertNotRegex(page.inner_text('#app'), 'undefined|NaN')
            self.capture(fmt, fmt)
            shown.add(fmt)
            app.answer()
            page.set_viewport_size(dict(width=390, height=844))
            ev("setMode('light')")
        self.assertEqual(shown, {'blank', 'writing', 'dictation', 'speech', 'contrast', 'meaning', 'dialog', 'order'})
        self.assertGreater(len(ev("id => Object.keys(questionInsight(id).formats)", 'e1')), 1)


if __name__ == '__main__':
    unittest.main(verbosity=2)
