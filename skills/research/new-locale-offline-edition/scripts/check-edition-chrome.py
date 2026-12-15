#!/usr/bin/env python3
"""Prove an offline edition's title/notice page is in its own language.

Why: the EPUB/PDF chrome strings come from src/i18n/locales.json. A locale that
carries only `style` and `taxonomyHeadings` still builds, passes nav, /Lang, link
and page-count checks, and ships a book whose title page says "Notice ... Edited
by ... December 14, 2026". The cover raster is localized separately, so looking at
page 1 proves nothing about the text on page 2.

Usage (from the repo root, so src/i18n/locales.json is found):
    check-edition-chrome.py aied.<loc>.epub aied.<loc>.pdf <loc>

Exit 0 when no English chrome was found, 1 when it was, 2 when the locale has no
localized chrome block at all. Skips the PDF half with a warning when pdftotext is
not installed.
"""
import html
import json
import os
import re
import shutil
import subprocess
import sys
import zipfile

EN_MONTHS = ('January', 'February', 'March', 'April', 'May', 'June', 'July',
             'August', 'September', 'October', 'November', 'December')
HARD = ('Notice', 'Edited by', 'Table of Contents')
SOFT = ('Public Domain', 'Disclaimer', 'Cover')


def visible(fragment):
    text = re.sub(r'<[^>]+>', ' ', fragment)
    return re.sub(r'\s+', ' ', html.unescape(text)).strip()


def epub_text(epub):
    z = zipfile.ZipFile(epub)
    names = z.namelist()
    page = next((n for n in names if re.search(r'title_page\.xhtml$', n)), None)
    if page is None:
        return None, None
    raw = z.read(page).decode('utf-8', 'ignore')
    opf = next((n for n in names if n.endswith('.opf')), None)
    title = None
    if opf:
        m = re.search(r'<dc:title[^>]*>(.*?)</dc:title>',
                      z.read(opf).decode('utf-8', 'ignore'), re.S)
        if m:
            title = visible(m.group(1))
    body = raw.split('<body', 1)[1] if '<body' in raw else raw
    return visible(body), title


def pdf_text(pdf):
    if not shutil.which('pdftotext'):
        return None
    out = subprocess.run(['pdftotext', '-f', '2', '-l', '2', pdf, '-'],
                         capture_output=True, text=True)
    if out.returncode != 0:
        return None
    return re.sub(r'\s+', ' ', out.stdout).strip()


LOCALES = os.path.join('src', 'i18n', 'locales.json')


def find_locales(start):
    """Walk up from `start` looking for <dir>/src/i18n/locales.json."""
    cur = os.path.abspath(start)
    while True:
        cand = os.path.join(cur, LOCALES)
        if os.path.exists(cand):
            return cand
        parent = os.path.dirname(cur)
        if parent == cur:
            return None
        cur = parent


def main(argv):
    if len(argv) < 4:
        print(__doc__.strip().splitlines()[0])
        print('usage: check-edition-chrome.py <epub> <pdf> <locale>')
        return 2
    epub, pdf, loc = argv[1], argv[2], argv[3]
    here = os.path.dirname(os.path.abspath(__file__))
    cfg_path = find_locales(os.getcwd()) or find_locales(here)
    strings = {}
    if cfg_path:
        data = json.load(open(cfg_path, encoding='utf-8'))
        strings = data.get(loc) or {}
    problems, warnings = [], []

    if not cfg_path:
        print('WARN could not find src/i18n/locales.json; run from the repo root')
    if not strings.get('offlineTitle') or not strings.get('offlineNotice'):
        print(f'FAIL {loc}: src/i18n/locales.json has no offlineTitle/offlineNotice '
              'for this locale; the book will fall back to English')
        if cfg_path:
            return 2

    page, dc_title = epub_text(epub)
    if page is None:
        problems.append('EPUB has no EPUB/text/title_page.xhtml')
    else:
        print(f'{loc} EPUB notice: {page[:400]}')
    if dc_title and strings.get('offlineTitle') and \
            dc_title.strip() != strings['offlineTitle'].strip():
        problems.append(f'dc:title {dc_title!r} != offlineTitle {strings["offlineTitle"]!r}')

    ptext = pdf_text(pdf)
    if ptext is None:
        warnings.append('PDF half skipped: pdftotext unavailable or page 2 unreadable')
    elif not ptext:
        warnings.append('PDF page 2 is empty; the notice may start later in this locale')
    else:
        print(f'{loc} PDF p2: {ptext[:400]}')

    for label, text in (('EPUB', page), ('PDF p2', ptext)):
        if not text:
            continue
        for word in EN_MONTHS:
            if re.search(rf'\b{word}\b', text):
                problems.append(f'{label}: English month {word!r} in the generated date')
        for word in HARD:
            if re.search(rf'\b{re.escape(word)}\b', text):
                problems.append(f'{label}: English chrome {word!r}')
        for word in SOFT:
            if re.search(rf'\b{re.escape(word)}\b', text):
                warnings.append(f'{label}: English word {word!r} (check it is deliberate)')

    for w in warnings:
        print('WARN', w)
    for p in problems:
        print('FAIL', p)
    if problems:
        return 1
    print(f'OK - {loc} title/notice pages carry no English chrome')
    return 0


if __name__ == '__main__':
    sys.exit(main(sys.argv))
