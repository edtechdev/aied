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
number that was not measured is the kind of record that passes once and misleads later. Pages that do not
exist still get an entry with a count of 0 — the checker asks for a decision, not for a page.

## Write the whole file once

Load with `yaml.safe_load`, replace or append the batch's entries, and `safe_dump` a single time. Repeated
load-modify-dump cycles are how a long record file loses key order or an unrelated entry. When an article's
slug changed during a merge, drop the old entry first: a decision recorded against a slug that no longer
exists keeps the gate comparing against a page that is gone.

## Pitfalls

- **`integrated` means the concept page names the article**, typically in `connected_articles`. A concept
  linked only from the article's own prose is a candidate, not an integration — record it as dismissed.
- **A green run does not mean the screen was consulted.** `--changed` compares only newly changed articles; a
  record written for the previous batch keeps an older page green without describing it.
- **Re-run after each group of edits while iterating.** The gate reports every failure at once, which hides
  which edit fixed which problem.

## Related

Choosing which pages qualify: `concept-weave-screening`. Applying the decisions to prose:
`concept-weave-application`. Other gate wording shapes: `gate-record-formatting`, `article-page-gate-shapes`.
