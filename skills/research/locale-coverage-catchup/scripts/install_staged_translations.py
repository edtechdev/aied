"""Validate staged translation files and install them into content/<locale>/.

One page per staged file; the parent runs this, never the children. Frontmatter is
rebuilt from the English source: facet and connected_* lines are copied byte-for-byte,
the staged title/translation fields are kept, and created/updated are stamped once here.

    python3 install_staged_translations.py ms --note "<locale notice>" \
        --staging /path/staging/ms --ledger /path/installed.txt slug1 slug2 ...
    # add --dry-run to validate without writing

Rejects a staged file on: key-set drift, a facet or connected_* line that differs from
English, wrong source_updated, wrong notice string, English title left in place, H2 count
mismatch, wikilink multiset mismatch, per-section blank-line grouping drift, or a body
word ratio outside 0.5-1.8.
"""
import argparse
import datetime
import glob
import os
import re
import sys

import yaml

ROOT = '<WIKI>'
COPY_KEYS = ['foundations', 'pedagogy', 'technology', 'assessment', 'level', 'audience',
             'methods', 'discipline', 'confidence', 'page_kind', 'research_method',
             'evidence_context', 'contributors']
CONNECTED = re.compile(r'^connected_[a-z_]+:')


def split(txt):
    m = re.match(r'^---\n(.*?)\n---\n(.*)$', txt, flags=re.S)
    if not m:
        raise ValueError('no frontmatter')
    return m.group(1), m.group(2)


def raw_line(block, key):
    for line in block.split('\n'):
        if line.startswith(key + ':'):
            return line
    return None


def shape_delta(en_body, st_body):
    """Per-section blank-line grouping, which the parity gate counts.

    A section is a run beginning with '## '. Inside it, a block is a run of non-blank
    lines. The twin's block sizes must match English's; a child that tidies glued
    bullets, or glues separated paragraphs, changes these counts and fails parity.
    Returns None when every section matches, else a description of the first mismatch.
    """
    def secs(body):
        parts = re.split(r'^## ', body, flags=re.M)
        return ['## ' + p for p in parts[1:]]

    def sizes(sec):
        out, cur = [], 0
        for line in sec.split('\n')[1:]:
            if line.strip():
                cur += 1
            elif cur:
                out.append(cur)
                cur = 0
        if cur:
            out.append(cur)
        return out

    en_secs, st_secs = secs(en_body), secs(st_body)
    if len(en_secs) != len(st_secs):
        return f'{len(st_secs)} sections vs English {len(en_secs)}'
    for e, s in zip(en_secs, st_secs):
        head = e.split('\n', 1)[0][:50]
        if sizes(e) != sizes(s):
            return f'grouping differs in {head!r}: {sizes(s)} vs English {sizes(e)}'
    return None


def check(loc, slug, staged_path, note, dry=False, title_exempt=()):
    en_paths = glob.glob(f'{ROOT}/content/en/*/{slug}.md')
    if len(en_paths) != 1:
        return f'{slug}: expected 1 English page, found {len(en_paths)}'
    en_path = en_paths[0]
    coll = en_path.split('/content/en/')[1].split('/')[0]
    en_fm, en_body = split(open(en_path, encoding='utf-8').read())
    st_fm, st_body = split(open(staged_path, encoding='utf-8').read())
    en = yaml.safe_load(en_fm)
    try:
        st = yaml.safe_load(st_fm)
    except Exception as e:
        return f'{slug}: staged YAML invalid: {e}'

    # ai_assist is always allowed: the parity gate requires one translation entry
    # even when the English source carries no ai_assist block of its own.
    allowed = (set(en) - {'reviewed_by'}) | {'translation_of', 'source_updated', 'translation_note',
                                             'ai_assist'}
    missing = {k for k in en if k != 'reviewed_by'} - set(st)
    extra = set(st) - allowed
    if missing:
        return f'{slug}: missing keys {sorted(missing)}'
    if extra:
        return f'{slug}: invented keys {sorted(extra)}'
    for k in COPY_KEYS:
        if k in en and raw_line(en_fm, k) != raw_line(st_fm, k):
            return f'{slug}: {k} line differs from English'
    for line in en_fm.split('\n'):
        if CONNECTED.match(line) and raw_line(st_fm, line.split(':')[0]) != line:
            return f'{slug}: {line.split(":")[0]} differs from English'

    if st.get('source_updated') != en.get('updated'):
        return f'{slug}: source_updated != English updated'
    if st.get('translation_of') != f'{coll}/{slug}':
        return f'{slug}: translation_of wrong'
    if st.get('translation_note') != note:
        return f'{slug}: translation_note is not the locale string'
    if st.get('title') == en.get('title') and slug not in title_exempt:
        return f'{slug}: title is still English'
    if len(st.get('ai_assist') or []) != 1 or st['ai_assist'][0].get('role') != 'translation':
        return f'{slug}: ai_assist must be exactly one translation entry'

    first = next((l for l in st_body.split('\n') if l.strip()), '')
    if first.strip() != f'*{note}*':
        return f'{slug}: first body line is not the notice'

    en_h = len(re.findall(r'^## ', en_body, flags=re.M))
    st_h = len(re.findall(r'^## ', st_body, flags=re.M))
    if en_h != st_h:
        return f'{slug}: {st_h} H2 headings vs English {en_h}'
    if sorted(re.findall(r'\[\[([^\]|#]+)', en_body)) != sorted(re.findall(r'\[\[([^\]|#]+)', st_body)):
        return f'{slug}: wikilink multiset differs'
    shape = shape_delta(en_body, st_body)
    if shape:
        return f'{slug}: {shape}'
    ratio = len(st_body.split()) / max(1, len(en_body.split()))
    if not 0.5 <= ratio <= 1.8:
        return f'{slug}: word ratio {ratio:.2f} outside 0.5-1.8'
    if dry:
        return None

    now = datetime.datetime.now().astimezone().strftime('%Y-%m-%dT%H:%M:%S%z')
    now = now[:-2] + ':' + now[-2:]
    st_fm = re.sub(r'^created: .*$', f'created: "{now}"', st_fm, count=1, flags=re.M)
    st_fm = re.sub(r'^updated: .*$', f'updated: "{now}"', st_fm, count=1, flags=re.M)
    dest = f'{ROOT}/content/{loc}/{coll}/{slug}.md'
    open(dest, 'w', encoding='utf-8').write('---\n' + st_fm + '\n---\n' + st_body)
    return None


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('locale')
    ap.add_argument('slugs', nargs='+')
    ap.add_argument('--note', required=True)
    ap.add_argument('--staging', required=True)
    ap.add_argument('--ledger', required=True)
    ap.add_argument('--dry-run', action='store_true')
    # Bare labels (a grade band, an acronym) legitimately keep the English string; name
    # them here after checking that another locale's twin does the same.
    ap.add_argument('--title-exempt', nargs='*', default=[])
    a = ap.parse_args()

    installed = set()
    if os.path.exists(a.ledger):
        for line in open(a.ledger, encoding='utf-8'):
            parts = line.rstrip('\n').split('\t')
            if len(parts) == 3:
                installed.add((parts[0], parts[2]))

    ok, bad = 0, []
    for slug in a.slugs:
        if (a.locale, slug) in installed:
            print(f'  SKIP {slug}: already installed (ledger)')
            continue
        p = os.path.join(a.staging, slug + '.md')
        if not os.path.exists(p):
            bad.append(f'{slug}: no staged file')
            continue
        err = check(a.locale, slug, p, a.note, dry=a.dry_run, title_exempt=set(a.title_exempt))
        if err:
            bad.append(err)
            continue
        ok += 1
        if not a.dry_run:
            en_path = glob.glob(f'{ROOT}/content/en/*/{slug}.md')[0]
            coll = en_path.split('/content/en/')[1].split('/')[0]
            with open(a.ledger, 'a', encoding='utf-8') as f:
                f.write(f'{a.locale}\t{coll}\t{slug}\n')
    print(f'installed {ok} page(s), {len(bad)} rejected')
    for b in bad:
        print('  REJECT', b)
    sys.exit(1 if bad else 0)


if __name__ == '__main__':
    main()
