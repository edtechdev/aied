#!/usr/bin/env python3
"""Check a built offline edition for links that point at the wrong place.

Two defects this catches, both invisible to the site build because the site
resolves the paths and the book does not:

  * a site link whose target is a page of this book -- the reader is sent to the
    website for a page sitting a few chapters away;
  * a relative link or fragment that resolves to nothing inside the book: a
    root-relative path (/aied/resources/x/) has no target in an EPUB, and a
    fragment written for the site's slugger (#für-studierende) does not match
    the id pandoc generates (fr-studierende).

Whether a page "is in the book" is authoritative only from the content tree,
which is why --locale supplies it: the slugs of that locale's concepts, FAQs and
resources. Without --locale no site link is reported as a leak. Guessing from
the edition itself does not work: pandoc nests parts above chapters, a resource
chapter can open with a section heading (a "RAG" section is not the RAG page),
and a curated edition links the pages it does not carry out to the site on
purpose.

Usage:
    check-edition-links.py .artifacts/offline/en/aied.epub --locale en [...]
    check-edition-links.py --pdf .artifacts/offline/en/aied.pdf --locale en

Exit status is 1 when either defect is present, so it can gate a release.
"""
import argparse
import collections
import glob
import os
import posixpath
import re
import sys
import zipfile

SITE_RE = re.compile(r'https?://(?:www\.)?edtechdev\.github\.io/aied/([^"\'\s)#]*)(?:#([^"\'\s)]*))?')
COLLECTIONS = ('concepts', 'faqs', 'resources')
WIKI = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))


def _docs(epub):
    with zipfile.ZipFile(epub) as z:
        docs = {n: z.read(n).decode('utf-8', 'replace')
                for n in z.namelist() if n.endswith(('.xhtml', '.html'))}
    ids = {n: set(re.findall(r' id="([^"]+)"', t)) for n, t in docs.items()}
    return docs, ids


def _chapter_titles(docs):
    out = {}
    for n, t in docs.items():
        m = re.search(r'<h[1-4][^>]*>(.*?)</h[1-4]>', t, re.S)
        out[n] = re.sub(r'<[^>]+>', '', m.group(1)).strip()[:60] if m else '(no heading)'
    return out


def _slugs(locale):
    slugs = set()
    for coll in COLLECTIONS:
        for p in glob.glob(os.path.join(WIKI, 'content', locale, coll, '*.md')):
            slugs.add(os.path.basename(p)[:-3])
    return slugs


def _target_slug(match):
    seg = [s for s in match.group(1).split('/') if s]
    if seg and seg[0] in COLLECTIONS:
        return seg[1] if len(seg) > 1 else ''
    if len(seg) > 2 and seg[1] in COLLECTIONS:
        return seg[2]
    return ''


def check_epub(path, slugs):
    docs, ids = _docs(path)
    titles = _chapter_titles(docs)
    leaks, broken = [], []
    for n, t in docs.items():
        for m in re.finditer(r'<a\b[^>]*href="([^"]+)"', t):
            href = m.group(1)
            site = SITE_RE.match(href)
            if site:
                slug = _target_slug(site)
                if slug and slug in slugs:
                    leaks.append((n, href, titles.get(n, '')))
                continue
            if href.startswith(('mailto:', 'tel:', 'http://', 'https://')):
                continue
            if href.startswith('#'):
                doc, anchor = n, href[1:]
            else:
                rel, _, anchor = href.partition('#')
                doc = posixpath.normpath(posixpath.join(posixpath.dirname(n), rel))
            if doc not in docs:
                broken.append((n, href, 'missing document'))
            elif anchor and anchor not in ids[doc]:
                broken.append((n, href, 'no such anchor'))
    return len(docs), leaks, broken


def check_pdf(path, slugs):
    try:
        import pikepdf
    except ImportError:
        print('  (pdf skipped: pikepdf is not installed)', file=sys.stderr)
        return 0, [], []
    leaks = []
    with pikepdf.open(path) as p:
        names = set()
        try:
            def walk(node):
                if '/Names' in node:
                    arr = node.Names
                    for i in range(0, len(arr), 2):
                        names.add(str(arr[i]))
                for kid in node.get('/Kids', []):
                    walk(kid)
            walk(p.Root.Names.Dests)
        except Exception:
            names = set()
        dangling = collections.Counter()
        pages = 0
        for page in p.pages:
            pages += 1
            annots = page.get('/Annots')
            if annots is None:
                continue
            for a in annots:
                act = a.get('/A')
                if act is not None and str(act.get('/S')) == '/URI':
                    uri = str(act.get('/URI'))
                    m = SITE_RE.match(uri)
                    if m:
                        slug = _target_slug(m)
                        here = (slug in slugs) if slugs else (slug in names or (m.group(2) or '') in names)
                        if slug and here:
                            leaks.append((uri, 'site URI to an in-book page'))
                dest = a.get('/Dest')
                if dest is not None and names and str(dest) not in names:
                    dangling[str(dest)] += 1
    broken = [(d, 'destination not defined', str(c)) for d, c in dangling.items()]
    return pages, leaks, broken


def main():
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument('files', nargs='+')
    ap.add_argument('--pdf', action='store_true', help='treat the arguments as PDFs')
    ap.add_argument('--locale', default=None, help='locale of the edition, e.g. en or de')
    args = ap.parse_args()
    slugs = _slugs(args.locale) if args.locale else set()
    bad = 0
    for f in args.files:
        if not os.path.exists(f):
            print(f'{f}: not found')
            bad = 1
            continue
        units, leaks, broken = check_pdf(f, slugs) if args.pdf else check_epub(f, slugs)
        print(f'{f}: {units} pages/documents, site links to in-book pages: {len(leaks)}, '
              f'broken internal targets: {len(broken)}')
        for row in leaks[:10]:
            print('   site link:', ' | '.join(row))
        for row in broken[:10]:
            print('   broken:', ' | '.join(row))
        if leaks or broken:
            bad = 1
    return bad


if __name__ == '__main__':
    sys.exit(main())
