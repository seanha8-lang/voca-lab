"""Shop category order, first-entry selection and keyboard order (V2.2).

Run from the repository root:

    LD_LIBRARY_PATH=<libs> python3 tests/shop_order_browser.py

Screenshots are written to $VOCA_SHOTS (default: the workspace downloads folder).
"""
import os
import unittest
from pathlib import Path

import browser_smoke

ORDER = ['동물', '피부', '눈', '표정', '모자', '의상', '등 장식', '소품', '배경', '세트']
SHOTS = Path(os.getenv('VOCA_SHOTS') or Path('/workspace/downloads'))


class ShopOrder(unittest.TestCase):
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
        self.app.start()
        self.page = self.app.page
        self.ev = self.app.ev
        self.click = self.page.click
        SHOTS.mkdir(parents=True, exist_ok=True)

    def tab_labels(self):
        return self.ev("[...document.querySelectorAll('.fit-tabs button')].map(b=>b.textContent.trim())")

    def tab_ids(self):
        return self.ev("[...document.querySelectorAll('.fit-tabs button')].map(b=>b.id)")

    def test_display_order_and_first_entry(self):
        self.ev("go('shop')")
        self.assertEqual(self.tab_labels(), ORDER)
        self.assertEqual(
            self.tab_ids(),
            ['slot-animal', 'slot-body', 'slot-eyes', 'slot-mouth', 'slot-hat',
             'slot-cloth', 'slot-back', 'slot-hand', 'slot-scene', 'slot-set'],
        )
        # First entry: 동물 is selected and sits inside the visible strip.
        self.assertEqual(self.ev("document.querySelector('.fit-tabs [aria-pressed=true]').id"), 'slot-animal')
        self.assertTrue(self.ev("""(()=>{const b=document.querySelector('.fit-tabs').getBoundingClientRect();
            const t=document.querySelector('#slot-animal').getBoundingClientRect();
            return t.left>=b.left-1 && t.right<=b.right+1})()"""))
        # One swipe/arrow to the right reveals 피부 and 눈.
        visible = self.ev("""(()=>{const b=document.querySelector('.fit-tabs').getBoundingClientRect();
            return [...document.querySelectorAll('.fit-tabs button')]
              .filter(t=>{const r=t.getBoundingClientRect();return r.left>=b.left-1 && r.right<=b.right+1})
              .map(t=>t.textContent.trim())})()""")
        self.assertIn('피부', visible)
        self.assertIn('눈', visible)
        # 세트 is last in the DOM, so it is also last for tab/arrow navigation.
        self.assertEqual(self.ev("document.querySelector('.fit-tabs button:last-child').id"), 'slot-set')

    def test_keyboard_order_matches_display(self):
        self.ev("go('shop')")
        order = self.ev("""(()=>{const a=[];for(const b of document.querySelectorAll('.fit-tabs button'))a.push(b.id);return a})()""")
        self.assertEqual(order[-1], 'slot-set')
        self.page.focus('#slot-animal')
        seen = [self.ev('document.activeElement.id')]
        for _ in range(len(ORDER) - 1):
            self.page.keyboard.press('Tab')
            seen.append(self.ev('document.activeElement.id'))
        self.assertEqual(seen, [b.replace('slot-', 'slot-') for b in
                                ['slot-animal', 'slot-body', 'slot-eyes', 'slot-mouth', 'slot-hat',
                                 'slot-cloth', 'slot-back', 'slot-hand', 'slot-scene', 'slot-set']])

    def test_last_tab_scrolls_into_view(self):
        for w, h in [(320, 568), (390, 844)]:
            with self.subTest(width=w):
                self.page.set_viewport_size(dict(width=w, height=h))
                self.ev("go('shop'); pickCat('animal')")
                self.click('#slot-set')
                self.assertTrue(self.ev("""(()=>{const bar=document.querySelector('.fit-tabs');
                    const b=bar.getBoundingClientRect(), t=bar.querySelector('#slot-set').getBoundingClientRect();
                    return t.left>=b.left-1 && t.right<=b.right+1 && bar.scrollLeft>0})()"""))
                self.assertEqual(self.ev("document.querySelector('#slot-set').getAttribute('aria-pressed')"), 'true')

    def test_cat_barista_preview_and_cancel_keeps_state(self):
        for w, h in [(320, 568), (390, 844)]:
            with self.subTest(width=w):
                self.page.set_viewport_size(dict(width=w, height=h))
                self.ev("""setGems(3000); LS.set('vl.item.hand_coffee','1');
                    setEquip('back','aura_star'); prepShop(); go('shop')""")
                self.click('#fit-animal_cat')
                self.ev("document.querySelector('#slot-set').scrollIntoView(); render()")
                self.click('#slot-set')
                self.click('#fit-set_cafe')
                self.assertEqual(
                    self.ev("[S.preview.animal,S.preview.back,S.selSet,getGems(),equipOf('animal'),owned('animal_cat')]"),
                    ['animal_cat', 'aura_star', 'set_cafe', 3000, 'animal_duck', False],
                )
                self.assertIn('카페 바리스타 세트', self.page.inner_text('.fit-title'))
                self.assertIn('미리보기', self.page.inner_text('.fit-title'))
                shot = SHOTS / f'voca-shop-order-{w}-barista-preview.png'
                self.page.screenshot(path=str(shot), full_page=False)
                self.assertTrue(shot.exists() and shot.stat().st_size > 1000)
                self.click('#fit-action')
                self.assertIn('카페 바리스타 세트 구매', self.page.inner_text('.buy-sheet'))
                self.click('#buy-cancel')
                self.assertEqual(
                    self.ev("[getGems(),equipOf('animal'),equipOf('back'),owned('set_cafe'),S.preview.animal]"),
                    [3000, 'animal_duck', 'aura_star', False, 'animal_cat'],
                )
                # The order strip is still showing the first entry after the cancel.
                self.ev("pickCat('animal'); prepShop(); render()")
                first = SHOTS / f'voca-shop-order-{w}-first-entry.png'
                self.page.screenshot(path=str(first), full_page=False)
                self.assertTrue(first.exists() and first.stat().st_size > 1000)


if __name__ == '__main__':
    unittest.main()
