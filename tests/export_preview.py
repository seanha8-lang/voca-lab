"""Build isolated review copies, leaving the live static app untouched."""
import argparse
import base64
from pathlib import Path
import re
from zipfile import ZipFile, ZIP_DEFLATED

ROOT = Path(__file__).resolve().parents[1]
TITLE = '<title>보카랩 V2.3.1 · 로컬 미리보기</title>'
CONNECT = '<meta http-equiv="Content-Security-Policy" content="connect-src \'self\' data:; object-src \'none\'">'
# #shop is optional. Its demonstration balance belongs only to the shop sandbox.
DEMO = """
if (location.hash === '#shop') {
  if (!LS.get('vl.onboarded')) {
    LS.set('vl.onboarded','1');
    setGems(3000);
  }
  go('shop');
} else if (['#home','#talk','#shadow','#commute','#voice','#review'].includes(location.hash)) {
  LS.set('vl.onboarded','1');
  const screen=location.hash.slice(1);
  if (screen==='shadow') startShadow();
  else goTab(screen);
}
"""


def offline_script(name, code, single=False):
    if name == 'api.js':
        code = "function sbRpc(){return Promise.resolve({ok:false})}\n" + code[code.index('function apiGet('):]
    elif name == 'storage.js':
        # Only adapt the storage layer. The app still sees its regular vl.* keys.
        code = code.replace('localStorage.', 'previewStorage.')
        code = """
        const prefix23 = location.hash === '#shop' ? 'demo23_shop_' : 'demo23_';
        const previewStorage = {
          getItem: key => localStorage.getItem(prefix23 + key),
          setItem: (key, value) => localStorage.setItem(prefix23 + key, value),
          removeItem: key => localStorage.removeItem(prefix23 + key),
          key(i) {
            const key = localStorage.key(i);
            return key?.startsWith(prefix23) ? key.slice(prefix23.length) : null;
          },
          get length() { return localStorage.length; },
        };
        """ + code
    elif name == 'app.js':
        if single:
            code = code[:code.index('  if (isSecureContext')] + '}\n'
        code += DEMO
    elif name == 'profile.js' and single:
        code = re.sub(r'function pwaBanner\(\)[\s\S]*?function openPwaGuide',
                      'function pwaBanner(){return ""}\nfunction openPwaGuide', code)
    elif name in ('dictionary.js', 'speech-audio.js', 'term-audio.js') and single:
        # Inline the original audio data for local A-B playback and dictation.
        code = re.sub(r'"((?:audio|clips)/(?:(?:speech|terms)/)?[\w.-]+\.mp3)"',
                      lambda match: '"' + data_uri(match[1], 'audio/mpeg') + '"', code)
    elif name == 'shadow.js' and single:
        code = code.replace('clips/shadow-call.mp3', data_uri('clips/shadow-call.mp3','audio/mpeg'))
    elif name == 'sw.js':
        code = code.replace("'vocalab:'", "'vocalab-preview23:'")
    assert not any(s in code for s in ['supabase.co', 'sb_publishable', '</script'])
    return code


def data_uri(file, kind):
    return 'data:' + kind + ';base64,' + base64.b64encode((ROOT/file).read_bytes()).decode()


def inline(match):
    source = ROOT/match[1]
    text = source.read_text()
    if source.suffix == '.css':
        text = re.sub(r'\.\./(fonts/\w+\.woff2)', lambda m: data_uri(m[1], 'font/woff2'), text)
        return '<style>' + text + '</style>'
    return '<script>\n' + offline_script(source.name, text, True) + '\n</script>'


def export(folder):
    folder.mkdir(parents=True, exist_ok=True)
    html = (ROOT/'index.html').read_text().replace('<title>보카 랩</title>', TITLE + CONNECT)
    with ZipFile(folder/'vocalab-preview.zip', 'w', compression=ZIP_DEFLATED) as archive:
        archive.writestr('index.html', html)
        for d in ['css', 'fonts', 'audio', 'clips', 'data', 'js']:
            for file in sorted((ROOT/d).rglob('*')):
                if not file.is_file():
                    continue
                path = str(file.relative_to(ROOT))
                if file.suffix == '.js':
                    archive.writestr(path, offline_script(file.name, file.read_text()))
                else:
                    archive.write(file, path)
        for name in ['apple-touch-icon.png','icon-192.png','icon-512.png','manifest.json','push-worker.js']:
            archive.write(ROOT/name,name)
        archive.writestr('sw.js',offline_script('sw.js',(ROOT/'sw.js').read_text()))
    html = html.replace('<link rel="manifest" href="manifest.json">','')
    html = re.sub('<link rel="stylesheet" href="(.*?)">', inline, html)
    html = re.sub('<script src="(.*?)"></script>', inline, html)
    for name in ['apple-touch-icon.png','icon-192.png']:
        html = html.replace(name, data_uri(name,'image/png'))
    for license_file in (ROOT/'fonts').glob('*.txt'):
        html += '\n<!--\n' + license_file.read_text() + '\n-->\n'
    assert '<script src=' not in html and 'serviceWorker.register(' not in html
    (folder/'preview.html').write_text(html)


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('output',type=Path)
    export(parser.parse_args().output)
