"""Python port of tests/simulate.cjs that drives the real app scripts in Chromium.

The same fixed seed, day loop, 80% accuracy
rule and app functions (openDaily, curQ, submitAnswer, nextQuestion, srsDueIds)
are used, so the numbers can be compared before and after a change.

    python3 tests/simulate_browser.py [app-root] [--json out.json] [--days 90]
                                      [--goals 5,10,20] [--scenarios perfect,seed80,absent7]

Also reports how often a set repeated the previous prompt of every item
('sameDays'): a day where all questions show exactly the sentence the learner
saw the last time that item appeared.
"""
import argparse
import json
import pathlib
import sys
import threading
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

import os
import shutil
from playwright.sync_api import sync_playwright

HERE = pathlib.Path(__file__).resolve().parent
SCRIPTS = None


def script_list(root):
    html = (root / 'index.html').read_text()
    out = []
    for line in html.split('<script'):
        if 'src="' in line:
            out.append(root / line.split('src="', 1)[1].split('"', 1)[0])
    return out


class Blank(BaseHTTPRequestHandler):
    def do_GET(self):
        body = b'<!doctype html><html><body><div id="app"></div></body></html>'
        self.send_response(200)
        self.send_header('Content-Type', 'text/html; charset=utf-8')
        self.send_header('Content-Length', str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def log_message(self, *args):
        pass


DAY_JS = r"""
(args) => {
  const {day, absent, goal, shuffle} = args;
  const out = {absent: absent, items: []};
  if (absent) return out;
  const before = srsDueIds().length;
  // 'order' holds the shuffled positions; exactly 80% are answered correctly.
  const order = args.order;
  openDaily();
  if (S.q.length !== goal) out.badLength = S.q.length;
  for (let i = 0; i < S.q.length; i++) {
    const item = S.q[i];
    const q = curQ();
    out.items.push({
      id: item.id,
      type: item.type,
      rev: item.rev == null ? -1 : item.rev,
      srs: !!item.srs,
      rep: !!item.rep,
      ko: q.ko || '',
      en: q.en || '',
      answer: q.answer || '',
      tiles: !!q.tiles,
      kind: q.kind || '',
      situation: q.situation || '',
      sentence: modelSentence(q).toLowerCase().replace(/[^a-z0-9'’]+/g,' ').trim(),
      format: q.format || '',
      ok: order[i] >= goal / 5,
    });
    const correct = order[i] >= goal / 5;
    const expected = q.tiles ? q.answers[0].join(' ') : q.answer;
    const wrong = q.options ? q.options.find((v) => !answerMatches(q, v)) : 'incorrect';
    submitAnswer(correct ? expected : wrong);
    const ok = (S.gramFb || S.fb) && (S.gramFb || S.fb).ok;
    if (!!ok !== correct) throw new Error('answer mismatch ' + q.id);
    nextQuestion();
  }
  const after = srsDueIds();
  out.before = before;
  out.gems = getGems();
  out.points = getPoints ? getPoints() : null;
  out.after = after.length;
  out.oldest = after.length ? (Date.parse(todayStr()) - Date.parse(after[0].due)) / 86400000 : 0;
  out.screen = S.screen;
  out.daily = dailyCount();
  return out;
}
"""


class Device:
    def __init__(self, pw, root, goal, scenario, days, headless=True):
        self.root = pathlib.Path(root).resolve()
        self.goal, self.scenario, self.days = goal, scenario, days
        self.server = ThreadingHTTPServer(('127.0.0.1', 0), Blank)
        threading.Thread(target=self.server.serve_forever, daemon=True).start()
        self.browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or shutil.which('chromium'))
        self.ctx = self.browser.new_context(timezone_id='Asia/Seoul', viewport={'width': 390, 'height': 844})
        self.ctx.route('**/*.supabase.co/**',lambda route:route.fulfill(json={'ok':False}))
        self.page = self.ctx.new_page()
        self.page.goto(f'http://127.0.0.1:{self.server.server_port}/')
        self.page.evaluate(
            """
            () => {
              localStorage.clear();
              window.__now = new Date(2026, 2, 1, 12).getTime();
              const Real = Date;
              class FakeDate extends Real {
                constructor(...a) { super(...(a.length ? a : [window.__now])); }
                static now() { return window.__now; }
              }
              window.Date = FakeDate;
            }
            """
        )
        self.scripts = script_list(self.root)
        for path in self.scripts:
            if path.name=='app.js':
                # Standalone simulation. Do not start the production shell or contact the backend.
                continue
            self.page.add_script_tag(content=path.read_text())
        self.ev = self.page.evaluate
        self.ev(
            """() => {
              render = saveLesson;
              sbRpc = async () => ({ok: false});
              for (const fn of ['sfxCorrect','sfxWrong','sfxComplete','speak','toast']) window[fn] = () => {};
              Analytics.track = () => {};
              S.localDate = todayStr();
              migrateV2();
            }"""
        )
        self.ev(f"LS.set('vl.pref.dailyGoal', {goal!r})")

    def set_day(self, day):
        self.ev("d => { window.__now = new Date(2026, 2, d, 12, 0).getTime(); updateDay(); }", day)

    def run_day(self, day, absent, order):
        return self.ev(DAY_JS, {'day': day, 'absent': absent, 'goal': self.goal, 'order': order})

    def close(self):
        self.ctx.close()
        self.browser.close()
        self.server.shutdown()
        self.server.server_close()


def shuffle_order(goal, seed):
    """Same Fisher-Yates and LCG as tests/simulate.cjs."""
    order = list(range(goal))
    for i in range(goal - 1, 0, -1):
        seed = (seed * 1664525 + 1013904223) % 2 ** 32
        j = (seed * (i + 1)) // 4294967296
        order[i], order[j] = order[j], order[i]
    return order, seed


def simulate(pw, root, goal, scenario, days):
    dev = Device(pw, root, goal, scenario, days)
    try:
        items_seen = set()
        per_item = {}
        last_prompt = {}
        previous_errors = set()
        rows = []
        seed = 421084
        for day in range(1, days + 1):
            dev.set_day(day)
            absent = scenario == 'absent7' and 8 <= day <= 14
            order, seed = shuffle_order(goal, seed)
            data = dev.run_day(day, absent, order)
            fresh = returned = 0
            wrong = set()
            same = 0
            compared = 0
            for item in data.get('items', []):
                prompt = item['sentence']
                if item['id'] in previous_errors:
                    returned += 1
                if item['id'] not in items_seen:
                    fresh += 1
                last = last_prompt.get(item['id'])
                if last is not None:
                    compared += 1
                    if last == prompt:
                        same += 1
                last_prompt[item['id']] = prompt
                per_item.setdefault(item['id'], set()).add(prompt)
                items_seen.add(item['id'])
                if not item['ok']:
                    wrong.add(item['id'])
            rows.append(
                {
                    'day': day,
                    'absent': int(absent),
                    'before': data.get('before', 0),
                    'after': data.get('after', 0),
                    'oldest': data.get('oldest', 0),
                    'questions': len(data.get('items', [])),
                    'fresh': fresh,
                    'reviews': len(data.get('items', [])) - fresh,
                    'distinct': len(items_seen),
                    'distinctPrompts': sum(len(v) for v in per_item.values()),
                    'wrong': len(wrong),
                    'yesterdayErrors': len(previous_errors),
                    'reissued': returned,
                    'samePrompts': same,
                    'compared': compared,
                    'allSame': int(
                        compared == len(data.get('items', []))
                        and len(data.get('items', [])) > 0
                        and same == compared
                    ),
                    'gems': data.get('gems'),
                    'points': data.get('points'),
                }
            )
            previous_errors = wrong
        contexts = [len(v) for v in per_item.values()]
    finally:
        dev.close()
    rows[-1]['contextMin'] = min(contexts) if contexts else 0
    rows[-1]['contextMax'] = max(contexts) if contexts else 0
    rows[-1]['contextOne'] = sum(1 for n in contexts if n == 1)
    return rows


def summarize(rows):
    last = rows[-1]
    total = lambda key: sum(r[key] for r in rows)
    eligible = total('yesterdayErrors')
    return {
        'after30': rows[29]['after'] if len(rows) >= 30 else None,
        'after90': last['after'],
        'oldest90': last['oldest'],
        'maxOldest': max(r['oldest'] for r in rows),
        'distinct': last['distinct'],
        'distinctPrompts': last['distinctPrompts'],
        'contextMin': last.get('contextMin'),
        'contextMax': last.get('contextMax'),
        'contextOne': last.get('contextOne'),
        'fresh': total('fresh'),
        'noFreshDays': sum(1 for r in rows if r['questions'] and not r['fresh']),
        'questions': total('questions'),
        'reviews': total('reviews'),
        'yesterdayErrors': eligible,
        'reissued': total('reissued'),
        'reissuePct': round(100 * total('reissued') / eligible, 2) if eligible else None,
        'samePrompts': total('samePrompts'),
        'allSameDays': total('allSame'),
        'allSameDays1to30': sum(r['allSame'] for r in rows[:30]),
        'gems': last.get('gems'),
        'points': last.get('points'),
    }


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('root', nargs='?', default='.')
    ap.add_argument('--json')
    ap.add_argument('--days', type=int, default=90)
    ap.add_argument('--goals', default='5,10,20')
    ap.add_argument('--scenarios', default='perfect,seed80,absent7')
    args = ap.parse_args()
    goals = [int(x) for x in args.goals.split(',')]
    scenarios = args.scenarios.split(',')
    out = []
    with sync_playwright() as pw:
        for goal in goals:
            for scenario in scenarios:
                rows = simulate(pw, args.root, goal, scenario, args.days)
                for row in rows:
                    row['goal'] = goal
                    row['scenario'] = scenario
                summary = summarize(rows)
                summary['goal'] = goal
                summary['scenario'] = scenario
                out.append({'summary': summary, 'rows': rows})
                print(json.dumps(summary, ensure_ascii=False))
    if args.json:
        pathlib.Path(args.json).write_text(json.dumps(out, ensure_ascii=False, indent=1))
    return 0


if __name__ == '__main__':
    sys.exit(main())
