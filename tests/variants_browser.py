"""복습 상황 변형 로테이션·화면·보상 통합 테스트 (V2.2).

Run from the repository root:

    python3 tests/variants_browser.py
"""
import unittest

import browser_smoke


class Variants(unittest.TestCase):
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

    def review(self, item_id, qtype='v', kind='review'):
        """Open a one-question review set for the item and return the prompt."""
        self.ev(
            """({id, qtype}) => {
              const y = dateKeyOffset(-1);
              LS.set('vl.done.' + qtype + '.' + id, y);
              LS.set('vl.srs.' + qtype + '.' + id, JSON.stringify({stage: 1, d: y, due: todayStr()}));
              startQueue(qtype, [{type: qtype, id: id, srs: true, rep: true}], {kind: 'review'});
            }""",
            {'id': item_id, 'qtype': qtype},
        )
        return self.prompt()

    def prompt(self):
        return self.ev(
            "() => { const q = curQ(); return {id:q.id, ko:q.ko, en:q.en||'', situation:q.situation||q.src||'',"
            " answer:q.answer||'', kind:q.kind||'', tiles:!!q.tiles, rev:S.q[S.qi].rev}; }"
        )

    def answer(self):
        q = self.ev('curQ()')
        expected = ' '.join(q['answers'][0]) if q.get('tiles') else q['answer']
        self.ev("v => submitAnswer(v)", expected)
        self.assertTrue(self.ev('(S.fb||S.gramFb).ok'), q['id'])

    def test_rotation_never_repeats_the_previous_situation(self):
        prompts = []
        for _ in range(6):
            self.review('v1')
            prompts.append(self.prompt())
            self.answer()
            self.ev("nextQuestion()")
        for before, after in zip(prompts, prompts[1:]):
            self.assertNotEqual(before['ko'] + before['en'], after['ko'] + after['en'], prompts)
        self.assertGreaterEqual(len({p['ko'] + p['en'] for p in prompts}), 4)
        # Grammar and expression items rotate too: with two contexts they must
        # alternate instead of repeating the same sentence.
        for item, qtype in [('g104', 'g'), ('e3', 'e')]:
            seen = []
            for _ in range(4):
                self.review(item, qtype)
                seen.append(self.prompt())
                self.answer()
                self.ev("nextQuestion()")
            texts = [s['ko'] + '|' + (s['en'] or '') for s in seen]
            for before, after in zip(texts, texts[1:]):
                self.assertNotEqual(before, after, texts)
            self.assertEqual(len(set(texts)), 2, texts)

    def test_variants_use_their_own_answer_hint_and_audio_text(self):
        # g104: the review variant is a different sentence with its own tiles.
        base = self.ev(
            "() => { const q = findQ('g','g104'); return {tiles:q.tiles.slice(), model:q.model, ko:q.ko}; }"
        )
        self.review('g104', 'g')
        variant = self.prompt()
        self.assertNotEqual(variant['ko'], base['ko'])
        self.assertTrue(variant['tiles'])
        self.answer()
        self.assertEqual(self.ev("modelSentence(curQ(), S.gramFb)"), self.ev("curQ().model.split(' / ')[0]"))
        self.ev("nextQuestion()")
        # v45 blank variant: the model sentence spoken/pulled from the variant.
        self.review('v45')
        self.answer()
        model = self.ev('modelSentence(curQ(), S.fb)')
        self.assertNotIn('휴대폰', model)

    def test_say_and_dialog_variants_render_and_accept_answers(self):
        # v45 has [review, dialog, say, blank, say]; force the dialog then say entries.
        self.ev("""LS.set('vl.rv.v.v45', JSON.stringify({seen:[0,1], last:1, use:[0,1]}))""")
        self.review('v45')
        first = self.prompt()
        self.assertEqual(first['kind'], 'dialog')
        self.assertIn('A: ', self.page.inner_text('.qdialog'))
        self.assertTrue(self.page.locator('.qdialog .blank.inline').count())
        self.page.fill('#ansInput', 'ran out of')
        self.app.action('checkVocab')
        self.assertTrue(self.ev('S.fb.ok'))
        self.ev("nextQuestion()")
        self.review('v45')
        second = self.prompt()
        self.assertEqual(second['kind'], 'say')
        self.assertEqual(self.page.locator('.qen .blank.long #ansInput').count(), 1)
        self.assertEqual(self.page.get_by_role('button', name='듣기').count(), 0)
        self.assertIn('영어로 문장을', self.page.inner_text('.qask'))
        self.page.fill('#ansInput', 'We have run out of time to present.')
        self.app.action('checkVocab')
        self.assertTrue(self.ev('S.fb.ok'))
        self.assertEqual(self.ev("modelSentence(curQ(), S.fb)"), 'We have run out of time to present.')
        self.ev("nextQuestion()")

    def test_same_item_rewarded_once_per_day(self):
        self.ev("setGems(100)")
        self.review('v1')
        self.answer()
        self.ev("nextQuestion()")
        after_first = self.ev('getGems()')
        self.assertGreater(after_first, 100)
        # A second look at the same item on the same day: no extra gold, count or goal.
        self.ev("startQueue('v', [{type:'v', id:'v1', srs:true, rep:true}], {kind:'review'})")
        self.answer()
        self.ev("nextQuestion()")
        self.assertEqual(self.ev('getGems()'), after_first)
        self.assertEqual(self.ev("dayCount('v', todayStr())"), 1)
        self.assertEqual(self.ev('dailyCount()'), 1)

    def test_resume_keeps_the_same_situation(self):
        self.review('v1')
        before = self.prompt()
        self.ev('saveLesson()')
        self.page.reload()
        self.ev("S.localDate = todayStr(); resumeLesson(savedLesson())")
        self.assertEqual(self.prompt(), before)
        self.answer()

    def test_legacy_items_start_from_a_new_situation(self):
        # A learner from before V2.2 has no variant record; the next review must
        # not repeat the original sentence.
        self.ev("LS.del('vl.rv.v.v1')")
        self.review('v1')
        self.assertNotEqual(self.prompt()['rev'], 0)
        self.answer()


if __name__ == '__main__':
    unittest.main()
