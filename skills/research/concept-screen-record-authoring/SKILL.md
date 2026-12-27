---
name: concept-screen-record-authoring
description: "Use when writing concept-screen.yaml entries."
category: research
---

# Writing a screen record the gate will accept

The concept screen decides, per incoming article, which concept pages change and which do not. Those
decisions live in `concept-screen.yaml` at the repo root and `check-concept-screen.py` validates them. A
gate failure here is almost never a wrong decision — it is a decision written without the evidence string the
checker looks for, so write the record in the shape the checker parses on the first pass.

## When to Use

- New article pages have been drafted and the screen has not been recorded yet.
- `check-concept-screen.py` reports "no recorded decision", "no page-specific grep evidence", or "was missing".
- A batch added pages after an unattended ingest already screened the same papers.

## Entry shape

```yaml
- article: <article-slug>
  date: "YYYY-MM-DD"
  integrated: [<concept-slug>, ...]        # pages you actually edited
  no_change: [<concept-slug>, ...]         # every other candidate, decided and dismissed
  reason: "<concept-slug>: was missing <gap>. <other-slug> ('<keyword>' N); ..."
```

The `reason` carries two different jobs and both are mandatory:

- **For each integrated page**, a gap sentence naming what the page lacked: `<slug>: was missing …`. Listing the
  slug in `integrated` without that sentence fails as "was missing" even when the weave is in place.
- **For every dismissed discipline or level page the article declares** (higher-ed, k-12, primary-education,
  vocational-education, math-education, and the rest), a grep count from that page's own text:
  `<slug> ('<keyword>' N)`. One keyword per article is enough, as long as it is a word the page actually carries.

## Normalize candidate names to slugs

Candidates come from two places that both need normalising before they go in the record:

- **Facet values** carry spaces: a level facet reads `k 12`, `higher ed`, `primary education`. The checker
  matches the page filename, so write `k-12`, `higher-ed`, `primary-education`. Normalize with
  `re.sub(r'\s+','-',v.lower())` on both the `no_change` list and the evidence strings in `reason`; a reason
  that says `k 12 ('video' 3)` fails while `k-12 ('video' 3)` passes.
- **Facet fields beyond the seven theme sections**: `level`, `audience`, `page_kind`, `research_method`, and also
  `institutions` and `ethics` for policy or governance papers. Enumerate candidates from all twelve field
  names, not the seven theme sections — a paper with `institutions: [governance, educational-policy-ai]` will
  otherwise come back as "no recorded decision" on a value you never saw.

## Counts must come from the page, not from memory

Open each dismissed concept page and count the keyword with a case-insensitive regex; a plausible-looking
number that was not measured is the kind of record that passes once and misleads later. Use a phrase from
the page's body prose, not a section heading or bold label: for a dismissed `discipline:` or `level:`
page the checker rejects heading-only evidence as no page-specific grep evidence, even when the heading is
counted. Pick a distinctive content phrase the page actually carries (for example `practice-proximal
competence` or `developmental appropriateness`). **Each dismissed discipline or level page needs its own `<slug> ('<keyword>' N)` pair in `reason:`.** One keyword for that page is enough, but an article that declares two label pages gets one count for each; the checker tests every `no_change` label separately, so one shared count fails the second slug. Pages that do not exist still get an entry with a count
of 0 — the checker asks for a decision, not for a page.

## Write the whole file once

Load with `yaml.safe_load`, replace or append the batch's entries, and `safe_dump` a single time. Repeated
load-modify-dump cycles are how a long record file loses key order or an unrelated entry. Never hand-splice a
YAML block whose `reason` is typed as a single-quoted string: an apostrophe inside the prose (for example
`students' own`) closes the scalar early and leaves the record unparsable. Build the entry as a Python dict
and let `yaml.safe_dump` quote the scalar; keep a backup before rewriting the file if you edit it directly. When an article's
slug changed during a merge, drop the old entry first: a decision recorded against a slug that no longer
exists keeps the gate comparing against a page that is gone.

**Anchor any edit on the batch's own `- article: <slug>` block, not on a line pair.** Long-lived entries share
short sequences — `- k-12` followed by `- quantitative-research` appears in dozens of them — so a
string-replace keyed on a pair matches an earlier entry, and a `count == 1` assert either fires (cheap) or,
without the assert, silently edits a different article's decision. Extend an existing entry by rebuilding
its whole block from parsed YAML, and add a late-discovered candidate by rewriting that entry's `reason`
string rather than splicing text into the middle of it; both keep the file valid and the diff readable.

## Pitfalls

- **`integrated` means the concept page names the article**, typically in `connected_articles`. A concept
  linked only from the article's own prose is a candidate, not an integration — record it as dismissed.
- **An existing entry's `integrated` list is a claim to verify, not a completed weave.** A source screened
  in an earlier pass (for example, while only its raw text existed) can leave a record naming a concept page
  that was never edited because the article page did not exist yet. When the page is finally written, check
  each `integrated` slug for the new article in the page's prose and `connected_articles`; if absent, either
  weave it now or replace the entry with the current decisions. The gate reports this as `claims integration
  into <concept>, but that page does not mention it`.
- **A green run does not mean the screen was consulted.** `--changed` compares only newly changed articles; a
  record written for the previous batch keeps an older page green without describing it.
- **Re-run after each group of edits while iterating.** The gate reports every failure at once, which hides
  which edit fixed which problem.
- **Programmatic appends to an existing block must respect YAML scalar boundaries.** Inserting a new
  candidate before `  reason:` needs a newline before its `  - <slug>` line (otherwise the previous item
  and new one merge as `- a  - b`), and evidence appended to a folded `>-` reason must go inside that
  scalar before its final period. Appending after a single-quoted reason's closing quote breaks parsing.
  If a targeted script invalidates the file, restore the backup and re-emit entries with
  `yaml.safe_dump` rather than layering more patches; run `yaml.safe_load` or
  `check-concept-screen.py` immediately.
- **Let the gate enumerate the candidates, then count.** Write `integrated` and the dismissals you are sure
  of, run `check-concept-screen.py --changed`, and it names every remaining candidate as
  "N concept candidate(s) with no recorded decision: <slug>, <slug>". Those are usually the article's own
  `foundations`, `assessment` or `pedagogy` values — pages that look like context rather than candidates.
  Adding them with a measured count is one pass; reconstructing the list by reading the article's frontmatter
  in your head misses the umbrella fields every time.
- **The record is gitignored on this repo, so it is a local gate.** `git add concept-screen.yaml` fails
  (ignored path) and CI runs with no record at all, where the checker skips rather than fails. Commit the
  pages it justifies, not the file; do not conclude from a green CI run that the screen was consulted.

## Related

Choosing which pages qualify: `concept-weave-screening`. Applying the decisions to prose:
`concept-weave-application`. Other gate wording shapes: `gate-record-formatting`, `wiki-page-prose-gates`.
