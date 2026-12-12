"""Capture shop comparisons on a clean browser profile, with no remote writes."""
import argparse
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import os
from pathlib import Path
import shutil
import threading
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
ANIMALS = ['duck','penguin','cat','otter']
MATRIX = """({ids,animals,moving})=>{
    const head=['VOCA LAB','오리','펭귄','치즈 고양이','수달']
      .map(x=>'<div class="col">'+x+'</div>').join('');
    const html=ids.map((id,i)=>{
      const it=catById(id)||setById(id);
      const parts=it.pieces||[id];
      return '<div class="name">'+it.name+'<small>'+id+'</small></div>'+animals.map(a=>{
        const opt={animal:'animal_'+a};
        for (const key of parts) opt[catById(key).slot]=key;
        const mood=moving ? ['welcome','correct','idle','wrong','goal'][i] : 'idle';
        return '<div class="cell">'+mascotSVG(moving?190:248,opt,!moving,mood)+'</div>';
      }).join('');
    }).join('');
    document.body.innerHTML=`<style>
      body{margin:0;font-family:Inter,Pretendard;background:#fafafe}
      .matrix{padding:12px;display:grid;grid-template-columns:156px repeat(4,1fr);gap:6px}
      .col,.name,.cell{display:grid;align-content:center;justify-content:center;text-align:center;
        font-weight:700;color:#362c60;background:#eeeefa;border-radius:14px}
      .name small{font-weight:500;color:#726995}
      .cell{background:#f4f2fb;height:250px;overflow:hidden}
      .col{height:48px;background:#e1dbfe}.cell svg{width:210px}
    </style><div class="matrix">${head}${html}</div>`;
    if(moving)for(const a of document.getAnimations()){a.pause();a.currentTime=170;}
    return document.querySelectorAll('.cell svg.mascot-svg').length;
}"""


class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def capture(browser, root, folder, prefix):
    server = ThreadingHTTPServer(('127.0.0.1',0),partial(Quiet,directory=root))
    threading.Thread(target=server.serve_forever,daemon=True).start()
    errors = []
    page = browser.new_page(viewport=dict(width=390,height=844),
                            reduced_motion='reduce',service_workers='block',timezone_id='Asia/Seoul')
    page.on('pageerror',lambda error: errors.append(str(error)))
    page.on('console',lambda m: errors.append(m.text) if m.type=='error' else None)
    page.route('**/*.supabase.co/**',lambda route:route.fulfill(json={'ok':False}))
    page.add_init_script("localStorage.setItem('vl.onboarded','1');localStorage.setItem('vl.pref.auto','0')")
    page.goto('http://127.0.0.1:'+str(server.server_port)+'/')
    ev=page.evaluate
    ev('document.fonts.ready')

    def save(name, full=False):
        page.screenshot(path=folder/(prefix+'-'+name+'.png'),full_page=full)

    ev("go('shop');pickCat('hat');selectItem('hat_wizard')")
    save('shop')
    ev("pickCat('animal');selectItem('animal_cat');pickCat('set');selectSet('set_cafe')")
    save('cafe')
    print(prefix,'cat + cafe',ev("[equipOf('animal'),S.preview.animal,S.selSet,getGems()]"))
    if prefix=='after':
        ev("setGems(1000);LS.set('vl.item.hand_coffee','1');askBuy('set','set_cafe')")
        save('checkout')
        ev("closeSheet();setGems(120);LS.del('vl.item.hand_coffee')")
    ev("go('shop');pickCat('set');selectSet('set_space')")
    save('space')
    ev("setMode('dark');go('shop');pickCat('hand');selectItem('hand_coffee')")
    save('dark')
    ev("setMode('light');goHome()")
    save('home')
    if prefix=='after':
        ev("go('shop');pickCat('hat');selectItem('hat_helmet');window.scrollTo(0,10000);syncFitting()")
        save('compact')
        page.set_viewport_size(dict(width=740,height=260))
        ev("""()=>{
            window.scrollTo(0,0);
            document.body.innerHTML='<div class="boutique" style="padding:12px">'+
              '<div class="fit-list" style="grid-template-columns:repeat(6,minmax(0,1fr))">'+
              ['hat','cloth','back','hand'].flatMap(slotItems).map(itemCard).join('')+'</div></div>';
        }""")
        save('products',True)
    page.set_viewport_size(dict(width=1040,height=250))
    total=0
    for cat in ['prototypes','set','hat','cloth','back','hand','motion']:
        ids=ev("""cat=>cat==='prototypes'?['set_wizard','set_cafe','set_space']:
          (['set','motion'].includes(cat)?SETS:slotItems(cat)).map(i=>i.id)""",cat)
        if cat=='motion':
            page.emulate_media(reduced_motion='no-preference')
        amount=ev(MATRIX,dict(ids=ids,animals=ANIMALS,moving=cat=='motion'))
        assert amount==len(ids)*len(ANIMALS)
        if cat not in ['motion','prototypes']:
            total+=amount
        save(cat,True)
    print(prefix,total,'combinations')
    assert total==164
    page.close()
    server.shutdown()
    server.server_close()
    assert not errors,errors


if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('output',type=Path)
    parser.add_argument('--baseline',type=Path)
    args=parser.parse_args()
    args.output.mkdir(exist_ok=True,parents=True)
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or shutil.which('chromium'))
        if args.baseline:
            capture(browser,args.baseline,args.output,'before')
        capture(browser,ROOT,args.output,'after')
        browser.close()
