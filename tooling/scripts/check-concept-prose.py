#!/usr/bin/env python3
"""Check concept-page narrative prose for redundancy and over-complication.

Concept pages are read by instructors and educational developers first, so the
narrative has to stay readable as it grows. Weaving new findings in is the intended
way pages grow, which makes this the failure mode to watch: a page can accumulate
correct sentences and still become worse to read.

Scope matters. The corpus already contains long sentences written before this check
existed, so judging whole pages would fail forever and teach nothing. This check
therefore judges the lines a change ADDS (via `git diff`), and treats the page as a
whole only for redundancy, which is a property no single line can be judged on.

  FAIL  duplicate sentence        - an added sentence that repeats one already on the
                                    page (>= 80% shared content words): redundancy
  FAIL  added sentence > 55 words - a new sentence long enough to lose the reader
  WARN  narrative grew > 15%      - the page is getting heavier, check it still flows.
                                    Growth is measured outside the canonical
                                    `## Foundational evidence` section: the research
                                    base is budgeted separately (max 900 words) so
                                    adding it does not trip this warning.
  WARN  added paragraph > 150 w   - a wall of text in a bulleted-page idiom

Usage:
    python3 tooling/scripts/check-concept-prose.py <concept-slug> [...]
    python3 tooling/scripts/check-concept-prose.py --changed
"""
from __future__ import annotations

import os
import re
import subprocess
import sys

WIKI = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
CONCEPTS = os.path.join(WIKI, 'content', 'en', 'concepts')

SENTENCE_MAX = 55
PARAGRAPH_MAX = 150
SIMILARITY = 0.80
GROWTH_WARN = 0.15
FOUNDATIONAL_HEADING = re.compile(r'^##\s+Foundational evidence\s*$', re.M)
FOUNDATIONAL_MAX = 900

STOP = set("""a an the and or but if then than that this these those of to in on for with as at by
from into over under about it its is are was were be been being has have had do does did not no
so such can could may might will would should their there they them we our you your i he she his
her which who whom what when where why how more most much many other some any each both few also
only just even still yet because while during between within without across per via""".split())

CONNECTED = re.compile(r'^##\s+Connected\s+(Concepts|Articles)\s*$', re.M)


def read(path: str) -> str:
    with open(path, encoding='utf-8') as fh:
        return fh.read()


def narrative(text: str) -> str:
    """Body above the first Connected section, frontmatter stripped."""
    if text.startswith('---'):
        parts = text.split('\n---', 1)
        if len(parts) == 2:
            text = parts[1]
    m = CONNECTED.search(text)
    return text[:m.start()] if m else text


def foundational_span(text: str) -> tuple[int, int] | None:
    """Span of the canonical Foundational evidence section, if present."""
    m = FOUNDATIONAL_HEADING.search(text)
    if not m:
        return None
    nxt = re.search(r'^##\s+', text[m.end():], re.M)
    end = m.end() + nxt.start() if nxt else len(text)
    return m.start(), end


def narrative_without_foundational(text: str) -> str:
    """Narrative minus the canonical foundational-research section.

    Foundational evidence has its own budget. Counting it as narrative growth makes
    every page that gains a proper research base look like bloat.
    """
    span = foundational_span(text)
    if not span:
        return text
    start, end = span
    return text[:start] + text[end:]


def strip_markup(line: str) -> str:
    line = re.sub(r'^[-*]\s+', '', line.strip())
    line = re.sub(r'\*\*([^*]+)\*\*', r'\1', line)
    line = re.sub(r'\[\[[^\]|]+\|([^\]]*)\]\]', r'\1', line)
    line = re.sub(r'\[\[([^\]]+)\]\]', r'\1', line)
    return line


def sentences(body: str) -> list[tuple[str, int]]:
    """(sentence, line index) for prose lines, excluding label fragments.

    A line like `**Label.** Sentence one. Sentence two.` yields only the sentences
    after the label, and a `Label — sentence` form yields only the sentence, so the
    label can never be mistaken for a duplicate of the sentence it introduces.
    """
    out: list[tuple[str, int]] = []
    for i, raw in enumerate(body.split('\n')):
        line = raw.strip()
        if (not line or line.startswith('>') or line.startswith('#')
                or line.startswith('|') or line.startswith('---')):
            continue
        text = strip_markup(line)
        # drop a leading label: the segment before the last em dash, if it carries
        # no sentence-ending punctuation of its own
        if ' \u2014 ' in text:
            head, _, tail = text.rpartition(' \u2014 ')
            text = tail if not re.search(r'[.!?]\s', head) else text
        for s in re.split(r'(?<=[.!?])\s+', text):
            s = s.strip()
            if len(s.split()) >= 6:
                out.append((s, i))
    return out


def content_words(s: str) -> set[str]:
    words = []
    for w in s.split():
        w = w.strip(".,;:()\"'\u2014-")
        if w and w.lower() not in STOP and len(w) > 2:
            words.append(w.lower())
    return set(words)


def paragraphs(body: str) -> list[str]:
    return [b.strip() for b in re.split(r'\n\s*\n', body)
            if b.strip() and not b.strip().startswith('#') and not b.strip().startswith('>')]


def _render_form(line: str) -> str:
    """A line as the READER sees it, for change detection.

    Retargeting a wikilink while keeping its label (`[[old-slug|label]]` ->
    `[[new-slug|label]]`) renders identically, so it is not new prose. A rename
    sweep touches every line carrying the old slug, and without this the gate
    reports the pre-existing long sentences on those lines as freshly added --
    nine false defects on the 2026-10-02 rename.

    A display-text change (`[[slug]]` -> `[[slug|label]]`, or the reverse) is
    also not new prose: the sentence is the same one, only the link's label
    differs. Both forms canonicalise to `[[target]]`, so a label sweep is not
    charged with re-adding every sentence it touches. Sentences the change
    really does add still diff as additions.
    """
    return re.sub(r'\[\[([^\]|]+)(?:\|[^\]]*)?\]\]',
                  lambda m: f'[[{m.group(1).strip()}]]', line)


def added_lines(slug: str) -> list[str]:
    """Lines this change adds to the concept page's narrative.

    A changed line counts as added only if its rendered form is new; a line that
    differs from its predecessor solely by a wikilink target is not an addition.

    A page with no HEAD version (new or renamed) has no diff to read, so its whole
    narrative counts as added -- otherwise a brand-new concept page is reported as
    clean because `git diff` says nothing about an untracked file.
    """
    path = f'content/en/concepts/{slug}.md'
    head = subprocess.run(['git', 'show', f'HEAD:{path}'],
                          cwd=WIKI, capture_output=True, text=True)
    if head.returncode != 0:
        try:
            return narrative(read(os.path.join(WIKI, path))).splitlines()
        except OSError:
            return []
    out = subprocess.run(['git', 'diff', '-U0', 'HEAD', '--', path],
                         cwd=WIKI, capture_output=True, text=True).stdout
    removed: list[str] = []
    added: list[str] = []
    for l in out.split('\n'):
        if l.startswith('-') and not l.startswith('---'):
            removed.append(_render_form(l[1:]))
        elif l.startswith('+') and not l.startswith('+++'):
            # Frontmatter is machine-readable metadata, not prose. Adding a slug to
            # `connected_articles:` rewrites one long YAML line, which this gate
            # otherwise charges as a new 75-word sentence. Skip frontmatter keys.
            if re.match(r'^[a-z][a-z0-9_]*:\s', l[1:]) or l[1:] == '---':
                continue
            added.append(l[1:])
    # Consume a prior line for each addition that merely retargeted a link.
    pool = list(removed)
    lines = []
    for l in added:
        form = _render_form(l)
        if form in pool:
            pool.remove(form)          # same rendered text -> not new prose
            continue
        lines.append(l)
    return lines


def head_narrative_words(slug: str) -> int | None:
    out = subprocess.run(['git', 'show', f'HEAD:content/en/concepts/{slug}.md'],
                         cwd=WIKI, capture_output=True, text=True)
    if out.returncode != 0:
        return None
    return len(narrative_without_foundational(narrative(out.stdout)).split())


def changed_slugs() -> list[str]:
    """Concept pages created, edited or renamed in the working tree since HEAD.

    Two gaps this closes (both hit on the 2026-10-02 rename):
    - a DELETED page still appears in `git diff --name-only`, and the checks then
      fail on a page that is intentionally gone. Skip paths absent from disk; a
      rename is covered by its destination, which does exist.
    - a NEW page is untracked, so `git diff` alone never sees it and it goes
      unchecked until commit. `git ls-files --others` picks it up, mirroring
      run-gates.py's own changed-file detection.
    """
    paths: set[str] = set()
    for cmd in (['git', 'diff', '--name-only', 'HEAD', '--', 'content/en/concepts'],
                ['git', 'diff', '--name-only', '--cached', 'HEAD', '--', 'content/en/concepts'],
                ['git', 'ls-files', '--others', '--exclude-standard', '--', 'content/en/concepts']):
        out = subprocess.run(cmd, cwd=WIKI, capture_output=True, text=True).stdout
        paths.update(p for p in out.split() if p.endswith('.md'))
    slugs = {os.path.basename(p)[:-3] for p in paths
             if os.path.exists(os.path.join(WIKI, p))}
    # A connected-list-only migration does not touch the prose this gate judges.
    import connected_migration
    skip = connected_migration.migration_only_set(
        [f'content/en/concepts/{s}.md' for s in slugs])
    return sorted(s for s in slugs if f'content/en/concepts/{s}.md' not in skip)


def main(argv: list[str]) -> int:
    if not argv:
        print(__doc__.strip())
        return 2
    slugs = changed_slugs() if argv == ['--changed'] else argv
    if not slugs:
        print('OK - no changed concept pages to check.')
        return 0

    failures = 0
    warnings = 0
    for slug in slugs:
        path = os.path.join(CONCEPTS, slug + '.md')
        if not os.path.exists(path):
            print(f'{slug}: no such concept page')
            failures += 1
            continue
        body = narrative(read(path))
        sents = sentences(body)
        new = added_lines(slug)
        new_set = set()
        for l in new:
            text = strip_markup(l)
            if ' \u2014 ' in text:
                head, _, tail = text.rpartition(' \u2014 ')
                text = tail if not re.search(r'[.!?]\s', head) else text
            for s in re.split(r'(?<=[.!?])\s+', text):
                if len(s.split()) >= 6:
                    new_set.add(s.strip())

        # 1. redundancy: an ADDED sentence repeating an existing one.
        # Compare by POSITION, not by string identity: two identical sentences on
        # different lines are exactly the duplicate this check exists to catch.
        existing: list[tuple[str, set[str], int]] = []
        for s, idx in sents:
            cw = content_words(s)
            if len(cw) >= 4:
                existing.append((s, cw, idx))
        reported: set[str] = set()
        for i, (s, cw, idx) in enumerate(existing):
            if s not in new_set or s in reported:
                continue
            for j, (prev, pcw, pidx) in enumerate(existing):
                if i == j or not pcw:
                    continue
                overlap = len(cw & pcw) / min(len(cw), len(pcw))
                if overlap >= SIMILARITY:
                    print(f'{slug}: DUPLICATE SENTENCE ({overlap:.0%} overlap, '
                          f'lines {pidx} and {idx})\n'
                          f'    added: {s[:160]}\n    exists: {prev[:160]}')
                    failures += 1
                    reported.add(s)
                    break

        # 2. over-long sentences, among added lines only
        for s in new_set:
            n = len(s.split())
            if n > SENTENCE_MAX:
                print(f'{slug}: ADDED SENTENCE {n} WORDS (max {SENTENCE_MAX}): {s[:160]}')
                failures += 1

        # 3. paragraph walls among added lines
        for p in paragraphs('\n'.join(new)):
            n = len(p.split())
            if n > PARAGRAPH_MAX:
                print(f'{slug}: WARNING added paragraph of {n} words (max {PARAGRAPH_MAX})')
                warnings += 1

        # 4. narrative growth vs HEAD, excluding the separately budgeted
        # Foundational evidence section
        old_n = head_narrative_words(slug)
        if old_n:
            new_n = len(narrative_without_foundational(body).split())
            if (new_n - old_n) / old_n > GROWTH_WARN:
                pct = 100 * (new_n - old_n) / old_n
                print(f'{slug}: WARNING narrative grew {pct:.0f}% '
                      f'({old_n} -> {new_n} words)')
                warnings += 1

        # 4b. Foundational evidence has its own ceiling (and its own canonical
        # header); it is not part of the narrative-growth calculation above.
        span = foundational_span(body)
        if span:
            start, end = span
            n = len(body[start:end].split())
            if n > FOUNDATIONAL_MAX:
                print(f'{slug}: WARNING Foundational evidence is {n} words '
                      f'(max {FOUNDATIONAL_MAX})')
                warnings += 1

    print()
    if failures:
        print(f'FAIL - {failures} prose defect(s) across {len(slugs)} concept page(s). '
              'Shorten the added sentence or drop the redundant one.')
        return 1
    print(f'OK - {len(slugs)} concept page(s): added prose has no duplicate or over-long '
          f'sentences' + (f' ({warnings} warning(s))' if warnings else '') + '.')
    return 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))