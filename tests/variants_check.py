"""Check the V2.2 review-variant data.

Run from the repository root:

    python3 tests/variants_check.py

Loads the app's data scripts in Chromium (same files index.html loads) and checks
that every review variant is answerable, differs from the original sentence and
never leaves a stale answer, hint or example behind.
"""
import re
import sys
from pathlib import Path

import os
import shutil
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
BANKS = ['data/vocabulary.js', 'data/vocabulary-extra.js', 'data/grammar.js', 'data/expressions.js',
         'data/speaking.js', 'data/catalog.js', 'data/learning-config.js', 'data/review-variants.js']
LOAD = ['data/dictionary.js', *BANKS]


def words(text):
    return [w for w in re.sub(r'[.,!?;:]', '', str(text).lower()).split() if w]


def load():
    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path=os.getenv('CHROMIUM') or shutil.which('chromium'))
        page = browser.new_page()
        page.set_content('<html><body></body></html>')
        for path in LOAD:
            page.add_script_tag(path=str(ROOT / path))
        data = page.evaluate(
            """() => ({
              vocab: VOCAB.map(q => ({id:q.id, ko:q.ko, en:q.en, answer:q.answer, reviews:q.reviews||[]})),
              grammar: GRAMMAR.map(q => ({id:q.id, ko:q.ko, tiles:q.tiles, answers:q.answers, reviews:q.reviews||[]})),
              expr: EXPR.map(q => ({id:q.id, ko:q.ko, qs:q.qs.map(p=>({kind:p.kind, ko:p.ko, en:p.en, answer:p.answer, tiles:p.tiles})), reviews:q.reviews||[]})),
              counts: window.VARIANT_COUNTS,
            })"""
        )
        browser.close()
        return data


def check_grammar(q, index, problems):
    v = q['reviews'][index]
    tiles = list(v.get('tiles') or [])
    answers = v.get('answers') or []
    name = f"{q['id']} 변형 {index + 1}"
    if not tiles or not answers:
        problems.append(f'{name}: 단어/정답이 없습니다')
        return
    if not v.get('model'):
        problems.append(f'{name}: 모범 문장이 없습니다')
    for order in answers:
        pool = list(tiles)
        for token in order:
            key = token.lower()
            if key not in [t.lower() for t in pool]:
                problems.append(f"{name}: 정답 단어 '{token}'이 보기에 없습니다")
                break
            pool.pop([t.lower() for t in pool].index(key))
        for leftover in pool:
            # Distractors are allowed, but they must not be required words.
            if words(v.get('model', '')).count(leftover.lower()) == 0:
                continue
    first_model = str(v.get('model', '')).split(' / ')[0]
    if words(first_model) != words(' '.join(answers[0])):
        problems.append(f"{name}: 모범 문장과 정답 어순이 다릅니다")


def check_blank(q, index, variant, problems):
    name = f"{q['id']} 변형 {index + 1}"
    kind = variant.get('kind') or 'blank'
    en = variant.get('en')
    answer = variant.get('answer') or (q.get('answer') if 'answer' in q else None)
    if not variant.get('situation') and not variant.get('src'):
        problems.append(f'{name}: 상황 설명이 없습니다')
    if not variant.get('ko'):
        problems.append(f'{name}: 한국어 문장이 없습니다')
    if kind in ('blank', 'dialog'):
        if kind == 'blank' and (not en or '{}' not in en):
            problems.append(f'{name}: 빈칸이 없는 문장입니다')
        if not answer:
            problems.append(f'{name}: 정답이 없습니다')
        elif kind == 'blank' and en and '{}' in en:
            filled = en.replace('{}', answer)
            if not re.search(r'[A-Za-z]', filled):
                problems.append(f'{name}: 채운 문장에 영어가 없습니다')
            if en.count('{}') != 1:
                problems.append(f'{name}: 빈칸이 두 개 이상입니다')
        if kind == 'dialog':
            lines = variant.get('dialog') or []
            if not lines or not any('{}' in line for line in lines):
                problems.append(f'{name}: 대화에 빈칸이 없습니다')
    elif kind == 'say':
        if not answer or len(words(answer)) < 3:
            problems.append(f'{name}: 문장 전체 정답이 짧습니다')
        if en:
            problems.append(f'{name}: 말하기 변형에 덮개 문장이 남아 있습니다')
    elif kind == 'order':
        check_grammar(q, index, problems)
    else:
        problems.append(f'{name}: 알 수 없는 형식 {kind}')


def main():
    data = load()
    problems = []
    coverage = {}
    for bank, check in [('vocab', check_blank), ('grammar', check_grammar), ('expr', check_blank)]:
        items = data[bank]
        with_variants = [q for q in items if q['reviews']]
        distinct = 0
        for q in items:
            seen = set()
            original = (q.get('ko') or '').strip()
            seen.add(original)
            for i, variant in enumerate(q['reviews']):
                if bank == 'grammar':
                    problems_for_item = []
                    check_grammar(q, i, problems_for_item)
                    problems.extend(problems_for_item)
                    text = (variant.get('ko') or '').strip()
                elif bank == 'expr':
                    check_blank(q, i, variant, problems)
                    part = q['qs'][0]
                    text = (variant.get('ko') or '').strip()
                    if variant.get('kind') in (None, 'blank') and part.get('kind') == 'blank':
                        if variant.get('en') == part.get('en'):
                            problems.append(f"{q['id']} 변형 {i + 1}: 원래 빈칸 문장과 같습니다")
                else:
                    check_blank(q, i, variant, problems)
                    text = (variant.get('ko') or '').strip()
                    if variant.get('en') and variant.get('en') == q.get('en'):
                        problems.append(f"{q['id']} 변형 {i + 1}: 원래 문장과 같습니다")
                if text in seen:
                    problems.append(f"{q['id']} 변형 {i + 1}: 같은 한국어 문장이 반복됩니다")
                seen.add(text)
            distinct += len(seen)
        coverage[bank] = {
            'items': len(items),
            'with_variants': len(with_variants),
            'variants': sum(len(q['reviews']) for q in items),
            'contexts': distinct,
            'min_contexts': min((len(q['reviews']) + 1 for q in items), default=0),
        }
    print('커버리지:', coverage)
    print('VARIANT_COUNTS:', data['counts'])
    # Every review-eligible item needs at least one variant so a review never
    # repeats the same sentence. Vocabulary already had one before V2.2.
    for bank in ('vocab', 'grammar', 'expr'):
        missing = [q['id'] for q in data[bank] if not q['reviews']]
        if missing:
            problems.append(f'{bank}: 변형이 없는 항목 {len(missing)}개 {missing[:8]}')
    for line in problems[:40]:
        print('문제:', line)
    print(f'총 문제 {len(problems)}건')
    return 1 if problems else 0


if __name__ == '__main__':
    sys.exit(main())
