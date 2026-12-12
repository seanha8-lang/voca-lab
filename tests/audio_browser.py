"""말하기 모범 답안 음원 연결·재생·대체 테스트 (V2.2).

Run from the repository root:

    python3 tests/audio_browser.py
"""
import unittest

import browser_smoke

SPEAK_JS = """() => Object.values(SPEECH_BY_ID).map(s => s.native)"""


class SpeechAudio(unittest.TestCase):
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

    def test_every_model_answer_is_connected_to_a_file(self):
        answers = self.ev(SPEAK_JS)
        self.assertEqual(len(answers), 460)
        links = self.ev(
            """() => Object.values(SPEECH_BY_ID).map(s => ({id: s.id, text: s.native, src: audioSrcOf(s.native)}))"""
        )
        missing = [row for row in links if not row['src']]
        self.assertEqual(missing, [])
        # Every mapped file answers 200 with a usable size.
        bad = self.ev(
            """async rows => {
              const out = [];
              for (const row of rows) {
                const res = await fetch(row.src, {method: 'GET'});
                const size = (await res.arrayBuffer()).byteLength;
                if (!res.ok || size < 1500) out.push([row.text, row.src, res.status, size]);
              }
              return out;
            }""",
            [{'text': row['text'], 'src': row['src']} for row in links],
        )
        self.assertEqual(bad, [])
        self.assertGreaterEqual(self.ev("Object.keys(AUDIO_MAP).length"), 2061)

    def test_model_answer_plays_the_recorded_file(self):
        self.ev("startSpeak('linked')")
        self.ev("spkRevealNow()")
        native = self.ev('curQ && S.spk.items[S.spk.i].native')
        expected = self.ev("t => audioSrcOf(t)", native)
        self.assertTrue(expected)
        # A real tap (autoplay policy) starts the recorded clip, not synthesis.
        self.page.click('.spkmodel .spk')
        src = self.ev("document.querySelector('audio') && document.querySelector('audio').src")
        self.assertTrue(src.endswith(expected.split('/')[-1]), src)
        self.assertFalse(self.ev("document.querySelector('audio').paused"))
        self.assertEqual(self.ev("window.__synthCalls || 0"), 0)

    def test_missing_file_falls_back_to_speech_synthesis(self):
        self.ev("""() => {
          window.__synthCalls = 0;
          Object.defineProperty(window, 'speechSynthesis', {
            configurable: true,
            value: {cancel() {}, speak() { window.__synthCalls++; }, addEventListener() {}, getVoices: () => []},
          });
        }""")
        self.ev("""() => {
          const text = Object.values(SPEECH_BY_ID)[0].native;
          const key = vlKey(text);
          const keep = AUDIO_MAP[key];
          AUDIO_MAP[key] = 'clips/does-not-exist.mp3';
          speak(text);
          window.__restore = () => { if (keep) AUDIO_MAP[key] = keep; else delete AUDIO_MAP[key]; };
        }""")
        self.page.wait_for_timeout(400)
        self.assertGreaterEqual(self.ev('window.__synthCalls'), 1)
        self.ev('window.__restore()')
        # The 404 of the deliberately missing clip is expected in this test.
        self.app.errors.clear()

    def test_offline_uses_speech_synthesis(self):
        self.ev("""() => {
          window.__synthCalls = 0;
          Object.defineProperty(window, 'speechSynthesis', {
            configurable: true,
            value: {cancel() {}, speak() { window.__synthCalls++; }, addEventListener() {}, getVoices: () => []},
          });
        }""")
        self.page.context.set_offline(True)
        try:
            text = self.ev("Object.values(SPEECH_BY_ID)[0].native")
            self.ev("t => speak(t)", text)
            self.assertGreaterEqual(self.ev('window.__synthCalls'), 1)
        finally:
            self.page.context.set_offline(False)


if __name__ == '__main__':
    unittest.main()
