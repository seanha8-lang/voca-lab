"""Playwright regression checks for bilingual feedback, using real MP3s and a controlled Web Speech API."""
from pathlib import Path
import os
import unittest
import browser_smoke


SYNTH = """() => {
  const log = window.synthLog = { queue: [], active: null, overlap: false, fast: false, stale: null };
  class Utterance {constructor(text){this.text = text;}}
  window.SpeechSynthesisUtterance = Utterance;
  const synth = {
    getVoices: () => [{lang:'ko_KR'},{lang:'en_US'}],
    get speaking(){return !!log.active;},
    speak(u) {
      if (log.active || (_vlAudio && !_vlAudio.paused)) log.overlap = true;
      log.active = u;
      log.queue.push([u.lang, u.text, u.rate]);
      if(log.fast) queueMicrotask(() => {
        if(log.active===u) {log.active=null; u.onend();}
      });
    },
    cancel() {
      if (log.active) log.stale = log.active.onend;
      log.active = null;
    },
  };
  Object.defineProperty(window, 'speechSynthesis', {configurable:true,value:synth});
}"""


class Narration(unittest.TestCase):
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
        self.ev(SYNTH)

    def emulate_speech(self, *, fast=False):
        self.ev("""fast=>{
          Object.defineProperty(navigator,'onLine',{configurable:true,value:false});
          synthLog.fast=fast;
        }""", fast)

    def capture(self, name):
        if folder := os.getenv("NARRATION_SCREENS"):
            self.page.screenshot(path=Path(folder)/f"narration-{name}.png")

    def wrong_milk(self):
        self.ev("""startQueue('v',[{id:'v45',type:'v'},{id:'v1',type:'v'}])""")
        self.page.fill('#ansInput', 'ran out')
        self.click('[onclick="checkVocab()"]')

    def button(self, text):
        return self.page.locator('.narration').get_by_role('button', name=text, exact=True)

    def test_manual_default_actual_mistake_and_separate_languages(self):
        self.emulate_speech(fast=True)
        self.wrong_milk()
        self.assertFalse(self.ev('S.fb.ok'))
        self.assertEqual(self.ev('synthLog.queue'), [])
        self.button('해설 듣기').click()
        self.page.wait_for_function('!narrationActive()')
        spoken = self.ev('synthLog.queue')
        self.assertEqual([row[:2] for row in spoken[:3]],
                         [['en-US', 'We ran out of milk.'], ['ko-KR', '우유가 다 떨어졌어.'], ['en-US', 'run out of']])
        self.assertIn(['en-US', 'of', 1], spoken)
        # 해설 듣기는 더보기(비교·추가 예문·실전 팁)를 읽지 않습니다.
        self.assertNotIn(['en-US', 'We ran out of time.', 1], spoken)
        self.assertNotIn(['ko-KR', '시간이 다 됐어.', 1], spoken)
        self.assertIn('붙여요', spoken[-1][1])
        self.assertNotIn('잘못된 표현', [s[1] for s in spoken])
        self.assertNotIn('올바른 표현', [s[1] for s in spoken])
        for lang, text, _ in spoken:
            self.assertNotRegex(text, '[a-zA-Z]' if lang == 'ko-KR' else '[가-힣]')
        self.assertFalse(self.ev('synthLog.overlap'))
        self.button('해설 듣기').click()
        self.page.wait_for_function('!narrationActive()')
        self.assertEqual(self.ev('synthLog.queue'), spoken*2)
        self.assertEqual(self.ev('S.run.no'), 1)
        self.assertEqual(self.ev("narrationDifference(curQ(), {val:'nonsense'})"),
                         '어떤 점이 다른지 확실하지 않아요. 모범 답안과 비교해 보세요.')
        self.capture('milk')

    def test_preferences_reload_automatic_only_for_errors(self):
        self.ev("go('voice')")
        for key, value in [('narrate','wrong'),('detail','brief'),('englishRate','0.75'),
                           ('koreanRate','0.9'),('repeats','3')]:
            self.page.select_option('#vp-'+key,value)
        self.ev("document.querySelector('#vp-narrate').closest('section').scrollIntoView({block:'start'})")
        self.capture('settings')
        self.page.reload()
        self.ev(SYNTH)
        self.emulate_speech(fast=True)
        self.wrong_milk()
        self.page.wait_for_function('!narrationActive()')
        spoken = self.ev('synthLog.queue')
        self.assertEqual(spoken.count(['en-US','We ran out of milk.',0.75]),3)
        self.assertEqual(spoken[3],['ko-KR','우유가 다 떨어졌어.',0.9])
        self.assertFalse(any('time.' in row[1] for row in spoken))
        self.click('[onclick="nextQuestion()"]')
        self.ev("submitAnswer(curQ().answer)")
        self.assertEqual(self.ev('synthLog.queue'),spoken)
        self.ev("setVoicePref('narrate','all'); setVoicePref('korean',false); synthLog.queue=[]")
        self.ev("startQueue('g',[{id:'g1',type:'g'}]); submitAnswer(curQ().answers[0].join(' '))")
        self.assertTrue(self.ev("S.gramFb.ok"))
        model = self.ev("modelSentence(curQ(),S.gramFb)")
        self.page.wait_for_function('!narrationActive()')
        english = self.ev('synthLog.queue')
        self.assertEqual(english[:3], [['en-US',model,0.75]]*3)
        self.assertTrue(all(lang=='en-US' and rate==.75 for lang,_,rate in english))
        self.assertTrue(all(english.count(row)%3 == 0 for row in english))
        self.ev("setVoicePref('explain',false); synthLog.queue=[]")
        self.wrong_milk()
        self.assertEqual(self.ev('synthLog.queue'),[])
        self.assertTrue(self.button('해설 듣기').is_disabled())
        self.button('영어 문장 듣기').click()
        self.assertEqual(self.ev('synthLog.queue'),[['en-US','We ran out of milk.',0.75]])

    def test_play_pause_cancel_and_stale_event_are_exclusive(self):
        self.emulate_speech()
        self.wrong_milk()
        self.button('해설 듣기').click()
        self.ev('() => { window.oldEnd=synthLog.active.onend; }')
        self.button('일시정지').click()
        self.assertTrue(self.ev('narrationPaused()&&!synthLog.active'))
        self.button('이어 듣기').click()
        self.ev('oldEnd()')
        self.assertEqual(self.ev('synthLog.active.text'),'We ran out of milk.')
        self.button('영어 문장 듣기').click()
        self.assertEqual(self.ev('synthLog.active.text'),'We ran out of milk.')
        self.assertFalse(self.ev('synthLog.overlap'))
        self.button('재생 중지').click()
        self.assertTrue(self.ev('!narrationActive()&&!synthLog.active'))
        self.button('해설 듣기').click()
        self.click('[onclick="nextQuestion()"]')
        self.ev('oldEnd()')
        self.assertTrue(self.ev("curQ().id==='v1'&&!narrationActive()&&!synthLog.active"))

    def test_real_mp3_rate_pause_and_leaving_lesson(self):
        self.ev("setVoicePref('englishRate',0.5); setMode('dark')")
        self.page.set_viewport_size(dict(width=320,height=690))
        self.wrong_milk()
        # Use a media event to avoid a race with the end of a short recording on a loaded CI host.
        self.ev("""document.addEventListener('timeupdate',function check(event){
          if(event.target===_vlAudio && _vlAudio.currentTime>0 && !_vlAudio.ended){
            document.removeEventListener('timeupdate',check,true);
            document.querySelector('[data-narration-pause]').click();
          }
        },true)""")
        self.button('영어 문장 듣기').click()
        self.page.wait_for_function('_vlAudio && _vlAudio.currentTime > 0 && narrationPaused()')
        self.assertEqual(self.ev('_vlAudio.playbackRate'),0.5)
        self.assertEqual(self.ev('synthLog.queue'),[])
        self.assertTrue(self.ev('_vlAudio.paused'))
        self.assertTrue(self.ev('document.documentElement.scrollWidth <= innerWidth'))
        self.capture('pause-dark-320')
        self.button('이어 듣기').click()
        self.assertTrue(self.ev("""() => {
          const playing=!_vlAudio.paused;
          leaveLesson();
          return playing && _vlAudio.paused && !_vlAudio.getAttribute('src') && !narrationActive();
        }"""))

    def test_rollover_from_real_english_to_korean_and_back(self):
        self.ev("setVoicePref('englishRate',1.25)")
        self.ev("""() => {
          synthLog.fast=true;
          window.lines=[];
          window.sequence=playNarration([
            {lang:'en',text:'We ran out of milk.'},
            {wait:40},
            ...koSteps('우유가 다 떨어졌어요.'),
            {lang:'en',text:'We ran out of time.'}
          ],{onStep:(s,i)=>lines.push(i)});
        }""")
        self.assertTrue(self.ev("sequence"))
        self.assertEqual(self.ev("lines"),[0,1,2,3])
        self.assertEqual(self.ev('synthLog.queue'),[['ko-KR','우유가 다 떨어졌어요.',1]])
        self.assertFalse(self.ev('synthLog.overlap'))
        self.assertFalse(self.ev('narrationActive()'))


if __name__ == '__main__':
    unittest.main()
