"""Chromium wardrobe and checkout regression tests with local RPC fixtures."""
import os
from pathlib import Path
import unittest
import browser_smoke


class Shop(unittest.TestCase):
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
        self.ev("go('shop')")
        self.ev("document.fonts.ready")

    def assert_category_visible(self, slot):
        tab = self.page.locator('#slot-' + slot)
        self.assertTrue(tab.evaluate("""tab => {
            const box = tab.parentElement.getBoundingClientRect();
            const rect = tab.getBoundingClientRect();
            return rect.left >= box.left - 1 && rect.right <= box.right + 1;
        }"""), slot)

    def test_mobile_category_order_and_set_cancel(self):
        labels = ['동물', '피부', '눈', '표정', '모자', '의상', '등 장식', '소품', '배경', '세트']
        saved = """[getGems(), equipSet(), owned('animal_cat'), owned('set_cafe'),
                    setById('set_cafe').pieces.map(owned)]"""
        for width, height in [(320, 568), (390, 844)]:
            with self.subTest(width=width):
                self.page.set_viewport_size(dict(width=width, height=height))
                self.page.reload()
                self.ev('setGems(1000);render()')
                self.click('.balance[aria-label$="상점"]')
                self.ev('document.fonts.ready')
                bar = self.page.locator('.fit-tabs')
                self.assertEqual(bar.locator('button').all_inner_texts(), labels)
                self.assertEqual(bar.locator('[aria-pressed=true]').inner_text(), '동물')
                for slot in ['animal', 'body', 'eyes']:
                    self.assert_category_visible(slot)

                if out:=os.getenv('V23_SCREENS'):
                    self.page.screenshot(path=Path(out)/f'shop-{width}-entry.png')
                    bar.screenshot(path=Path(out)/f'shop-{width}-start.png')
                self.page.focus('#slot-animal')
                for label in labels[1:]:
                    self.page.keyboard.press('Tab')
                    self.assertEqual(self.ev('document.activeElement.innerText'), label)
                for key, slot in [('Home', 'animal'), ('ArrowRight', 'body'), ('ArrowRight', 'eyes'),
                                  ('ArrowLeft', 'body'), ('End', 'set'), ('Home', 'animal')]:
                    self.page.keyboard.press(key)
                    self.assertEqual(self.ev('[S.cat,document.activeElement.id]'), [slot, 'slot-' + slot])
                    self.assert_category_visible(slot)

                if out:
                    self.click('#slot-hat')
                    bar.screenshot(path=Path(out)/f'shop-{width}-middle.png')
                    self.click('#slot-animal')
                before = self.ev(saved)
                self.click('#fit-animal_cat')
                bar.hover()
                self.page.mouse.wheel(1000, 0)
                self.page.wait_for_function("""() => {
                    const bar = document.querySelector('.fit-tabs');
                    return bar.scrollLeft + bar.clientWidth >= bar.scrollWidth - 1;
                }""")
                self.assert_category_visible('set')
                self.click('#slot-set')
                self.click('#fit-set_cafe')
                self.assertEqual(self.ev("""[S.preview.animal, S.preview.hat, S.preview.cloth, S.preview.hand,
                                              S.preview.mouth, S.selSet, choice().price]"""),
                                 ['animal_cat', 'hat_beret', 'cloth_apron', 'hand_coffee',
                                  'mouth_nyang', 'set_cafe', 220])
                self.assertEqual(self.page.locator('.fit-pet .species-cat').count(), 1)
                self.assertIn('미리보기', self.page.inner_text('.fit-title'))
                if out:
                    self.page.screenshot(path=Path(out)/f'shop-{width}-preview.png')
                    bar.screenshot(path=Path(out)/f'shop-{width}-end.png')
                self.click('#fit-action')
                self.assertTrue(self.page.is_enabled('#buy-confirm'))
                self.click('#buy-cancel')
                self.assertEqual(self.ev(saved), before)
                if out:
                    self.page.screenshot(path=Path(out)/f'shop-{width}-cancel.png')
                self.assertEqual(self.ev('[S.preview.animal,S.selSet]'), ['animal_cat', 'set_cafe'])
                self.assertEqual(bar.locator('[aria-pressed=true]').inner_text(), '세트')
                self.assert_category_visible('set')
                self.ev("goHome()")
                self.click('.balance[aria-label$="상점"]')
                self.assertEqual(bar.locator('[aria-pressed=true]').inner_text(), '동물')
                self.assertEqual(self.ev(saved), before)

    def test_preview_and_checkout(self):
        self.ev("setGems(1000); LS.set('vl.item.hand_coffee','1'); setEquip('back','aura_star'); prepShop(); render()")
        self.click('#fit-animal_cat')
        self.click('#slot-body')
        self.click('#fit-body_mint')
        self.click('#slot-set')
        self.assertEqual(self.page.locator('.sets .fit-art .species-cat').count(),5)
        self.click('#fit-set_cafe')
        self.assertEqual(self.ev('[S.preview.animal,S.preview.body,S.preview.back,S.selSet]'),
                         ['animal_cat','body_mint','aura_star','set_cafe'])
        self.assertIn('카페 바리스타 세트', self.page.inner_text('.fit-title'))
        self.assertIn('미리보기', self.page.inner_text('.fit-title'))
        self.assertEqual(self.ev("[equipOf('animal'),owned('animal_cat'),getGems()]"),['animal_duck',False,1000])
        self.click('#fit-action')
        text = self.page.inner_text('.buy-sheet')
        for value in ['말랑 아기 오리','모찌 치즈냥','커피컵','220 골드 전액','780 골드']:
            self.assertIn(value,text)
        self.assertEqual(self.page.locator('.buy-sheet .species-duck').count(),1)
        self.click('#buy-cancel')
        self.assertEqual(self.ev("[owned('set_cafe'),S.preview.animal,getGems()]"),[False,'animal_cat',1000])
        self.click('#fit-action')
        self.ev("document.querySelector('#buy-confirm').click();confirmBuy();askBuy('set','set_cafe');confirmBuy()")
        self.assertEqual(self.ev("[getGems(),equipOf('animal'),owned('animal_cat'),owned('body_mint'),equipOf('back'),sameLook(S.preview,equipSet())]"),
                         [780,'animal_duck',False,False,'aura_star',True])
        self.assertTrue(self.ev("wearing(setById('set_cafe'))"))
        self.page.reload()
        self.ev("go('shop'); pickCat('set');selectSet('set_cafe')")
        self.assertTrue(self.ev("setById('set_cafe').pieces.every(owned) && wearing(choice())"))
        self.click('#fit-action')
        self.assertEqual(self.ev("[equipOf('hat'),equipOf('cloth'),equipOf('back'),equipOf('mouth'),getGems()]"),
                         ['','','aura_star','mouth_default',780])
        self.click('#fit-set_cafe')
        self.click('#fit-action')
        self.assertTrue(self.ev('wearing(choice()) && sameLook(S.preview,equipSet()) && getGems()===780'))

    def test_undo_filter_and_keyboard(self):
        self.page.focus('#slot-set')
        self.page.keyboard.press('Enter')
        self.assertEqual(self.ev('document.activeElement.id'),'slot-set')
        self.page.focus('#fit-set_wizard')
        self.page.keyboard.press('Space')
        self.click('#slot-hand')
        self.click('#fit-hand_mic')
        self.click('#fit-back')
        self.assertEqual(self.ev("[S.cat,S.selSet,S.preview.hand]"),['set','set_wizard','hand_wand'])
        self.click('#fit-reset')
        self.assertEqual(self.ev('[choice(),sameLook(S.preview,equipSet())]'),[None,True])
        self.assertEqual(self.page.locator('#fit-action').count(),0)
        self.click('#fit-back')
        self.assertEqual(self.page.locator('.fit-product[aria-pressed=true]').get_attribute('id'),'fit-set_wizard')
        self.click('#fit-action')
        self.assertTrue(self.page.is_disabled('#buy-confirm'))
        self.ev("confirmBuy()")
        self.assertEqual(self.ev("[getGems(),owned('set_wizard')]"),[120,False])
        self.page.keyboard.press('Escape')
        self.assertEqual(self.ev("document.activeElement.id"),'fit-action')
        self.click('#fit-owned')
        self.assertEqual(self.page.locator('.fit-product').count(),0)
        self.assertFalse(self.ev('!!choice()'))

    def test_prior_owners_and_failed_storage(self):
        self.ev("""LS.set('vl.item.set_cafe','1');
            for (const id of setById('set_ninja').pieces) LS.set('vl.item.'+id,'1');
            setGems(800);pickCat('set');toggleOwned()""")
        self.assertEqual(self.ev("[...document.querySelectorAll('.fit-product')].map(el=>el.id)"),
                         ['fit-set_cafe','fit-set_ninja'])
        for item in ['set_cafe','set_ninja']:
            self.click('#fit-'+item)
            self.assertEqual(self.page.inner_text('#fit-action'),'전체 장착')
            self.click('#fit-action')
            self.ev("id=>{askBuy('set',id);confirmBuy()}",item)
            self.assertTrue(self.ev('wearing(choice()) && getGems()===800'))
        self.ev("""toggleOwned();selectSet('set_space');askBuy('set','set_space');
          const saveBefore = LS.set;
          LS.set = (key,v)=> { if (key!=='vl.item.hat_helmet') saveBefore(key,v) };
          confirmBuy();LS.set=saveBefore;""")
        self.assertTrue(self.ev("!owned('set_space') && !setById('set_space').pieces.some(owned) && getGems()===800"))

    def test_all_sizes_and_modes(self):
        for w,h in browser_smoke.SIZES:
            self.page.set_viewport_size(dict(width=w,height=h))
            for mode in ['light','dark']:
                with self.subTest(width=w,mode=mode):
                    self.ev("m=>{setMode(m);go('shop');setGems(1000);pickCat('hat')}",mode)
                    self.assertEqual(self.ev("getComputedStyle(document.querySelector('.fit-list')).gridTemplateColumns.split(' ').length"),2 if w==320 else 3)
                    issues=self.ev("""()=>{
                      const bad=[];
                      for (const id of [...SLOTS.map(s=>s.id),'set']){
                        pickCat(id);
                        const bar=document.querySelector('.fit-tabs');
                        const b=bar.getBoundingClientRect(),t=bar.querySelector('[aria-pressed=true]').getBoundingClientRect();
                        if(t.left<b.left-1 || t.right>b.right+1)bad.push(id+' tab invisible');
                        const scroll=bar.scrollLeft;
                        document.querySelector('.fit-product:last-child').click();
                        if(Math.abs(document.querySelector('.fit-tabs').scrollLeft-scroll)>1)bad.push(id+' scroll');
                        if(document.documentElement.scrollWidth>innerWidth)bad.push(id+' overflow');
                        for(const btn of document.querySelectorAll('.shopwrap button,.ctabar button')){
                          if(btn.offsetHeight<44 || btn.offsetWidth<44)bad.push(id+' target '+btn.className);
                          if(btn.scrollWidth>btn.clientWidth+2)bad.push(id+' crop '+btn.id);
                        }
                        const ids=[...document.querySelectorAll('svg [id]')].map(n=>n.id);
                        if(ids.length!==new Set(ids).size)bad.push(id+' reused paint');
                        for(const def of document.querySelectorAll('svg [fill^="url"], svg [clip-path]')){
                          const ref=(def.getAttribute('clip-path')||def.getAttribute('fill')).slice(5,-1);
                          if(!def.ownerSVGElement.getElementById(ref))bad.push(id+' unresolved '+ref);
                        }
                      }
                      window.scrollTo(0,document.documentElement.scrollHeight);
                      syncFitting();
                      const last=document.querySelector('.fit-product:last-child').getBoundingClientRect();
                      const cta=document.querySelector('.ctabar').getBoundingClientRect();
                      if(last.bottom>cta.top || cta.bottom>innerHeight+1)bad.push('cta');
                      if(last.top<document.querySelector('.fit-tabs').getBoundingClientRect().bottom)bad.push('fitting covers selection');
                      return bad;
                    }""")
                    self.assertEqual(issues,[])
                    self.click('#fit-action')
                    self.click('#buy-cancel')
                    self.assertFalse(self.ev('!!S.sheet'))

    def test_motion_and_layer_attachment(self):
        self.ev("pickCat('set');selectSet('set_space')")
        self.assertFalse(self.ev("document.querySelector('.fit-pet').getAnimations({subtree:true}).length"))
        self.page.emulate_media(reduced_motion='no-preference')
        self.click('.fit-pet')
        self.assertTrue(self.ev("!!document.querySelector('.fit-pet .surprised')"))
        for mood in ['idle','welcome','correct','wrong','goal']:
            issues=self.ev("""mood=>{
              const pets=slotItems('animal').map(it=>mascotSVG(168, {...S.preview,animal:it.id},false,mood));
              document.getElementById('app').innerHTML=pets.join('');
              const bad=[];
              for(const pet of document.querySelectorAll('.mascot-svg')){
                for(const [body,part] of [['head','hat'],['torso','cloth'],['torso','back'],['right','prop']]){
                  const parent=pet.querySelector('.pet-'+body);
                  const child=parent.querySelector('.pet-'+part);
                  if(!child || !child.getBoundingClientRect().width)bad.push(part);
                }
                for(const anim of pet.getAnimations({subtree:true})){
                  anim.pause();
                  anim.currentTime=170;
                }
                if(mood!=='wrong' && !pet.getAnimations({subtree:true}).length)bad.push('no animation');
                const arm=pet.querySelector('.pet-right').getScreenCTM();
                const prop=pet.querySelector('.pet-prop').getScreenCTM();
                for(const key of 'abcdef')if(Math.abs(arm[key]-prop[key])>.001)bad.push('floating prop '+key);
              }
              return bad;
            }""",mood)
            self.assertEqual(issues,[],mood)


if __name__=='__main__':
    unittest.main()
