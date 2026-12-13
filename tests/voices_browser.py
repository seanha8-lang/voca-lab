"""보카 랩 음성 회귀 검사: 해설 음원 커버리지, 답 고르기 전 듣기 제거, 성우 선택.

    LD_LIBRARY_PATH=/workspace/tmp/syslibs/usr/lib/x86_64-linux-gnu \
        python3 -B tests/voices_browser.py -v
"""
import os
import unittest
from pathlib import Path

import browser_smoke

PREVIEW = '우유가 다 떨어졌어요. 가지고 있던 것을 다 써서 지금은 남아 있지 않다는 뜻이에요.'
MISSING_JS = """() => {
  const gaps = { en: new Set(), ko: new Set() };
  const scan = (q) => {
    for (const fb of [
      { ok: true, val: q.answer || '' },
      { ok: false, val: '__wrong__' },
      { ok: false, val: '', skipped: true },
    ]) {
      for (const step of explanationSteps(q, fb, { korean: true, detail: 'full' })) {
        if (!step.text) continue;
        if (step.lang === 'en' && !termClip(step.text)) gaps.en.add(step.text);
        if (step.lang === 'ko' && !koClip(step.text)) gaps.ko.add(step.text);
      }
    }
  };
  for (const base of [...VOCAB, ...GRAMMAR, ...EXPR]) {
    const type = base.id[0];
    for (const [i] of (base.qs || [base]).entries()) {
      S.q = [{ type, id: base.id, part: i, rev: 0 }];
      S.qi = 0;
      scan(curQ());
    }
    for (let i = 0; i < reviewVariants(base).length; i++) {
      S.q = [{ type, id: base.id, rev: i + 1 }];
      S.qi = 0;
      scan(curQ());
    }
  }
  for (const base of EXPR) scan({ ...base, answer: base.expr, say: true, study: true });
  return { en: [...gaps.en], ko: [...gaps.ko] };
}"""


class Voices(unittest.TestCase):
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
        app.page.set_default_timeout(15000)
        app.start()
        self.page, self.ev, self.click = app.page, app.ev, app.click
        self.requests = []
        self.page.on(
            'request',
            lambda req: self.requests.append(req.url.split('/voca-lab/')[-1])
            if '/clips/' in req.url
            else None,
        )

    def buttons(self, selector='.assist button'):
        return self.ev(
            '(sel) => [...document.querySelectorAll(sel)].map(b => b.textContent.trim())', selector
        )

    def capture(self, name):
        if folder := os.getenv('VOICE_SCREENS'):
            Path(folder).mkdir(parents=True, exist_ok=True)
            self.page.screenshot(path=Path(folder) / (name + '.png'))

    def test_vocab_and_grammar_hide_answer_audio_before_grading(self):
        self.ev("startQueue('v',[{id:'v45',type:'v'},{id:'v1',type:'v'}])")
        self.page.wait_for_timeout(200)
        self.assertNotIn('듣기', self.buttons())
        self.capture('vocab-question')
        self.page.fill('#ansInput', 'ran out')
        self.click('[onclick="checkVocab()"]')
        self.page.wait_for_timeout(300)
        labels = self.buttons('.narration button')
        self.assertIn('해설 듣기', labels)
        self.assertIn('영어 문장 듣기', labels)
        self.capture('vocab-feedback')

        self.ev("startQueue('g',[{id:'g8',type:'g'}])")
        self.page.wait_for_timeout(200)
        self.assertNotIn('듣기', self.buttons())
        self.capture('grammar-question')

    def test_dictation_keeps_sentence_listen(self):
        # 받아쓰기는 문제를 푸는 데 필요한 문장 듣기이므로 그대로 남아야 합니다.
        # 이전 버전에서 저장한 받아쓰기 문제도 같은 화면을 씁니다.
        self.ev(
            """() => {
              const q = {...questionForItem({type:'v',id:'v45'}), format:'dictation'};
              window.curQ = () => q;
              document.getElementById('app').innerHTML = viewVocab();
            }"""
        )
        self.page.wait_for_timeout(200)
        self.assertTrue(self.ev("() => !!document.querySelector('.practice-listen button')"))
        self.capture('dictation')

    def test_korean_narrator_selection_changes_clip_folder(self):
        self.ev("go('voice')")
        self.page.wait_for_timeout(300)
        options = self.ev(
            "() => [...document.querySelectorAll('#vp-koreanVoice option')].map(o => o.value)"
        )
        self.assertEqual(options, ['sunhi', 'injoon', 'hyunsu'])
        self.ev("() => document.getElementById('vp-koreanVoice').scrollIntoView({block: 'center'})")
        self.page.wait_for_timeout(200)
        self.capture('voice-settings')
        base = self.ev('(t) => koClip(t)', PREVIEW)
        self.assertTrue(base.startswith('clips/ko/'))
        for voice, folder in (('injoon', 'clips/ko-injoon/'), ('hyunsu', 'clips/ko-hyunsu/')):
            self.ev("(v) => changeNarrationVoice(v)", voice)
            self.page.wait_for_timeout(200)
            self.assertEqual(self.ev('() => voicePrefs().koreanVoice'), voice)
            self.assertEqual(self.ev('(t) => koClip(t)', PREVIEW), base.replace('clips/ko/', folder))
        self.requests.clear()
        self.click('[onclick="previewKoreanVoice(this)"]')
        self.page.wait_for_timeout(1500)
        self.assertTrue(any('/ko-hyunsu/' in url for url in self.requests), self.requests)
        self.ev("changeNarrationVoice('sunhi')")
        self.page.wait_for_timeout(200)
        self.assertEqual(self.ev('(t) => koClip(t)', PREVIEW), base)

    def test_every_explanation_step_has_a_recording(self):
        missing = self.ev(MISSING_JS)
        self.assertEqual(missing['en'], [])
        self.assertEqual(missing['ko'], [])
        base = self.ev('(t) => koClip(t)', PREVIEW)
        for voice, folder in (('injoon', 'clips/ko-injoon/'), ('hyunsu', 'clips/ko-hyunsu/')):
            self.ev(
                "(v) => LS.set('vl.voice.v23', JSON.stringify({...voicePrefs(), koreanVoice: v}))",
                voice,
            )
            self.assertEqual(self.ev('(t) => koClip(t)', PREVIEW), base.replace('clips/ko/', folder))
        self.ev(
            "() => LS.set('vl.voice.v23', JSON.stringify({...voicePrefs(), koreanVoice:'sunhi'}))"
        )

    def test_feedback_narration_uses_only_recordings(self):
        self.ev(
            "() => LS.set('vl.voice.v23', JSON.stringify({...voicePrefs(), detail:'full', narrate:'manual'}))"
        )
        self.ev("startQueue('v',[{id:'v45',type:'v'}])")
        self.page.wait_for_timeout(200)
        self.page.fill('#ansInput', 'ran out')
        self.click('[onclick="checkVocab()"]')
        self.page.wait_for_timeout(300)
        self.requests.clear()
        self.ev("listenFeedback('explain')")
        self.page.wait_for_timeout(2500)
        self.assertTrue(self.requests, '해설이 음원을 요청하지 않았습니다')
        self.assertTrue(any(url.startswith('clips/ko/') for url in self.requests), self.requests)
        self.assertTrue(
            any(url.startswith(('clips/explain/', 'clips/terms/', 'clips/s_', 'clips/w_')) for url in self.requests),
            self.requests,
        )


if __name__ == '__main__':
    unittest.main()
