#!/usr/bin/env python3
"""Check a built offline edition for links that point at the wrong place.

Two defects this catches, both invisible to the site build because the site
resolves the paths and the book does not:

  * a site link whose target is a chapter of this book -- the reader is sent to
    the website for a page sitting a few chapters away. Every page a translated
    edition holds is a chapter, so this applies to concepts, FAQs and resources.
  * a relative link or fragment that resolves to nothing inside the book: a
    root-relative path (/aied/resources/x/) has no target in an EPUB, and a
    fragment written for the site's slugger (#für-studierende) does not match
    the id pandoc generates (fr-studierende).

Usage:
    check-edition-links.py .artifacts/offline/en/aied.epub [...]
    check-edition-links.py --pdf .artifacts/offline/en/aied.pdf

Exit status is 1 when either defect is present, so it can gate a release.
"""
import argparse
import collections
import os
import posixpath
import re
import sys
import zipfile

SITE_HOSTS = ('edtechdev.github.io',)
SITE_RE = re.compile(r'https?://(?:www\.)?edtechdev\.github\.io/aied/([^"\'\s)]*)(?:#([^"\'\s)]*))?')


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


def check_epub(path):
    docs, ids = _docs(path)
    all_ids = set()
    for s in ids.values():
        all_ids |= s
    titles = _chapter_titles(docs)
    leaks, broken = [], []
    for n, t in docs.items():
        for m in re.finditer(r'<a\b[^>]*href="([^"]+)"', t):
            href = m.group(1)
            site = SITE_RE.match(href)
            if site:
                seg = [s for s in site.group(1).split('/') if s]
                if seg and seg[0] in ('concepts', 'faqs', 'resources'):
                    slug = seg[1] if len(seg) > 1 else ''
                    if slug and slug in all_ids:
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


def check_pdf(path):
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
                        seg = [s for s in m.group(1).split('/') if s]
                        # Only a leak if the book actually holds that page: a
                        # curated edition links the concepts it does not carry
                        # out to the site on purpose, and those are chapters of
                        # full editions only. Named destinations are the slugs.
                        slug = seg[1] if len(seg) > 1 else ''
                        frag = m.group(2) or ''
                        if (seg and seg[0] in ('concepts', 'faqs', 'resources')
                                and (slug in names or frag in names)):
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
    args = ap.parse_args()
    bad = 0
    for f in args.files:
        if not os.path.exists(f):
            print(f'{f}: not found')
            bad = 1
            continue
        units, leaks, broken = check_pdf(f) if args.pdf else check_epub(f)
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
