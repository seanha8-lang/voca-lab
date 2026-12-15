"""Run with python3 tests/browser_smoke.py after installing Playwright + Chromium."""
import os
import shutil
import threading
import unittest
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
SIZES = [(320,568),(360,640),(375,667),(390,844),(412,915),(430,932),(768,1024),(1366,768)]
ME = dict(nickname='학습자',code='AAA123',me=True,points=500,avatar='animal_cat')
FRIEND = dict(nickname='하늘',code='BBB234',points=400,avatar='animal_otter')
INVITE = dict(id='test1',can_play=True,creator='하늘',qtype='v',ids=['v1','v2','v3','v4','v5'])


class Files(SimpleHTTPRequestHandler):
    def translate_path(self,path):
        local = super().translate_path(path.removeprefix('/voca-lab'))
        return str(ROOT / Path(local).relative_to(Path.cwd()))

    def log_message(self,*args):
        pass


class Browser(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.server = ThreadingHTTPServer(('127.0.0.1',0),Files)
        threading.Thread(target=cls.server.serve_forever,daemon=True).start()
        cls.url = f'http://127.0.0.1:{cls.server.server_port}/voca-lab/'
        cls.pw = sync_playwright().start()
        cls.browser = cls.pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or shutil.which('chromium'))

    @classmethod
    def tearDownClass(cls):
        cls.browser.close()
        cls.pw.stop()
        cls.server.shutdown()
        cls.server.server_close()

    def setUp(self):
        self.errors = []
        self.rpc = []
        self.social = False
        self.offline = self._testMethodName=='test_offline'
        self.ctx = self.browser.new_context(service_workers='allow' if self.offline else 'block',
            reduced_motion='reduce', timezone_id='Asia/Seoul', viewport=dict(width=390,height=844))
        self.ctx.route('**/*.supabase.co/**',self.backend)
        self.page = self.ctx.new_page()
        self.page.set_default_timeout(3500)
        self.page.set_default_navigation_timeout(20000)
        self.page.on('pageerror',lambda error:self.errors.append(str(error)))
        self.page.on('console',lambda msg:self.errors.append(msg.text) if msg.type=='error' else None)
        self.page.add_init_script("""localStorage.setItem('vl.pref.auto','0');
          window.webkitSpeechRecognition=window.SpeechRecognition=undefined;
          window.permissionRequests=0;
          window.Notification={permission:'default',requestPermission:async()=>{
            permissionRequests++; Notification.permission='granted'; return 'granted';
          }};""")
        self.ev = self.page.evaluate
        self.click = self.page.click

    def backend(self,route):
        action = route.request.post_data_json['p_action']
        self.rpc.append(action)
        response = {'ok':False}
        if self.social:
            response = dict(ok=True,me=ME,rows=[ME,FRIEND],points=500,challenge=INVITE,
                challenges=dict(incoming=[INVITE],outgoing=[],done=[]))
        route.fulfill(json=response)

    def tearDown(self):
        self.ctx.close()
        self.assertEqual(self.errors,[])

    def start(self,new=False):
        if not new:
            self.page.add_init_script("localStorage.setItem('vl.onboarded','1')")
        self.page.goto(self.url)
        self.page.wait_for_function('window.VocaLab!==undefined')

    def action(self,name):
        self.click(f'[onclick="{name}()"]')

    def answer(self):
        q = self.ev('curQ()')
        if q.get('tiles'):
            used=set()
            for token in q['answers'][0]:
                i = next(i for i,t in enumerate(q['tiles']) if t.lower()==token.lower() and i not in used)
                self.click(f'.tt[data-i="{i}"]')
                used.add(i)
            self.action('checkGram')
        elif q.get('options'):
            self.page.locator('.opt').nth(q['options'].index(q['answer'])).click()
        else:
            self.page.fill('#ansInput',q['answer'].upper()+'!')
            self.action('checkVocab')
        self.assertTrue(self.ev('(S.fb||S.gramFb).ok'),q['id'])
        self.action('nextQuestion')

    def test_first_lesson(self):
        self.start(new=True)
        self.assertEqual(self.ev('S.kind'),'trial')
        self.answer()
        self.page.get_by_role('button',name='5문제',exact=True).click()
        self.action('obFinish')
        self.assertEqual(self.ev('S.q.length'),5)
        self.assertFalse(self.page.locator('.tabbar').count())
        for i in range(5):
            self.answer()
        self.assertEqual(self.ev('[S.screen,dailyCount(),streak()]'),['result',5,1])
        names = self.ev('Analytics.events().map(row=>row.event_name)')
        for name in ['onboarding_started','onboarding_completed','lesson_started','lesson_completed',
                     'daily_goal_completed','streak_extended']:
            self.assertEqual(names.count(name),1,name)
        self.assertEqual(names.count('question_answered'),5)
        self.assertTrue(self.ev('linkedSpeaking().length>0'))

    def test_new_user_to_next_day_review(self):
        self.page.clock.install(time='2026-03-01T03:00:00Z')
        self.start(new=True)
        self.assertEqual(self.ev('[S.kind,curQ().id]'),['trial','v45'])
        self.answer()
        for option in ['초중급','해외여행','5문제']:
            self.page.get_by_role('button',name=option,exact=True).click()
        self.action('obFinish')
        self.assertEqual(self.ev('[S.kind,prefLevel(),prefPurpose(),goalV(),dailyCount()]'),
                         ['daily','inter','travel',5,0])
        session=self.ev('S.q.map(q=>q.id)')
        self.answer()
        self.page.reload()
        self.assertIn('이어서 학습하기',self.page.inner_text('.daily-start'))
        self.click('.daily-start')
        self.assertEqual(self.ev('S.q.map(q=>q.id)'),session)
        self.assertEqual(self.ev('[S.qi,curQ().id,dailyCount()]'),[1,session[1],1])
        self.page.locator('.tt').first.click()
        self.action('checkGram')
        self.assertFalse(self.ev('S.gramFb.ok'))
        self.action('nextQuestion')
        for _ in range(3):
            self.answer()
        self.assertEqual(self.ev('[S.screen,S.run.ok,S.run.no,dailyCount()]'),['result',4,1,5])
        gold=self.ev('getGems()')
        self.click('.results .primary')
        linked=self.ev('S.spk.items.map(item=>item.id)')
        self.assertEqual(linked,self.ev('linkedSpeaking().slice(0,3).map(item=>item.id)'))
        for item in linked:
            self.action('spkBegin')
            self.page.clock.fast_forward(7100)
            self.assertEqual(self.ev('S.spk.phase'),'reveal')
            self.action('spkConfirmSelf')
            self.click('[onclick="assessSpeech(2)"]')
            self.action('spkNextItem')
            self.assertEqual(self.ev("id=>readJSON('vl.spk.last.'+id).mode",item),'self')
        self.assertEqual(self.ev('[S.screen,getGems(),dailyCount(),dayCount("s",todayStr())]'),
                         ['home',gold+5,5,1])
        self.page.clock.fast_forward(86400000)
        self.assertIn('어제 틀린 표현 다시 풀기',self.page.inner_text('.daily-start'))
        self.click('.daily-start')
        self.assertEqual(self.ev('[curQ().id,dailyCount(),goalV()]'),[session[1],0,5])
        self.answer()
        self.assertEqual(self.ev('[streak(),dailyCount(),S.run.recovered.length]'),[2,1,1])

    def test_skip_resume(self):
        self.start(new=True)
        self.click('.skip-intro')
        self.page.reload()
        self.click('.mascot-btn')
        self.assertTrue(self.page.locator('.mascot-svg.surprised').count())
        self.click('.daily-start')
        self.assertTrue(self.ev('inLesson()'))
        self.page.fill('#ansInput','resume')
        self.page.reload()
        self.click('.daily-start')
        self.assertEqual(self.page.input_value('#ansInput'),'resume')
        self.page.press('#ansInput','Enter')
        self.assertTrue(self.ev('!!LS.get("vl.note."+curQ().id)'))
        self.action('saveWord')
        self.page.reload()
        self.click('.daily-start')
        self.assertTrue(self.ev('!!S.fb'))
        self.assertEqual(self.ev('[dailyCount(),wordCount(),noteCount()]'),[1,1,1])
        self.action('nextQuestion')
        self.action('leaveLesson')
        self.click('.daily-start')
        self.assertEqual(self.ev('S.qi'),1)

    def test_motion_preferences(self):
        self.start()
        animation_names="Array.from(document.querySelector('.mascot-btn').getAnimations({subtree:true}),a=>a.animationName)"
        self.assertEqual(self.ev(animation_names),[])
        self.page.emulate_media(reduced_motion='no-preference')
        self.ev("document.documentElement.classList.remove('low-power')")
        for animal,expected in [('duck','flap'),('cat','wag'),('penguin','waddle'),('otter','blink')]:
            self.ev("a=>{LS.set('vl.equip.animal','animal_'+a);goHome()}",animal)
            self.assertIn(expected,self.ev(animation_names))
            self.click('.mascot-btn')
            self.assertIn('leap',self.ev(animation_names))
            if animal=='otter':
                self.assertIn('clap',self.ev(animation_names))

    def test_midnight(self):
        self.page.clock.install(time='2026-01-10T14:59:45Z')
        self.start()
        self.ev("startQueue('v',[{id:'v45'}]);submitAnswer('run off')")
        self.assertEqual(self.ev('dailyCount()'),1)
        self.page.clock.fast_forward(20000)
        self.assertEqual(self.ev('[S.screen,dailyCount(),srsDueCount(),savedLesson()]'),['home',0,1,None])
        self.click('.daily-start')
        # The next day retains the same battery situation and accepted tense, and
        # keeps asking for the word in its gap instead of a whole sentence.
        self.assertEqual(self.ev('[curQ().id,curQ().format,modelSentence(curQ())]'),
                         ['v45','blank','My phone ran out of battery.'])
        self.assertTrue(self.ev("""() => {
            const base = variantAt(findQ('v','v45'),1);
            return base.en === 'My phone {} battery.' && answerMatches(base,'has run out of');
        }"""))
        self.page.fill('#ansInput','has run out of')
        self.action('checkVocab')
        self.assertEqual(self.ev('[S.fb.ok,streak(),S.run.recovered.length]'),[True,2,1])

    def test_speaking(self):
        self.start()
        self.ev("LS.set('vl.lastWords','[\"v45\"]');goTab('talk')")
        self.page.get_by_text('방금 배운 표현 말하기').click()
        self.assertEqual(self.ev('S.spk.items[0].native'),'We ran out of time.')
        original=self.ev('getGems()')
        for repeat in range(2):
            if repeat:
                self.ev("startSpeak('linked')")
            for _ in range(self.ev('S.spk.items.length')):
                self.action('spkBegin')
                self.action('spkStop')
                self.action('spkConfirmSelf')
                self.click('[onclick="assessSpeech(1)"]')
                self.action('spkNextItem')
        self.assertEqual(self.ev('[dailyCount(),streak(),getGems()]'),[0,1,original+5])

    def test_settings_and_shop(self):
        self.start()
        for tab in range(5):
            self.page.locator('.tabbar button').nth(tab).click()
        self.page.get_by_text('화면 · 소리 · 알림 설정').click()
        self.assertEqual(self.ev('permissionRequests'),0)
        self.action('cycleMode')
        self.action('cycleMode')
        self.assertEqual(self.ev('resolvedMode()'),'dark')
        self.action('toggleReminder')
        self.assertEqual(self.ev('permissionRequests'),1)
        self.ev("closeSheet();setGems(1000);go('shop');selectItem('animal_cat')")
        for _ in range(2):
            self.ev("askBuy('item','animal_cat');confirmBuy()")
        self.assertEqual(self.ev("getGems()"),1000-self.ev("catById('animal_cat').price"))
        self.assertEqual(self.ev("equipOf('animal')"),'animal_cat')
        self.ev("goHome();startExpr('e1')")
        self.action('exprQuizStart')
        self.answer()
        self.answer()
        self.assertEqual(self.ev('[dailyCount(),streak()]'),[1,1])

    def test_challenge(self):
        self.social=True
        self.start()
        self.page.wait_for_selector('.tbadge')
        self.click('.chgo')
        self.page.wait_for_function('!!S.chMode')
        self.assertEqual(self.ev('S.chMode.accept'),'test1')
        self.action('leaveLesson')
        self.ev("goTab('league')")
        self.assertIn('하늘',self.page.inner_text('body'))
        self.ev('startChallengeSet()')
        self.assertFalse(self.page.locator('.assist').count())
        for _ in range(5):
            self.answer()
        self.assertEqual(self.ev('[S.screen,S.chRes.correct,S.chRes.marks.length]'),['chfin',5,5])
        token=self.ev("chEncode({t:'v',ids:S.chRes.ids,ok:4,n:'하늘',c:'BBB234',s:60,m:[1,1,0,1,1]})")
        self.page.goto(self.url+'?ch='+token)
        self.action('startLinkChallenge')
        self.assertEqual(self.ev('S.q.length'),5)
        self.assertIn('add_friend',self.rpc)
        self.assertIn('league',self.rpc)

    def test_guide_review_and_input(self):
        self.start()
        self.ev("goTab('learn')")
        self.page.get_by_text('run out of',exact=True).click()
        self.assertEqual(self.ev('curQ().id'),'v45')
        self.action('hintVocab')
        self.action('toggleInfo')
        self.action('toggleAlt')
        self.page.set_viewport_size(dict(width=320,height=302))
        self.page.fill('#ansInput','ran off')
        self.page.wait_for_function("document.activeElement.id==='ansInput'")
        field = self.page.locator('#ansInput').bounding_box()
        bar = self.page.locator('.answer-actions').bounding_box()
        self.assertLessEqual(field['y']+field['height'],bar['y'])
        self.assertLessEqual(bar['y']+bar['height'],302)
        self.action('checkVocab')
        self.page.set_viewport_size(dict(width=390,height=844))
        self.assertIn('도망쳤다',self.page.inner_text('.solution'))
        self.action('nextQuestion')
        self.click('.results .primary')
        self.assertEqual(self.ev('S.spk.items[0].ko'),'시간이 다 됐어.')
        self.action('spkExit')
        self.ev("goTab('review')")
        self.page.get_by_text('오답노트',exact=True).click()
        self.action('startReview')
        self.answer()
        self.assertEqual(self.ev('dailyCount()'),1)
        self.ev("goHome();startQueue('v',[{id:'v39'}])")
        self.answer()
        self.assertEqual(self.ev('dailyCount()'),2)

    def test_denied_mic(self):
        self.start()
        self.ev("""window.SpeechRecognition=class{
          start(){this.onerror({error:'not-allowed'})}
          abort(){}
        }; startSpeak();""")
        self.action('spkBegin')
        self.click('#voice-agree')
        self.assertTrue(self.ev('S.spk.micDenied'))
        self.action('spkStop')
        self.assertEqual(self.ev('S.spk.grade.kind'),'ungraded')
        self.action('spkConfirmSelf')
        self.click('[onclick="assessSpeech(2)"]')
        self.assertEqual(self.ev('S.spk.rating'),2)

    def test_all_question_templates(self):
        self.start()
        self.page.set_viewport_size(dict(width=320,height=568))
        issues=self.ev("""()=>{
          const errors=[];
          S.kind='daily';
          S.q=Object.values(BY_ID).flatMap(q=>{
            if(q.qs) return q.qs.map((_,part)=>({type:'e',id:q.id,part}));
            const item={type:q.id[0],id:q.id};
            return q.review ? [item,{...item,srs:true}] : [item];
          });
          for(S.qi=0; S.qi<S.q.length; S.qi++){
            const q=curQ();
            S.repeat=!!S.q[S.qi].srs;
            const label=q.id+(S.repeat?' review':'');
            S.mode=q.id[0]; S.screen=q.tiles?'gram':'vocab'; S.hint=1;
            S.fb=null; S.gramFb=null; S.picked=[];
            for(const graded of [false,true]){
              if(graded) S[q.tiles?'gramFb':'fb']={ok:false,val:'incorrect'};
              const html=view();
              if(html.includes('undefined') || html.includes('NaN')) errors.push(label+' text');
              document.getElementById('app').innerHTML=html;
              if(document.documentElement.scrollWidth>321) errors.push(label+' width');
            }
          }
          goHome();
          return errors;
        }""")
        self.assertEqual(issues,[])

    def test_sizes(self):
        self.start()
        self.ev('document.fonts.ready')
        issues=[]
        for width,height in SIZES:
            self.page.set_viewport_size(dict(width=width,height=height))
            for mode in ['light','dark']:
                self.ev('m=>{goHome();setMode(m)}',mode)
                # 오늘의 루프 sits at the top of home: its next step is the first-screen action.
                bottom=self.ev("document.querySelector('.loop-step button:not(:disabled)').getBoundingClientRect().bottom")
                top=self.ev("document.querySelector('.tabbar').getBoundingClientRect().top")
                if bottom>top:
                    issues.append((width,mode,'CTA',bottom,top))
                for event in ['goHome()', 'goTab("learn")', 'goTab("talk")','goTab("my")',
                              'goTab("review")','go("study")','go("level")','go("shop")','go("quests")',
                              'openNotes("vocab")','go("wordbook")','startExpr()', 'tutorial()', 'obNext()', 'obNext()',
                              'showPreferences()','startGram()','startVocab()', 'openSettings()']:
                    self.ev(event)
                    missing=self.ev('''()=>[...document.querySelectorAll('[onclick]')].flatMap(el=>{
                      const handler=el.getAttribute('onclick');
                      const m=/^([a-zA-Z]+)[(]/.exec(handler);
                      return m && typeof window[m[1]]!=='function' ? [handler] : [];
                    })''')
                    if missing:
                        issues.append((event,missing))
                    sw=self.ev('document.documentElement.scrollWidth')
                    if sw>width+1:
                        issues.append((width,mode,event,sw))
        self.assertEqual(issues,[])

    def test_offline(self):
        self.page.add_init_script('''if(!localStorage.getItem('cache-test')){
          localStorage.setItem('cache-test','1');
          caches.open('vocalab:'+location.href+':old');
          caches.open('unrelated-app');
        }''')
        self.start()
        self.page.wait_for_function('navigator.serviceWorker.controller?.state==="activated"',timeout=15000)
        caches=self.ev('caches.keys()')
        self.assertIn('unrelated-app',caches)
        self.assertNotIn('vocalab:'+self.url+':old',caches)
        urls=self.ev('caches.keys().then(async keys=>(await (await caches.open(keys.find(k=>k.startsWith("vocalab:")))).keys()).map(r=>r.url))')
        self.assertGreater(len(urls),30)
        self.assertTrue(all(u.startswith(self.url) and '/clips/' not in u and '/audio/' not in u for u in urls))
        self.assertTrue(set(self.ev('Array.from(document.scripts, s=>s.src).filter(Boolean)')).issubset(urls))
        ids='[VOCAB,GRAMMAR,EXPR,SPEAK].map(bank=>bank.map(q=>q.id))'
        online=self.ev(ids)
        self.ctx.set_offline(True)
        self.page.reload()
        self.assertEqual(self.ev(ids),online)
        self.click('.daily-start')
        self.assertTrue(self.ev('inLesson()'))


if __name__=='__main__':
    unittest.main(verbosity=2)
