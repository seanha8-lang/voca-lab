"""Chromium exercises real MP3 decoding, Web Audio, MediaRecorder & IndexedDB.
The recorder input is a generated tone, never a developer's physical microphone.
"""
import os
from pathlib import Path
import unittest

import browser_smoke

# Observe audio-thread scheduling without replacing Web Audio or changing playback.
MONITOR = """
window.played = [];
const startSource = AudioBufferSourceNode.prototype.start;
AudioBufferSourceNode.prototype.start = function(when, offset, duration) {
  const record={offset, duration, rate:this.playbackRate.value, began:this.context.currentTime};
  this.addEventListener('ended',()=>{record.elapsed=this.context.currentTime-record.began;});
  played.push(record);
  window.lastSource=this;
  return startSource.apply(this,arguments);
};
window.minePlays=0;
const playMedia=HTMLMediaElement.prototype.play;
HTMLMediaElement.prototype.play=function() {
  if(this.src.startsWith('blob:'))this.addEventListener('playing',()=>minePlays++,{once:true});
  return playMedia.apply(this,arguments);
};
"""


class ShadowBrowser(unittest.TestCase):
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
        self.p.set_default_timeout(30000)
        self.ev = self.app.ev
        self.click = self.p.click
        self.wait = self.p.wait_for_function
        self.p.add_init_script(MONITOR)
        self.app.start()
        self.ev("LS.set('vl.sfx','0');goTab('talk')")
        self.before = self.ev('[getGems(),dailyCount(),getPoints()]')

    def tearDown(self):
        self.assertEqual(self.ev('[getGems(),dailyCount(),getPoints()]'),self.before)

    def enter(self):
        self.click('[onclick="startShadow()"]')
        self.p.wait_for_selector('#sh-wave')

    def step(self,n):
        self.p.select_option('.sh-step',str(n))

    def capture(self,name):
        if directory := os.getenv('VOCA_CAPTURE'):
            Path(directory).mkdir(parents=True, exist_ok=True)
            self.ev('document.fonts.ready')
            self.p.screenshot(path=Path(directory) / ('shadow-'+name+'.png'),full_page=True)

    def test_ab_waveform_clock_repeat_pause_and_leave(self):
        self.enter()
        self.assertEqual(self.p.locator('.sh-list option').count(),461)
        self.assertEqual(self.p.inner_text('#sh-text mark'),'something came up')
        self.assertGreater(len(self.p.get_attribute('#sh-bars','d')),500)
        self.assertEqual(self.p.inner_text('#sh-duration'),'2.76초')
        self.step(2)
        self.assertIn('일이 생겼어',self.p.inner_text('#sh-text'))
        self.step(3)
        self.assertEqual(self.p.input_value('#sh-speed'),'0.75')
        self.step(4)
        self.assertEqual(self.p.inner_text('#sh-set-a'),'A 1.62초')
        self.capture('ab-390')
        self.p.set_viewport_size(dict(width=320,height=568))
        self.ev("setMode('dark')")
        self.assertEqual(self.ev('document.body.scrollWidth'),320)
        self.capture('dark-320')
        self.p.select_option('#sh-speed','1.5')
        self.p.select_option('#sh-gap','0')
        self.click('#sh-play')
        self.wait("document.querySelector('#sh-status').textContent==='재생 완료'")
        scheduled=self.ev('played')
        self.assertEqual(len(scheduled),3)
        for event in scheduled:
            self.assertEqual(event['offset'],1.62)
            self.assertAlmostEqual(event['duration'],1.136,delta=.015)
            self.assertEqual(event['rate'],1.5)
            self.assertGreater(event['elapsed'],.69)
        self.p.select_option('#sh-count','0')
        self.p.select_option('#sh-speed','0.5')
        self.click('#sh-restart')
        self.wait("played.length===4 && !document.querySelector('#sh-position').textContent.startsWith('1.62')")
        self.click('#sh-play')
        self.assertEqual(self.p.get_attribute('#sh-play','aria-label'),'재생')
        pos=self.p.inner_text('#sh-position')
        self.p.wait_for_timeout(160)
        self.assertEqual(self.p.inner_text('#sh-position'),pos)
        self.click('#sh-play')
        self.wait('played.length===5')
        self.assertGreaterEqual(self.ev('played[4].offset'),1.62)
        self.ev("goTab('talk')")
        # Closing the AudioContext can discard pending 'ended' events.
        self.wait("lastSource.context.state==='closed'")
        self.assertEqual(self.ev('played.length'),5)

    def test_drag_save_reload_and_review(self):
        self.enter()
        self.click('[aria-label="1초 앞으로"]')
        self.assertEqual(self.p.inner_text('#sh-position'),'1.00초')
        self.click('#sh-set-a')
        self.click('[aria-label="1초 앞으로"]')
        self.click('#sh-set-b')
        self.assertEqual(self.p.inner_text('#sh-set-b'),'B 2.00초')
        box=self.p.locator('#sh-a').bounding_box()
        x,y=box['x']+22,box['y']+22
        self.p.mouse.move(x,y)
        self.p.mouse.down()
        self.p.mouse.move(x+20,y,steps=3)
        self.p.mouse.up()
        a=self.p.inner_text('#sh-set-a')
        self.assertNotEqual(a,'A 1.00초')
        self.click('[onclick="Shadow.save()"]')
        self.click('#sh-reset')
        self.assertEqual(self.p.inner_text('#sh-set-a'),'A 0.00초')
        self.p.reload()
        self.ev("goTab('review')")
        self.click('[onclick*=loops]')
        self.click('.sh-saved button:first-child')
        self.p.wait_for_selector('#sh-wave')
        self.assertEqual(self.p.inner_text('#sh-set-a'),a)
        self.assertEqual(self.p.inner_text('#sh-set-b'),'B 2.00초')
        self.step(9)
        self.click('[onclick="Shadow.rate(0)"]')
        self.assertEqual(self.ev("readJSON('vl.shadow.review.shadow-call').due===dateKeyOffset(1)"),True)
        self.ev("go('loops')")
        self.assertIn('쉐도잉 복습 예약',self.p.inner_text('.sh-page'))
        self.click('[aria-label="구간 삭제"]')
        self.assertEqual(self.ev('shadowLoops().length'),0)

    def test_recorder_requires_tap_record_compare_keep_delete(self):
        tone="""() => { window.requested=0;
        navigator.mediaDevices.getUserMedia=async()=>{
          requested++;
          const ctx=new AudioContext();await ctx.resume();
          const tone=ctx.createOscillator(), sink=ctx.createMediaStreamDestination();
          tone.connect(sink);tone.start();window.track=sink.stream.getAudioTracks()[0];
          return sink.stream;
        }; }"""
        self.p.add_init_script('('+tone+')()')
        self.ev(tone)
        self.enter()
        self.step(6)
        self.assertEqual(self.ev('requested'),0)
        self.click('.sh-mic')
        self.p.wait_for_selector('.sh-red')
        self.assertEqual(self.ev('requested'),1)
        self.assertTrue(self.p.is_disabled('#sh-play'))
        self.p.wait_for_timeout(450)
        self.click('.sh-red')
        self.p.wait_for_selector('[onclick="Shadow.keep()"]')
        self.assertEqual(self.ev('track.readyState'),'ended')
        self.step(7)
        self.capture('compare')
        self.click('#sh-record .sh-active')
        self.wait('minePlays===1')
        self.assertEqual(self.ev('played.length'),1)
        self.click('[onclick="Shadow.keep()"]')
        self.p.get_by_text('저장한 녹음 삭제',exact=True).wait_for()
        self.p.reload()
        self.ev("goTab('talk')")
        self.enter()
        self.step(7)
        self.p.get_by_text('저장한 녹음 삭제',exact=True).click()
        self.p.wait_for_selector('#sh-record .sh-active',state='detached')
        self.click('.sh-mic')
        self.p.wait_for_selector('.sh-red')
        self.ev("goTab('review')")
        self.assertEqual(self.ev('track.readyState'),'ended')

    def test_denial_manual_and_next(self):
        self.ev("""() => { navigator.mediaDevices.getUserMedia=async()=>{throw new DOMException('denied','NotAllowedError');}; }""")
        self.enter()
        self.step(6)
        self.click('.sh-mic')
        self.wait("document.querySelector('#sh-record').innerText.includes('마이크를 사용할 수 없어요')")
        self.step(8)
        self.assertNotIn('something came up',self.p.inner_text('#sh-text'))
        self.p.fill('#shadow-answer','I was going to call you.')
        self.click('#sh-en')
        self.assertIn('something came up',self.p.inner_text('#sh-text'))
        self.assertEqual(self.p.input_value('#shadow-answer'),'I was going to call you.')
        self.step(9)
        self.p.check('.sh-prefs label:last-child input')
        self.click('[onclick="Shadow.rate(2)"]')
        self.assertEqual(self.p.input_value('.sh-list'),'s01')
        self.p.set_viewport_size(dict(width=1366,height=768))
        self.p.wait_for_selector('#sh-wave')
        self.assertLessEqual(self.ev('document.body.scrollWidth'),1366)

    def test_missing_audio_uses_whole_sentence_en_only(self):
        self.app.ctx.route('**/clips/shadow-call.mp3',lambda route: route.fulfill(body=b'invalid'))
        self.ev("""() => { window.lines=[]; speechSynthesis.getVoices=()=>[];
          speechSynthesis.speak=(u)=>{lines.push([u.lang,u.text]);setTimeout(()=>u.onend(),20);}; }""")
        self.click('[onclick="startShadow()"]')
        self.p.wait_for_selector('#sh-notice:visible')
        self.assertFalse(self.p.is_visible('#sh-wave'))
        self.p.select_option('#sh-count','3')
        self.p.select_option('#sh-gap','0')
        self.click('#sh-play')
        self.wait("document.querySelector('#sh-status').textContent==='재생 완료'")
        self.assertEqual(self.ev('lines'),[['en-US','I was going to call you, but something came up.']]*3)


if __name__ == '__main__':
    unittest.main()
