---
name: moved-prose-gate-repair
description: "Use when moved prose trips the concept prose gates."
category: research
version: 1.0.0
author: hermes-agent
license: MIT
metadata:
  <AGENT_KEY>:
    tags: [wiki, concept-pages, gates, editorial]
    related_skills: [concept-page-umbrella-rewrite, concept-page-splitting, page-body-transplant, wiki-page-prose-gates]
---

# Making moved prose pass the concept gates

## When to Use

- You split a concept page, transplanted a body to another slug, or rewrote a page wholesale.
- `check-concept-prose` reports ADDED SENTENCE or DUPLICATE SENTENCE on text that has been published for
  months.
- `check-concept-integration` reports a page carrying an article as a bare list entry after a rewrite.
- A new page passes locally but `--changed` says `OK - no pages in scope`.

## Why everything reads as new

The gate looks for a HEAD version of the file. A new file has none, so its entire narrative is charged as
added prose (`added_lines()` in `check-concept-prose.py`). Moved paragraphs therefore have to satisfy the
rules that applied to new prose, not the rules they were grandfathered under. Budget for a prose pass on
any move: a 10,000-word move needed 17 sentence splits and four duplicate repairs.

## Procedure

1. **Stage the new file before running `--changed` gates.** An untracked page is invisible to
   `git diff HEAD`, so the gate prints `OK - no pages in scope` and you learn nothing. `git add -N` (or a
   full `git add`) first.
2. **Run the prose gate on the page directly** while iterating:
   `python3 tooling/scripts/check-concept-prose.py <slug> [...]` — it takes slugs without `--changed`.
3. **Split every sentence over 55 words at a boundary it already has.** Semicolons, em dashes and
   `, and` / `, while` / `: ` already separate two claims in this corpus's style; splitting there changes
   no wording and drops no coefficient. Do not shorten by deletion.
4. **Fix duplicates by writing the claim once.** See the mechanism below.
5. **Wrap moved H3s in an H2.** Material lifted from the middle of a page usually starts with `###`, which
   leaves a page whose first heading is level 3. Insert a section heading ("## The evidence base") before
   the first moved block; the structure gates check heading order, not just presence.
6. **Re-sync the connected lists, in both directions.** After a rewrite the host may list articles it no
   longer mentions, and the new page may cite articles missing from its list. `check-concept-integration`
   fails on the first; no gate catches the second until link or parity work does.
7. **Follow the screen record when evidence moves.** `concept-screen.yaml` is keyed by article and records
   `integrated: [concept-slug]`. If the paragraph that satisfied an entry moved to another page, move the
   slug there, add the old slug under `no_change:`, and add a clause to `reason` naming the new page in
   the form `new-slug (''term'' N): was missing <the gap>`. `check-concept-screen` validates both the
   reason wording and a recorded decision for every candidate.
8. **Bump and report.** `updated` and `source_updated` both move on the host and on any page whose
   narrative changed; then state the translation debt in pages, not adjectives.

## The duplicate detector divides by the shorter sentence

Overlap is shared content words over `min(len(a), len(b))`, so a short sentence fully contained in a
longer one scores 100%. Two consequences:

- **A bold lead-in must not be restated by its own bullet.** `**Dependency tracks self-efficacy, not
  skill.**` followed by a sentence that re-explains dependency and self-efficacy is a duplicate against
  itself. Write the claim once — lead or sentence, not both.
- **`et al.` fragments sentences.** The tokenizer splits after `et al.` and leaves a fragment beginning
  `(2026) show that …`, which then competes with the sentence it came from. Do not anchor a split on a
  citation label, and prefer `[[slug|Author (Year)]]` inside a sentence to a separate citation clause.

## Sync connected lists from the body

Run this after composing either page; it appends every article the narrative links that the frontmatter
omits, and it is safe to re-run.

```python
import os, re, sys
for path in sys.argv[1:]:
    text = open(path, encoding='utf-8').read()
    m = re.match(r'^---\n(.*?)\n---\n', text, re.S)
    fm, body = m.group(1), text[m.end():]
    arts = {f[:-3] for f in os.listdir('content/en/articles') if f.endswith('.md')}
    cited = []
    for slug in re.findall(r'\[\[([^\]|#]+)', body):
        slug = slug.strip()
        if slug in arts and slug not in cited:
            cited.append(slug)
    lst = re.search(r'^connected_articles: \[(.*?)\]\s*$', fm, re.M | re.S)
    have = [s.strip() for s in lst.group(1).split(',') if s.strip()]
    missing = [s for s in cited if s not in have]
    if missing:
        fm = fm[:lst.start(1)] + ', '.join(have + missing) + fm[lst.end(1):]
        open(path, 'w', encoding='utf-8').write('---\n' + fm + '\n---\n' + body)
        print(path, 'added', len(missing), missing)
```

The reverse direction has no script: a declared concept the page no longer links makes
`check-concept-first-mentions` fail. Recompute `connected_concepts` as the linked slugs that exist as
concept pages, excluding the page itself, or link the missing one in the prose.

## Pitfalls

- **US English catches the rewrite, not just the translation.** `programme` is the recurring offender in
  these pages; run `check-us-english.py` on the new files before the full suite, not after it fails.
- **A summary section duplicates the detail page it points to.** That is fine across pages and fatal
  within one: the gate only compares sentences inside the same file, so keep the umbrella's summary
  paraphrased and leave the numbers on the detail page.
- **Do not trust one green run.** The first full-suite pass after a move surfaces the cross-linking gates
  (`check-concept-integration`, `check-concept-screen`), which are article-driven and only fire once
  frontmatter or narrative changes make their inputs "changed".
