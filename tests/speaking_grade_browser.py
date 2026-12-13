"""말하기 판정 회귀 테스트 (V2.2).

Run from the repository root:

    python3 tests/speaking_grade_browser.py
"""
import unittest
import os
from pathlib import Path

import browser_smoke

REQUIRED = [
    # (item, transcript, expected success)
    ('s_e1_alt', 'Can I get this to go?', True),
    ('s_e1_alt', 'Could I get this to go?', True),
    ('s_e1_alt', 'Can I have this to go?', True),
    ('s_e1_alt', 'Could I have this to go?', True),
    ('s_v180_alt', 'My passport expires soon.', True),
    ('s_v180_alt', 'My passport will expire soon.', True),
    ('s_v180_alt', 'My passport is about to expire.', True),
    ('s_run_out_01', 'We ran out of time.', True),
    ('s_run_out_01', 'We have run out of time.', True),
    ('s_run_out_01', 'We never ran out of time.', False),
    ('s_run_out_01', 'We ran time.', False),
    ('s_run_out_01', 'We ran out time.', False),
    ('s_run_out_01', 'We did not run out of time.', False),
    ('s_run_out_01', 'Time ran time.', False),
]


class SpeakingGrade(unittest.TestCase):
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
        self.app.start(new=self._testMethodName=='test_travel_beginner_spoken_variants')
        self.page = self.app.page
        self.ev = self.app.ev

    def grade(self, item_id, text):
        return self.ev(
            "([id, t]) => { const g = spkGrade(t, SPEECH_BY_ID[id]); return {kind:g.kind, success:g.success, reason:g.reason}; }",
            [item_id, text],
        )

    def test_required_cases(self):
        for item, text, expected in REQUIRED:
            with self.subTest(text=text):
                got = self.grade(item, text)
                self.assertEqual(got['success'], expected, (text, got))

    def test_required_explanations(self):
        got = self.grade('s_v180_alt', 'My passport is about to expire.')
        self.assertEqual(got['kind'], 'natural')
        self.assertIn('about to', got['reason'])
        got = self.grade('s_run_out_01', 'We never ran out of time.')
        self.assertEqual(got['kind'], 'opposite')
        got = self.grade('s_run_out_01', 'We ran time.')
        self.assertEqual(got['kind'], 'missing')
        self.assertIn('out of', got['reason'])

    def test_every_registered_answer_is_accepted(self):
        bad = self.ev(
            """() => {
              const out = [];
              for (const it of Object.values(SPEECH_BY_ID)) {
                const target = spkGrade(it.native, it);
                if (!target.success) out.push([it.id, it.native, 'native']);
                for (const form of it.accepted || []) {
                  const g = spkGrade(form, it);
                  if (!g.success) out.push([it.id, form, 'accepted']);
                }
                for (const row of it.naturals || []) {
                  const form = typeof row === 'string' ? row : row.en;
                  const g = spkGrade(form, it);
                  if (!g.success) out.push([it.id, form, 'natural']);
                }
              }
              return out;
            }"""
        )
        self.assertEqual(bad, [])

    def test_clear_mistakes_are_not_success(self):
        # Same content with the negation flipped, the roles swapped or a particle
        # removed must never reach the target score.
        bad = self.ev(
            """() => {
              const out = [];
              const swap = {i:'you', you:'i', my:'your', your:'my', me:'you', we:'you', our:'your', us:'you'};
              for (const it of Object.values(SPEECH_BY_ID)) {
                const words = speechLine(it.native).split(' ');
                const negated = words.map(w => w === "don't" ? 'do' : w).slice();
                negated.splice(1, 0, 'not');
                const g1 = spkGrade(negated.join(' '), it);
                if (g1.success) out.push([it.id, negated.join(' '), 'negated']);
                const swapped = words.map(w => swap[w] || w).join(' ');
                if (swapped !== words.join(' ')) {
                  const g2 = spkGrade(swapped, it);
                  if (g2.success) out.push([it.id, swapped, 'swapped']);
                }
              }
              return out;
            }"""
        )
        self.assertEqual(bad, [])

    def test_mixed_topics(self):
        # Realistic repairs from travel, daily and work prompts, plus the wrong
        # version of each, run through the live grader.
        cases = [
            ('s_v94_alt', 'Our flight takes off at twelve.', True),
            ('s_v94_alt', 'Our flight takes off at midnight.', False),
            ('s_e14_alt', "I'd love to, but I'm tied up this weekend.", True),
            ('s_e14_alt', "I'd love to, but I'm free this weekend.", False),
            ('s_v208_alt', 'Our client called again.', True),
            ('s_v208_alt', 'The client never called again.', False),
            ('s_v50_alt', 'I kept an eye on the oven.', True),
            ('s_v50_alt', 'I kept an eye the oven.', False),
            ('s_v281_alt', "There's another way to do it.", True),
            ('s_v281_alt', "There isn't another way to do it.", False),
            ('s_v245_alt', 'You can rely on me.', True),
            ('s_v245_alt', 'You can rely me.', False),
        ]
        for item, text, expected in cases:
            with self.subTest(text=text):
                got = self.grade(item, text)
                self.assertEqual(got['success'], expected, (text, got))

    def test_travel_beginner_spoken_variants(self):
        from recognition_browser import SPEECH
        self.page.set_default_timeout(15000)
        self.ev(SPEECH)
        self.assertEqual(self.ev('[S.kind,curQ().id]'), ['trial','v45'])
        self.app.answer()
        for choice in ['왕초보', '해외여행', '5문제']:
            self.page.get_by_role('button', name=choice, exact=True).click()
        self.app.action('obFinish')
        ids = self.ev('S.q.map(q=>q.id)')
        self.assertEqual(len(ids),5)
        self.assertTrue({'v180','e1'}.issubset(ids))
        for _ in ids:
            self.app.answer()
        self.assertEqual(self.ev('[S.screen,dailyCount(),S.run.ok]'), ['result',5,5])
        self.page.get_by_role('button',name='배운 표현 말하기').click()
        fixtures = {
            's_v180_alt': ['My passport expires soon.', 'My passport will expire soon.',
                            'My passport is about to expire.'],
            's_e1_alt': ['Can I get this to go?', 'Could I get this to go?', 'Can I have this to go?'],
        }
        completed = set()
        for item in self.ev('S.spk.items.map(it=>it.id)'):
            if item not in fixtures:
                self.app.action('spkRevealNow')
            else:
                for index,answer in enumerate(fixtures[item]):
                    self.app.action('spkAgain' if index else 'spkBegin')
                    if self.page.locator('#voice-agree').count():
                        self.app.click('#voice-agree')
                    self.page.wait_for_function('voiceActive() && S.spk.micLive')
                    self.ev('answer=>mic.send(answer)',answer)
                    self.app.action('spkStop')
                    grade=self.ev('S.spk.grade')
                    self.assertTrue(grade['success'], (item,answer,grade))
                    if 'about to' in answer:
                        self.assertIn('임박', grade['reason'])
                if out:=os.getenv('V23_SCREENS'):
                    self.page.screenshot(path=Path(out)/f'first-{item}.png', full_page=True)
                completed.add(item)
            if len(completed)==2:
                break
            self.app.action('spkNextItem')
        self.assertEqual(completed,set(fixtures))

    def test_first_lesson_to_linked_speaking(self):
        # Finish a real set with the two review cases, then open 배운 표현 말하기
        # from the result screen exactly as a learner would.
        self.ev("startQueue('daily', [{type:'v', id:'v180'}, {type:'e', id:'e1'}], {kind:'daily'})")
        for _ in range(2):
            self.app.answer()
        self.assertEqual(self.ev('S.screen'), 'result')
        self.page.get_by_role('button', name='배운 표현 말하기').click()
        ids = self.ev('S.spk.items.map(i => i.id)')
        self.assertIn('s_v180_alt', ids)
        self.assertIn('s_e1_alt', ids)
        self.ev("""() => {
          const i = S.spk.items.findIndex(it => it.id === 's_e1_alt');
          S.spk.i = i;
          S.spk.phase = 'listen';
          S.spk.trans = 'Could I get this to go?';
          S.spk.recognized = true;
          revealSpeech(true);
        }""")
        self.assertTrue(self.ev('S.spk.grade.success'))

    def test_linked_speaking_ui_accepts_a_natural_answer(self):
        # Enter '배운 표현 말하기' from a finished set and grade a polite form.
        self.ev("""() => {
          LS.set('vl.lastWords', JSON.stringify(['v180']));
          startSpeak('linked');
        }""")
        self.assertEqual(self.ev("S.spk.items[0].id"), 's_v180_alt')
        self.ev(
            """() => {
              S.spk.phase = 'listen';
              S.spk.trans = 'My passport is about to expire.';
              S.spk.recognized = true;
              revealSpeech(true);
            }"""
        )
        grade = self.ev('S.spk.grade')
        self.assertTrue(grade['success'])
        self.assertEqual(grade['kind'], 'natural')
        self.assertIn('about to', self.page.inner_text('.speech-match'))
        # The reveal lists the accepted form and explains the difference.
        text = self.page.inner_text('.speech-examples')
        self.assertIn('My passport will expire soon.', text)
        self.assertIn('about to', text)


if __name__ == '__main__':
    unittest.main()
