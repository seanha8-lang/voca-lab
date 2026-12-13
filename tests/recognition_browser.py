"""Voice Answer end-to-end in Chromium. Recognition and speech permissions are simulated.

Use V23_SCREENS=/path when collecting UI captures. The app uses its own actual
lesson queue, timing, scoring, storage, controls and audio player in these tests.
"""
from pathlib import Path
import os
import unittest

import browser_smoke


SPEECH = """() => {
window.mockMics = [];
window.SpeechRecognition = class {
  start(){
    window.mockMics.push(this);
    window.mic = this;
    this.startedDuringPlayback = narrationActive();
    this.onstart();
  }
  abort(){this.aborted=true;}
  stop(){this.stopped=true; this.onend();}
  send(transcript, confidence=.95, isFinal=true){
    this.onresult({results:[Object.assign([{transcript,confidence}],{isFinal})]});
  }
  finish(text, confidence=.95){
    this.send(text,confidence);
    this.onend();
  }
};
}
"""


class VoiceAnswer(unittest.TestCase):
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
        self.p = self.app.page
        self.click = self.app.click
        self.ev = self.app.ev
        self.p.set_default_timeout(12000)
        self.p.set_default_navigation_timeout(40000)
        self.app.start()
        self.ev(SPEECH)
        self.ev("startQueue('daily', [{type:'v',id:'v45'}, {type:'g',id:'g1'}], {kind:'daily'})")
        self.initial = self.ev('[dailyCount(),getGems(),noteCount()]')

    def capture(self, name):
        if output := os.getenv('V23_SCREENS'):
            self.p.screenshot(path=Path(output) / f'recognition-{name}.png')

    def answer(self, text, confidence=.95):
        self.click('.voice-main')
        if self.p.locator('#voice-agree').count():
            self.click('#voice-agree')
        self.p.wait_for_function('voiceActive() && window.mic && !mic.aborted && !mic.stopped')
        self.ev('([text,cf])=>mic.finish(text,cf)', [text,confidence])

    def test_single_voice_button_and_input_layout(self):
        for width, height, mode in [(320, 568, 'dark'), (390, 844, 'light')]:
            self.p.set_viewport_size(dict(width=width, height=height))
            self.ev('mode=>setMode(mode)', mode)
            for item, form in [('v45', 'blank'), ('g1', 'order'), ('v39', 'contrast'),
                               ('v45', 'writing'), ('v45', 'dictation'), ('e1', 'blank')]:
                with self.subTest(screen=width, item=item, form=form):
                    self.ev("""([id,format])=>startQueue('daily',
                        [{type:id[0],id,rev:0,format}],{kind:'daily'})""", [item, form])
                    self.assertEqual(self.p.locator('#ansInput').count(), 1)
                    self.assertTrue(self.p.locator('#ansInput').is_editable())
                    self.assertEqual(self.p.get_by_role('button', name='음성 답변', exact=True).count(), 1)
                    self.assertEqual(self.p.locator('[aria-label="마이크로 입력"], .blank button, .voice-entry button:has(svg)').count(), 0)
                    self.assertGreaterEqual(self.p.locator('.voice-main').bounding_box()['height'], 44)
                    if form in ['writing', 'dictation', 'order']:
                        # The input occupies the entire row, including the former mic area.
                        field = self.p.locator('#ansInput').bounding_box()
                        row = self.p.locator('.blank.long, .voice-entry').bounding_box()
                        self.assertAlmostEqual(field['width'], row['width'], delta=1)
                    self.p.fill('#ansInput', 'We have run out of milk.')
                    self.assertLessEqual(self.ev('document.documentElement.scrollWidth'), width)
        self.assertEqual(self.ev('mockMics.length'), 0)
        self.assertFalse(self.ev('voiceActive()'))
        self.assertEqual(self.ev('[dailyCount(),getGems(),noteCount()]'), self.initial)

    def test_permission_interim_retry_live_edit_reload(self):
        # Synthetic audio source exercises the real Web Audio analyser and release path.
        self.ev('''() => {
          const ctx = new AudioContext();
          const source = ctx.createOscillator(), dest = ctx.createMediaStreamDestination();
          const gain = ctx.createGain(); gain.gain.value=.16;
          source.connect(gain).connect(dest); source.start();
          window.testStream=dest.stream;
          navigator.permissions.query=async()=>({state:'granted'});
          navigator.mediaDevices.getUserMedia=async()=>testStream;
        }''')
        self.click('.voice-main')
        self.assertEqual(self.ev('mockMics.length'),0)
        self.assertIn('외부', self.p.inner_text('#voice-permission'))
        self.capture('consent')
        self.click('.voice-decline')
        self.assertFalse(self.ev('voiceConsented()'))
        self.click('.voice-main')
        self.click('#voice-agree')
        self.assertEqual(self.ev('[mic.lang,mic.continuous,voiceActive()]'),['en-US',False,True])
        self.ev("mic.send('We ran out',.7,false)")
        self.assertIn('듣고 있어요',self.p.inner_text('.voice-status'))
        self.assertEqual(self.p.inner_text('.voice-transcript'),'We ran out')
        self.p.wait_for_function("!document.querySelector('#voice-wave').hidden")
        self.capture('active')
        self.click('.voice-cancel')
        self.assertFalse(self.ev('voiceActive()'))
        self.assertEqual(self.ev("testStream.getAudioTracks()[0].readyState"),'ended')
        self.assertEqual(self.p.input_value('#ansInput'),'')
        self.answer('ran out of')
        self.assertEqual(self.p.input_value('#ansInput'),'ran out of')
        self.assertFalse(self.ev('!!S.fb'))
        self.click('.voice-again')
        self.ev("mic.finish('We have run out of milk.')")
        self.assertEqual(self.p.input_value('#ansInput'),'have run out of')
        self.capture('review')
        self.p.fill('#ansInput','ran out of')
        self.p.reload()
        self.click('.daily-start')
        self.assertEqual(self.p.input_value('#ansInput'),'ran out of')
        self.assertFalse(self.ev('voiceActive()'))
        self.click('[onclick="checkVocab()"]')
        self.assertTrue(self.ev('S.fb.ok'))
        self.assertEqual(self.ev('dailyCount()'),1)

    def test_alternative_and_known_error(self):
        self.answer('We are out of milk.')
        self.assertEqual(self.p.input_value('#ansInput'),'are out of')
        self.click('[onclick="checkVocab()"]')
        self.assertIn('지금 우유가 없는 상태',self.p.inner_text('.retry-hint'))
        self.assertEqual(self.ev('[dailyCount(),getGems(),noteCount()]'),self.initial)
        self.click('[onclick="retryAnswer()"]')
        self.answer('We ran milk.')
        self.assertEqual(self.p.input_value('#ansInput'),'ran')
        self.click('[onclick="checkVocab()"]')
        self.assertIn('out of',self.p.inner_text('.answer-reason'))
        self.assertFalse(self.ev('S.fb.ok'))

    def test_confidence_error_and_context_guard(self):
        self.ev("setVoicePref('autoGrade', true)")
        for text,confidence in [('We ran out of milk.',.2),('We ran out of time.',.99),
                                ('They ran out of milk.',.97),('Unrelated answer.',.96)]:
            self.answer(text,confidence)
            self.assertFalse(self.ev('!!S.fb'))
            if text != 'We ran out of milk.':
                self.assertEqual(self.p.input_value('#ansInput'),text)
        for error in ['not-allowed','no-speech','service-not-allowed','network','audio-capture']:
            self.click('.voice-main')
            self.ev("""error=>{
              mic.send('We ran out of milk.',.99,false);
              mic.onerror({error}); mic.onend();
              mic.finish('We ran out of milk.');
            }""", error)
            self.assertEqual(self.ev('[dailyCount(),getGems(),noteCount()]'),self.initial)
            self.assertFalse(self.ev('voiceActive()||!!S.fb'))
        self.p.fill('#ansInput','ran out of')
        self.click('[onclick="checkVocab()"]')
        self.assertTrue(self.ev('S.fb.ok'))

    def test_auto_advance_old_callbacks_and_grammar(self):
        self.ev("setVoicePref('autoGrade', true);setVoicePref('answerAudio',false)")
        self.answer('We ran out of milk.')
        self.assertEqual(self.ev('[S.fb.ok,dailyCount(),getGems()]'),[True,1,self.initial[1]+3])
        self.ev("mic.finish('We ran out of milk.')")
        self.p.wait_for_function("S.qi===1")
        self.ev("mic.finish('We ran out of milk.')")
        self.assertEqual(self.ev('[S.screen,dailyCount(),getGems(),S.gramFb]'),['gram',1,self.initial[1]+3,None])
        self.ev("setVoicePref('autoGrade', false)")
        text = self.ev("curQ().answers[0].join(' ')")
        self.answer(text)
        self.assertEqual(self.p.input_value('#ansInput'),text)
        self.click('[onclick="checkGram()"]')
        self.assertTrue(self.ev('S.gramFb.ok'))
        self.assertEqual(self.ev('dailyCount()'),2)

    def test_negative_and_duplicate_rejection(self):
        self.ev("setVoicePref('autoGrade',true);setVoicePref('advance',false);setVoicePref('answerAudio',false)")
        self.answer('We never ran out of milk.')
        self.assertFalse(self.ev('S.fb.ok'))
        self.ev("mic.finish('We ran out of milk.');submitAnswer('ran out of')")
        self.assertEqual(self.ev('[S.run.ok,S.run.no,dailyCount(),getGems()]'),[0,1,1,self.initial[1]])

    def test_audio_interlock_hold_and_navigation(self):
        self.answer('ran out of')
        self.p.set_viewport_size(dict(width=320,height=568))
        self.ev("setMode('dark');setVoicePref('autoGrade',true)")
        self.assertLessEqual(self.ev('document.documentElement.scrollWidth'),320)
        button = self.p.locator('.voice-main')
        button.scroll_into_view_if_needed()
        box = button.bounding_box()
        self.p.mouse.move(box['x']+60,box['y']+18)
        self.p.mouse.down()
        self.p.wait_for_function('voiceActive()')
        self.ev("mic.send('We ran out of milk.',.45)")
        self.p.mouse.up()
        self.assertEqual(self.ev('[!!mic.stopped,voiceActive(),!!S.fb]'),[True,False,False])
        self.capture('low-confidence-dark-320')
        self.click('.voice-main')
        self.ev("void playNarration([{lang:'en',text:'We ran out of time.'}])")
        self.assertEqual(self.ev('[!!mic.aborted,voiceActive()]'),[True,False])
        self.ev("mic.finish('We ran out of milk.')")
        self.assertFalse(self.ev('!!S.fb'))
        self.click('.voice-main')
        self.p.wait_for_function('voiceActive() && !mic.aborted')
        self.assertFalse(self.ev('mic.startedDuringPlayback||narrationActive()'))
        self.click('[onclick="leaveLesson()"]')
        self.ev("mic.finish('We ran out of milk.')")
        self.assertEqual(self.ev('[S.screen,voiceActive(),dailyCount()]'),['home',False,0])

    def test_formats_and_expression_answers_use_the_real_models(self):
        self.ev("LS.set('vl.voice.consent.v1','1')")
        rows = self.ev("""() => {
          const dialog = reviewVariants(BY_ID.v45).findIndex(r => r.dialog) + 1;
          const rows = [
            ['v45', 1, 'blank'], ['v45', dialog, 'dialog'], ['v39', 0, 'contrast'],
            ['v45', 0, 'writing'], ['v45', 0, 'speech'], ['v45', 0, 'dictation'],
            ['g1', 0, 'order'], ['e1', 0, 'blank']
          ];
          return rows.map(([id, rev, format]) => {
            startQueue('review', [{type:id[0],id,rev,format,rep:true}], {kind:'review'});
            const q = curQ(), text = format === 'contrast' ? q.answer : modelSentence(q);
            document.querySelector('.voice-main').click();
            mic.finish(text);
            const draft = document.getElementById('ansInput').value;
            return [q.id, q.format, text, draft, answerMatches(q, draft)];
          });
        }""")
        self.assertEqual(len(rows),8)
        for row in rows:
            self.assertTrue(row[-1], row)
        self.assertEqual(self.ev('dailyCount()'),0)

    def test_seven_seconds_and_consent_revocation(self):
        self.ev("startSpeak('s_run_out_01')")
        self.app.action('spkBegin')
        self.click('#voice-agree')
        self.ev("mic.send('We ran out of time.')")
        self.app.action('spkStop')
        self.assertEqual(self.ev('[S.spk.grade.kind,voiceActive()]'),['target',False])
        self.app.action('spkAgain')
        self.ev("mic.send('We ran out of time.',.2)")
        self.app.action('spkStop')
        self.assertEqual(self.ev('S.spk.grade.kind'),'ungraded')
        self.ev('voiceRevoke()')
        self.app.action('spkAgain')
        self.assertEqual(self.ev('[mockMics.length,voiceActive()]'),[2,False])
        self.assertTrue(self.p.is_visible('#voice-permission'))

    def test_no_recognition_keyboard_and_shadow(self):
        self.ev("window.SpeechRecognition=undefined;render()")
        self.assertFalse(self.p.locator('.voice-main').count())
        self.p.fill('#ansInput','ran out of')
        self.click('[onclick="checkVocab()"]')
        self.assertTrue(self.ev('S.fb.ok'))
        self.p.reload()
        self.ev(SPEECH)
        self.ev('startShadow();Shadow.step(8)')
        self.answer('I was going to call you.')
        self.assertEqual(self.p.input_value('#shadow-answer'),'I was going to call you.')
        self.assertEqual(self.ev('dailyCount()'),1)


if __name__ == '__main__':
    unittest.main(verbosity=2)
