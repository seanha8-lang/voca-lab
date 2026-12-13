"""Rendering, keyboard and voice parity, and in-card transport in real Chromium."""
from pathlib import Path
import os
import unittest
import browser_smoke
from narration_browser import SYNTH
from recognition_browser import SPEECH


class Feedback(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        browser_smoke.Browser.setUpClass()

    @classmethod
    def tearDownClass(cls):
        browser_smoke.Browser.tearDownClass()

    def setUp(self):
        app = self.app = browser_smoke.Browser()
        app.setUp()
        self.addCleanup(app.tearDown)
        self.page, self.ev = app.page, app.ev
        self.page.set_default_timeout(15000)
        self.page.set_default_navigation_timeout(45000)
        app.start()
        self.install()

    def install(self):
        self.ev(SYNTH)
        self.ev(SPEECH)
        # Force the Web Speech path: this file checks what the player does when
        # no recording matches, so the clip lookups are stubbed out.
        self.ev("clipOf=()=>null; koClip=()=>null; termClip=()=>null; LS.set('vl.sfx','0')")

    def begin(self):
        self.ev("startQueue('daily',[{type:'v',id:'v45',rev:0},{type:'g',id:'g1'}],{kind:'daily'})")

    def submit(self, text):
        self.page.fill('#ansInput', text)
        self.app.action('checkVocab')

    def read(self, title='해설 듣기'):
        self.page.locator('.narration').get_by_role('button',name=title,exact=True).click()

    def shot(self, name, full=False):
        if output := os.getenv('FEEDBACK_SCREENS'):
            self.page.screenshot(path=Path(output)/f'after-{name}.png', full_page=full, animations='disabled')

    def test_editable_speech_and_typing_share_identical_explanation(self):
        for answer, spoken in [('ran out', 'We ran out milk.'), ('ran out of','We ran out of milk.')]:
            self.begin()
            self.submit(answer)
            expected = self.page.locator('.solution').text_content()
            self.begin()
            self.page.click('.voice-main')
            if self.page.locator('#voice-agree').count():
                self.page.click('#voice-agree')
            self.page.wait_for_function('voiceActive() && window.mic && !mic.aborted && !mic.stopped')
            self.ev('text=>mic.finish(text)',spoken)
            self.assertEqual(self.page.input_value('#ansInput'),answer)
            self.assertTrue(self.page.locator('#ansInput').is_editable())
            self.app.action('checkVocab')
            self.assertEqual(expected, self.page.locator('.solution').text_content())
            self.assertTrue(self.page.locator('.topic-focus').is_visible())
            self.assertFalse(self.page.locator('.topic-examples').is_visible())
            self.read()
            self.assertTrue(self.ev('!voiceActive() && narrationActive() && !synthLog.overlap'))
            self.assertEqual(self.ev('synthLog.active.text'), 'We ran out of milk.')
            self.app.action('nextQuestion')
            self.assertTrue(self.ev('!voiceActive() && !narrationActive() && !synthLog.active'))

    def test_sentence_controls_stale_events_repeat_rate_and_progress(self):
        self.begin()
        self.submit('ran out')
        self.assertTrue(self.page.locator('.narration-player').is_hidden())
        self.read()
        self.assertIn('We ran out of milk.', self.page.inner_text('.is-reading'))
        self.ev('() => { window.cancelled = synthLog.active.onend; }')
        self.read('다음 문장')
        self.ev('cancelled()')
        self.assertEqual(self.ev('synthLog.active.text'), '우유가 다 떨어졌어.')
        self.assertEqual(self.ev("document.querySelector('progress').value"),2)
        self.read('일시정지')
        self.read('이전 문장')
        self.assertTrue(self.ev('narrationPaused() && !synthLog.active'))
        self.read('이어 듣기')
        self.page.select_option('.narration select','0.8')
        self.assertEqual(self.ev('synthLog.active.rate'),.8)
        self.read('현재 문장 반복')
        self.ev('() => {const a=synthLog.active;synthLog.active=null;a.onend()}')
        self.page.wait_for_function('synthLog.active?.text==="We ran out of milk."')
        self.read('현재 문장 반복')
        self.read('다음 문장')
        self.assertEqual(self.ev('synthLog.active.lang'),'ko-KR')
        self.read('처음부터 다시 듣기')
        self.assertEqual(self.ev('synthLog.active.text'),'We ran out of milk.')
        self.read('재생 중지')
        self.assertTrue(self.page.locator('.narration-player').is_hidden())
        self.assertEqual(self.page.locator('.is-reading').count(),0)
        self.assertFalse(self.ev('synthLog.overlap'))
        self.assertEqual(self.ev('[dailyCount(), S.run.no]'),[1,1])

    def test_note_exact_situation_standalone_and_legacy(self):
        self.ev("startQueue('review',[{type:'v',id:'v45',rev:1,rep:true,format:'blank'}],{kind:'review'})")
        self.submit('ran out')
        self.ev("openNotes('vocab')")
        self.page.click('.notehead')
        self.assertIn('battery',self.page.inner_text('.topic-model'))
        self.assertIn('of battery', self.page.inner_text('.answer-reason'))
        self.assertNotIn('milk',self.page.inner_text('.topic-model'))
        self.read()
        self.assertEqual(self.ev('synthLog.active.text'),'My phone ran out of battery.')
        self.shot('note')
        self.page.click('.notehead')
        self.assertFalse(self.ev('narrationActive()'))
        self.ev("""() => {const n=readJSON('vl.note.v45');delete n.exercise;
            LS.set('vl.note.v45',JSON.stringify(n));render()}""")
        self.page.click('.notehead')
        self.read('영어 문장 듣기')
        self.assertEqual(self.ev('synthLog.active.text'),'My phone ran out of battery.')
        self.app.action('startReview')
        self.assertFalse(self.ev('narrationActive()'))
        self.ev("submitAnswer('unknown')")
        self.assertTrue(self.page.locator('.solution .fb-details').count())
        self.read()

    def test_expression_grammar_weakness_writing_and_notes(self):
        self.ev("startExpr('e1')")
        self.read('영어 문장 듣기')
        self.assertIn('Can I get a latte to go?', self.page.inner_text('.expression-reading .is-reading'))
        self.read()
        self.assertEqual(self.ev('synthLog.active.text'),'Can I get a latte to go?')
        self.read('다음 문장')
        self.assertEqual(self.page.inner_text('.expression-reading .is-reading'),'라떼 한 잔 포장해 주실 수 있나요?')
        self.app.action('exprQuizStart')
        self.assertFalse(self.ev('narrationActive()'))
        self.submit('to go')
        self.assertIn('포장 주문',self.page.inner_text('.topic-focus'))
        self.assertIn('Could I',self.page.locator('.topic-tip').text_content())
        self.read()
        self.assertEqual(self.ev('synthLog.active.text'),'Can I get an iced Americano to go?')
        self.app.action('nextQuestion')
        self.ev("submitAnswer(curQ().answers[0].join(' '))")
        self.read()
        self.assertEqual(self.ev('synthLog.active.text'),'Can I get a latte, please?')
        self.ev("startWeakSet('g',reviewCategory('g',findQ('g','g8')))")
        self.assertEqual(self.ev('S.kind'),'weak')
        self.ev("submitAnswer('incorrect')")
        self.assertTrue(self.page.locator('.topic-focus').is_visible())
        self.read()
        self.assertEqual(self.ev('synthLog.active.text'), self.ev('modelSentence(curQ())'))
        self.ev("startQueue('g',[{type:'g',id:'g8',rev:0,format:'writing'}])")
        self.submit('I live in Seoul for five years.')
        self.assertIn('have lived',self.page.inner_text('.answer-reason'))
        self.assertIn('현재완료',self.page.inner_text('.topic-focus'))
        self.page.locator('.fb-details summary').click()
        self.assertIn('since 2020',self.page.inner_text('.fb-details'))
        self.assertIn('I lived here for three years.',self.page.inner_text('.fb-details'))
        self.ev("openNotes('gram')")
        self.page.locator('.notehead[data-nid="g8"]').click()
        self.read()
        self.assertEqual(self.ev('synthLog.active.text'),'I have lived in Seoul for five years.')

    def test_disabled_english_only_korean_voice_and_reload(self):
        self.ev("""speechSynthesis.getVoices=()=>[{name:'Male',lang:'ko_KR'},
          {name:'Yuna Premium',lang:'ko-KR'}, {name:'Alice',lang:'en-US'}];go('voice')""")
        self.assertIn('Yuna Premium',self.page.inner_text('#vp-voice option:first-child'))
        self.assertEqual(self.page.locator('#vp-koreanRate option').count(), 5)
        self.ev("setVoicePref('koreanRate',1.5)")
        self.assertEqual(self.page.input_value('#vp-koreanRate'), '1.5')
        self.page.select_option('#vp-voice','Male')
        self.page.select_option('#vp-narrate','off')
        self.page.select_option('#vp-detail','english')
        self.page.reload()
        self.install()
        self.assertEqual(self.ev('voicePrefs().koreanRate'), 1.5)
        self.assertEqual(self.ev("[LS.get('vl.voice.ko'),voicePrefs().explain,voicePrefs().korean]"),
                         ['Male',False,False])
        self.begin()
        self.submit('ran out')
        self.assertIn('구동사', self.page.inner_text('.topic-focus'))
        self.assertTrue(self.page.locator('.narration-actions button').first.is_disabled())
        self.assertIsNone(self.ev('synthLog.active'))
        self.read('영어 문장 듣기')
        self.assertEqual(self.ev('synthLog.active.lang'),'en-US')
        self.ev("go('voice')")
        self.page.select_option('#vp-narrate','manual')
        self.begin()
        self.submit('ran out of')
        self.read()
        self.assertTrue(self.ev("explanationSteps(curQ(),S.fb).every(s=>s.lang==='en')"))


if __name__ == '__main__':
    unittest.main(verbosity=2)
