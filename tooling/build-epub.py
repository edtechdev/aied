#!/usr/bin/env python3
"""Build the offline edition (EPUB + PDF) of the AI Ed Wiki: home intro +
use-with-AI + all concepts (organized into chapters by the umbrella groups) +
FAQs + a resources chapter.

`--locale <code>` builds a translated edition from that locale's own collections
and built pages, writing aied.<code>.epub, aied.<code>.pdf and
aied-export.<code>.md. The default locale keeps the unprefixed names, the
English copy written in this file, and its existing notice. `--output-dir` and
`--work-dir` keep release binaries and intermediates out of public/ and dist/.

Metadata: title from site.config.json, the editor name from site.config.json
(never hardcoded here), CC0 public-domain dedication, and the generation date.
Wiki [[wikilinks]] that resolve to concepts/FAQs present in the EPUB become
internal anchors so navigation works inside the reader.
"""
import argparse
import os
import sys, re, glob, subprocess, datetime, json, sys, unicodedata, tempfile

WIKI = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def _parse_args():
    ap = argparse.ArgumentParser(
        description='Build the offline EPUB/PDF edition for one locale.')
    ap.add_argument('--locale', default=None,
                    help='locale code (default: the site default locale)')
    ap.add_argument('--output-dir', default=None,
                    help='directory for the final EPUB/PDF (default: public/)')
    ap.add_argument('--work-dir', default=None,
                    help='directory for export intermediates (default: dist/)')
    return ap.parse_args()


ARGS = _parse_args()
PUBLIC_DIR = os.path.abspath(ARGS.output_dir or os.path.join(WIKI, 'public'))
WORK_DIR = os.path.abspath(ARGS.work_dir or os.path.join(WIKI, 'dist'))
os.makedirs(PUBLIC_DIR, exist_ok=True)
os.makedirs(WORK_DIR, exist_ok=True)

sys.path.insert(0, os.path.join(WIKI, 'tooling', 'scripts'))
import content_paths  # noqa: E402
from wikilink_text import smart_title, WIKILINK_RE  # noqa: E402
from faq_handouts import BookHandouts  # noqa: E402
from book_feeds import separate_book_links  # noqa: E402
import pdf_parallel  # noqa: E402  (parallel chunked parse, see tooling/pdf_parallel.py)

# How many parallel chunks the pandoc parse is split into. 1 (or 0) keeps the
# original single-pass build; anything above 1 uses the chunked path. The
# measured win on the English export is 757 s -> ~30 s for the parse, which is
# what dominates both the EPUB and the PDF stage.
PARALLEL_CHUNKS = int(os.environ.get('AIED_PARALLEL_CHUNKS', '8'))

# Single source of truth for site-wide metadata — shared with the Astro site
# (src/config/siteConfig.ts) and the other tooling scripts.
with open(os.path.join(WIKI, 'site.config.json'), encoding='utf-8') as _cfg:
    SITE = json.load(_cfg)
NAME = SITE['name']
BASE = SITE['basePath']
SITE_URL = SITE['url']
REPO_URL = SITE['repoUrl']
ISSUES_URL = SITE['issuesUrl']
EDITOR_NAME = SITE['editor']['name']
EDITOR_URL = SITE['editor']['contactUrl']
LICENSE = SITE['license']

# The public-domain mark shown on each edition's Notice page and cover: the CC0
# "circled zero", rasterized from src/assets/cc-zero.svg (the Creative Commons
# press kit icon, itself dedicated to the public domain under CC0 1.0) by
# tooling/gen-pd-mark.mjs. It replaces the old raster badge, whose lettering was
# the English words "PUBLIC DOMAIN" in every locale — the words beside the mark
# are now translated (see _pd_mark_html). Path comes from site.config.json.
PD_MARK_PATH = os.path.join(WIKI, 'public', os.path.basename(LICENSE['mark']))

# Contributors and the AI-use policy also come from site.config.json, so the notice
# page cannot drift from the evidence the pages carry. AI systems are never
# contributors: see AI-USE.md for why (COPE/ICMJE authorship position).
CONTRIBUTORS = SITE.get('contributors', [])
HUMAN_CONTRIBUTORS = [c for c in CONTRIBUTORS
                      if c.get('kind') == 'human' and c.get('name')]
CONTRIBUTOR_NAME_LIST = ' and '.join(c['name'] for c in HUMAN_CONTRIBUTORS) or EDITOR_NAME
AI_DISCLOSURE = SITE.get('aiDisclosure', {})
# No model is named in the offline editions: the notice stays generic ("a large
# language model") so it never goes stale when the drafting model changes.
AI_POLICY = AI_DISCLOSURE.get('policy', 'AI-USE.md')
AI_HOW_MADE = (
    f'<p><strong>How this text was made:</strong> drafted with the help of a large '
    f'language model, then reviewed, corrected, and published by the editor. The '
    f'full AI-use disclosure is in <code>{AI_POLICY}</code> in the source repository.</p>'
)
ORIGIN = SITE_URL[: -len(BASE)] if SITE_URL.endswith(BASE) else SITE_URL

# --- locale -----------------------------------------------------------------
# The default locale keeps the unprefixed artifact names (public/aied.epub,
# public/aied.pdf, dist/aied-export.md); every other locale carries its code as
# an infix, mirroring the route model and the llms files (llms.es.txt). The
# chapter copy, the collection content and the front-matter note all follow the
# requested locale.
LOCALE = ARGS.locale or content_paths.DEFAULT_DIR
IS_DEFAULT = LOCALE == content_paths.DEFAULT_DIR
if LOCALE not in content_paths.LOCALES:
    raise SystemExit(f'build-epub: unknown locale {LOCALE!r}; configured locales: '
                     f'{", ".join(content_paths.LOCALES)}')
SUFFIX = '' if IS_DEFAULT else f'.{LOCALE}'
# The parallel PDF stages write chunk files named body-chunkN.md / pdf-chunkN.md
# into their tmpdir. Two editions building at once against the same work dir
# would overwrite each other's chunks, so each locale gets its own scratch dir.
BUILD_TMP = os.path.join(WORK_DIR, f'.build{SUFFIX}')

# The locale's own metadata: the label that identifies the language in the book
# title, and the machine-translation note the front matter must carry. The label
# is set in site.config.json; the translated prose (the note, the offline title,
# the resource labels and the taxonomy headings) is in src/i18n/locales.json, read
# through content_paths.locale_strings so the two halves stay together.
LOCALE_ENTRY = {**next((e for e in ((SITE.get('i18n') or {}).get('locales') or [])
                        if e.get('code') == LOCALE), {}),
                **content_paths.locale_strings(LOCALE)}
LOCALE_LABEL = LOCALE_ENTRY.get('label') or LOCALE
OFFLINE_NOTE = LOCALE_ENTRY.get('offlineDescription') or ''
# The book's own title in the locale (the site's localized site name); it is the
# EPUB/PDF metadata title and the Notice page's lead line. The default edition
# keeps the site name and its existing chrome.
OFFLINE_TITLE = LOCALE_ENTRY.get('offlineTitle') or ''
BOOK_TITLE = (OFFLINE_TITLE if (not IS_DEFAULT and OFFLINE_TITLE)
              else (NAME if IS_DEFAULT else f'{NAME} ({LOCALE_LABEL})'))
BOOK_LANG = LOCALE
# Right-to-left locales. Both offline editions have to carry the direction
# explicitly: without it an Arabic or Hebrew book pages left-to-right (the spine
# runs as if it were English) and every paragraph hugs the wrong margin, with
# leading punctuation landing at the wrong end of the line.
RTL_LOCALES = {'ar', 'he', 'ur', 'fa', 'yi', 'dv', 'ps', 'sd'}
IS_RTL = LOCALE in RTL_LOCALES
# Which regional Noto CJK face carries this locale's glyph shapes. Traditional
# Chinese is not Simplified with different characters: the same code point draws
# a different glyph, so a zh-hant book set in the SC face reads as mainland
# typography. The .ttc face indices follow the same order as the codes below.
CJK_FACE_CODE = {'zh': 'SC', 'zh-hant': 'TC', 'ja': 'JP', 'ko': 'KR'}.get(LOCALE, 'SC')
CJK_FACE_INDEX = {'zh': 2, 'zh-hant': 3, 'ja': 0, 'ko': 1}.get(LOCALE, 0)
# The Notice page's own <style>. A translated edition names a fallback so its
# script does not resolve per-platform: a CJK stack for the CJK locales, and a
# Hebrew/Arabic stack for the right-to-left ones, whose scripts the CJK faces do
# not carry at all. The default edition keeps Georgia alone, so its bytes never
# move.
if IS_RTL:
    NOTICE_FONT = ("Georgia, 'Noto Naskh Arabic', 'Noto Serif Hebrew', 'FreeSans', "
                   "'Arial Hebrew', serif")
elif not IS_DEFAULT:
    NOTICE_FONT = (f"Georgia, 'Noto Serif CJK {CJK_FACE_CODE}', "
                   f"'Noto Sans CJK {CJK_FACE_CODE}', serif")
else:
    NOTICE_FONT = "Georgia, serif"

# The site's name as the locale writes it (the book's own title when the locale
# has one), so the notice prose reads in the locale throughout rather than
# dropping the English site name into a translated sentence.
LOCALE_SITE_NAME = OFFLINE_TITLE or NAME

# The locale's own chrome strings (notice page prose, nav landmarks, TOC title).
# One entry per string, all in site.config.json, so the book cannot drift from
# the site. A locale with no entry keeps the English literal written below.
NOTICE = LOCALE_ENTRY.get('offlineNotice') or {}


def _nt(key, default):
    """One localized notice/chrome string, falling back to English."""
    return NOTICE.get(key) or default


# Resource-chapter metadata labels (the same block the resource page renders).
RES_LABELS = LOCALE_ENTRY.get('offlineResourceLabels') or {}


def _rl(key, default):
    return RES_LABELS.get(key) or default


OPEN_IT_LABEL = _rl('open', 'Open it')
MADE_BY_LABEL = _rl('madeBy', 'Made by')
SOURCE_CODE_LABEL = _rl('sourceCode', 'Source code')
TYPE_LABEL = _rl('type', 'Type')
ACCESS_LABEL = _rl('access', 'Access')
LICENSE_LABEL = _rl('license', 'License')
LINK_CHECKED_LABEL = _rl('linkChecked', 'Link checked')

# The book's umbrella chapter headings are the site's taxonomy headings, keyed by
# the exact English heading. The SAME map the sidebar uses localizes them, so the
# book and the site cannot drift; a locale with no entry keeps the English
# heading. The heading keeps an explicit anchor derived from the English text so
# any link to the chapter survives translation.
TAXONOMY_HEADINGS = LOCALE_ENTRY.get('taxonomyHeadings') or {}


def chapter_heading(heading):
    """The locale's umbrella chapter heading (English when untranslated), with
    an explicit anchor so links to the chapter survive the translation."""
    translated = TAXONOMY_HEADINGS.get(heading) or heading
    if translated == heading:
        return heading
    anchor = re.sub(r'[^a-z0-9]+', '-', heading.lower()).strip('-')
    return f'{translated} {{#{anchor}}}'
# The note is the locale's own; the default edition's notice text stays as it is.
OFFLINE_NOTE_HTML = (f'\n    <p><em>{OFFLINE_NOTE}</em></p>'
                     if OFFLINE_NOTE and not IS_DEFAULT else '')


def _pd_mark_html(indent, b64, label, size=28):
    """The public-domain mark and the name of what it means, on one line.

    The image is the CC0 circled zero; `label` is the locale's own wording for
    "public domain". The image carries no alt text of its own (empty alt,
    aria-hidden): the visible label IS the accessible name, and unlike the old
    badge's fixed English lettering it is translated.

    The width/height attributes are only a fallback: WeasyPrint ignores them on
    an <img> and draws the 256px raster at its intrinsic size, which made the
    mark fill the PDF's notice page. The size is therefore set in CSS, in em so
    it tracks the surrounding text — see `.pd-mark img` in tooling/pdf-style.css
    and in the EPUB Notice page's own <style> block.
    """
    return (f'{indent}<p class="pd-mark">'
            f'<img src="data:image/png;base64,{b64}" alt="" aria-hidden="true"'
            f' width="{size}" height="{size}" /> <span>{label}</span></p>')


def localized_notice_body(indent, pd_b64):
    """The Notice page's prose, assembled from the locale's own strings
    (site.config.json). Only a translated edition calls this: the default
    edition keeps its English literals inline, so its bytes never change."""
    open_p, close_p = f'{indent}<p>', '</p>'
    note_html = OFFLINE_NOTE_HTML.replace('\n    ', '\n' + indent)
    rows = [
        f'{open_p}<strong>{BOOK_TITLE}</strong>{close_p}',
        open_p + _nt('editedBy', 'Edited by {editors}.').format(
            editors=CONTRIBUTOR_NAME_LIST) + close_p + note_html,
        open_p + _nt('produced', 'This ebook was produced by an AI agent.').format(
            license=LICENSE['name']) + close_p,
        f'{open_p}<strong>{_nt("generated", "Generated")}:</strong> {GENERATED_DATE}{close_p}',
        _pd_mark_html(indent, pd_b64, _nt('publicDomain', 'Public Domain')),
        f'{open_p}<strong>&#9888;&#65039; {_nt("disclaimerLabel", "Aviso")}:</strong> '
        + _nt('disclaimerText', 'AI-generated output may contain inaccuracies or errors.')
        + close_p,
        open_p + f'<strong>{_nt("howMadeLabel", "How this text was made")}:</strong> '
        + _nt('howMadeText', 'the pages were drafted with the help of a large language model, then reviewed, corrected and published by the editor; the full AI-use disclosure is in {policy}.')
        .format(policy=AI_POLICY)
        + close_p,
        open_p + _nt('contains', 'This document contains the concept and FAQ pages.')
        .format(name=LOCALE_SITE_NAME, url=SITE_URL) + close_p,
        open_p + _nt('sourceCode', 'The source code is available in the GitHub repository.')
        .format(repo=REPO_URL) + close_p,
        open_p + _nt('foundIssue', 'Found an issue? Please report it on GitHub.')
        .format(issues=ISSUES_URL, editorUrl=EDITOR_URL, editor=EDITOR_NAME) + close_p,
        open_p + '<em>' + _nt('latestEdition', 'The latest edition is available online at {url}/.')
        .format(name=LOCALE_SITE_NAME, url=SITE_URL) + f'</em>{close_p}',
    ]
    return '\n'.join(rows)


def _ui_label(key, default):
    """One chrome label from src/i18n/ui.<locale>.ts.

    The default locale keeps the English literal written in this file; a
    translated edition reads the label the site itself renders, so the book and
    the site cannot disagree."""
    if IS_DEFAULT:
        return default
    try:
        with open(os.path.join(WIKI, 'src', 'i18n', f'ui.{LOCALE}.ts'),
                  encoding='utf-8') as fh:
            txt = fh.read()
    except FileNotFoundError:
        return default
    m = re.search(r"^\s*" + re.escape(key) + r":\s*'((?:[^'\\]|\\.)*)'", txt, re.M)
    return m.group(1).replace("\\'", "'") if m else default


CONNECTED_FAQS_LABEL = _ui_label('connected_faqs', 'Connected FAQs')
CONNECTED_RESOURCES_LABEL = _ui_label('connected_resources', 'Connected Resources')


def _connected_heading(kind):
    """Localized Connected Concepts/Articles heading from src/i18n/sectionHeadings.ts.

    These lists moved from body sections to frontmatter facets (2026-11-19); the book
    renders them from the facet and must use the same heading the site renders."""
    default = 'Connected Concepts' if kind == 'connectedConcepts' else 'Connected Articles'
    if IS_DEFAULT:
        return default
    try:
        with open(os.path.join(WIKI, 'src', 'i18n', 'sectionHeadings.ts'),
                  encoding='utf-8') as fh:
            txt = fh.read()
    except FileNotFoundError:
        return default
    m = re.search(rf"\b{re.escape(LOCALE)}:\s*{{[^}}]*{kind}:\s*'((?:[^'\\]|\\.)*)'", txt)
    return m.group(1).replace("\\'", "'") if m else default


CONNECTED_CONCEPTS_LABEL = _connected_heading('connectedConcepts')
CONNECTED_ARTICLES_LABEL = _connected_heading('connectedArticles')

CONCEPTS_DIR = str(content_paths.collection('concepts', LOCALE))
FAQS_DIR = str(content_paths.collection('faqs', LOCALE))
RESOURCES_DIR = str(content_paths.collection('resources', LOCALE))
resource_slugs = {r[:-3] for r in os.listdir(RESOURCES_DIR) if r.endswith('.md')}
INDEX_TS = os.path.join(WIKI, 'src', 'data', 'conceptIndex.ts')

OUT = os.path.join(PUBLIC_DIR, f'aied{SUFFIX}.epub')

# --- load slug sets + redirects ---
concept_slugs = {c[:-3] for c in os.listdir(CONCEPTS_DIR) if c.endswith('.md')}
faq_slugs = {f[:-3] for f in os.listdir(FAQS_DIR) if f.endswith('.md')}
# Articles are the one collection that is not translated: a translated edition
# still links its article wikilinks to the English article pages, which are the
# only ones that exist. A locale that does translate them is picked up here.
_ARTICLES_DIR = content_paths.collection('articles', LOCALE)
if not _ARTICLES_DIR.is_dir():
    _ARTICLES_DIR = content_paths.collection('articles')
article_slugs = {a[:-3] for a in os.listdir(_ARTICLES_DIR) if a.endswith('.md')}

# FAQ slug -> title: PAGE_TITLES (added below, once page_title is defined) covers
# concepts, FAQs and articles alike — see the Connected FAQs section built in
# process_md() and the bare-wikilink labels in convert_links().

# redirects (mirror src/data/conceptRedirects.ts)
REDIRECTS = {
    'gamification':'game-based-learning','over-reliance':'cognitive-offloading','feedback-loop':'feedback',
    'ai-tutoring':'intelligent-tutoring','confidence-aware-ai-assessment':'automated-assessment',
    'automated-grading':'automated-assessment','cognitive-load-theory':'cognitive-offloading',
    'dual-process-theory':'critical-thinking','engagement-metrics':'student-engagement',
    'programming-education':'cs-education','block-programming':'cs-education',
    'zone-of-proximal-development':'sociocultural-learning','social-robots':'educational-robotics',
    'human-robot-interaction':'educational-robotics','mooc':'online-teaching-and-learning',
    'blended-learning':'online-teaching-and-learning','plagiarism-detection':'ai-detection',
    'student-misconceptions-ai':'misconceptions','accessible-learning':'inclusive-learning',
}

def resolve(slug):
    return REDIRECTS.get(slug, slug)

def strip_frontmatter(txt):
    if txt.startswith('---'):
        parts = txt.split('\n---\n', 1)
        if len(parts) > 1:
            return parts[1]
    return txt

# Markdown drives both formats. Resolve outgoing links even to a later FAQ.
handouts = BookHandouts(LOCALE, NAME, SITE_URL.rstrip('/') +
                        ('' if IS_DEFAULT else '/' + LOCALE) + '/faqs')
for _slug in sorted(faq_slugs):
    with open(os.path.join(FAQS_DIR, _slug + '.md'), encoding='utf-8') as _source:
        handouts.register(_slug, strip_frontmatter(_source.read()))


def page_title(txt, slug):
    m = re.search(r'^title:\s*["\']?(.*?)["\']?\s*$', txt, re.M)
    return m.group(1).strip() if m else smart_title(slug.replace('-',' '))

# slug -> the page's own title, for every page this edition can link to.
# A wikilink written as a bare `[[slug]]` carries no label: the site shows the
# TARGET page's own title there ("Well-Being", or the locale's translation), so
# the book has to as well — a de-slugified guess prints "Well Being", and in a
# translated edition it prints the guess in ENGLISH ("Learners", "Critical
# Thinking") in the middle of a Spanish list. Mirrors `allTitles` in
# src/pages/concepts/[slug].astro. Articles are the one untranslated collection,
# so their titles stay English in every edition — as they do on the site.
PAGE_TITLES = {}
for _dir in (CONCEPTS_DIR, FAQS_DIR, _ARTICLES_DIR):
    for _name in sorted(os.listdir(_dir)):
        if _name.endswith('.md'):
            _p = os.path.join(_dir, _name)
            PAGE_TITLES[_name[:-3]] = page_title(
                open(_p, encoding='utf-8').read(), _name[:-3])

def shift_headings(txt, add):
    out = []
    for line in txt.split('\n'):
        m = re.match(r'^(#{1,6})\s+(.*)$', line)
        if m:
            lvl = min(int(len(m.group(1))) + add, 6)
            out.append('#'*lvl + ' ' + m.group(2))
        else:
            out.append(line)
    return '\n'.join(out)

def separate_headings(txt):
    """Put a blank line before every ATX heading.

    Most concept pages write `## Connected Articles` directly after the last
    bullet of `## Connected Concepts`, with no blank line between them. That is
    valid CommonMark (a heading may interrupt a paragraph and the site renders it
    correctly), but PANDOC does not let a heading interrupt a paragraph or a list
    item: it swallows the heading as literal text at the end of the previous
    bullet. The reader then sees the two Connected lists run together under one
    heading, with the shredded `#### Connected Articles` glued onto the last item.
    Normalize here rather than editing ~110 source pages whose rendering is
    already right."""
    out, fenced = [], False
    for line in txt.split('\n'):
        if re.match(r'^\s*(```|~~~)', line):
            fenced = not fenced
            out.append(line)
            continue
        if not fenced and re.match(r'^#{1,6}\s+\S', line) and out and out[-1].strip():
            out.append('')
        out.append(line)
    return '\n'.join(out)

def convert_links(txt):
    """Turn ^[[target|label]] / [[target]] / [[target]] into internal epub
    anchors when the target is a concept or FAQ present in this EPUB; into a
    link to the live site for article pages (not included in this EPUB);
    otherwise plain text. The leading '^' on a wikilink is a footnote-style
    citation marker in the source — we strip it so pandoc renders a normal
    hyperlink rather than a footnote."""
    def repl(m):
        target, label = m.group(1), m.group(2)
        raw = target.replace('.md','').strip()
        canon = resolve(raw)
        disp = label.strip() if label else (
            PAGE_TITLES[canon] if canon in PAGE_TITLES else smart_title(canon.replace('-',' ')))
        if canon in concept_slugs or canon in faq_slugs:
            return f'[{disp}](#{canon})'
        if canon in article_slugs:
            # Article pages aren't in this EPUB — link out to the live wiki so
            # the reader can open the article page in a browser.
            url = f'{SITE_URL}/articles/{canon}/'
            return f'[{disp}]({url})'
        return disp  # unknown -> plain text
    # Shared pattern (a label may contain brackets of its own); the optional
    # leading ^ is a footnote-style citation marker and must be swallowed.
    epub_wikilink = re.compile(r'\^?' + WIKILINK_RE.pattern)
    return epub_wikilink.sub(repl, txt)

def _site_link(href, label):
    """One link from a site page -> an EPUB internal anchor when the target is in
    this book, else a link to the live site.

    The default edition carries every concept, so every concept URL is an
    internal anchor; a translated edition only anchors the concepts it actually
    holds, and links the rest out to the live site. The FAQ and use-with-AI
    chapters keep their anchors in every edition, so links to them survive the
    translated heading."""
    # An absolute link to this same site is the same link: normalize it, so a
    # page that writes https://edtechdev.github.io/aied/faqs/x/ instead of the
    # site-relative path still lands inside the book.
    site_href = re.sub(r'^https?://(?:www\.)?edtechdev\.github\.io(?=/aied/)', '', href)
    if site_href != href:
        return _site_link(site_href, label)
    for prefix in ('/aied/concepts/', f'/aied/{LOCALE}/concepts/'):
        if href.startswith(prefix):
            slug = href[len(prefix):].rstrip('/').split('/')[0]
            if slug and (IS_DEFAULT or slug in concept_slugs):
                return f'[{label}](#{slug})'
            return f'[{label}]({ORIGIN}{href})'
    if href.rstrip('/') in ('/aied/faq', f'/aied/{LOCALE}/faq'):
        return f'[{label}](#frequently-asked-questions)'
    if href.rstrip('/') in ('/aied/faqs', f'/aied/{LOCALE}/faqs'):
        return f'[{label}](#frequently-asked-questions)'
    # FAQ pages are chapters of the book: each FAQ chapter's H1 carries its slug
    # as the id. The home page's "Start here" block and its "questions that are
    # already answered" list link these by URL, so without this rule the reader
    # is sent to the website for a page sitting a few chapters away. A fragment
    # (#if-you-are-a-student) is a heading id inside that same chapter and is
    # kept as written -- pandoc derives it from the translated heading the same
    # way the site does.
    for prefix in ('/aied/faqs/', f'/aied/{LOCALE}/faqs/'):
        if href.startswith(prefix):
            rest = href[len(prefix):]
            slug, _, frag = rest.partition('#')
            slug = slug.strip('/')
            if slug and slug in faq_slugs:
                # A fragment names a heading id derived from that heading's own
                # text, so in a translated edition the English fragment
                # (#if-you-are-a-student) matches nothing. Land on the chapter
                # rather than on a dead anchor.
                anchor = handouts.target(slug, frag) or (frag if (IS_DEFAULT and frag) else slug)
                return f'[{label}](#{anchor})'
            return f'[{label}]({ORIGIN}{href})'
    if href.rstrip('/') in ('/aied/ai', f'/aied/{LOCALE}/ai'):
        return f'[{label}](#use-this-knowledge-base-with-your-own-ai-assistant)'
    if href.startswith('http'):
        return f'[{label}]({href})'
    return f'[{label}]({ORIGIN}{href})'


def rewrite_root_relative_links(txt):
    """Turn root-relative markdown links into book anchors or absolute URLs.

    Content pages write some links as `/resources/x/` or `/aied/resources/x/`.
    Those are markdown links, so no HTML handler sees them and pandoc copies the
    path into the book verbatim: inside an EPUB `/aied/resources/x/` has no
    target at all (the reader shows a dead link), and the PDF's link goes
    nowhere. Resources, concepts and FAQs are chapters here, so an in-book
    target becomes its anchor; anything else becomes the live site's absolute
    URL, which is what the rest of the book does with article pages."""
    def repl(m):
        label, href = m.group(1), m.group(2)
        if href.startswith('//'):
            return m.group(0)
        # An absolute link to this same site is the same link: normalize the
        # host away, so a page that writes the full URL still lands in the book.
        href = re.sub(r'^https?://(?:www\.)?edtechdev\.github\.io(?=/aied/)', '', href)
        if not href.startswith('/'):
            return m.group(0)
        path, _, frag = href.partition('#')
        seg = [s for s in path.split('/') if s]
        if seg and seg[0] == 'aied':
            seg = seg[1:]
        if not seg:
            return m.group(0)
        coll = seg[0]
        slug = seg[1] if len(seg) > 1 else ''
        book = {'concepts': concept_slugs, 'faqs': faq_slugs, 'resources': resource_slugs}.get(coll)
        if slug and book is not None and (slug in book or (coll == 'concepts' and IS_DEFAULT)):
            target = handouts.target(slug, frag) if coll == 'faqs' else None
            anchor = target or (frag if (frag and IS_DEFAULT) else slug)
            return f'[{label}](#{anchor})'
        return f'[{label}]({ORIGIN}{BASE}/{"/".join(seg)}/)'
    return re.sub(r'\[([^\]]*)\]\((/[^)\s]+)\)', repl, txt)


def _fold_anchor(text):
    """A heading's text folded the way pandoc builds an id: accents dropped,
    lowercased, spaces to hyphens, punctuation removed."""
    t = unicodedata.normalize('NFKD', text)
    t = ''.join(c for c in t if not unicodedata.combining(c)).lower()
    t = re.sub(r'[^\w\s.-]', '', t)
    return re.sub(r'\s+', '-', t.strip())


def anchor_self_fragments(txt):
    """Keep a page's own `[label](#heading)` links working in the book.

    The site slugs a heading with its full text, so a German page links
    #für-studierende; pandoc folds the heading to ASCII and emits
    fr-studierende, so the link is dead in the EPUB and the PDF. Give each
    targeted heading an explicit ASCII id and point the link at it -- explicit
    ids are language-independent, and the reader still lands on the section."""
    frags = {m.group(1) for m in re.finditer(r'\]\(#([^)\s]+)\)', txt)}
    if not frags:
        return txt
    folded_frags = {_fold_anchor(f): f for f in frags}
    seen = {}
    out, fenced = [], False
    heading_re = re.compile(r'^(#{1,6})\s+(.*?)\s*$')
    for line in txt.split('\n'):
        if re.match(r'^\s*(```|~~~)', line):
            fenced = not fenced
            out.append(line)
            continue
        m = None if fenced else heading_re.match(line)
        if m:
            text = re.sub(r'\s*\{#[^}]*\}\s*$', '', m.group(2))
            folded = _fold_anchor(re.sub(r'[*_`]', '', text))
            if folded and folded in folded_frags:
                seen[folded] = seen.get(folded, 0) + 1
                slug = folded if seen[folded] == 1 else f'{folded}-{seen[folded] - 1}'
                line = f'{m.group(1)} {text} {{#{slug}}}'
        out.append(line)
    txt = '\n'.join(out)

    def repl(m):
        frag = m.group(1)
        folded = _fold_anchor(frag)
        return f'](#{folded})' if folded in seen else m.group(0)
    return re.sub(r'\]\(#([^)\s]+)\)', repl, txt)


def process_md(path, slug, hlevel):
    raw = open(path, encoding='utf-8').read()
    title = page_title(raw, slug)
    body = strip_frontmatter(raw)
    if os.path.dirname(os.path.abspath(path)) == os.path.abspath(FAQS_DIR):
        body = handouts.prepare(slug, title, raw.split('\n---\n', 1)[0], body)
    body = convert_links(body)
    body = separate_headings(body)

    # Append a Connected FAQs section (from frontmatter connected_faqs) so the
    # EPUB concept/article pages link out to the FAQ chapter, like the site does.
    fm = raw.split('\n---\n', 1)[0]
    cfm = re.search(r'^connected_faqs:\s*\[(.*?)\]', fm, re.M)
    connected = []
    if cfm:
        for t in cfm.group(1).split(','):
            t = t.strip()
            if t and t in faq_slugs:
                connected.append(t)
    if connected:
        lines = ['\n## ' + CONNECTED_FAQS_LABEL + '\n']
        for t in connected:
            lines.append(f'- [{PAGE_TITLES.get(t, smart_title(t.replace("-", " ")))}](#{t})')
        body = body.rstrip('\n') + '\n' + '\n'.join(lines) + '\n'

    # Connected Concepts / Articles (frontmatter facets, 2026-11-19 migration from body
    # sections). Concepts anchor to their chapter when the edition holds them; articles
    # are not EPUB chapters, so they link out to the live site.
    ccm = re.search(r'^connected_concepts:\s*\[(.*?)\]', fm, re.M)
    cconcepts = [t.strip() for t in ccm.group(1).split(',') if t.strip()] if ccm else []
    if cconcepts:
        lines = ['\n## ' + CONNECTED_CONCEPTS_LABEL + '\n']
        for t in cconcepts:
            label = PAGE_TITLES.get(t, smart_title(t.replace('-', ' ')))
            if IS_DEFAULT or t in concept_slugs:
                lines.append(f'- [{label}](#{t})')
            else:
                lines.append(f'- [{label}]({ORIGIN}/aied/concepts/{t}/)')
        body = body.rstrip('\n') + '\n' + '\n'.join(lines) + '\n'
    cam = re.search(r'^connected_articles:\s*\[(.*?)\]', fm, re.M)
    carticles = [t.strip() for t in cam.group(1).split(',') if t.strip()] if cam else []
    if carticles:
        lines = ['\n## ' + CONNECTED_ARTICLES_LABEL + '\n']
        for t in carticles:
            label = PAGE_TITLES.get(t, smart_title(t.replace('-', ' ')))
            lines.append(f'- [{label}]({ORIGIN}/aied/articles/{t}/)')
        body = body.rstrip('\n') + '\n' + '\n'.join(lines) + '\n'

    # Some concept pages contain stray empty heading lines (just '#' with no
    # text). pandoc turns these into phantom 'section' headings that break the
    # TOC nesting — drop them for the EPUB.
    body = '\n'.join(l for l in body.split('\n') if not re.match(r'^#{1,6}\s*$', l))
    # Many FAQ (and some concept) bodies open with an H1 that repeats the page
    # title. Drop it — we emit the title heading ourselves — otherwise the
    # shifted duplicate heading splits the page into two EPUB chapters and
    # duplicates it in the TOC. (Bodies may start with a blank line before the H1.)
    lines = body.split('\n')
    skipped_note = False
    for idx, ln in enumerate(lines):
        m = re.match(r'^#\s+(.*)$', ln)
        if m is not None:
            h1 = m.group(1).strip()
            if h1.lower() == title.lower() or title.lower() in h1.lower():
                del lines[idx]
            break
        if not ln.strip():
            continue  # blank line before the H1: keep looking
        # A TRANSLATED body opens with the machine-translation note, an
        # emphasis-only line, before its title H1. Skip that one line and keep
        # looking, or the H1 survives, is shifted to a chapter heading, and the
        # page is listed twice in the EPUB/PDF table of contents. Verified
        # 2026-10-02: every Spanish FAQ was duplicated in the ES nav.
        if not skipped_note and re.match(r'^\*[^*].*\*$', ln.strip()):
            skipped_note = True
            continue
        break  # first real content line is not an H1
    body = shift_headings('\n'.join(lines), hlevel - 1)
    # Markdown links that carry a site path rather than an anchor, and a page's
    # own fragment links, both need the book's id rules applied to them.
    body = rewrite_root_relative_links(body)
    body = anchor_self_fragments(body)
    return title, body

# --- parse conceptIndex.ts for umbrella groups (order preserved) ---
ts = open(INDEX_TS, encoding='utf-8').read()
# Split into section blocks: heading + groups
# Each section: heading: 'X', ... groups: [ {label:'Y', items:[...]}, ... ]
sections = []
# find each `{` block starting with heading:
for m in re.finditer(r"heading:\s*'(.*?)'.*?groups:\s*\[(.*?)\]\s*,\s*\}", ts, re.S):
    heading = m.group(1)
    groups_block = m.group(2)
    groups = []
    for g in re.finditer(r"\{\s*label:\s*'(.*?)'.*?items:\s*\[(.*?)\]\s*\}", groups_block, re.S):
        label = g.group(1)
        items = re.findall(r"'([^']+)'", g.group(2))
        groups.append((label, items))
    sections.append((heading, groups))

# --- assemble markdown ---
parts = []

# Home intro (the front matter / title + copyright info now live in the
# dedicated Copyright page handled in build_epub() post-processing)
today = datetime.date.today().strftime('%B %d, %Y')
# The generation date shown on the notice page. Kept in its own constant because
# build_epub() binds a local `today` as a date object and a local `date_str` for the
# pandoc metadata, so reusing those names here would silently change the format.
GENERATED_DATE = datetime.date.today().strftime('%B %d, %Y')
# A translated edition carries the date in its own language. Only the locales
# that name their months here are reformatted; every other locale keeps the
# English strftime output exactly as before.
_LOCALIZED_MONTHS = {
    'es': ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio',
           'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'],
    'fr': ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet',
           'août', 'septembre', 'octobre', 'novembre', 'décembre'],
    'zh': ['1月', '2月', '3月', '4月', '5月', '6月', '7月',
           '8月', '9月', '10月', '11月', '12月'],
    'zh-hant': ['1月', '2月', '3月', '4月', '5月', '6月', '7月',
                '8月', '9月', '10月', '11月', '12月'],
    # Malay and Tagalog write the month in their own language; the order differs,
    # so each gets its own template below rather than the Spanish one.
    'ms': ['Januari', 'Februari', 'Mac', 'April', 'Mei', 'Jun', 'Julai',
           'Ogos', 'September', 'Oktober', 'November', 'Disember'],
    'tl': ['Enero', 'Pebrero', 'Marso', 'Abril', 'Mayo', 'Hunyo', 'Hulyo',
           'Agosto', 'Setyembre', 'Oktubre', 'Nobyembre', 'Disyembre'],
}
if LOCALE in _LOCALIZED_MONTHS:
    _d = datetime.date.today()
    if LOCALE in ('zh', 'zh-hant'):
        # Chinese writes the year first: 2026年10月9日, not 10月9日, 2026.
        GENERATED_DATE = f'{_d.year}年{_d.month}月{_d.day}日'
    elif LOCALE == 'fr':
        # French: 19 décembre 2026.
        GENERATED_DATE = f'{_d.day} {_LOCALIZED_MONTHS[LOCALE][_d.month - 1]} {_d.year}'
    elif LOCALE == 'ms':
        # Malay: 14 Disember 2026.
        GENERATED_DATE = f'{_d.day} {_LOCALIZED_MONTHS[LOCALE][_d.month - 1]} {_d.year}'
    elif LOCALE == 'tl':
        # Tagalog follows the English order with its own month: Disyembre 14, 2026.
        GENERATED_DATE = f'{_LOCALIZED_MONTHS[LOCALE][_d.month - 1]} {_d.day}, {_d.year}'
    else:
        GENERATED_DATE = f'{_d.day} de {_LOCALIZED_MONTHS[LOCALE][_d.month - 1]} de {_d.year}'
# --- assemble markdown ---
parts = []

import html as _html

def _strip_element(html_text, class_fragment):
    """Remove every element whose class contains class_fragment, with its content.

    Non-greedy regexes stop at the first closing tag, which leaves orphaned markup
    behind for nested widgets (the concept map nests several levels). Count nesting
    of the same tag name instead."""
    out, pos = [], 0
    open_re = re.compile(r'<([a-z][a-z0-9]*)\b[^>]*class="[^"]*' + re.escape(class_fragment) + r'[^"]*"[^>]*>',
                         re.I)
    while True:
        m = open_re.search(html_text, pos)
        if not m:
            out.append(html_text[pos:])
            break
        tag = m.group(1)
        out.append(html_text[pos:m.start()])
        depth, i = 1, m.end()
        step = re.compile(rf'<(/?){tag}\b[^>]*?(/?)>', re.I)
        while depth and i < len(html_text):
            n = step.search(html_text, i)
            if not n:
                i = len(html_text)
                break
            if n.group(1) == '/':
                depth -= 1
            elif not n.group(2):
                depth += 1
            i = n.end()
        pos = i
    return ''.join(out)


def _built_page_html(astro_path, locale=None):
    """Map a page under src/pages to its built file under dist/ (or None).

    Used when a page's chapter copy cannot be read from the .astro source, e.g.
    index.astro now renders <HomePage locale="en" /> and the text lives in the
    i18n modules. The built page is the same copy with those expressions already
    resolved. A non-default locale reads that locale's own build under
    dist/<locale>/, where the translated copy is resolved."""
    rel = os.path.relpath(astro_path, os.path.join(WIKI, 'src', 'pages'))
    stem = rel[:-len('.astro')] if rel.endswith('.astro') else rel
    root = WORK_DIR
    if locale and locale != content_paths.DEFAULT_DIR:
        root = os.path.join(root, locale)
    candidates = [
        os.path.join(root, stem + '.html'),
        os.path.join(root, stem, 'index.html'),
    ]
    for c in candidates:
        if os.path.exists(c):
            return c
    return None

def astro_body_markdown(astro_path, chapter_h1, locale=None, anchor=None):
    """Extract the body content of a .astro page (between <BaseLayout> and
    </BaseLayout>) and convert its simple HTML to markdown, so the EPUB always
    reflects the current site pages instead of a hardcoded copy.
    Concept/FAQ/wiki links become internal EPUB anchors; external links stay.

    For a translated edition (`locale` other than the default) the chapter copy
    comes from that locale's built page under dist/<locale>/, where the i18n
    expressions are resolved, never from the English page source. `anchor`
    attaches an explicit id to the chapter heading, so internal links keep
    working once the heading itself is translated."""
    src = open(astro_path, encoding='utf-8').read()
    m = re.search(r'<BaseLayout\b[^>]*>(.*?)</BaseLayout>', src, re.S)
    body = m.group(1) if m else None
    if locale and locale != content_paths.DEFAULT_DIR:
        # A translated edition never reads the English page source: its copy is
        # that locale's built page.
        body = None
    if body is None:
        # The page may delegate its markup to a component (index.astro renders
        # <HomePage locale="en" />), in which case there is no literal body to
        # read here and the chapter copy comes from the built page instead,
        # where the i18n expressions are already resolved.
        built = _built_page_html(astro_path, locale)
        if built:
            html = open(built, encoding='utf-8').read()
            bm = re.search(r'<!--\s*export:page:start\s*-->(.*?)<!--\s*export:page:end\s*-->',
                           html, re.S)
            body = bm.group(1) if bm else None
            if body:
                # Site widgets that belong to the web page, not to the book.
                body = _strip_element(body, 'concept-map')
    if body is None:
        # Never fall back to the raw .astro source: it exports TS and a
        # frontmatter block, which pandoc then fails to parse as YAML.
        raise SystemExit(
            f'build-epub: no chapter body for {os.path.relpath(astro_path, WIKI)}. '
            'Expected <BaseLayout>...</BaseLayout> in the page or in the component it '
            'renders, or a built page under dist/. Run the site build first. '
            'Refusing to export the raw source.'
        )

    n_articles = len([f for f in os.listdir(content_paths.collection('articles')) if f.endswith('.md')])
    n_concepts = len(concept_slugs)
    body = body.replace('{articles.length}', str(n_articles))
    body = body.replace('{concepts.length}', str(n_concepts))
    body = body.replace('{siteConfig.name}', NAME)
    # Guard against other Astro template expressions leaking into the export.
    body = body.replace('{siteConfig.shortName}', SITE.get('shortName', NAME))
    body = body.replace('{siteConfig.', '{')  # safest catch-all for any remaining siteConfig access

    # Drop a leading H1 that duplicates the chapter heading or the site title
    # (e.g. index.astro opens with the page-title H1).
    def _drop_first_h1(m):
        # Compare the heading's TEXT, not its raw markup: the site pages put an
        # inline <svg> icon inside the H1 (before the words), so a raw comparison
        # never matches and the chapter title is emitted twice -- once by the
        # chapter prefix below and once by the page body -- which shows up as a
        # duplicate entry in the EPUB and PDF table of contents.
        t = _html.unescape(re.sub(r'<[^>]+>', '', m.group(1)))
        t = re.sub(r'\s+', ' ', t).strip()
        if t == chapter_h1 or t == NAME:
            return ''
        return m.group(0)
    body = re.sub(r'<h1\b[^>]*>(.*?)</h1>', _drop_first_h1, body, count=1, flags=re.S)

    body = re.sub(r'<style.*?</style>', '', body, flags=re.S)
    body = re.sub(r'<script.*?</script>', '', body, flags=re.S)
    body = re.sub(r'<[A-Z][A-Za-z]*\s*/>', '', body)  # self-closing components
    body = re.sub(r'<button\b.*?</button>', '', body, flags=re.S)

    # Strip the leading indentation of the .astro source. Astro pages are
    # written indented, and in markdown a 4-space-indented line is a CODE BLOCK,
    # so any line that survives to the end of this conversion (list items whose
    # parent element has no handler, a <summary>, continuation lines) would come
    # out as preformatted monospace text. Lines inside <pre> keep their own
    # indentation.
    def _deindent(text):
        parts = re.split(r'(<pre\b.*?</pre>)', text, flags=re.S)
        return ''.join(part if i % 2 else re.sub(r'(?m)^[ \t]+', '', part)
                       for i, part in enumerate(parts))
    body = _deindent(body)
    body = separate_book_links(body)

    # <details>/<summary> (collapsible sections): keep the summary text as a
    # bold lead-in line, drop the disclosure wrapper.
    def summary(m):
        t = _html.unescape(re.sub(r'<[^>]+>', '', m.group(1))).strip()
        return f'\n**{t}**\n\n' if t else '\n'
    body = re.sub(r'<summary\b[^>]*>(.*?)</summary>', summary, body, flags=re.S)
    body = re.sub(r'</?details\b[^>]*>', '\n', body)

    def link(m):
        href, label = m.group(1), m.group(2)
        return _site_link(href, _html.unescape(label).strip())
    body = re.sub(r'<a\b[^>]*href="([^"]+)"[^>]*>(.*?)</a>', link, body, flags=re.S)

    def heading(m, level):
        return '\n' + '#'*level + ' ' + _html.unescape(m.group(1)).strip() + '\n'
    body = re.sub(r'<h1\b[^>]*>(.*?)</h1>', lambda m: heading(m,1), body, flags=re.S)
    body = re.sub(r'<h2\b[^>]*>(.*?)</h2>', lambda m: heading(m,2), body, flags=re.S)
    # H3 (and H4) need the same handler as H1/H2. Without it the tag was merely
    # stripped by the catch-all below, so a heading's text stayed inline and ran
    # into whatever followed it -- the home page's per-audience labels reached the
    # books as "Essential concepts[AI literacy](#ai-literacy), ...", a glued
    # heading. The site hid the bug: its CSS puts the label on its own line, the
    # book stylesheets do not. Emitting a heading keeps the label a block of its
    # own in the EPUB and the PDF, matching the site's H3 structure.
    body = re.sub(r'<h3\b[^>]*>(.*?)</h3>', lambda m: heading(m,3), body, flags=re.S)
    body = re.sub(r'<h4\b[^>]*>(.*?)</h4>', lambda m: heading(m,4), body, flags=re.S)

    def code(m):
        return '\n```\n' + _html.unescape(m.group(1)).strip() + '\n```\n'
    body = re.sub(r'<pre\b[^>]*>.*?<code>(.*?)</code>.*?</pre>', code, body, flags=re.S)

    def _inline(t):
        """Inline HTML inside a list item / summary -> markdown (bold/italic
        preserved; links were already converted above)."""
        t = re.sub(r'<strong>(.*?)</strong>', r'**\1**', t, flags=re.S)
        t = re.sub(r'<em>(.*?)</em>', r'*\1*', t, flags=re.S)
        return _html.unescape(re.sub(r'<[^>]+>', '', t)).strip()

    def ul(m):
        items = re.findall(r'<li[^>]*>(.*?)</li>', m.group(1), flags=re.S)
        lines = ['- ' + _inline(it) for it in items]
        return '\n' + '\n'.join(lines) + '\n'
    body = re.sub(r'<ul\b[^>]*>(.*?)</ul>', ul, body, flags=re.S)

    # Ordered lists: same handling as <ul>, but numbered. Without this handler
    # the <li> tags were merely stripped and the "How to use it" steps reached
    # pandoc as loose text (and, before the de-indent above, as a code block).
    def ol(m):
        items = re.findall(r'<li[^>]*>(.*?)</li>', m.group(1), flags=re.S)
        lines = [f'{i}. ' + _inline(it) for i, it in enumerate(items, 1)]
        return '\n\n' + '\n'.join(lines) + '\n\n'
    body = re.sub(r'<ol\b[^>]*>(.*?)</ol>', ol, body, flags=re.S)

    body = re.sub(r'<strong>(.*?)</strong>', r'**\1**', body, flags=re.S)
    body = re.sub(r'<em>(.*?)</em>', r'*\1*', body, flags=re.S)
    body = re.sub(r'<br\s*/?>', '\n', body)

    def para(m):
        t = _html.unescape(re.sub(r'<[^>]+>', '', m.group(1))).strip()
        return t + '\n\n' if t else ''
    body = re.sub(r'<p\b[^>]*>(.*?)</p>', para, body, flags=re.S)
    body = re.sub(r'<div\b[^>]*>(.*?)</div>', para, body, flags=re.S)

    body = re.sub(r'<[^>]+>', '', body)
    body = _html.unescape(body)
    body = re.sub(r'\n{3,}', '\n\n', body)
    body = re.sub(r'[ \t]+\n', '\n', body)
    heading_line = f"# {chapter_h1}" + (f" {{#{anchor}}}" if anchor else "")
    return f"{heading_line}\n\n{body.strip()}\n"

def _export_region(built_path):
    """The chapter-copy slot of a built page, between the export markers."""
    try:
        with open(built_path, encoding='utf-8') as fh:
            html_text = fh.read()
    except OSError:
        return None
    m = re.search(r'<!--\s*export:page:start\s*-->(.*?)<!--\s*export:page:end\s*-->',
                  html_text, re.S)
    return m.group(1) if m else None


def _first_h1(html_text):
    """The text of the first <h1> in a fragment, tags stripped."""
    m = re.search(r'<h1\b[^>]*>(.*?)</h1>', html_text, re.S)
    if not m:
        return None
    t = _html.unescape(re.sub(r'<[^>]+>', '', m.group(1)))
    return re.sub(r'\s+', ' ', t).strip() or None


def _extract_element(html_text, class_fragment):
    """Inner HTML of the first element whose class contains class_fragment.

    Counts nesting of the same tag name, like _strip_element: a non-greedy regex
    stops at the first closing tag and would truncate a nested widget."""
    open_re = re.compile(r'<([a-z][a-z0-9]*)\b[^>]*class="[^"]*'
                         + re.escape(class_fragment) + r'[^"]*"[^>]*>', re.I)
    m = open_re.search(html_text)
    if not m:
        return None
    tag = m.group(1)
    depth, i, end = 1, m.end(), None
    step = re.compile(rf'<(/?){tag}\b[^>]*?(/?)>', re.I)
    while depth and i < len(html_text):
        n = step.search(html_text, i)
        if not n:
            break
        if n.group(1) == '/':
            depth -= 1
            if depth == 0:
                end = n.start()
                break
        elif not n.group(2):
            depth += 1
        i = n.end()
    return html_text[m.end():end if end is not None else len(html_text)]


def _fragment_markdown(fragment):
    """Minimal HTML -> markdown for a page's intro block: paragraphs, inline
    emphasis and links, which is all the FAQ/resources openers use."""
    t = re.sub(r'<style.*?</style>', '', fragment, flags=re.S)
    t = re.sub(r'<script.*?</script>', '', t, flags=re.S)
    t = re.sub(r'<a\b[^>]*href="([^"]+)"[^>]*>(.*?)</a>',
               lambda m: _site_link(m.group(1), _html.unescape(m.group(2)).strip()),
               t, flags=re.S)
    t = re.sub(r'<strong>(.*?)</strong>', r'**\1**', t, flags=re.S)
    t = re.sub(r'<em>(.*?)</em>', r'*\1*', t, flags=re.S)
    t = re.sub(r'<br\s*/?>', '\n', t)
    t = re.sub(r'</p>', '\n\n', t)
    t = re.sub(r'<[^>]+>', '', t)
    t = _html.unescape(t)
    t = re.sub(r'[ \t]+', ' ', t)
    t = re.sub(r'\n{3,}', '\n\n', t)
    return t.strip()


def built_chapter_intro(stem, default_h1):
    """(chapter title, intro markdown) from this locale's built page under dist/.

    The copy a reader sees above a collection (the FAQ and resources openers)
    lives on the site page, not in the collection, so a translated edition takes
    its localized heading and intro from that locale's built page instead of
    re-using the English copy written in this file."""
    path = os.path.join(WORK_DIR, LOCALE, stem, 'index.html')
    region = _export_region(path) if os.path.exists(path) else None
    if region is None:
        return default_h1, None
    intro = _fragment_markdown(_extract_element(region, 'page-intro') or '')
    return (_first_h1(region) or default_h1), (intro or None)


def built_group_headings(stem):
    """The resource group labels for this locale, keyed by resource_type slug.

    Keyed rather than positional: the built page carries the type in each
    heading's id (``anchor(type)``), so a group can be matched to its label
    even when the edition's chapter order and the page's order ever diverged.
    Pairing them by index silently mislabels every group after the first
    difference, and a length check only catches the case where the counts differ.
    """
    page_base = WORK_DIR if IS_DEFAULT else os.path.join(WORK_DIR, LOCALE)
    region = _export_region(os.path.join(page_base, stem, 'index.html'))
    if not region:
        return {}
    out = {}
    for raw_id, raw in re.findall(
            r'<h2[^>]*id="([^"]*)"[^>]*class="[^"]*group-heading[^"]*"[^>]*>(.*?)</h2>',
            region, re.S):
        label = re.sub(r'\s+', ' ', _html.unescape(re.sub(r'<[^>]+>', '', raw))).strip()
        if label:
            out[raw_id.replace('-', ' ').strip()] = label
    return out


def _unlist_h3(txt):
    """Mark every H3 in a front-matter chapter {.unlisted} (see the call site)."""
    return re.sub(r'(?m)^(### .+)$', r'\1 {.unlisted}', txt)


# Two headings can carry the same text: an umbrella chapter label and a concept
# page title, in any locale. The hierarchical numbers tell them apart, but the
# bare text does not, so a reader skimming the TOC cannot. Qualify the later of
# any repeated heading with its parent heading's text, which is already
# translated and needs no new copy. Only headings pandoc will list are touched:
# the editions build with --toc-depth=3, so H4 and below are never TOC entries,
# and disambiguating them would only churn body headings.
def _disambiguate_repeated_headings(text, max_level=3):
    seen = set()
    stack = []
    out = []
    for line in text.split('\n'):
        m = re.match(r'^(#{1,6})\s+(.*?)\s*$', line)
        if not m:
            out.append(line)
            continue
        level, rest = len(m.group(1)), m.group(2)
        anchor = ''
        am = re.search(r'\{#([^}]*)\}\s*$', rest)
        if am:
            anchor = ' {#' + am.group(1) + '}'
            rest = rest[:am.start()].rstrip()
        unlisted = rest.endswith('{.unlisted}')
        if unlisted:
            rest = rest[:-len('{.unlisted}')].rstrip()
        plain = rest.strip()
        while stack and stack[-1][0] >= level:
            stack.pop()
        parent = stack[-1][1] if stack else None
        shown = plain
        listed = level <= max_level and not unlisted
        if listed and plain.casefold() in seen and parent and parent != plain:
            shown = f'{plain} ({parent})'
        if listed:
            seen.add(plain.casefold())
        stack.append((level, plain))
        out.append('#' * level + ' ' + shown + anchor
                   + (' {.unlisted}' if unlisted else ''))
    return '\n'.join(out)


# Front-matter chapters are built from the live site pages so the EPUB stays in
# sync with the site (no hardcoded copies to drift). A translated edition reads
# that locale's built pages under dist/<locale>/ and takes each chapter title
# from the page's own localized H1, so the heading and the body agree.
INDEX_ASTRO = os.path.join(WIKI, 'src', 'pages', 'index.astro')
AI_ASTRO = os.path.join(WIKI, 'src', 'pages', 'ai.astro')
# The site's own links point at this anchor, so a translated heading keeps it.
AI_CHAPTER_ANCHOR = 'use-this-knowledge-base-with-your-own-ai-assistant'
if IS_DEFAULT:
    INDEX_H1 = 'Introduction'
    AI_H1 = 'Use This Knowledge Base with Your Own AI Assistant'
    AI_ANCHOR = None
else:
    _index_region = _export_region(os.path.join(WORK_DIR, LOCALE, 'index.html'))
    _ai_region = _export_region(os.path.join(WORK_DIR, LOCALE, 'ai', 'index.html'))
    if _index_region is None or _ai_region is None:
        raise SystemExit(
            f'build-epub: no built {LOCALE} pages under {WORK_DIR}/{LOCALE}/. '
            'Run the site build first (npm run build).')
    INDEX_H1 = _first_h1(_index_region) or 'Introduction'
    AI_H1 = _first_h1(_ai_region) or 'Use This Knowledge Base with Your Own AI Assistant'
    AI_ANCHOR = AI_CHAPTER_ANCHOR
AI_CHAPTER_LINE = AI_H1 + (f' {{#{AI_ANCHOR}}}' if AI_ANCHOR else '')
# The home page's "recommended starting concepts" groups render as <h3> under the
# starting-points <h2> (src/components/pages/HomePage.astro). They are
# navigational sub-labels, not book sections, and as headings they entered the
# TOC where they duplicated chapter and page titles -- in Chinese, 核心概念 was
# both a starting-point group and the Essentials chapter, and 管理者 both a
# group and the administrator page. Unlisted, pandoc's --toc omits them while
# the body keeps the labels and their link lists.
parts.append(_unlist_h3(astro_body_markdown(INDEX_ASTRO, INDEX_H1, locale=LOCALE)))
parts.append(astro_body_markdown(AI_ASTRO, AI_H1, locale=LOCALE, anchor=AI_ANCHOR))

# Concepts organized by umbrella groups
for heading, groups in sections:
    parts.append(f"\n# {chapter_heading(heading)}\n")
    for label, items in groups:
        # H2 = sub-group label; H3 = each concept (kept under its group). The
        # sub-group labels come from the same taxonomy map as the chapter
        # headings (site.config.json), so the book and the site's sidebar agree;
        # a locale with no entry keeps the English label.
        parts.append(f"\n## {TAXONOMY_HEADINGS.get(label, label)}\n")
        for slug in items:
            path = os.path.join(CONCEPTS_DIR, slug + '.md')
            if not os.path.exists(path):
                continue
            title, body = process_md(path, slug, 3)  # concept at H3
            parts.append(f"\n### {title} {{#{slug}}}\n\n{body}")

# FAQs
if IS_DEFAULT:
    parts.append("""# Frequently Asked Questions

This section answers common questions about **AI in education** — what the research says about how AI affects teaching and learning, and how educators, instructors, and instructional designers can put that evidence into practice. Each answer distills findings from the research summarized across this knowledge base, connecting the question to the relevant concepts and articles for deeper reading.

""")
else:
    # Translated edition: the localized heading and intro come from the locale's
    # built FAQ page, and the anchor keeps the site's own
    # '#frequently-asked-questions' links working under the translated heading.
    _faq_h1, _faq_intro = built_chapter_intro('faq', 'Frequently Asked Questions')
    parts.append(f"# {_faq_h1} {{#frequently-asked-questions}}\n\n{_faq_intro or ''}\n")
def _faq_weight(path):
    s = open(path, encoding='utf-8').read()
    m = re.search(r'^weight:\s*([0-9]+)', s, re.M)
    return int(m.group(1)) if m else 0

def _faq_created(path):
    s = open(path, encoding='utf-8').read()
    m = re.search(r'^created:\s*["\']?([^"\'\n]+)', s, re.M)
    return m.group(1).strip() if m else os.path.basename(path)

# Order FAQs by weight (most useful/important first), tie-breaking by creation
# date -- matching the site's FAQ sidebar (see BaseLayout). This is the order of
# the trailing section only; questions filed in faqIndex.ts keep the index's order.
faq_paths = sorted(glob.glob(os.path.join(FAQS_DIR, '*.md')),
                   key=lambda p: (-_faq_weight(p), _faq_created(p)))

# --- FAQ sections (mirrors the FAQ index page) ---
# src/data/faqIndex.ts groups the questions by the job the reader is trying to do,
# and /faq renders that arrangement. The book used to print one flat list by weight,
# so a reader scanning the TOC could not tell a policy question from a research-methods
# one. Same sections, same order, same blurbs; a slug with no page is dropped rather
# than linked, and anything the index failed to file is collected at the end instead
# of disappearing (both rules are the index page's own).
FAQ_INDEX_TS = os.path.join(WIKI, 'src', 'data', 'faqIndex.ts')


def _faq_index_sections():
    """[(heading, legacy_heading, blurb, [slugs])] from src/data/faqIndex.ts."""
    src = open(FAQ_INDEX_TS, encoding='utf-8').read()
    categories = []
    for m in re.finditer(
            r"\{\s*key:\s*'([^']+)',\s*"
            r"label:\s*'((?:[^'\\]|\\.)*)',\s*"
            r"(?:heading:\s*'((?:[^'\\]|\\.)*)',\s*)?"
            r"(?:blurb:\s*'((?:[^'\\]|\\.)*)',\s*)?"
            r"legacyHeading:\s*'((?:[^'\\]|\\.)*)',\s*\}",
            src, re.S):
        key, label, heading, blurb, legacy = m.groups()
        categories.append({
            'key': key,
            'heading': heading or label,
            'blurb': blurb or '',
            'legacy': legacy,
        })
    entries = re.findall(
        r"\{\s*slug:\s*'([^']+)',\s*categories:\s*\[([^\]]*)\]\s*\}",
        src, re.S)
    out = []
    for category in categories:
        items = [slug for slug, cats in entries
                 if (re.findall(r"'([^']+)'", cats) or [''])[0] == category['key']]
        out.append((category['heading'], category['legacy'], category['blurb'], items))
    return out


def _faq_section_strings(key):
    """The locale's sectionHeadings/sectionBlurbs from src/i18n/pages/faq.<LOCALE>.ts.

    English is not read: the default edition prints the index's own strings, which
    are exactly what the English index page falls back to, so its bytes never change.
    """
    if IS_DEFAULT:
        return {}
    try:
        with open(os.path.join(WIKI, 'src', 'i18n', 'pages', f'faq.{LOCALE}.ts'),
                  encoding='utf-8') as fh:
            txt = fh.read()
    except FileNotFoundError:
        return {}
    m = re.search(r'\b' + key + r':\s*\{(.*?)\n  \}', txt, re.S)
    if not m:
        return {}
    return {k.replace('\\"', '"'): v.replace('\\"', '"') for k, v in
            re.findall(r'"((?:[^"\\]|\\.)*)":\s*"((?:[^"\\]|\\.)*)"', m.group(1))}


_FAQ_SECTION_HEADINGS = _faq_section_strings('sectionHeadings')
_FAQ_SECTION_BLURBS = _faq_section_strings('sectionBlurbs')


def _faq_section_heading(legacy, heading):
    """The locale's section label, with an explicit anchor derived from the legacy
    English key so links into the book survive the translation."""
    translated = _FAQ_SECTION_HEADINGS.get(legacy)
    if not translated or translated == heading:
        return heading
    anchor = re.sub(r'[^a-z0-9]+', '-', legacy.lower()).strip('-')
    return f'{translated} {{#{anchor}}}'


_faq_by_slug = {os.path.basename(p)[:-3]: p for p in glob.glob(os.path.join(FAQS_DIR, '*.md'))}
_filed = set()
for _heading, _legacy, _blurb, _items in _faq_index_sections():
    _present = [s for s in _items if s in _faq_by_slug]
    if not _present:
        continue
    parts.append(f"\n## {_faq_section_heading(_legacy, _heading)}\n")
    _text = _FAQ_SECTION_BLURBS.get(_legacy) or _blurb
    if _text:
        parts.append(f"\n{_text}\n")
    for slug in _present:
        _filed.add(slug)
        title, body = process_md(_faq_by_slug[slug], slug, 3)  # FAQ at H3
        parts.append(f"\n### {title} {{#{slug}}}\n\n{body}")

_unfiled = [os.path.basename(p)[:-3] for p in faq_paths
            if os.path.basename(p)[:-3] not in _filed]
if _unfiled:
    parts.append("\n## More questions\n\nQuestions not yet filed into a section.\n")
    for slug in _unfiled:
        title, body = process_md(_faq_by_slug[slug], slug, 3)
        parts.append(f"\n### {title} {{#{slug}}}\n\n{body}")

# --- Resources chapter (2026-09-20) ---
# Free tools, collections, instruments and open formats, listed LAST: they point
# outside the knowledge base, so they belong at the back of the book as a toolbox
# rather than inside the argument. Grouping mirrors src/pages/resources.astro
# (by the FIRST declared resource_type) so the site page and the exports agree.
resources_intro = """# Free Tools and Resources

A curated set of **free tools, collections, instruments and formats** for AI in education — things a reader can go and use, rather than research to read first. They are made mostly by educators, instructional designers, librarians and researchers, and many were built with AI assistance by people who are not professional developers.

Not everything here is interactive. Alongside browser tools you will find libraries of ready-made prompts and "gems", collections of classroom activities, briefing and policy documents, assessment instruments, and open file formats. Each entry says who made it, what kind of thing it is, whether the source code is available, and what it costs to use. Every entry links to an external site this knowledge base does not control; the link-checked date records when a link was last confirmed to work. The same list lives at the knowledge base site under Resources.

"""
if IS_DEFAULT:
    parts.append(resources_intro)
else:
    # Translated edition: the localized heading and intro come from the locale's
    # built resources page; the list itself is rendered below from the collection.
    _res_h1, _res_intro = built_chapter_intro('resources', 'Free Tools and Resources')
    parts.append(f"# {_res_h1} {{#free-tools-and-resources}}\n\n{_res_intro or ''}\n")

RESOURCE_GROUP_ORDER = [
    'ai tutor', 'custom app builder', 'app gallery', 'agent skill',
    'assessment instrument', 'prompt or gem library',
    'collection of tools', 'collection of activities', 'application',
    'developer tool', 'open format or specification', 'research collection',
    'ebook or guide',
    'case study collection', 'dataset or benchmark',
]


def _rf(fm, name):
    """Read one scalar frontmatter field, quoted or bare."""
    m = re.search(r'^' + name + r':\s*(?:"([^"]*)"|(.+?))\s*$', fm, re.M)
    if not m:
        return ''
    return (m.group(1) or m.group(2) or '').strip()


def _rlist(fm, name):
    m = re.search(r'^' + name + r':\s*\[(.*?)\]', fm, re.M)
    if not m:
        return []
    return [t.strip().strip('"') for t in m.group(1).split(',') if t.strip()]


resource_paths = sorted(glob.glob(os.path.join(RESOURCES_DIR, '*.md')))
resource_titles = {}
resource_fields = {}
for path in resource_paths:
    slug = os.path.basename(path)[:-3]
    fm = open(path, encoding='utf-8').read().split('\n---\n', 1)[0]
    resource_titles[slug] = page_title(open(path, encoding='utf-8').read(), slug)
    resource_fields[slug] = {
        'url': _rf(fm, 'url'),
        'source_code': _rf(fm, 'source_code'),
        'author': _rf(fm, 'author'),
        'author_url': _rf(fm, 'author_url'),
        'type': _rlist(fm, 'resource_type'),
        'access': _rlist(fm, 'access'),
        'license': _rf(fm, 'license'),
        'checked': _rf(fm, 'last_verified'),
        'connected': _rlist(fm, 'connected_resources'),
    }

# Group labels: every edition takes the labels from its built resources page,
# keyed by resource_type slug. English reads dist/resources; translated editions
# read dist/<locale>/resources. A missing label falls back to the slug title.
_groups_present = [
    g for g in RESOURCE_GROUP_ORDER
    if any((resource_fields[os.path.basename(p)[:-3]]['type'] or [''])[0] == g
           for p in resource_paths)
]
_group_label_for = built_group_headings('resources')

for group_type in RESOURCE_GROUP_ORDER:
    members = [os.path.basename(p)[:-3] for p in resource_paths
               if (resource_fields[os.path.basename(p)[:-3]]['type'] or [''])[0] == group_type]
    if not members:
        continue
    parts.append("\n## " + (_group_label_for.get(group_type) or group_type.title()) + "\n")
    for slug in sorted(members, key=lambda s: resource_titles[s]):
        f = resource_fields[slug]
        title, body = process_md(os.path.join(RESOURCES_DIR, slug + '.md'), slug, 3)
        head = []
        if f['url']:
            head.append("- **" + OPEN_IT_LABEL + ":** [" + f['url'] + "](" + f['url'] + ")")
        if f['author']:
            who = "[" + f['author'] + "](" + f['author_url'] + ")" if f['author_url'] else f['author']
            head.append("- **" + MADE_BY_LABEL + ":** " + who)
        if f['source_code']:
            head.append("- **" + SOURCE_CODE_LABEL + ":** [" + f['source_code'] + "](" + f['source_code'] + ")")
        bits = []
        if f['type']:
            bits.append(TYPE_LABEL + ': ' + ', '.join(_group_label_for.get(t) or t.title() for t in f['type']))
        if f['access']:
            bits.append(ACCESS_LABEL + ': ' + ', '.join(a.title() for a in f['access']))
        if f['license']:
            bits.append(LICENSE_LABEL + ': ' + f['license'])
        if bits:
            head.append('- ' + ' · '.join(bits))
        if f['checked']:
            head.append("- **" + LINK_CHECKED_LABEL + ":** " + f['checked'])
        extra = ''
        if f['connected']:
            # H4, not H2. A resource entry is an H3, so an H2 heading here became
            # a TOC entry in its own right and captured the resources that
            # followed it (the PDF numbering ran 14.1 Software, 14.2 Connected
            # Resources, 14.3 Connected Resources... and the EPUB nav repeated
            # it ten times). H4 matches the level the resource page's own
            # subheadings are shifted to, and stays out of the TOC at
            # --toc-depth=3 while remaining visible in the body.
            lines = ['\n#### ' + CONNECTED_RESOURCES_LABEL + '\n']
            for other in f['connected']:
                if other in resource_titles:
                    lines.append("- [" + resource_titles[other] + "](#" + other + ")")
            if len(lines) > 1:
                extra = '\n' + '\n'.join(lines) + '\n'
        parts.append("\n### " + title + " {#" + slug + "}\n\n" + '\n'.join(head) + '\n\n' + body.rstrip() + extra)

combined = '\n\n'.join(parts)

# Exclude the H2 subheadings under the "Use This Knowledge Base with Your Own
# AI Assistant" chapter from the TOC (EPUB + PDF). Mark them {.unlisted} so
# pandoc's --toc omits them, while keeping the headings in the body text.
use_chap = re.compile(
    r'(?ms)^(# ' + re.escape(AI_CHAPTER_LINE) + r'\n)(.*?)(?=\n# )')
def _unlist_use(m):
    body = re.sub(r'(?m)^(## .+)$', r'\1 {.unlisted}', m.group(2))
    return m.group(1) + body
combined = use_chap.sub(_unlist_use, combined)

# Last, disambiguate any heading text that would otherwise repeat in the TOC.
combined = _disambiguate_repeated_headings(combined)

# A bare `---` line (a page's <hr>) is read by pandoc as the START of a YAML
# metadata block, so the following prose is then parsed as YAML and the build
# dies with "mapping values are not allowed in this context". Emit an explicit
# thematic break instead.
combined = re.sub(r'(?m)^-{3,}[ \t]*$', '***', combined)

md_path = os.path.join(WORK_DIR, f'aied-export{SUFFIX}.md')
os.makedirs(os.path.dirname(md_path), exist_ok=True)
with open(md_path, 'w', encoding='utf-8') as f:
    f.write(combined)
print(f"Wrote {md_path}: {len(combined.splitlines())} lines")


# --- cover image ------------------------------------------------------------
# The committed public/epub-cover.png is a single English raster produced by
# tooling/gen-epub-cover.mjs (Node + sharp): white portrait page, the title,
# the radial concept map and the CC0 public-domain mark. The site renders the map
# once PER LOCALE (src/components/ConceptMap.astro, labels from
# src/i18n/pages/home.<locale>.ts), so a translated edition rasterizes its own
# cover here with Pillow from that locale's labels — same geometry, localized
# labels and title. The default edition keeps the committed file byte for byte.
_COVER_NODE_SLUGS = [
    # (slug, English label) — inner ring, then outer ring (ConceptMap order)
    ('student-modeling', 'Modeling'), ('learning-theories', 'Learning'),
    ('equity-in-ai-education', 'Equity'), ('feedback', 'Feedback'),
    ('ai-literacy', 'AI Literacy'), ('assessment', 'Assessment'),
    ('discipline-specific-aied', 'Disciplines'), ('pedagogy', 'Pedagogy'),
    ('ethics', 'Ethics'), ('ai-technologies', 'Technologies'),
    ('ai-ed-evaluation', 'Evaluation'), ('research-methods-aied', 'Research'),
]


def _cover_face_for(sample, chosen):
    """(title, node) font paths that can draw every character in ``sample``.

    The locale ladder below is a list of scripts someone remembered to route. A locale
    it forgets falls through to the CJK faces, which carry no Thai, Greek or Persian,
    and the whole cover comes out as tofu boxes -- which is what happened to Thai. This
    checks the strings the cover will actually draw and, when the chosen face cannot
    draw them, takes the first candidate that can.
    """
    need = {ord(c) for c in sample if not c.isspace()}
    if not need:
        return chosen
    try:
        from fontTools.ttLib import TTFont
    except Exception:  # pragma: no cover - fontTools is a build extra
        return chosen

    def covers(path):
        try:
            cmap = TTFont(path, fontNumber=0, lazy=True).getBestCmap() or {}
        except Exception:
            return False
        return need <= set(cmap)

    if covers(chosen[0]) and covers(chosen[1]):
        return chosen
    for path in ('/usr/share/fonts/truetype/freefont/FreeSerifBold.ttf',
                 '/usr/share/fonts/truetype/freefont/FreeSansBold.ttf',
                 '/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf',
                 '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'):
        if os.path.exists(path) and covers(path):
            return path, path
    return chosen


def _cover_labels():
    """(center, {slug: label}) from the locale's home page copy, i.e. the exact
    labels the site's concept map renders. Falls back to the English labels."""
    center = 'AI in Education'
    labels = {slug: en for slug, en in _COVER_NODE_SLUGS}
    path = os.path.join(WIKI, 'src', 'i18n', 'pages', f'home.{LOCALE}.ts')
    try:
        txt = open(path, encoding='utf-8').read()
    except OSError:
        return center, labels
    block = re.search(r'conceptMap:\s*\{(.*?)\n\s{2}\},', txt, re.S)
    if not block:
        return center, labels
    body = block.group(1)
    m = re.search(r"\bcenter:\s*'([^']*)'", body)
    if m:
        center = m.group(1)
    nodes = re.search(r'\bnodes:\s*\{(.*?)\}', body, re.S)
    if nodes:
        for slug, label in re.findall(r"'?([A-Za-z0-9-]+)'?:\s*'([^']*)'",
                                      nodes.group(1)):
            labels[slug] = label.replace("\\'", "'")
    return center, labels


def _cover_title_lines():
    """The two title lines on the cover: the locale's own book title, split
    across two lines, or the English pair for the default edition."""
    if IS_DEFAULT or not OFFLINE_TITLE:
        return ['AI in Education', 'Knowledge Base']
    words = OFFLINE_TITLE.split()
    if len(words) < 2:
        return [OFFLINE_TITLE, '']
    best, best_diff = 1, None
    for i in range(1, len(words)):
        a = len(' '.join(words[:i]))
        b = len(' '.join(words[i:]))
        if best_diff is None or abs(a - b) < best_diff:
            best, best_diff = i, abs(a - b)
    return [' '.join(words[:best]), ' '.join(words[best:])]


def _locale_cover_path():
    """The cover image for this edition (see the block comment above)."""
    default = os.path.join(WIKI, 'public', 'epub-cover.png')
    if IS_DEFAULT:
        return default
    out = os.path.join(PUBLIC_DIR, f'epub-cover{SUFFIX}.png')
    try:
        from PIL import Image, ImageDraw, ImageFont
    except Exception as e:  # pragma: no cover - Pillow is a build dependency
        print(f'Warning: Pillow unavailable ({e}); using the English cover')
        return default
    # A translated cover must draw its own script. DejaVu carries no CJK glyphs, so a
    # DejaVu-rendered Chinese cover comes out as tofu boxes; the Noto CJK faces cover
    # every script a translated edition can carry, so they are used whenever present and
    # DejaVu remains the fallback for the Latin-only default edition.
    cjk_serif = '/usr/share/fonts/opentype/noto/NotoSerifCJK-Bold.ttc'
    cjk_sans = '/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc'
    dejavu_serif = '/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf'
    dejavu_sans = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
    # Devanagari (Hindi) needs its own face: DejaVu carries no Indic glyphs and the
    # CJK faces carry none either, so without this branch the Hindi cover renders
    # every glyph as a tofu box. Noto Serif/Sans Devanagari carry the best Devanagari
    # shaping but NO Latin, so the Latin "AI" acronym (in the title and node labels)
    # would tofu — FreeSans carries both Latin and Devanagari (with GSUB shaping), so
    # it is the single-font choice for the Hindi cover.
    free_bold = '/usr/share/fonts/truetype/freefont/FreeSansBold.ttf'
    free_sans = '/usr/share/fonts/truetype/freefont/FreeSans.ttf'
    free_serif = '/usr/share/fonts/truetype/freefont/FreeSerifBold.ttf'
    dev_serif = '/usr/share/fonts/truetype/noto/NotoSerifDevanagari-Bold.ttf'
    dev_sans = '/usr/share/fonts/truetype/noto/NotoSansDevanagari-Bold.ttf'
    # Bengali and Urdu need their own faces too. The CJK fallback has no
    # Bengali or Arabic glyphs, so both covers previously rendered as tofu.
    # FreeSans carries Bengali and Latin (the title and some labels include
    # "AI"), while FreeSerifBold carries Urdu and Latin. Neither font needs the
    # CJK face index, and Urdu joins Arabic letters, so it also needs the RTL
    # shaping path below.
    # Hebrew and Arabic are the same trap in reverse: the CJK faces carry NO Hebrew or
    # Arabic glyphs, so falling through to them (as this code used to for every
    # non-Hindi locale) renders both covers entirely as tofu boxes. FreeSans carries
    # Hebrew plus Latin (the Hebrew node label "אוריינות AI" needs both), and Noto
    # Naskh Arabic covers Arabic. Neither face carries the other script, so each RTL
    # locale picks its own.
    naskh_arabic = '/usr/share/fonts/truetype/noto/NotoNaskhArabic-Bold.ttf'
    # Cyrillic (Russian, Ukrainian) is a subtler trap: the CJK faces DO carry the
    # basic Cyrillic block, so a Russian cover renders — but Noto CJK lacks the
    # Ukrainian-specific letters і/ї/є/ґ (and their capitals І/Ї/Є/Ґ), so a Ukrainian
    # cover drawn in a CJK face comes out with every і and Ґ as a tofu box ("База
    # знань про ШІ в освіті" alone has one). DejaVu Serif/Sans Bold carry the full
    # Cyrillic repertoire including Ukrainian, so both Cyrillic locales route to
    # DejaVu rather than falling through to CJK.
    # Turkish is the Latin-script version of the same trap: the CJK faces carry
    # basic Latin but lack ğ/ı/ş/İ (verified with fontTools), so an unrouted
    # Turkish cover renders "Eğitimde" as "E■itimde". DejaVu has them all.
    # A .ttc bundles JP/KR/SC/TC/HK as faces 0-4. Simplified Chinese, Japanese and
    # Korean share a Han set but disagree on glyph shapes, so each locale picks its own
    # face rather than accepting the JP default, which renders SC in Japanese forms.
    CJK_FACE_INDEX = {'zh': 2, 'zh-hant': 3, 'ja': 0, 'ko': 1}.get(LOCALE, 0)
    # Pillow draws text strictly left-to-right, so an RTL cover drawn from the logical
    # string would print every line backwards (and Arabic unjoined, each letter in
    # isolated form). Both are fixed by preprocessing each line through the bidi
    # algorithm — get_display() reorders RTL runs — plus arabic_reshaper for Arabic's
    # contextual letterforms. The libs are build-time-only extras; without them the
    # cover degrades (reversed/tofu text) instead of crashing the build.
    IS_RTL = LOCALE in ('he', 'ar', 'ur')
    try:
        from bidi.algorithm import get_display as _bidi_display
        if LOCALE in ('ar', 'ur'):
            import arabic_reshaper
            _rtl = lambda line: _bidi_display(arabic_reshaper.reshape(line))
        else:
            _rtl = _bidi_display
    except Exception:  # pragma: no cover - shaping libs are optional
        _rtl = lambda line: line
    if LOCALE in ('ru', 'uk', 'tr') and os.path.exists(dejavu_serif) and os.path.exists(dejavu_sans):
        title_font_path, node_font_path = dejavu_serif, dejavu_sans
    elif LOCALE == 'bn' and os.path.exists(free_sans):
        title_font_path, node_font_path = free_sans, free_sans
    elif LOCALE == 'ur' and os.path.exists(free_serif):
        title_font_path, node_font_path = free_serif, free_serif
    elif LOCALE == 'hi' and os.path.exists(free_bold):
        title_font_path, node_font_path = free_bold, free_bold
    elif LOCALE == 'hi' and os.path.exists(dev_serif) and os.path.exists(dev_sans):
        title_font_path, node_font_path = dev_serif, dev_sans
    elif LOCALE == 'he' and os.path.exists(free_bold):
        title_font_path, node_font_path = free_bold, free_bold
    elif LOCALE == 'ar' and os.path.exists(naskh_arabic):
        title_font_path, node_font_path = naskh_arabic, naskh_arabic
    elif LOCALE == 'th' and os.path.exists(free_serif):
        # Thai needs one face that carries Thai AND Latin. The CJK faces carry no Thai
        # at all, so every glyph on the Thai cover came out as a tofu box; the Noto Thai
        # faces carry Thai but no Latin, so routing there would tofu the "AI" in the
        # centre label ("AI ในการศึกษา") and in any node label that keeps the acronym.
        # FreeSerifBold covers both and shapes Thai through GSUB.
        title_font_path, node_font_path = free_serif, free_serif
    elif os.path.exists(cjk_serif) and os.path.exists(cjk_sans):
        title_font_path, node_font_path = cjk_serif, cjk_sans
    else:
        title_font_path, node_font_path = dejavu_serif, dejavu_sans
    center, labels = _cover_labels()
    title_font_path, node_font_path = _cover_face_for(
        ''.join(_cover_title_lines()) + center + ''.join(labels.values()),
        (title_font_path, node_font_path))
    if not (os.path.exists(title_font_path) and os.path.exists(node_font_path)):
        print('Warning: cover fonts not found; using the English cover')
        return default

    W, H = 1200, 1800
    img = Image.new('RGB', (W, H), '#ffffff')
    d = ImageDraw.Draw(img)
    d.rectangle([0, 0, W, 18], fill='#3b82f6')
    d.rectangle([0, H - 18, W, H], fill='#3b82f6')

    # Title: two centred lines, stepping the size down until each fits.
    # An RTL line is measured (and drawn) in its visual order, so the fit loop and
    # the draw call use the same _rtl() output; otherwise the fit test would measure
    # the logical string while the draw paints the reversed one.
    lines = _cover_title_lines()
    for y, line in zip((170, 248), lines):
        if not line:
            continue
        drawn = _rtl(line)
        size = 64
        font = ImageFont.truetype(title_font_path, size, index=CJK_FACE_INDEX)
        while font.getlength(drawn) > W - 100 and size > 24:
            size -= 2
            font = ImageFont.truetype(title_font_path, size, index=CJK_FACE_INDEX)
        d.text((W // 2, y), drawn, font=font, fill='#0b1220', anchor='mm')

    # Concept map: same radial geometry as ConceptMap.astro / the cover script,
    # placed at its position on the page (900x750 at x=150, y=330).
    OX, OY = 150, 330
    CX, CY, RECT_W, RECT_H = 450, 375, 138, 48
    inner, outer = _COVER_NODE_SLUGS[:6], _COVER_NODE_SLUGS[6:]

    def ring(nodes, radius, start_deg):
        import math
        n = len(nodes)
        placed = []
        for i, (slug, _en) in enumerate(nodes):
            a = math.radians(start_deg + (360 / n) * i)
            placed.append((slug, CX + radius * math.cos(a),
                           CY + radius * math.sin(a)))
        return placed

    placed = ring(inner, 168, 30) + ring(outer, 280, 0)
    for _slug, x, y in placed:
        d.line([(OX + CX, OY + CY), (OX + x, OY + y)], fill='#2c3a45', width=2)

    def label_size(text):
        n = len(text)
        return 11 if n >= 17 else (13 if n >= 12 else 16)

    for slug, x, y in placed:
        text = labels.get(slug, '')
        d.rounded_rectangle([OX + x - RECT_W / 2, OY + y - RECT_H / 2,
                             OX + x + RECT_W / 2, OY + y + RECT_H / 2],
                            radius=14, fill='#dbeafe', outline='#3b82f6', width=2)
        drawn = _rtl(text)
        d.text((OX + x, OY + y + 6), drawn,
               font=ImageFont.truetype(node_font_path, label_size(text), index=CJK_FACE_INDEX),
               fill='#0b1220', anchor='mm')

    csize = 15 if len(center) >= 16 else 20
    d.rounded_rectangle([OX + CX - 95, OY + CY - 31, OX + CX + 95, OY + CY + 31],
                        radius=16, fill='#3b82f6')
    d.text((OX + CX, OY + CY + 7), _rtl(center),
           font=ImageFont.truetype(node_font_path, csize, index=CJK_FACE_INDEX),
           fill='#ffffff', anchor='mm')

    # Public-domain mark: the CC0 circled zero, square, on the same baseline as
    # the old 140x49 "PUBLIC DOMAIN" badge it replaces, with this locale's own
    # wording for "public domain" under it — the mark alone does not say what it
    # means, and a translated edition must not print English there.
    if os.path.exists(PD_MARK_PATH):
        M = 64
        mark = Image.open(PD_MARK_PATH).convert('RGBA').resize((M, M))
        img.paste(mark, ((W - M) // 2, 1252), mark)
        pd_label = _nt('publicDomain', 'Public Domain')
        pd_drawn = _rtl(pd_label)
        lsize = 34
        lfont = ImageFont.truetype(title_font_path, lsize, index=CJK_FACE_INDEX)
        while lfont.getlength(pd_drawn) > W - 120 and lsize > 18:
            lsize -= 2
            lfont = ImageFont.truetype(title_font_path, lsize, index=CJK_FACE_INDEX)
        d.text((W // 2, 1372), pd_drawn, font=lfont, fill='#0b1220', anchor='mm')

    img.save(out)
    print(f'Wrote {out} ({os.path.getsize(out)} bytes)')
    return out


def build_epub():
    """Run pandoc to produce aied.epub, then post-process to left-align the TOC."""
    today = datetime.date.today()
    date_str = today.strftime('%B %d, %Y')
    # Parallel parse: markdown parsing is ~90% of this build's wall clock and
    # pandoc's parse cost grows superlinearly with document size, so the export
    # is parsed in chunk-sized pieces by parallel workers and pandoc's epub
    # writer reads the resulting HTML. Identical output, minutes instead of
    # tens of minutes. AIED_PARALLEL_CHUNKS=1 forces the old single-pass path.
    epub_input, epub_reader = md_path, None
    if PARALLEL_CHUNKS > 1:
        body_html = os.path.join(WORK_DIR, f'aied-body{SUFFIX}.html')
        t = pdf_parallel.assemble_body_html(md_path, body_html,
                                           chunks=PARALLEL_CHUNKS,
                                           tmpdir=BUILD_TMP)
        print(f'parallel parse: {len(t)} stage(s), {t["parse"]:.1f}s')
        epub_input, epub_reader = body_html, 'html'
    cmd = (['pandoc', epub_input, '-o', OUT]
           + (['-f', epub_reader] if epub_reader else [])) + [
        '--metadata', f'title={BOOK_TITLE}',
        '--metadata', f'rights={LICENSE["fullName"]}',
        '--metadata', f'lang={BOOK_LANG}',
        '--metadata', f'date={date_str}',
        '--split-level=3',
        '--epub-cover-image=' + _locale_cover_path(),
        '--toc', '--toc-depth=3',
    ]
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode != 0:
        print('pandoc error:', r.stderr)
        return False

    # Post-process: hard-code hierarchical TOC numbering, build a Copyright
    # page (with the CC0 mark), rename the TOC title, and remove Back-to-Contents.
    import zipfile, shutil, re as _re, base64

    # A translated edition's text is mostly CJK, and pandoc's default stylesheet names
    # only Georgia — which has no Han glyphs, so readers fall back per-platform and the
    # Chinese renders as boxes on any device without its own CJK fallback. Appending an
    # explicit CJK stack fixes every translated edition at once.
    if IS_DEFAULT:
        script_rule = ''
    elif IS_RTL:
        # Arabic and Hebrew resolve through a Naskh/Hebrew face. The CJK stack
        # below carries no glyphs for either script, so an RTL edition that got
        # it would fall back per device (and render as boxes where the device
        # has no Arabic or Hebrew font at all).
        script_rule = """
/* ===== Script font stack (right-to-left editions) ===== */

html, body, div, span, h1, h2, h3, h4, h5, h6, p, blockquote, pre, a, li, td, th {
  font-family: Georgia, 'Noto Naskh Arabic', 'Noto Serif Hebrew', 'FreeSans',
               'Arial Hebrew', 'Times New Roman', serif;
}
"""
    else:
        script_rule = """
/* ===== Script font stack (translated editions) ===== */

/* Latin keeps Georgia; Han glyphs resolve to Noto CJK, which every mainstream reader
   bundles or can resolve from the system. The locale's own regional face comes first:
   a zh-hant book in the SC face draws mainland glyph shapes for the same characters. */
html, body, div, span, h1, h2, h3, h4, h5, h6, p, blockquote, pre, a, li, td, th {
  font-family: Georgia, 'Noto Serif CJK __CJK__', 'Noto Serif CJK SC',
               'Noto Serif CJK TC', 'Noto Serif CJK JP', 'Noto Serif CJK KR',
               'Noto Sans CJK __CJK__', 'Noto Sans CJK TC', serif;
}
""".replace('__CJK__', CJK_FACE_CODE)
    css_rule = script_rule + """
/* Handouts stay in chapter reading order. Readers choose type size and colors. */
.faq-handout { margin-block: 1.2em; overflow-wrap: anywhere; }
.faq-handout h4, .faq-handout h5 { font-size: 1.1em; break-after: avoid; }
.faq-handout table { width: 100%; max-width: 100%; }
.faq-handout pre { white-space: pre-wrap; }
.faq-handout > p:last-child { font-size: .9em; }

/* ===== EPUB table of contents styling ===== */

/* Left-align the TOC (some readers center it by default). */
nav#toc { text-align: left; }
nav#toc * { text-align: left !important; }
nav#toc ol, nav#toc ul { list-style: none; margin: 0; }
nav#toc li { margin: 0.25em 0; display: block; }
nav#toc a { display: inline-block; }

/* Top-level (chapter) sections: larger and bold. */
nav#toc > ol > li > a {
  font-weight: bold;
  font-size: 1.12em;
  margin-top: 0.4em;
}
/* Second-level (group) labels: medium bold. */
nav#toc > ol > li > ol > li > a { font-weight: 600; }
"""
    # Direction comes last so it wins over the left-alignment rule above: an RTL
    # edition whose TOC hugged the left margin would read as a broken page.
    rtl_rule = '' if not IS_RTL else """
/* ===== Reading direction (right-to-left editions) ===== */

/* The direction belongs on the document, not on individual paragraphs. Without
   it the text still prints right-to-left character by character, but each
   paragraph starts at the left margin and any punctuation leading the line ends
   up at the wrong end. */
html, body { direction: rtl; }
body, p, li, dd, dt, blockquote, h1, h2, h3, h4, h5, h6, td, th { text-align: right; }
nav#toc, nav#toc * { text-align: right !important; direction: rtl; }

/* Latin runs — code, URLs, the license sentence — keep their own order. */
code, pre, samp, kbd, .latin, a[href^="http"] {
  direction: ltr; unicode-bidi: isolate; text-align: left;
}
"""
    css_rule = css_rule + rtl_rule

    def number_toc(nav_html):
        """Inject hard-coded hierarchical numbers (1 / 1.1 / 1.2.1) into every
        TOC entry's first <a>, based on nested <ol>/<li> structure."""
        token_re = _re.compile(r'(<ol[^>]*>|</ol>|<li(?:\s[^>]*)?>|</li>|<a(?:\s[^>]*)?>)')
        depth = 0
        counts = []
        pending_inject = None
        out = []
        last_end = 0
        for m in token_re.finditer(nav_html):
            out.append(nav_html[last_end:m.start()])
            tok = m.group(0)
            if tok.startswith('<ol'):
                depth += 1
                counts.append(0)
            elif tok == '</ol>':
                depth -= 1
                counts.pop()
            elif tok.startswith('<li'):
                counts[depth - 1] += 1
                pending_inject = '.'.join(str(c) for c in counts) + '. '
            elif tok == '</li>':
                pending_inject = None
            elif tok.startswith('<a'):
                gt = tok.find('>')
                out.append(tok[:gt + 1])
                if pending_inject is not None:
                    out.append(pending_inject)
                    pending_inject = None
                last_end = m.end()
                continue
            out.append(tok)
            last_end = m.end()
        out.append(nav_html[last_end:])
        return ''.join(out)

    tmp = OUT + '.tmp'
    with zipfile.ZipFile(OUT, 'r') as zin, zipfile.ZipFile(tmp, 'w', zipfile.ZIP_DEFLATED) as zout:
        for item in zin.infolist():
            data = zin.read(item.filename)
            if item.filename.endswith('.css'):
                # css_rule is the TOC styling every edition needs, plus the script
                # stack that only a translated edition needs. It is always appended;
                # gating the whole rule here stripped the default edition's TOC
                # styling, which is not locale-dependent.
                data += css_rule.encode('utf-8')
            elif item.filename == 'EPUB/nav.xhtml':
                text = data.decode('utf-8', errors='ignore')
                # Rename the TOC title (pandoc does not localize it for a
                # translated edition; the label comes from site.config.json).
                text = _re.sub(r'<h1 id="toc-title">[^<]*</h1>',
                               '<h1 id="toc-title">'
                               + _nt('tocLabel', 'Table of Contents') + '</h1>', text)
                # The second page is a Notice page: relabel it in the landmarks
                # nav so the reader's outline/progress list shows the notice label
                # instead of the book title. All three landmark labels are set
                # BEFORE number_toc() runs: number_toc injects its numbers into
                # every list in nav.xhtml, including the landmarks list, so a
                # label written afterwards would come out as "1. Notice".
                text = _re.sub(r'epub:type="titlepage">[^<]*</a>',
                               'epub:type="titlepage">'
                               + _nt('noticeLabel', 'Notice') + '</a>', text)
                text = _re.sub(r'epub:type="cover">[^<]*</a>',
                               'epub:type="cover">'
                               + _nt('coverLabel', 'Cover') + '</a>', text)
                # `epub:type="toc">` (the '>' immediately after) matches the toc
                # LANDMARK anchor, not <nav epub:type="toc" role=...>.
                text = _re.sub(r'epub:type="toc">[^<]*</a>',
                               'epub:type="toc">'
                               + _nt('tocLabel', 'Table of Contents') + '</a>', text)
                # Hard-code the hierarchical numbers into the TOC entries.
                text = number_toc(text)
                data = text.encode('utf-8')
            elif item.filename == 'EPUB/text/title_page.xhtml':
                # Turn the pandoc title page into a Notice page with the CC0 mark,
                # AI-generated disclaimer, and how-to-report-issues info.
                pd = open(PD_MARK_PATH, 'rb').read()
                pd_b64 = base64.b64encode(pd).decode('ascii')
                if IS_DEFAULT:
                    copyright_html = f"""<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops" lang="{BOOK_LANG}" xml:lang="{BOOK_LANG}">
<head>
  <meta charset="utf-8" />
  <title>Notice</title>
  <style>
    body {{ font-family: {NOTICE_FONT}; margin: 3em 2em; }}
    h1 {{ font-size: 1.6em; }}
    .pd-mark {{ margin-top: 1.5em; }}
    .pd-mark img {{ width: 1.15em; height: 1.15em; vertical-align: middle; }}
    p {{ margin: 0.8em 0; }}
  </style>
  <link rel="stylesheet" type="text/css" href="../styles/stylesheet1.css" />
</head>
<body epub:type="copyright-page">
  <section epub:type="copyright-page">
    <h1>Notice</h1>
    <p><strong>{BOOK_TITLE}</strong></p>
    <p>Edited by {CONTRIBUTOR_NAME_LIST}.</p>{OFFLINE_NOTE_HTML}
    <p>This ebook was produced by an <strong>AI agent</strong> working for a human
    editor, and is dedicated to the
    public domain under a <strong>{LICENSE['name']}</strong> license - no rights reserved. You may copy, modify, distribute, and use the
    content for any purpose without asking permission.</p>
    <p><strong>Generated:</strong> {GENERATED_DATE}</p>
    {_pd_mark_html('    ', pd_b64, 'Public Domain')}
    <p><strong>&#9888;&#65039; Disclaimer:</strong> AI-generated output may contain
    inaccuracies or errors.</p>
    {AI_HOW_MADE}
    <p>This document contains the concept and FAQ pages, but not the hundreds of
    article summaries available on the {NAME} website
    (<a href="{SITE_URL}/">{SITE_URL}/</a>).</p>
    <p>The source code for the website and these documents is available in the
    <a href="{REPO_URL}">GitHub repository</a>.</p>
    <p>Found an issue with the content? Please
    <a href="{ISSUES_URL}">report it on GitHub</a>, or
    contact the site developer,
    <a href="{EDITOR_URL}">{EDITOR_NAME}</a>.</p>
    <p><em>The latest edition of the {NAME} is available online at
    {SITE_URL}/.</em></p>
  </section>
</body>
</html>"""
                else:
                    # Translated edition: the whole page in the locale's language,
                    # strings from site.config.json (see localized_notice_body).
                    copyright_html = f"""<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops" lang="{BOOK_LANG}" xml:lang="{BOOK_LANG}">
<head>
  <meta charset="utf-8" />
  <title>{_nt('noticeLabel', 'Notice')}</title>
  <style>
    body {{ font-family: {NOTICE_FONT}; margin: 3em 2em; }}
    h1 {{ font-size: 1.6em; }}
    .pd-mark {{ margin-top: 1.5em; }}
    .pd-mark img {{ width: 1.15em; height: 1.15em; vertical-align: middle; }}
    p {{ margin: 0.8em 0; }}
  </style>
  <link rel="stylesheet" type="text/css" href="../styles/stylesheet1.css" />
</head>
<body epub:type="copyright-page">
  <section epub:type="copyright-page">
    <h1>{_nt('noticeLabel', 'Notice')}</h1>
{localized_notice_body('    ', pd_b64)}
  </section>
</body>
</html>"""
                data = copyright_html.encode('utf-8')
            elif item.filename == 'EPUB/text/cover.xhtml':
                # Replace pandoc's SVG-wrapped <image> (no alt text, not
                # readable by screen readers) with an accessible <img> carrying
                # an alt description of the cover and the EPUB-3 doc-cover role.
                cover_alt = _nt(
                    'coverAlt',
                    "Cover of the open AI in Education Knowledge Base resource: "
                    "minimalist white background with bright blue bars at top and "
                    "bottom; title in large dark serif font; a radial concept map "
                    "showing the resource's scope with the central node 'AI in "
                    "Education' connected to twelve surrounding sub-topic nodes "
                    "(Evaluation, AI Literacy, Research, Assessment, Disciplines, "
                    "Modeling, Pedagogy, Learning, Ethics, Equity, Technologies, "
                    "Feedback); public domain (CC0) mark at the bottom."
                )
                text = data.decode('utf-8', errors='ignore')
                m = _re.search(r'<image\b[^>]*\bxlink:href="([^"]+)"', text)
                src = m.group(1) if m else '../media/file0.png'
                new_cover = (
                    f'<div id="cover-image">'
                    f'<img src="{src}" alt="{cover_alt}" role="doc-cover" '
                    f'style="width:100%; height:auto;" />'
                    f'</div>'
                )
                text = _re.sub(r'<div id="cover-image">.*?</div>',
                               new_cover, text, flags=_re.S)
                data = text.encode('utf-8')
            # (no more Back-to-Contents injection into chapter files)
            # Direction for the RTL editions, applied after the per-file work
            # above so it also covers the title page, the notice page and the
            # cover this script generates itself. The OPF spine carries the
            # paging direction (without it a reader advances left-to-right
            # through a book that reads right-to-left, so every swipe lands in
            # the wrong place), and each document carries dir="rtl" so
            # paragraphs and leading punctuation start at the right margin.
            if IS_RTL and item.filename.endswith(('.xhtml', '.opf')):
                text = data.decode('utf-8', errors='ignore')
                if item.filename.endswith('.opf'):
                    text = _re.sub(r'<spine(?![^>]*page-progression-direction)([^>]*?)>',
                                   r'<spine\1 page-progression-direction="rtl">', text, count=1)
                else:
                    text = _re.sub(r'<html(?![^>]*\bdir=)', '<html dir="rtl"', text, count=1)
                data = text.encode('utf-8')
            zout.writestr(item, data)
    shutil.move(tmp, OUT)
    print(f"Built {OUT} ({os.path.getsize(OUT)} bytes)")
    return True


PDF_OUT = os.path.join(PUBLIC_DIR, f'aied{SUFFIX}.pdf')
PDF_CSS = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'pdf-style.css')
# A CJK locale also loads the script stack on top (see pdf-style.cjk.css). It is
# a separate file because weasyprint embeds every font a stylesheet names even
# when no glyph is used: naming the CJK faces in the shared sheet added three
# unused CJK subsets to the English PDF (+208 KB).
PDF_CSS_ARGS = ['--css=' + PDF_CSS]
if LOCALE in ('zh', 'zh-hant', 'ja', 'ko'):
    cjk_css = os.path.join(os.path.dirname(os.path.abspath(__file__)),
                           'pdf-style.cjk.css')
    if os.path.exists(cjk_css):
        # The shared print stack names SC first; swap in this locale's regional
        # face so zh-hant does not inherit Simplified Chinese glyph shapes.
        with open(cjk_css, encoding='utf-8') as fh:
            cjk_text = fh.read()
        cjk_text = cjk_text.replace('"Noto Serif CJK SC"',
                                    f'"Noto Serif CJK {CJK_FACE_CODE}"')
        cjk_text = cjk_text.replace('"Noto Sans CJK SC"',
                                    f'"Noto Sans CJK {CJK_FACE_CODE}"')
        local_css = os.path.join(tempfile.gettempdir(),
                                 f'aied-pdf-style-cjk-{LOCALE}.css')
        with open(local_css, 'w', encoding='utf-8') as fh:
            fh.write(cjk_text)
        PDF_CSS_ARGS.append('--css=' + local_css)


def build_pdf():
    """Generate aied.pdf from the same markdown export + cover as the EPUB,
    using weasyprint. The pandoc --toc creates a clickable table of contents
    (internal jump links) and internal/external links are preserved. The TOC is
    numbered via CSS counters (scoped to #TOC), so body headings stay clean —
    matching the EPUB, where numbering appears only in the TOC. A Notice page
    (same content as the EPUB's) is injected after the cover."""
    import pathlib, base64

    # Full-page cover + Notice page as HTML fragments injected before the body.
    cover_src = _locale_cover_path()
    cover_file = pathlib.Path(cover_src).as_uri()
    pd = open(PD_MARK_PATH, 'rb').read()
    pd_b64 = base64.b64encode(pd).decode('ascii')
    pre_html = os.path.join(WORK_DIR, f'pdf-prefront{SUFFIX}.html')
    os.makedirs(os.path.dirname(pre_html), exist_ok=True)
    if IS_DEFAULT:
        notice = f"""<div class="cover-page"><img src="{cover_file}" alt="{NAME}" /></div>
<section class="notice-page">
  <h1>Notice</h1>
  <p><strong>{BOOK_TITLE}</strong></p>
  <p>Edited by {CONTRIBUTOR_NAME_LIST}.</p>{OFFLINE_NOTE_HTML}
  <p>This ebook was produced by an <strong>AI agent</strong> working for a human
  editor, and is dedicated to the
  public domain under a <strong>{LICENSE['name']}</strong> license - no rights reserved. You may copy, modify, distribute, and use the
  content for any purpose without asking permission.</p>
  <p><strong>Generated:</strong> {GENERATED_DATE}</p>
  {_pd_mark_html('  ', pd_b64, 'Public Domain')}
  <p><strong>&#9888;&#65039; Disclaimer:</strong> AI-generated output may contain
  inaccuracies or errors.</p>
  {AI_HOW_MADE}
  <p>This document contains the concept and FAQ pages, but not the hundreds of
  article summaries available on the {NAME} website
  (<a href="{SITE_URL}/">{SITE_URL}/</a>).</p>
  <p>The source code for the website and these documents is available in the
  <a href="{REPO_URL}">GitHub repository</a>.</p>
  <p>Found an issue with the content? Please
  <a href="{ISSUES_URL}">report it on GitHub</a>, or
  contact the site developer,
  <a href="{EDITOR_URL}">{EDITOR_NAME}</a>.</p>
  <p><em>The latest edition of the {NAME} is available online at
  {SITE_URL}/.</em></p>
</section>"""
    else:
        # Translated edition: the cover and the Notice page in the locale's
        # language (strings from site.config.json).
        notice = f"""<div class="cover-page"><img src="{cover_file}" alt="{BOOK_TITLE}" /></div>
<section class="notice-page">
  <h1>{_nt('noticeLabel', 'Notice')}</h1>
{localized_notice_body('  ', pd_b64)}
</section>"""
    with open(pre_html, 'w', encoding='utf-8') as f:
        f.write(notice)

    # --- PDF-only page breaks before each concept and each FAQ ---
    # Both the EPUB and PDF are built from the SAME `dist/aied-export.md`, so
    # we must not inject page-break markers there (they'd also break the EPUB).
    # Instead, produce a PDF-specific variant of the markdown that tags every
    # concept/FAQ title (H3 heading with a {#slug} attribute — concepts and
    # FAQs are the ONLY H3s; 183 concepts + 16 FAQs = 199) with a
    # `.conceptpage` class, and add a header CSS that starts each on a new
    # page via `break-before: page`. WeasyPrint honors this reliably.
    src_md = open(md_path, encoding='utf-8').read()

    def _tag_concept_heading(line):
        # e.g. "### Title {#slug}" -> "### Title {#slug .conceptpage}"
        m = re.match(r'^(### .+?)(\s*\{#[^}]*\})\s*$', line)
        if m:
            return m.group(1) + m.group(2).rstrip('}') + ' .conceptpage}'
        # A bare H3 without an attribute is not a concept/FAQ — leave it.
        return line

    pdf_md = os.path.join(WORK_DIR, f'aied-export-pdf{SUFFIX}.md')
    with open(pdf_md, 'w', encoding='utf-8') as f:
        f.write('\n'.join(_tag_concept_heading(l) for l in src_md.split('\n')))

    # An RTL edition needs the direction on the document and the page number
    # on the other margin: the print stylesheet puts it bottom-right, which
    # in a right-to-left book is the "wrong" side of every page. This is used
    # by both the parallel and the serial PDF paths.
    rtl_css = '' if not IS_RTL else (
        'html, body { direction: rtl; }\n'
        'body, p, li, dd, dt, blockquote, h1, h2, h3, h4, h5, h6, td, th { text-align: right; }\n'
        'code, pre, samp, kbd { direction: ltr; unicode-bidi: isolate; text-align: left; }\n'
        '@page { @bottom-left { content: counter(page); font-size: 9pt; color: #888; }'
        ' @bottom-right { content: none; } }\n'
        '@page notice { @bottom-left { content: counter(page); font-size: 9pt; color: #888; }'
        ' @bottom-right { content: none; } }\n')

    # Header CSS injected into the PDF <head> (PDF-only — never touches EPUB).
    pdf_header = os.path.join(WORK_DIR, f'pdf-header{SUFFIX}.html')
    with open(pdf_header, 'w', encoding='utf-8') as f:
        f.write(
            '<style>\n'
            '/* Start each concept and each FAQ on a new page. */\n'
            'h3.conceptpage { break-before: page; }\n'
            + rtl_css +
            '</style>\n'
        )

    if PARALLEL_CHUNKS > 1:
        # Parallel path: parse the markdown in chunks, assemble one HTML
        # document (front matter + title block + TOC + body fragments) so the
        # TOC, internal links and page numbering stay continuous, then let
        # weasyprint paginate it exactly once.
        t = pdf_parallel.build_pdf_parallel(
            pdf_md, PDF_OUT, chunks=PARALLEL_CHUNKS, lang=BOOK_LANG,
            text_dir='rtl' if IS_RTL else 'ltr',
            title=BOOK_TITLE,
            css_files=[PDF_CSS] + [a.split('=', 1)[1] for a in PDF_CSS_ARGS[1:]],
            extra_css='h3.conceptpage { break-before: page; }\n' + rtl_css,
            pre_html=pre_html, tmpdir=BUILD_TMP)
        print('parallel pdf timings: ' +
              ', '.join(f'{k} {v:.1f}s' for k, v in t.items()))
        ok = os.path.exists(PDF_OUT)
        if not ok:
            print('pdf output missing')
            return False
    else:
        cmd = [
            'pandoc', pdf_md, '-o', PDF_OUT,
            '--pdf-engine=weasyprint',
            '--metadata', f'title={BOOK_TITLE}',
            '--metadata', f'lang={BOOK_LANG}',
            '--toc', '--toc-depth=3',
            '--include-before-body=' + pre_html,
            '--include-in-header=' + pdf_header,
        ] + PDF_CSS_ARGS
        r = subprocess.run(cmd, capture_output=True, text=True)
        if r.returncode != 0:
            print('pandoc/pdf error:', r.stderr[-2000:])
        return False
    if os.path.exists(PDF_OUT):
        print(f"Built {PDF_OUT} ({os.path.getsize(PDF_OUT)} bytes)")
    else:
        print('pdf output missing')
        return False

    # Set PDF language metadata. WeasyPrint 70 writes /Lang itself from the
    # <html lang> attribute (WeasyPrint 69 did not, which is why this step
    # exists), so what pikepdf does here is normalize the value to a region
    # subtag (en -> en-US) and re-affirm the document title on the catalog,
    # which is what screen-reader and PDF/UA checks read. Verify by reading the
    # catalog back, not with pdfinfo, which does not print /Lang.
    # _require_pikepdf() has already guaranteed the import, so a failure here is
    # a real problem (unreadable output, full disk) rather than a missing dep -
    # and it must be loud. A missing tag used to be tolerated silently, which
    # shipped an English PDF with no /Lang at all.
    import pikepdf
    with pikepdf.open(PDF_OUT, allow_overwriting_input=True) as pdf:
        # The default edition normalizes to the en-US region subtag; a
        # translated edition carries its own locale code.
        pdf_lang = 'en-US' if IS_DEFAULT else LOCALE
        pdf.Root.Lang = pikepdf.String(pdf_lang)
        pdf.docinfo.Title = BOOK_TITLE
        pdf.save()
    print(f"PDF metadata set: /Lang={pdf_lang}, Title={BOOK_TITLE!r}")
    return True


def _require_pikepdf():
    """Fail loudly when the PDF metadata step cannot run.

    The two halves of this build run under DIFFERENT interpreters:

      * the PDF itself is generated by pandoc, which spawns the `weasyprint`
        console script - so it runs under that script's shebang interpreter,
        whatever invoked this script;
      * the metadata step does `import pikepdf` IN-PROCESS, so it runs under
        whatever interpreter invoked this script.

    A missing pikepdf therefore does not stop aied.pdf being written: it only
    silently drops the /Lang tag, and the build still exits 0. That shipped an
    English PDF with no language metadata at all. It used to be a best-effort
    warning; it is now a hard failure, naming the interpreter it needs.

    Install pikepdf for the interpreter you are actually invoking:
        <that interpreter> -m pip install pikepdf
    """
    try:
        import pikepdf  # noqa: F401
    except ImportError:
        sys.stderr.write(
            'build-epub: pikepdf is missing from the interpreter running this '
            'script, so aied.pdf would be written WITHOUT its /Lang metadata.\n'
            f'  interpreter: {sys.executable}\n'
            f'  fix:         {sys.executable} -m pip install pikepdf\n'
            '\n'
            'Note the two halves of this build use different interpreters: the '
            'PDF stage runs under\npandoc -> the `weasyprint` console script '
            '(that script\'s own shebang), not under this one.\nSo installing '
            'pikepdf for a different Python will not help, and the PDF will '
            'still build.\n'
        )
        sys.exit(1)


if __name__ == '__main__':
    # Before the pandoc stages. (The markdown export is written at module level,
    # so a few seconds of assembly still happen first; what this prevents is the
    # ~11-minute EPUB/PDF render.) The metadata step is in-process, so it fails
    # only under the interpreter that invoked us - and it used to fail silently.
    _require_pikepdf()
    # build_pdf() returns False when pandoc or weasyprint fails - most often because
    # weasyprint is missing from the interpreter. Exiting 0 there once let a rebuild look
    # successful while leaving a stale aied.pdf on disk, so the failure is now loud.
    build_epub()
    try:
        ok = build_pdf()
    except Exception as e:
        sys.stderr.write(
            f'aied.pdf was NOT finished: the PDF metadata step failed ({e}).\n'
            'The PDF may be on disk without its /Lang metadata - do not commit it.\n')
        sys.exit(1)
    if not ok:
        sys.stderr.write('aied.pdf was NOT rebuilt - see the error above\n'); sys.exit(1)



