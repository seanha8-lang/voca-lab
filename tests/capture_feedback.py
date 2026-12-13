"""Render the same English exercises against a checkout, with remote calls stubbed."""
import argparse
from pathlib import Path
import browser_smoke
from recognition_browser import SPEECH
from narration_browser import SYNTH

def capture(root, folder, version):
    browser_smoke.ROOT = root.resolve()
    browser = browser_smoke.Browser
    browser.setUpClass()
    app = browser()
    app.setUp()
    ev, page = app.ev, app.page
    page.set_default_timeout(15000)
    page.set_default_navigation_timeout(45000)
    folder.mkdir(exist_ok=True, parents=True)

    def shot(label, full=False):
        page.evaluate("document.fonts.ready")
        viewport = page.viewport_size
        if full:
            # A narrow, tall viewport keeps the fixed action bar below the
            # expanded explanation during a single Chromium capture.
            page.set_viewport_size({**viewport, 'height':ev('document.documentElement.scrollHeight')})
            page.evaluate("window.scrollTo({top:0,behavior:'instant'})")
        page.wait_for_timeout(350)
        assert ev("document.documentElement.scrollWidth<=innerWidth"), label
        page.screenshot(path=folder/f"{version}-{label}.png", full_page=full, animations="disabled")
        if full:
            page.set_viewport_size(viewport)

    def question(item='v45', rev=0):
        ev("""([id,rev])=>{
            const t=id[0];
            startQueue(t,[{id,type:t,rev,rep:!!rev},{id:'v3',type:'v'}]);
        }""", [item,rev])

    def submit(text):
        if page.locator('#ansInput').count() and not ev('!!curQ().tiles'):
            page.fill('#ansInput',text)
            app.action('checkVocab')
        elif ev('!!curQ().tiles') and version in ('after', 'before'):
            ev('answer=>{S.typed=answer;checkGram()}',text)
        else:
            ev('answer=>submitAnswer(answer)',text)
        page.locator('#fb').wait_for()
        ev("scrollFB()")

    try:
        app.start()
        ev(SPEECH)
        ev(SYNTH)
        ev("LS.set('vl.sfx','0')")
        question()
        shot('question')
        submit('ran out of')
        shot('correct')
        question()
        submit('ran out')
        shot('wrong')
        question('g8')
        submit('I live in Seoul for five years.')
        shot('grammar')
        if version!='v21':
            question('v45',1)
            submit("ran out")
            shot('review')
        if version=='after':
            page.locator('.solution details').evaluate_all('(nodes)=>nodes.forEach(n=>n.open=true)')
            shot('review-expanded',True)
            question('g8')
            submit('I live in Seoul for five years.')
            page.locator('.solution details').evaluate_all('(nodes)=>nodes.forEach(n=>n.open=true)')
            shot('grammar-expanded',True)
            question()
            submit('ran out of')
            page.locator('.solution details').evaluate_all('(nodes)=>nodes.forEach(n=>n.open=true)')
            shot('nuance',True)
            question()
            submit('ran out')
            page.locator('.narration').get_by_role('button',name='해설 듣기',exact=True).click()
            page.wait_for_function('narrationActive()')
            shot('player')
            ev('pauseNarration()')
            ev("setMode('dark')")
            page.set_viewport_size({'width':320,'height':690})
            ev('scrollFB()')
            shot('dark')
            ev("go('voice')")
            page.locator('#vp-narrate').evaluate("el=>el.closest('section').scrollIntoView()")
            shot('settings')
            page.set_viewport_size({'width':1366,'height':868})
            question('v300')
            submit('complement')
            shot('desktop')
    finally:
        app.tearDown()
        browser.tearDownClass()

if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('root',type=Path)
    parser.add_argument('folder',type=Path)
    parser.add_argument('version')
    capture(**vars(parser.parse_args()))
