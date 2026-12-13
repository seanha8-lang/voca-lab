"""Chromium checks for hands-free sessions, persisted options and passive listening.

Web Speech engines are simulated. The normal app, lesson, player, timers, and
storage run in an isolated context. tests/model_audio_browser.py covers real MP3s.
"""
from pathlib import Path
import os
import unittest

import browser_smoke
from recognition_browser import SPEECH

MIXER = """
window.spoken=[];
window.synthesis = {
  getVoices(){return [];}, speaking:false,
  cancel(){this.speaking=false; clearTimeout(this.timer);},
  speak(u){
    this.speaking=true;
    spoken.push({lang:u.lang,text:u.text,rate:u.rate,overlap:voiceActive()});
    this.timer=setTimeout(()=>{this.speaking=false;u.onend?.();},25);
  }
};
Object.defineProperty(window,'speechSynthesis',{value:synthesis});
"""
QUEUE = """startQueue('daily', [{type:'v',id:'v45'}, {type:'g',id:'g1'}], {kind:'daily'})"""


class Listening(unittest.TestCase):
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
        self.p.set_default_timeout(15000)
        self.p.add_init_script(MIXER)
        self.ev = self.p.evaluate
        self.click = self.p.click
        self.app.start()
        self.ev(SPEECH)
        # Disable mapped recordings here to inspect exact synthesis language and order.
        self.ev("clipOf=()=>null; koClip=()=>null;LS.set('vl.sfx','0')")

    def capture(self, name, full=False):
        if folder := os.getenv('V23_SCREENS'):
            self.p.screenshot(path=Path(folder) / (name+'.png'),full_page=full)

    def begin(self):
        self.ev("setVoicePref('handsFree',true);" + QUEUE)
        self.click('.hf-start')
        self.assertEqual(self.ev('mockMics.length'),0)
        self.click('#voice-agree')
        self.wait_mic(1)

    def wait_mic(self,n):
        self.p.wait_for_function('n=>mockMics.length===n && voiceActive()',arg=n)
        self.assertFalse(self.ev('mic.startedDuringPlayback'))

    def test_settings(self):
        self.ev("goTab('my')")
        self.p.get_by_text('음성 학습 · 해설 설정',exact=True).click()
        self.assertEqual(self.ev('[voicePrefs().autoGrade,voicePrefs().handsFree,voicePrefs().narrate]'),
                         [False,False,'manual'])
        settings=dict(input='voice',autoGrade=True,handsFree=True,seconds=15,advance=False,answerAudio=False,
                      echo=3,englishRate=.75,koreanRate=.9,koreanVoice='sunhi',repeats=3,narrate='wrong',
                      korean=False,detail='brief',explain=False)
        for key,val in settings.items():
            if key not in ('korean','explain'):
                self.p.select_option('#vp-'+key,str(val).lower())
        # The two unified selects map to the same four persisted V2.3 settings.
        self.p.select_option('#vp-detail','english')
        self.p.select_option('#vp-narrate','off')
        self.p.reload()
        self.assertEqual(self.ev('voicePrefs()'),settings)
        self.assertFalse(self.ev('voiceConsented()'))
        self.ev("go('voice')")
        self.capture('voice-settings',True)

    def test_answer_echo_advance_and_exit(self):
        self.begin()
        self.assertTrue(self.ev("spoken.some(s=>s.text.includes('우유'))"))
        self.ev("mic.send('We ran out',.9,false)")
        self.capture('handsfree')
        self.ev("mic.finish('We ran out of milk.');mic.finish('ran out of')")
        self.wait_mic(2)
        self.assertTrue(self.ev("spoken.some(s=>s.lang==='en-US' && s.text==='We ran out of milk.')"))
        self.assertEqual(self.ev('[dailyCount(),S.qi,S.run.ok,hfSession.step]'),[1,0,1,'echo'])
        self.ev("mic.finish('We ran out of milk.')")
        self.wait_mic(3)
        self.assertEqual(self.ev("[S.qi,S.run.ok,curQ().id]"),[1,1,'g1'])
        self.assertFalse(self.ev("spoken.some(s=>s.overlap)"))
        self.ev("mic.finish('이전 문제')")
        self.p.wait_for_function("hfSession.step==='paused'")
        self.assertIn('milk',self.p.inner_text('.hf-panel'))
        self.ev("hfCommand('다음 문제')")
        self.wait_mic(4)
        self.ev("mic.finish('학습 종료')")
        self.assertEqual(self.ev("[S.screen,voiceActive(),narrationActive(),dailyCount()]"),['home',False,False,1])
        self.ev('openDaily()')
        self.assertEqual(self.ev("[S.qi,handsFreeActive(),S.run.ok]"),[1,False,1])

    def test_unknown_answer_commands_low_confidence_and_no_score(self):
        self.begin()
        self.ev("mic.finish('We ran out of milk.',.28)")
        self.assertEqual(self.ev('[S.fb,S.typed,dailyCount()]'),[None,'ran out of',0])
        self.ev("hfListen('command')")
        self.wait_mic(2)
        self.assertEqual(self.ev("mic.lang"),'ko-KR')
        self.ev("mic.finish('We ran out of milk.')")
        self.assertEqual(self.ev('dailyCount()'),0)
        self.ev("hfCommand('다시 말할게')")
        self.wait_mic(3)
        self.ev("mic.finish('힌트')")
        self.wait_mic(4)
        self.assertEqual(self.ev('[S.hint,S.fb]'),[1,None])
        self.ev("mic.finish('일시정지')")
        self.assertFalse(self.ev("voiceActive()||narrationActive()"))
        self.ev("hfCommand('천천히 말해줘')")
        self.wait_mic(5)
        self.assertEqual(self.ev('spoken.at(-1).rate'),.75)
        self.ev("mic.onerror({error:'network'})")
        self.assertEqual(self.ev('[S.fb,dailyCount(),S.run.no]'),[None,0,0])
        self.ev("hfCommand('정답 알려줘')")
        self.wait_mic(6)
        self.assertEqual(self.ev('[S.qi,S.run.skipped,dailyCount(),srsGet("v","v45").stage]'),[1,1,0,0])
        self.ev('goHome();mic.finish("it will rain next sunday")')
        self.assertFalse(self.ev('handsFreeActive()||voiceActive()||narrationActive()'))
        self.assertEqual(self.ev('dailyCount()'),0)

    def test_commute_lists_and_custom(self):
        self.ev(QUEUE + ";submitAnswer('ran milk');nextQuestion();submitAnswer(curQ().answers[0].join(' '));nextQuestion()")
        self.ev("""LS.set('vl.vocab.latte',JSON.stringify({w:'latte',mean:'라떼',at:Date.now()}));
                   goTab('talk')""")
        self.capture('talk',True)
        self.p.get_by_text('자동 듣기',exact=True).click()
        self.assertEqual(self.p.locator('#listen-source option').count(),9)
        self.assertEqual(self.ev("Commute.playlist('today').length"),2)
        self.assertEqual(self.ev("Commute.playlist('wrong')[0].en"),'We ran out of milk.')
        self.assertEqual(self.ev("Commute.playlist('book')[0].en"),'latte')
        self.assertEqual(self.ev("Commute.playlist('frequent').length"),0)
        for name in ['travel','work','daily','grammar']:
            self.assertTrue(self.ev("n=>Commute.playlist(n).every(s=>s.en&&s.ko&&s.why)",name))
            self.assertGreater(self.ev("n=>Commute.playlist(n).length",name),5)
        self.p.select_option('#listen-source','custom')
        self.p.fill('#listen-query','milk')
        self.p.locator('#listen-choices input').first.check()
        line=self.ev("Commute.playlist('custom')[0].en")
        self.p.reload()
        self.ev("go('commute')")
        self.assertEqual(self.p.inner_text('#listen-en'),line)
        self.click('#listen-editor summary')
        self.p.locator('#listen-choices input').first.uncheck()
        self.assertTrue(self.p.locator('#listen-play').is_disabled())

    def test_commute_controls_and_zero_rewards(self):
        snapshot="""[dailyCount(),getGems(),getPoints(),reviewSchedule(),LS.keys('vl.insight.'),LS.keys('vl.done.')]"""
        before=self.ev(snapshot)
        self.ev("go('commute')")
        self.p.select_option('#listen-source','travel')
        self.assertEqual(self.ev("Commute.steps(Commute.playlist('travel')[0]).find(s=>s.wait).wait"),3000)
        for n in [30,20,15,10,5]:
            self.p.get_by_role('button',name=str(n)+'분',exact=True).click()
            self.assertEqual(self.ev("LS.get('vl.listen.time')"),str(n))
        self.capture('commute')
        self.click('#listen-play')
        self.p.wait_for_function("document.querySelector('#listen-phase').textContent.includes('떠올려')")
        self.click('#listen-play')
        self.assertTrue(self.ev('narrationPaused()'))
        self.click('#listen-play')
        self.p.wait_for_function("document.querySelector('#listen-number').textContent.startsWith('2 /')")
        self.assertTrue(self.ev("""() => {
          const line=Commute.playlist('travel')[0].en;
          return spoken[0].lang==='ko-KR'&&spoken.filter(s=>s.lang==='en-US'&&s.text===line).length===2;
        }"""))
        self.click('#listen-next')
        self.click('#listen-prev')
        self.click('#listen-end')
        self.assertFalse(self.ev('narrationActive()'))
        for w,h in [(320,568),(1366,768)]:
            self.p.set_viewport_size(dict(width=w,height=h))
            self.ev("setMode('dark')")
            self.assertTrue(self.ev("document.documentElement.scrollWidth<=innerWidth"))
            self.capture('commute-dark-'+str(w),True)
        self.click('#listen-play')
        self.ev('goHome()')
        self.assertFalse(self.ev('narrationActive()||voiceActive()'))
        self.assertEqual(self.ev(snapshot),before)


if __name__=='__main__':
    unittest.main(verbosity=2)
