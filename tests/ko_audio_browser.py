"""한국어 해설 음원 재생 확인 (V2.4).

    python3 tests/ko_audio_browser.py

어휘 학습·문법 학습·오늘의 표현의 `해설 듣기`가 한국어 차례에서 미리 만든
clips/ko mp3를 200으로 받아 재생하고 진행바가 넘어가는지 봅니다.
"""
import unittest

import browser_smoke

PLAYED = """() => {
  window.played = [];
  document.body.addEventListener('playing', e => {
    if (e.target.tagName === 'AUDIO') played.push(e.target.getAttribute('src'));
  }, true);
}"""


class KoreanNarration(unittest.TestCase):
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
        self.page.set_default_timeout(20000)
        self.app.start()
        self.ev(PLAYED)

    def listen(self):
        self.page.locator('.narration').get_by_role('button', name='해설 듣기', exact=True).click()
        # 모든 해설 문장이 실제 MP3로 재생되므로 전체 해설은 2분을 넘을 수 있습니다.
        self.page.wait_for_function('() => !narrationActive()', timeout=240000)
        return self.ev('played')

    def assert_korean_clips(self, played):
        ko = [src for src in played if 'clips/ko/' in (src or '')]
        self.assertTrue(ko, played[:5])
        return ko

    def test_the_page_loads_the_korean_recordings(self):
        # 전체 문장 대조는 tests/ko-audio.test.cjs가 맡고, 여기서는 화면에 실려
        # 있는지와 표본 문장이 실제 파일로 이어지는지만 봅니다.
        self.assertGreaterEqual(self.ev('Object.keys(KO_AUDIO_MAP).length'), 9000)
        self.assertTrue(self.ev("koClip('우유가 다 떨어졌어.')"))
        self.assertTrue(self.ev("koClip('우유가 다 떨어졌어요. 가지고 있던 것을 다 써서 지금은 남아 있지 않다는 뜻이에요.')"))
        report = self.ev("""(() => {
          const sample = [
            '우유가 다 떨어졌어.',
            '우유가 다 떨어졌어요. 가지고 있던 것을 다 써서 지금은 남아 있지 않다는 뜻이에요.',
            '잘못된 표현',
            '주의할 표현',
            '올바른 표현',
          ];
          return sample.map((text) => [text, koClip(text)]);
        })()""")
        self.assertEqual([row[1] for row in report if not row[1]], [])
        bad = self.ev("""async rows => {
          const out = [];
          for (const [text, src] of rows) {
            const res = await fetch(src);
            if (!res.ok || (await res.arrayBuffer()).byteLength < 1500) out.push([text, src, res.status]);
          }
          return out;
        }""", report)
        self.assertEqual(bad, [])

    def test_vocabulary_explanation_plays_korean_recordings(self):
        self.ev("""startQueue('v',[{id:'v45',type:'v'}],{kind:'review'})""")
        self.page.fill('#ansInput', 'ran out')
        self.page.locator('[onclick="checkVocab()"]').click()
        self.assertFalse(self.ev('S.fb.ok'))
        played = self.listen()
        ko = self.assert_korean_clips(played)
        self.assertIn(self.ev("koClip('우유가 다 떨어졌어.')"), played)
        self.assertTrue(all(self.ev('async src => (await fetch(src)).ok', src) for src in ko[:3]))
        self.assertEqual(self.ev('S.fb.ok'), False)
        self.assertGreaterEqual(self.ev("document.querySelector('.reader-progress progress').value"), 1)

    def test_grammar_explanation_plays_korean_recordings(self):
        self.ev("""startQueue('g',[{id:'g8',type:'g',rev:1}],{kind:'review'})""")
        self.page.locator('.tt').first.click()
        self.page.locator('[onclick="checkGram()"]').click()
        played = self.listen()
        self.assert_korean_clips(played)
        self.assertGreaterEqual(
            self.ev("document.querySelector('.reader-progress progress').value"), 1
        )

    def test_expression_page_plays_korean_recordings(self):
        self.ev("""S.exprId='e1'; S.screen='expr'; render()""")
        played = self.listen()
        self.assert_korean_clips(played)


if __name__ == '__main__':
    unittest.main(verbosity=2)
