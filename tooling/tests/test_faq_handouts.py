"""Offline parity with tests/handouts/sections.test.mjs."""
import json
from pathlib import Path
import sys
import unittest

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / 'tooling'))
from faq_handouts import BookHandouts  # noqa: E402


class Handouts(unittest.TestCase):
    def test_shared_examples(self):
        for case in json.loads((ROOT / 'tests/handouts/cases.json').read_text(encoding='utf-8')):
            with self.subTest(case=case['case']):
                book = BookHandouts(case['locale'], 'Site', 'https://example.edu/faqs')
                if 'error' in case:
                    with self.assertRaisesRegex(ValueError, case['error']):
                        book.register('test', case['source'])
                    continue
                book.register('test', case['source'])
                out = book.prepare('test', 'Title', '', case['source'])
                self.assertEqual(out.count('::: {.faq-handout}'), len(case['expected']))
                for title in case['expected']:
                    self.assertIn(title + ' {#test--', out)

    def test_examples_and_duplicate_page_titles(self):
        book = BookHandouts('en', 'Site', 'https://example.edu/faqs')
        fake = '~~~md\n## Handout for tests\n~~~\n\n> ## Handout for tests\n'
        book.register('fake', fake)
        self.assertEqual(book.prepare('fake', 'Demo', '', fake), fake)
        md = '[Read](#handout-for-teachers)\n\n## Handout for teachers\n\nTry it.\n'
        for slug in ['first', 'second']:
            book.register(slug, md)
            out = book.prepare(slug, 'Title', 'updated: 2026-12-18', md)
            target = book.target(slug, 'handout-for-teachers')
            self.assertEqual(out.count(f'](#{target})'), 1)
            self.assertEqual(out.count(f'{{#{target}}}'), 1)
            self.assertIn('2026-12-18', out)
        self.assertEqual(len(set(book.targets.values())), 2)

    def test_pilot_chapters(self):
        book = BookHandouts('en', 'Site', 'https://example.edu/faqs')
        for slug, count in [('takeaways', 8), ('ai-inclusive-equitable-teaching', 1)]:
            raw = (ROOT / 'content/en/faqs' / (slug + '.md')).read_text(encoding='utf-8')
            front, body = raw.split('\n---\n', 1)
            book.register(slug, body)
            chapter = book.prepare(slug, 'Title', front, body)
            self.assertEqual(chapter.count('::: {.faq-handout}'), count)
            self.assertEqual(chapter.count('](#' + slug + '--handout-for-'), count)
            self.assertNotIn('<https://', chapter)
