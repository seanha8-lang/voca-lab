"""python3 tests/upgrade_browser.py --baseline /path/to/unpacked/3e9b26c

Serve the real old and new bundles consecutively at one local Pages scope.
Only an isolated Chromium profile is used. No git or external server required.
"""
import argparse
import hashlib
import os
import shutil
import threading
import unittest
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit

from playwright.sync_api import sync_playwright

import browser_smoke

CURRENT = Path(__file__).resolve().parents[1]
SCOPE = '/voca-lab/'
COUNTS = '[VOCAB.length, GRAMMAR.length, EXPR.length, SPEAK.length]'
PERSISTED = """() => Object.fromEntries(Object.entries(localStorage)
    .filter(([key]) => key.startsWith('vl.') && key !== 'vl.analytics.v2'))"""


class Files(SimpleHTTPRequestHandler):
    def do_GET(self):
        if self.path == '/observer':
            # Same origin, outside the installed worker's scope.
            self.send_response(200)
            self.send_header('Content-Type', 'text/html')
            self.end_headers()
            self.wfile.write(b'<title>Update observer</title>')
            return
        if not self.path.startswith(SCOPE) or self.server.bundle is None:
            self.send_error(404)
            return
        self.path = self.path[len(SCOPE) - 1:]
        self.directory = str(self.server.bundle)
        super().do_GET()

    def end_headers(self):
        self.send_header('Cache-Control', 'no-store')
        if self.path == '/sw.js':
            # Keep worker-initiated cache fills local even on Chromium versions
            # where Playwright cannot route a request sent by a worker.
            self.send_header('Content-Security-Policy', "connect-src 'self'")
        super().end_headers()

    def log_message(self, *args):
        pass


class Upgrade(unittest.TestCase):
    def verify_cache(self, version, root):
        name = self.prefix + version
        self.assertIn(name, self.observer.evaluate('caches.keys()'))
        hashes = self.observer.evaluate("""async name => {
            const cache = await caches.open(name);
            const rows = await Promise.all((await cache.keys()).map(async request => {
                const body = await (await cache.match(request)).arrayBuffer();
                const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', body));
                return [request.url, Array.from(digest, x=>x.toString(16).padStart(2,'0')).join('')];
            }));
            return Object.fromEntries(rows);
        }""", name)
        self.assertIn(self.url + 'index.html', hashes)
        for url, digest in hashes.items():
            self.assertTrue(url.startswith(self.url), url)
            asset = root / url.removeprefix(self.url)
            self.assertEqual(hashlib.sha256(asset.read_bytes()).hexdigest(), digest, url)
        print(f'{version} · {len(hashes)} cached assets verified by SHA-256')
        return set(hashes)

    def test_upgrade(self):
        old_version = 'v2.3.0' if (self.baseline / 'js/practice.js').exists() else 'v2.2.0' if (self.baseline / 'data/review-variants.js').exists() else 'v2.1.0' if (self.baseline / 'data/vocabulary-extra.js').exists() else 'v2.0.0'
        old_counts = [300, 150, 60, 100] if old_version != 'v2.0.0' else [155, 100, 14, 36]
        server = ThreadingHTTPServer(('127.0.0.1', 0), Files)
        server.bundle = self.baseline
        self.addCleanup(server.server_close)
        threading.Thread(target=server.serve_forever, daemon=True).start()
        self.addCleanup(server.shutdown)
        origin = f'http://127.0.0.1:{server.server_port}'
        self.url = origin + SCOPE
        self.prefix = 'vocalab:' + self.url + ':'
        errors, rpc = [], []

        def intercept(route):
            request = route.request
            if request.url.startswith(origin + '/'):
                return route.continue_()
            if (urlsplit(request.url).hostname or '').endswith('.supabase.co'):
                rpc.append(request.method)
                return route.fulfill(json={'ok': False}, headers={'Access-Control-Allow-Origin': '*'})
            errors.append('Unexpected external request ' + request.url)
            route.abort()

        with sync_playwright() as pw:
            browser = pw.chromium.launch(
                executable_path=os.getenv('CHROMIUM') or shutil.which('chromium'),
                args=['--no-proxy-server', '--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1'])
            context = browser.new_context(service_workers='allow', reduced_motion='reduce', timezone_id='Asia/Seoul')
            context.set_default_timeout(20000)
            context.route('**/*', intercept)
            context.on('weberror', lambda e: errors.append(str(e.error)))
            self.observer = context.new_page()
            self.observer.clock.set_fixed_time('2026-03-01T03:00:00Z')
            self.observer.goto(origin + '/observer')
            self.observer.evaluate("""async () => {
                await caches.open('other-project');
                localStorage.setItem('vl.onboarded','1');
                localStorage.setItem('vl.nick','기존 학습자');
                localStorage.setItem('vl.pref.dailyGoal','5');
                localStorage.setItem('vl.pref.auto','0');
                localStorage.setItem('vl.spk.self.s03',JSON.stringify({day:'2026-02-28',score:1}));
            }""")
            old = context.new_page()
            old.goto(self.url)
            old.wait_for_function('navigator.serviceWorker.controller?.state === "activated"')
            self.assertEqual(old.evaluate(COUNTS), old_counts)
            self.verify_cache(old_version, self.baseline)
            old.evaluate("""() => {
                setGems(2000);
                go('shop');
                selectItem('animal_cat'); askBuy('item','animal_cat'); confirmBuy();
                selectSet('set_cafe'); askBuy('set','set_cafe'); confirmBuy();
                goHome();
            }""")
            equipped = old.evaluate('equipSet()')
            self.assertEqual(equipped['animal'], 'animal_cat')
            self.assertEqual(equipped['cloth'], 'cloth_apron')
            old.click('.daily-start')
            queue = old.evaluate('S.q.map(q=>q.id)')
            old.fill('#ansInput', 'wrong')
            old.click('[onclick="checkVocab()"]')
            old.click('[onclick="nextQuestion()"]')
            self.assertEqual(old.evaluate('[dailyCount(),noteCount(),S.qi]'), [1, 1, 1])

            # The existing tab must stay on the old bundle until it closes.
            server.bundle = CURRENT
            old.evaluate("""async () => {
                window.reg = await navigator.serviceWorker.getRegistration();
                await reg.update();
            }""")
            old.wait_for_function('reg.waiting?.state === "installed"')
            self.assertTrue(old.evaluate('reg.active === navigator.serviceWorker.controller'))
            self.assertEqual(old.evaluate(COUNTS), old_counts)
            self.assertIn(self.prefix + old_version, old.evaluate('caches.keys()'))
            self.observer.evaluate("""async scope => {
                window.registration = await navigator.serviceWorker.getRegistration(scope);
                window.candidate = registration.waiting;
            }""", arg=self.url)
            self.assertEqual(self.observer.evaluate('candidate.state'), 'installed')
            old.close()
            self.observer.wait_for_function("candidate.state === 'activated' && registration.active === candidate")
            self.assertCountEqual(self.observer.evaluate('caches.keys()'), ['other-project', self.prefix + 'v2.3.1'])
            bundle = self.verify_cache('v2.3.1', CURRENT)
            before = self.observer.evaluate(PERSISTED)
            events = self.observer.evaluate("JSON.parse(localStorage.getItem('vl.analytics.v2'))")
            self.assertTrue(events)
            for key in ('vl.gems', 'vl.item.set_cafe', 'vl.srs.v.' + queue[0], 'vl.resume.daily'):
                self.assertIn(key, before)
            server.bundle = None
            context.set_offline(True)
            page = context.new_page()
            cached = set()
            page.on('response', lambda r: cached.add(r.url) if r.from_service_worker else None)
            response = page.goto(self.url + '?offline=1')
            self.assertTrue(response.from_service_worker)
            self.assertFalse(page.evaluate('navigator.onLine'))
            self.assertEqual(page.evaluate(COUNTS), [300, 150, 60, 100])
            shell = page.evaluate("""() => [
                ...Array.from(document.scripts, s=>s.src),
                ...Array.from(document.styleSheets, s=>s.href)
            ].filter(Boolean)""")
            self.assertTrue(set(shell) <= bundle & cached)
            self.assertEqual(page.evaluate(PERSISTED), before)
            self.assertEqual(page.evaluate('Analytics.events()')[:len(events)], events)
            self.assertEqual(page.evaluate('equipSet()'), equipped)
            self.assertTrue(page.evaluate("setById('set_cafe').pieces.every(owned)"))
            self.assertEqual(page.evaluate('dueSpeech()[0].id'), 's03')
            print(f'Preserved {len(before)} stored keys and {len(events)} prior events, including the saved lesson')
            page.click('.daily-start')
            self.assertEqual(page.evaluate('[S.q.map(q=>q.id),S.qi,dailyCount()]'), [queue, 1, 1])
            ui = browser_smoke.Browser()
            ui.page, ui.ev, ui.click = page, page.evaluate, page.click
            for _ in queue[1:]:
                ui.answer()
            self.assertEqual(page.evaluate('[S.screen,dailyCount(),S.run.ok,S.run.no]'), ['result', 5, 4, 1])
            page.evaluate("startQueue('v',[{id:'v300'}])")
            ui.answer()
            self.assertEqual(page.evaluate('[dailyCount(),srsStage("v","v300")]'), [6, 1])
            self.assertIn('POST', rpc)
            self.assertEqual(errors, [])
            print('Offline legacy lesson and v300 completed. Supabase requests stubbed locally.')
            browser.close()


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--baseline', type=Path, required=True)
    Upgrade.baseline = parser.parse_args().baseline.resolve()
    if not (Upgrade.baseline / 'sw.js').is_file():
        parser.error('--baseline must be an unpacked 3e9b26c application root')
    unittest.main(argv=[__file__], verbosity=2)
