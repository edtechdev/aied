"""Prepare authored FAQ handouts before FAQ heading shifts and book assembly."""
from __future__ import annotations

import json
from pathlib import Path
import re
from urllib.parse import unquote

LABELS = json.loads((Path(__file__).resolve().parents[1] / 'src/i18n/handouts.json')
                    .read_text(encoding='utf-8'))


def _headings(lines):
    """Top-level ATX headings only. Exclude examples in code blocks and quotes."""
    fence = ''
    for i, line in enumerate(lines):
        if fence:
            if re.fullmatch(r' {0,3}' + fence[0] + '{' + str(len(fence)) + r',}\s*', line):
                fence = ''
            continue
        marker = re.match(r'^ {0,3}(`{3,}|~{3,})', line)
        if marker:
            fence = marker.group(1)
            continue
        h = re.match(r'^(#{1,6})[ \t]+(.+?)\s*$', line)
        if h:
            yield i, len(h[1]), re.sub(r'\s+#+$', '', h[2])


def _fragment(text):
    # Plain handout titles use the same words, hyphens and spaces as web links.
    import unicodedata
    return ''.join('-' if c == ' ' else c for c in text.lower()
                   if c in '-_ ' or unicodedata.category(c)[0] in 'LMN')


def _cards(body, prefix, slug):
    lines = body.splitlines()
    headings = list(_headings(lines))
    seen = set()
    last = 0
    for pos, (start, depth, title) in enumerate(headings):
        if depth not in (2, 3) or not title.startswith(prefix):
            continue
        stop = next((i for i, n, _ in headings[pos + 1:] if n <= depth), len(lines))
        key = _fragment(title)
        def error(message):
            raise ValueError(f'faqs/{slug}.md:{start + 1}: {message} — {title}')
        if not title[len(prefix):].strip():
            error('missing handout title')
        if start < last:
            error('overlapping handouts')
        if key in seen:
            error('duplicate handout title or fragment')
        if not any(line.strip() and not re.match(r'^#{1,6}\s', line)
                   for line in lines[start + 1:stop]):
            error('empty handout')
        seen.add(key)
        last = stop
        yield start, stop, title, key


class BookHandouts:
    def __init__(self, locale, site_name, page_root):
        self.ui = LABELS.get(locale)
        self.site_name = site_name
        self.page_root = page_root
        self.targets = {}

    def register(self, slug, body):
        """Index before processing chapter links, including links to later FAQs."""
        if self.ui and self.ui['prefix'] in body:
            for _, _, _, key in _cards(body, self.ui['prefix'], slug):
                self.targets[slug, key] = f'{slug}--{key}'

    def target(self, slug, fragment):
        return self.targets.get((slug, unquote(fragment)))

    def prepare(self, slug, title, front, body):
        if not self.ui or self.ui['prefix'] not in body:
            return body
        cards = list(_cards(body, self.ui['prefix'], slug))
        if not cards:
            return body
        lines = body.splitlines()
        date = re.search(r'(?m)^updated:\s*["\']?(\d{4}-\d\d-\d\d)', front)
        if not date:
            date = re.search(r'(?m)^created:\s*["\']?(\d{4}-\d\d-\d\d)', front)
        source = ' · '.join(x for x in (self.site_name, title, date[1] if date else '') if x)
        # Process in reverse so insertions do not change the remaining boundaries.
        jumps = []
        for start, stop, label, key in reversed(cards):
            target = self.targets[slug, key]
            if not any(f'](#{key})' in row for row in lines[:cards[0][0]]):
                jumps.append(f'- [{label}](#{target})')
            url = f'{self.page_root}/{slug}/#{key}'
            content = '\n'.join(lines[start + 1:stop]).strip()
            # The source URL stays plain text: an angle-bracket autolink to an
            # in-book FAQ would leak past check-edition-links in the book.
            lines[start:stop] = [
                '', '::: {.faq-handout}', '', f'{lines[start].rstrip()} {{#{target}}}',
                '', content, '', f'{source} · {url}', '', ':::', '',
            ]
        out = '\n'.join(lines)
        # Match the existing Markdown self-link handling, but scope targets per FAQ.
        out = re.sub(r'\]\(#([^)\s]+)\)',
                     lambda m: '](#' + (self.target(slug, m[1]) or m[1]) + ')', out)
        if jumps:
            out = '**' + self.ui['index'] + '**\n\n' + '\n'.join(reversed(jumps)) + '\n\n' + out
        return out
