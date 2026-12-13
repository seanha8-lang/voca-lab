"""Play the actual local model answers in a touch-enabled Chromium profile."""
import unittest
import browser_smoke


class ModelAudio(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        browser_smoke.Browser.setUpClass()

    @classmethod
    def tearDownClass(cls):
        browser_smoke.Browser.tearDownClass()

    def setUp(self):
        browser = browser_smoke.Browser
        self.context = browser.browser.new_context(is_mobile=True, has_touch=True,
            viewport={'width':390, 'height':844}, service_workers='block', reduced_motion='reduce')
        self.addCleanup(self.context.close)
        self.context.route('**/*.supabase.co/**', lambda route: route.fulfill(json={'ok':False}))
        self.p = self.context.new_page()
        self.ev = self.p.evaluate
        self.errors = []
        self.media = []
        self.p.on('pageerror', lambda e: self.errors.append(str(e)))
        self.p.on('request', lambda r: self.media.append(r.url) if r.resource_type=='media' else None)
        self.p.add_init_script("""localStorage.setItem('vl.onboarded','1');
          localStorage.setItem('vl.pref.auto','0');
          window.synthCalls=[];
          Object.defineProperty(window,'speechSynthesis',{value:{
            getVoices:()=>[], cancel(){}, speak(u){synthCalls.push(u.text);}
          }});
          // Never mock the MP3 player. Count actual playing/ended events.
          window.started=[]; window.ended=[];
          addEventListener('playing',e=>started.push(e.target.currentSrc),true);
          addEventListener('ended',e=>ended.push(e.target.currentSrc),true);
        """)
        self.p.set_default_timeout(30000)
        self.p.goto(browser.url)
        self.ev("startSpeak('s_e1_alt');spkRevealNow()")
        self.assertEqual(self.media,[])
        self.listen = self.p.get_by_role('button',name='모범 답안 듣기')

    def tearDown(self):
        self.assertFalse(self.errors)

    def test_first_tap_then_every_clip(self):
        self.listen.tap()
        self.p.wait_for_function('ended.length===1',timeout=12000)
        self.assertEqual(len(self.media),1)
        self.assertTrue(self.media[0].endswith(self.ev("SPEECH_AUDIO[vlKey(S.spk.items[0].native)]")))
        self.assertEqual(self.ev('synthCalls'),[])
        # Each tap must select the matching local file, reach playback and be
        # decodable, without issuing requests for any other audio.
        results=self.ev("""async () => {
          const ok=[];
          for (const q of Object.values(SPEECH_BY_ID)){
            if (q.id==='s_e1_alt') continue;
            const file = SPEECH_AUDIO[vlKey(q.native)];
            if (!file || file!==clipOf(q.native)) throw Error('mapping '+q.id);
            startSpeak(q.id);
            spkRevealNow();
            const button=document.querySelector('[aria-label="모범 답안 듣기"]');
            if(button.dataset.text!==q.native)throw Error('label '+q.id);
            await new Promise((resolve,reject)=>{
              const timeout=setTimeout(()=>reject(Error('timeout '+q.id)),5000);
              _vlAudio.addEventListener('playing',()=>{
                clearTimeout(timeout);
                if(!(_vlAudio.duration>0.5 && _vlAudio.currentSrc.endsWith(file)))
                    return reject(Error('audio '+q.id));
                ok.push(q.id);
                resolve();
              },{once:true});
              button.click();
            });
            stopSpeakClip();
          }
          return ok;
        }""")
        count=self.ev('Object.keys(SPEECH_BY_ID).length')
        self.assertEqual(len(results)+1,count)
        self.assertEqual(self.ev('started.length'),count)
        self.assertEqual(self.ev('new Set(started).size'),count)
        self.assertEqual(self.ev('synthCalls'),[])
        print('MP3 playback started for',count,'prompts. First touch played through ended.')

    def test_all_feedback_headwords(self):
        self.ev("startQueue('v',[{type:'v',id:'v300'}]);submitAnswer('compliment')")
        self.p.locator('.topic-focus .fb-sound').tap()
        self.p.wait_for_function('ended.length===1',timeout=12000)
        self.assertEqual(len(self.media), 1)
        self.assertTrue(self.media[0].endswith(self.ev("TERM_AUDIO.compliment")))
        results = self.ev("""async () => {
          const ok=[];
          for (const q of VOCAB) {
            if (q.id === 'v300') continue;
            startQueue('v',[{type:'v',id:q.id,rev:0}]);
            submitAnswer(q.answer);
            const buttons = document.querySelectorAll('.topic-focus button[data-text]');
            for (const button of buttons) {
              const text = button.dataset.text;
              const file = termClip(text);
              if (!file || ![qWord(q), q.expression].includes(text)) throw Error(q.id+' label '+text);
              await new Promise((resolve,reject)=>{
                const timeout=setTimeout(()=>reject(Error('timeout '+q.id)),5000);
                _vlAudio.addEventListener('playing',()=>{
                  clearTimeout(timeout);
                  if(!(_vlAudio.duration>0 && _vlAudio.currentSrc.endsWith(file)))
                    return reject(Error('audio '+q.id));
                  ok.push(text);
                  resolve();
                },{once:true});
                button.click();
              });
              stopSpeakClip();
            }
          }
          return ok;
        }""")
        self.assertCountEqual(results+['compliment'], self.ev("VOCAB.map(qWord).concat('run out of')"))
        self.assertEqual(self.ev('synthCalls'),[])
        self.assertEqual(self.ev('started.length'),301)
        print('Playback started for 300 vocabulary forms and run out of. First tap played to completion.')


    def test_offline(self):
        self.context.set_offline(True)
        self.listen.tap()
        self.p.wait_for_function('synthCalls.length===1')
        self.assertEqual(self.ev('synthCalls[0]'),self.ev('S.spk.items[0].native'))
        self.assertEqual(self.media,[])

    def test_missing_clip(self):
        self.context.route('**/*.mp3',lambda route:route.fulfill(status=404))
        self.listen.tap()
        self.p.wait_for_function('synthCalls.length===1')
        self.assertEqual(self.ev('synthCalls'),[self.ev('S.spk.items[0].native')])
        self.assertEqual(len(self.media),1)
        self.assertEqual(self.ev('started.length'),0)


if __name__=='__main__':
    unittest.main(verbosity=2)
