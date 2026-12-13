"""Run python3 tests/search_browser.py with Chromium and the isolated smoke-test RPC."""
import os
from pathlib import Path
import unittest

import browser_smoke


class SearchBrowser(unittest.TestCase):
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
        self.page.get_by_role('button', name='학습', exact=True).click()

    def search(self, text):
        self.page.fill('#lesson-query', text)

    def choose(self, text, item):
        self.search(text)
        self.page.click(f'[data-lesson="{item}"]')

    def capture(self, name):
        if directory := os.getenv('VOCA_CAPTURE'):
            self.ev('document.fonts.ready')
            self.page.screenshot(path=Path(directory) / ('search-' + name + '.png'))

    def test_vocabulary_note_speech_and_review(self):
        self.search('  COMPLIMENT! ')
        self.assertEqual(self.page.locator('.lesson-match').first.get_attribute('data-lesson'), 'v300')
        self.capture('results')
        self.choose('칭찬', 'v300')
        self.assertEqual(self.ev('[S.kind, curQ().id, curQ().en]'), ['search', 'v300', 'Thanks for the {}.'])
        self.page.fill('#ansInput', 'complement')
        self.app.action('checkVocab')
        self.assertIn('칭찬', self.page.inner_text('.answer-reason'))
        self.assertEqual(self.ev('[noteCount(), noteList("vocab")[0].id, dailyCount()]'), [1, 'v300', 1])
        self.capture('wrong')
        self.app.action('nextQuestion')
        self.assertTrue(self.ev("linkedSpeaking().some(q=>q.sourceId==='v300' && q.native===BY_ID.v300.alt)"))
        self.ev("goTab('review')")
        self.page.get_by_role('button', name='오답노트').click()
        self.assertIn('compliment', self.page.inner_text('#app'))
        self.ev("goTab('talk')")
        self.page.get_by_role('button', name='방금 배운 표현 말하기').click()
        self.assertEqual(self.ev('S.spk.items[0].sourceId'), 'v300')
        self.ev('goHome()')
        self.page.clock.fast_forward(86400000)
        self.page.reload()
        self.assertEqual(self.ev('srsDueCount()'), 1)
        self.ev('startSrsReview()')
        self.assertEqual(self.ev('[curQ().id, modelSentence(curQ())]'),
                         ['v300', 'She paid me a compliment on my cooking.'])
        # 어휘 복습은 형식이 바뀌어도 정답 어휘 자리 빈칸으로 냅니다.
        self.assertEqual(self.ev('curQ().format'), 'blank')
        self.assertIn('{}', self.ev('curQ().en'))
        self.assertEqual(self.ev("variantAt(findQ('v','v300'),1).en"), 'She paid me a {} on my cooking.')
        self.capture('review')
        self.app.answer()
        self.assertEqual(self.ev('[dailyCount(), S.run.recovered.length]'), [1, 1])
        gold = self.ev('getGems()')
        self.ev("goTab('learn')")
        self.choose('compliment', 'v300')
        self.app.answer()
        self.assertEqual(self.ev("[dailyCount(), getGems(), srsGet('v','v300').stage]"), [1, gold, 1])

    def test_new_topics_and_recommendations(self):
        for label, pack, first in [('사람과 관계', 'people', 229), ('감정과 마음', 'emotion', 253),
                                   ('헷갈리는 어휘', 'nuance', 277)]:
            self.page.get_by_role('button', name=label).click()
            self.assertEqual(self.ev("packOf('v')"), pack)
            self.assertEqual(self.ev("packListOf('v',packOf('v')).map(q=>q.id)"),
                             ['v' + str(i) for i in range(first, first + 24)])
            self.assertTrue(self.ev("buildSet('v').every(row=>BY_ID[row.id].pack===packOf('v'))"))
            self.assertTrue(self.ev("""(() => {
                const el = document.querySelector('.packs .pk.on');
                return el.getBoundingClientRect().right <= el.parentElement.getBoundingClientRect().right+1;
            })()"""))
        self.capture('topics')
        self.app.action('startVocab')
        self.assertEqual(self.ev('curQ().pack'), 'nuance')
        self.assertTrue(self.ev("""['daily','travel','biz','people','emotion','nuance'].every(pack =>
            rankedItems('v',pack).some(q=>Number(q.id.slice(1))>=156))"""))

    def test_original_and_new_content(self):
        self.choose('run out of', 'v45')
        self.assertEqual(self.ev('curQ().id'), 'v45')
        self.ev("goTab('learn')")
        self.choose('team member attend', 'g150')
        self.assertEqual(self.ev('[S.screen, curQ().id]'), ['gram', 'g150'])
        self.app.answer()
        self.ev("goTab('learn')")
        self.choose("aren't really my thing", 'e60')
        self.assertEqual(self.ev('[S.screen, S.exprId]'), ['expr', 'e60'])
        self.ev("goTab('learn')")
        self.choose('선약', 's100')
        self.assertEqual(self.ev('[S.screen,S.spk.items[0].id]'), ['speak', 's100'])
        self.ev("goTab('learn')")
        self.choose('칭찬으로 받아들일게', 's_v300_alt')
        self.assertEqual(self.ev('S.spk.items[0].sourceId'), 'v300')
        self.ev("goTab('learn')")
        for query, item in [('next sunday', 'g1'), ('라떼', 'e1'), ('swamped', 's01'), ('neighbour', 'v229')]:
            self.search(query)
            self.assertTrue(self.page.locator(f'[data-lesson="{item}"]').is_visible(), item)

    def test_small_screen_pagination_and_clearing(self):
        self.page.set_viewport_size(dict(width=320, height=568))
        self.ev("setMode('dark')")
        self.search('사람과 관계')
        self.assertEqual(self.page.locator('.lesson-match').count(), 15)
        self.page.click('.lesson-more')
        self.assertTrue(self.page.locator('[data-lesson="v252"]').is_visible())
        self.page.press('#lesson-query', 'Escape')
        self.assertTrue(self.page.locator('#lesson-cards').is_visible())
        self.search('attend')
        self.capture('small-dark')
        self.assertTrue(self.ev("""[...document.querySelectorAll('.lesson-match,.lesson-search')].every(el =>
            el.scrollWidth<=el.clientWidth+1 && el.getBoundingClientRect().right<=320)"""))
        self.search('"><img src=x onerror="throw 1">')
        self.assertIn('결과가 없어요', self.page.inner_text('#lesson-status'))
        self.assertEqual(self.page.locator('#lesson-results img').count(), 0)
        self.page.click('#lesson-clear')
        self.assertEqual(self.page.input_value('#lesson-query'), '')
        self.assertTrue(self.page.locator('#lesson-cards').is_visible())


if __name__ == '__main__':
    unittest.main(verbosity=2)
