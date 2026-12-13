---
name: pre-build-tree-probes
description: "Use before a build: probe defects no gate sees."
category: research
metadata:
  <AGENT_KEY>:
    tags: [wiki, gates, build, frontmatter, translations]
    related_skills: [article-install-gate-checklist, paper-batch-ingestion, translation-wave-repair-pass, wiki-ingest-gate-decisions]
---

# Probes to run between "gates passed" and "build"

A green `run-gates.py` run means the content gates are satisfied, not that the tree will build or that a
screen is complete. These probes are cheap and deterministic, and each one has failed a finished batch.
Run them after the gate suite and before `build-locales.sh` / `build-site-lean.sh`.

## 1. Duplicate YAML keys in frontmatter

Two `contributors:` lines (or any repeated key) pass every gate and then kill Astro content sync with
`composeNode` / `Map keys must be unique`. Appending a locale block onto an English block duplicates
`contributors:`; a child that rebuilds frontmatter from English then keeps the twin's line. Scan
top-level keys over the changed or installed tree:

```python
import glob, re
for p in glob.glob('content/<loc>/**/*.md', recursive=True):
    t = open(p, encoding='utf-8').read()
    end = t.find('\n---\n', 4)
    seen = set()
    for i, line in enumerate(t[:end].splitlines()[1:], 2):
        m = re.match(r'^([A-Za-z_][A-Za-z0-9_]*):', line)
        if m and m.group(1) in seen:
            print(p, 'dup', m.group(1), 'line', i)
        elif m:
            seen.add(m.group(1))
```

Removing the later line and re-running the gate suite is the whole fix; re-gate after the dedupe,
because the repaired file is part of the change set and the earlier green run predates it.

## 2. Required translation keys

Translations require `ai_assist` even when the English page has none. A delta child that rebuilds
frontmatter from English deletes the key and leaves the entries orphaned under the previous key. The
parity gate reports `frontmatter missing ai_assist` for exactly those pages; the fix is inserting the
`ai_assist:` line above the first `  - model:` entry, not re-authoring the block.

## 3. Screen candidate coverage

`check-concept-screen.py` enumerates candidates as every typed facet value that names a concept page
**plus** every inline wikilink. Facet values are slugified, so `level: higher ed` is the candidate
`higher-ed`. A missing candidate fails with `1 concept candidate(s) with no recorded decision: <slug>`
after the record already looks complete — recompute the candidate set from the page, not from the brief:
facet values that resolve to `content/en/concepts/<slug>.md`, union every `[[target]]` in the body.
Each `no_change` needs a count from that page (`grep -oiF '<keyword>' <page> | wc -l`) and each
integration needs a `was missing ...` clause.

## 4. Printed-value grounding

`verify-number-grounding.py` matches strings in `raw/papers/<slug>.md`. A synthesized span such as
"20 of roughly 170-290 resources" fails on both endpoints when the source prints `172,64` and
`286.91`; so does a rounded `0.63` where the table says `0.632456`. Quote a value the raw text prints
verbatim — an average with its SD is usually the cleanest — and keep a printed decimal comma as printed.
`--changed` skips untracked pages, so `git add` new files before this probe and treat a suspiciously
clean result on a fresh page as a skip rather than a pass.

## 5. Findings shape and list formatting

`audit_recent_articles.py --since <date>` wants Key Findings as a numbered list of five to seven
contiguous items; bullets fail as `Key Findings uses bullets`, and a blank line between items turns it
into one-item lists. Invoke the list checker with the wiki path first, then slugs:

```bash
python3 skills/research/wiki-inline-links/scripts/check_list_formatting.py . <slug>
```

New article pages also carry `ai_assist` (role `drafting`), `contributors: [editor]` and
`evidence_context` from creation; the two gates that want them report separate defects that read like
optional metadata.

## 6. Twins left behind by a weave

After a weave, every locale twin of the touched concept is behind until a translation pass reaches it:
parity reports `wikilink target multiset differs` and a paragraph-count drift as **warnings**, not
failures, and the gate suite still passes. Copy the English `connected_articles` line into every twin so
the facet comparison holds, and report the body lag as queued locale work rather than claiming parity.
