"""Exercise all eight formats through the real lesson UI and local daily ledger."""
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

    def test_mobile_and_desktop_review(self):
        app = browser_smoke.Browser()
        app.setUp()
        self.addCleanup(app.tearDown)
        app.start()
        page, ev = app.page, app.ev
        page.set_default_timeout(15000)
        captures = os.getenv('V23_SCREENS')
        # The first pass through run out of and its next review use seven different
        # formats. The second item also has a recorded dictation sentence.
        shown = set()
        ev("""() => {
          window.played = [];
          document.body.addEventListener('playing', e => {
            if (e.target.tagName === 'AUDIO') played.push(e.target.getAttribute('src'));
          }, true);
        }""")
        for pos, item in enumerate(['v45', 'v1']):
            initial_gold = ev('getGems()')
            page.set_viewport_size(dict(width=390 if not pos else 320, height=844))
            for n in range(ev('id => variantCount(BY_ID[id]) + 1', item)):
                ev("""([id,rep]) => startQueue('v',[{id,type:'v',rep}],{kind:'review'})""", [item,n>0])
                q = ev('curQ()')
                fmt = q['format']
                if fmt == 'contrast':
                    ev("setMode('dark')")
                if fmt == 'meaning':
                    page.set_viewport_size(dict(width=1366,height=768))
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
                    self.assertEqual(ev('S.hint'), 1)
                if fmt == 'dialog':
                    self.assertTrue(page.locator('.qdialog .blank.inline').count())
                self.assertFalse(ev('document.documentElement.scrollWidth > innerWidth+1'))
                self.assertNotRegex(page.inner_text('#app'), 'undefined|NaN')
                if captures and fmt not in shown:
                    page.screenshot(path=Path(captures)/f'practice-{fmt}.png')
                shown.add(fmt)
                app.answer()
                if n == 0:
                    earned = ev('getGems()')
                    self.assertGreater(earned, initial_gold)
                self.assertEqual(ev('getGems()'), earned)
                self.assertEqual(ev('dailyCount()'), pos + 1)
            self.assertGreater(len(ev("id => Object.keys(questionInsight(id).formats)",item)), 1)
            ev("setMode('light')")
        self.assertEqual(shown, {'blank','writing','dictation','speech','contrast','meaning','dialog','order'})
        self.assertEqual(ev('reviewSchedule().length'), 2)


if __name__ == '__main__':
    unittest.main()
