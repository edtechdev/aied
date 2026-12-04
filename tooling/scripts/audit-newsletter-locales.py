#!/usr/bin/env python3
"""Audit translated newsletter issues against their English sources.

Usage:
    python3 tooling/scripts/audit-newsletter-locales.py              # every issue, every locale
    python3 tooling/scripts/audit-newsletter-locales.py 2026-10-31   # one issue, every locale
    python3 tooling/scripts/audit-newsletter-locales.py 2026-10-31 ta ha   # named locales only

Newsletters are outside `check-translation-parity.py`'s COLLECTIONS, so this is
the gate that covers them. Expected metadata is derived from the English page
rather than hardcoded per issue, so it keeps working as issues are added.
"""
import re
import sys
import glob
import yaml
import unicodedata


def slug(h):
    s = h.strip().lower()
    keep = []
    for c in s:
        cat = unicodedata.category(c)
        if cat[0] in ('L', 'N', 'M') or c in ' -_':
            keep.append(c)
    s = ''.join(keep)
    s = re.sub(r'[\s]+', '-', s).strip('-')
    return s


def iso(value):
    """YAML may hand back a datetime or a string; normalise to a string."""
    if value is None:
        return ''
    return value.isoformat() if hasattr(value, 'isoformat') else str(value)


def split_frontmatter(text, probs):
    if not text.startswith('---\n'):
        probs.append('no frontmatter')
        return {}, ''
    end = text.find('\n---\n', 3)
    if end < 0:
        probs.append('frontmatter not closed')
        return {}, ''
    try:
        fm = yaml.safe_load(text[4:end]) or {}
    except Exception as e:
        probs.append(f'YAML: {e}')
        return {}, ''
    return fm, text[end + 5:]


def audit(path, en_path):
    """Return a list of problems for one translated issue."""
    probs = []
    try:
        t = open(path, encoding='utf-8').read()
    except FileNotFoundError:
        return ['missing file']
    en = open(en_path, encoding='utf-8').read()

    fm, body = split_frontmatter(t, probs)
    efm, ebody = split_frontmatter(en, [])
    if probs:
        return probs

    for k in ('title', 'issue', 'created', 'summary', 'status', 'type', 'spotlight',
              'translation_of', 'source_updated', 'translation_note'):
        if k not in fm:
            probs.append(f'missing {k}')
    if 'reviewed_by' in fm:
        probs.append('reviewed_by should be dropped')

    # Metadata that must match the English issue exactly.
    for k in ('issue', 'status', 'type'):
        if fm.get(k) != efm.get(k):
            probs.append(f'{k}={fm.get(k)!r} (english {efm.get(k)!r})')
    if fm.get('spotlight') != efm.get('spotlight'):
        probs.append(f"spotlight={fm.get('spotlight')!r}")
    if fm.get('translation_of') != f'newsletters/{en_path.rsplit("/", 1)[-1][:-3]}':
        probs.append(f"translation_of={fm.get('translation_of')}")

    en_updated = iso(efm.get('updated'))
    src = iso(fm.get('source_updated'))
    if src != en_updated:
        probs.append(f'source_updated={src} (english updated={en_updated})')

    created = iso(fm.get('created'))
    # Older translated issues carry `created` only; a missing `updated` is not a
    # defect, and an empty string here used to fail every page that omitted it.
    updated = iso(fm.get('updated')) or created
    if not (created >= en_updated[:10] and updated >= created):
        probs.append(f'created/updated {created} / {updated} predate the English issue')

    ai = fm.get('ai_assist')
    if not (isinstance(ai, list) and ai and isinstance(ai[-1], dict)
            and ai[-1].get('role') == 'translation'):
        probs.append('missing ai_assist translation entry')

    # Structure.
    for name, pat in (('links', r'\]\('), ('h2', r'^## '), ('h3', r'^### '),
                      ('bullets', r'^- ')):
        a, b = len(re.findall(pat, ebody, re.M)), len(re.findall(pat, body, re.M))
        if a != b:
            probs.append(f'{name} {b}!={a}')

    eu = re.findall(r'\]\((https?://[^)]+)\)', ebody)
    tu = re.findall(r'\]\((https?://[^)]+)\)', body)
    # A translated issue may point at /<loc>/concepts/ where the English one
    # points at /concepts/. Both reach the same page, so compare the destination
    # rather than the string: a locale-prefixed link is not a missing link.
    loc = path.split('/')[1]
    eu = [u.replace(f'/aied/{loc}/', '/aied/') for u in eu]
    tu = [u.replace(f'/aied/{loc}/', '/aied/') for u in tu]
    missing = [u for u in eu if u not in tu]
    extra = [u for u in tu if u not in eu]
    if missing:
        probs.append(f'missing {len(missing)} URLs e.g. {missing[:2]}')
    if extra:
        probs.append(f'extra URLs {extra[:2]}')

    # Notice line.
    note = fm.get('translation_note')
    first = next((l for l in body.strip().splitlines() if l.strip()), '')
    if note and note.strip() not in first.replace('*', ''):
        probs.append('first line is not the notice')

    # In-page anchors must resolve to the slugs of the translated headings.
    heads = [m.group(2) for m in re.finditer(r'^(##) (.+)$', body, re.M)]
    ids = {slug(h) for h in heads}
    anchors = re.findall(r'\]\(#([^)]+)\)', body)
    dead = sorted({a for a in anchors if a not in ids})
    if dead:
        probs.append(f'{len(dead)} unresolved anchor(s) e.g. {dead[:3]}')

    if not body.lstrip().startswith('*'):
        probs.append('body does not start with italic notice')
    return probs


def main():
    args = [a for a in sys.argv[1:]]
    issues = [a for a in args if re.match(r'^\d{4}-\d{2}-\d{2}$', a)]
    locales = [a for a in args if a not in issues]
    if not issues:
        issues = sorted(
            p.rsplit('/', 1)[-1][:-3]
            for p in glob.glob('content/en/newsletters/*.md')
        )
    locs = locales or sorted(
        p.split('/')[1]
        for p in glob.glob('content/*/newsletters')
        if p.split('/')[1] != 'en'
    )

    failures = 0
    checked = 0
    for issue in issues:
        en_path = f'content/en/newsletters/{issue}.md'
        for loc in locs:
            path = f'content/{loc}/newsletters/{issue}.md'
            probs = audit(path, en_path)
            checked += 1
            if probs:
                failures += 1
                print(f'FAIL {loc} {issue}: ' + '; '.join(probs))
            else:
                print(f'ok   {loc} {issue}')
    print(f'{checked - failures}/{checked} clean')
    return 1 if failures else 0


if __name__ == '__main__':
    sys.exit(main())
