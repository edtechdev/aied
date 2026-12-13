---
name: gate-scope-and-evidence
description: "Use when a gated sweep's scope or record format is wrong."
category: research
version: 1.0.0
author: AI agent
license: MIT
metadata:
  <AGENT_KEY>:
    tags: [gates, scoping, records, sweeps]
    related_skills: [gate-suite-parity, gate-record-formatting, gate-debt-sweep, corpus-edit-integrity]
---

# When a gated sweep fails on scope or on wording

Two things make a scoped gate run lie: **what counts as changed**, and **what shape the record must
have**. Both produce red runs that look like content failures and are neither. Diagnose which one you
are in before editing prose.

## 1. Know what `--changed` actually selects

It diffs the **working tree against HEAD** (plus untracked files). Consequences, in order of how much
time they cost:

- **CI is structurally vacuous for page gates.** CI checks out a clean tree, so `run-gates.py --changed`
  selects nothing and only corpus-level gates run. A green CI run is not evidence that any page gate
  examined a page. The same is true locally the moment you commit: a green `--changed` after a commit
  proves nothing about that commit. Run the scoped suite **before** committing, or run it on an explicit
  slug list built from `git log --name-only origin/main..HEAD`.
- **A metadata-only sweep is the largest scope you will ever open.** Adding one frontmatter line to every
  page (a `doi:` backfill, a retagged facet) puts thousands of legacy pages into scope, and the page gates
  then audit prose those pages never had to satisfy. Expect four classes: unlinked first mentions,
  practice sections without audience labels, `created` stamps later than the adding commit, and numbers the
  grounding check cannot find in the raw source.
- **Those failures are pre-existing debt, not regressions.** Say so in the commit message and fix them —
  they are real — but keep the debt repair in its own commit so the metadata change stays reviewable.

## 2. Decide the fix per gate, not per page

Group the run's failures by gate before touching anything; each gate collapses with one technique:

| failure reads as | technique |
| --- | --- |
| `created` after its commit | `git log --diff-filter=A --format=%cI -- <path>` and write it back |
| number not in the raw source | re-read the raw page; delete or replace the number, never invent a source |
| first mention unlinked | wrap the first occurrence inside the synthesis blockquote |
| record lacks evidence | generate the count from the article body (see 3) |
| bare list entry on a concept page | drop the entry from `connected_articles:` in every locale, or weave it |
| practice section shape | merge or split bullets to the house count |

## 3. Evidence strings are regexed, so quoting decides

Counts go in **double quotes**: `slug ("keyword" 12)`. The gate's pattern is
`\(\s*['\"][^'\"]{2,40}['\"][^)]*\d`, and the quoted run may contain no quote characters — a
single-quoted YAML scalar turns `('keyword' 12)` into `(''keyword'' 12)`, which never matches. One
substitution converts a stale record wholesale:

```python
new, n = re.subn(r"\(''([^'\"]{2,40})''\s+(\d+)\)", r'("\1" \2)', record_text)
```

Count in the **article body**, not the page: a keyword that appears only in facet metadata gives an
inflated count or zero. Keep a per-concept fallback list (`primary-education` -> `elementary`,
`grade`, `pupil`, `school`) before concluding the pairing is undecidable.

Missing-gap evidence is prose: `slug: was missing evidence that <the article's first key finding>`.
Deriving it from the page's own first finding keeps it truthful and takes seconds per record.

## 4. Editing a record you cannot recover

`concept-screen.yaml` is gitignored: `git checkout` cannot undo a bad write. Copy it to scratch first,
and after **every** scripted edit re-parse it:

```bash
python3 -c "import yaml; print(len(yaml.safe_load(open('concept-screen.yaml'))))"
```

Reasons fold over several lines in these records. Appending with `line.rstrip()[:-1] + tail + "'"` on
the `reason:` line puts the tail mid-scalar and breaks the document, with the parse error pointing at a
line hundreds away. Join the scalar's lines into one, escape apostrophes by doubling
(`replace("''", "\x00").replace("'", "''").replace("\x00", "''")`), close once, then parse.

## 5. Bulk list edits: scope the regex to the field

Rewriting `connected_articles: [...]` across locales is safe only when the match is anchored to the key
and stops at the closing bracket of that field. A pattern with `re.S` and a lazy `.*?` can run past the
frontmatter and delete hundreds of body lines per page; check with `git diff --stat` (a file showing
`0 insertions, N deletions` is a wipe, not an edit) before running the gate suite.

When a list edit is the only change to a concept page, the twin's `updated` still has to move — the
page-bump gate reports "narrative changed" for list-only edits.

## 6. Do not read `git status` during a sharded build

`build-site-sharded.sh` moves whole locale trees aside to `.content-hold` while each shard compiles, so
mid-build `git status` reports thousands of deleted files and `git diff --stat` shows deletions that are
not real. Every git inspection waits until the build process exits and the hold directory is gone.

## Related

Full-suite invocation order and post-push verification: `gate-suite-parity`. Record shape across all
gates: `gate-record-formatting`. Sweeping debt at scale with subagents: `gate-debt-sweep`. Proving a
scripted corpus edit lost nothing: `corpus-edit-integrity`.
