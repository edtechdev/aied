---
name: parity-debt-scaleout
description: "Use when parity debt spans many pages across a locale."
version: 1.0.0
author: hermes-agent
license: MIT
category: research
metadata:
  <AGENT_KEY>:
    tags: [localization, parity, translation, deltas, fanout]
    related_skills: [parity-mechanical-repair, translation-delta-derivation, locale-parity-audit, translation-batch-fanout]
---

# Clearing parity debt at scale

Use when a locale must reach `0 failing, 0 warnings` against English and the count is in the hundreds of
warnings or well over a dozen pages. The per-page procedures live in `parity-mechanical-repair` (mechanical
defects) and `translation-delta-derivation` (producing the English diff); this skill is the measurement and
wave orchestration that keeps the job finite, plus the mistakes that make an "almost done" run take twice
as long.

## 1. Measure with the gate, never from its summary line

`--all` prints a few differences per page and then a literal `... and N more warning(s)`. Grepping its WARN
lines undercounts by an order of magnitude — a run whose summary said 299 warnings yielded 10 WARN lines and
7 apparent pages. Ask the gate per page instead:

```bash
python3 <AGENT>/research/parity-debt-scaleout/scripts/parity_inventory.py zh > /tmp/detail.txt
tail -1 /tmp/detail.txt          # "163 page(s) with issues, 0 error(s), 299 warning(s)"
```

The harness must `sys.path.insert(0, 'tooling/scripts')` before importing the gate (it imports
`connected_migration`), pass the English path as a `pathlib.Path` (a `str` dies on `read_text`), and call
`check_pair(en_path, loc, collection, slug)` for `(errors, warnings)`.

## 2. Separate staleness from shape

For every page the inventory names, decide which class it is before spending a translator on it:

- `missing={'x': 1}` with matching block tuples — the twin has the sentence and no link. Mechanical wrap.
- `paragraphs per section [...]` differing — the twin is missing blocks (delta work) or splits a glued
  block (a join, not a translation).
- `extra={'x': 1}` with empty `missing` — the twin over-links. Unwrap; see step 5.

## 3. Count the stale twins before promising a number

Stale means `updated` on the English page sorts after the twin's `source_updated`. This is the real size of
the job, and it is invisible in the warnings count: one locale showed 42 warnings while 169 of its 255
concept twins were stale behind a later ingest wave.

```python
en_upd = re.search(r'^updated: "?(.*?)"?$', en_text, re.M).group(1)
tw_src = re.search(r'^source_updated: "?(.*?)"?$', tw_text, re.M).group(1)
stale = en_upd > tw_src      # ISO 8601 strings compare lexicographically when offset is uniform
```

## 4. Fan the deltas out in byte-balanced bundles

Derive one diff per page (see `translation-delta-derivation`), then bundle by **diff bytes**, not page
count: ~26–28 KB and 3–5 pages per child, ten children per wave. Pages range from 13 to 114 diff lines, so
counting pages alone hands one child ten trivial hunks and another a whole new section.

- Write diffs into a **fresh** `draft_work/deltas/<locale>-<run>/` directory each run. Reusing the directory
  re-globs diffs for pages a previous wave already fixed, and the bundle report then shows a 50 KB bundle
  for one page that is no longer stale.
- Brief every child to build its output from the **working-tree twin**, not `HEAD`. The working tree holds
  uncommitted link repairs; starting from `HEAD` silently reverts them and the child reports a "pre-existing
  extra" that is really its own loss.
- A delta whose only body hunk is a link the twin already carries is a normal no-op: the staged file differs
  from the twin by the two frontmatter stamps and nothing else. Do not treat that as a failed task.

## 5. Order the repair passes, then measure once

1. Mechanical link placement across every page missing targets.
2. Delta waves, installing each wave before dispatching the next (the next wave's children read the tree).
3. One surplus-unwrap pass over the whole locale.
4. Block-shape repair for whatever paragraph vectors remain.
5. Full inventory again; hand-fix the residue.

Running the unwrap before the deltas installs means doing it twice: a count-driven placement wraps a phrase
the delta is about to link properly, and each such target ends up duplicated. `scripts/unwrap_surplus_links.py`
encodes the selection rule — unwrap the occurrence whose citation slug maps to an English line that does not
carry the target, then fall back to uncited lines.

## Pitfalls

- **Parity ignores frontmatter, so a frontmatter link is a silent no-op.** A placement script that searches the
  whole file can wrap a phrase in `summary:`, print `placed 1`, and leave the page failing with the identical
  `missing` set. Split at the closing `---`; search and count the body only.
- **Mechanical placement by count is not placement by sentence.** Wrapping the first unlinked occurrence
  satisfies the multiset and can put the link in a sentence English leaves plain — the page then passes only
  until the next delta adds the real link. Prefer the occurrence whose neighbouring citation matches.
- **When the label phrase does not exist, the whole sentence is missing or rendered differently.** `unresolved`
  from a placement script means exactly that; open the English line, take its citation slug, find the Chinese
  sentence carrying the same slug, and wrap the Chinese wording there by hand.
- **`0 failing` is not done.** Warnings carry staleness and shape; a locale at `0 failing, 42 warnings` still
  had 20 stale twins behind it.
- **Do not delete or recreate the deltas directory mid-run.** If stale diffs must go, write the new run to a
  new path; destructive cleanup in an unattended turn is refused and the bundle list silently keeps old files.

## Support files

- `scripts/parity_inventory.py` — per-page errors and warnings for one locale, no truncation.
- `scripts/unwrap_surplus_links.py` — remove over-placed links, choosing occurrences by citation correspondence.
