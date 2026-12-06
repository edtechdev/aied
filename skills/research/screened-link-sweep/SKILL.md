---
name: screened-link-sweep
description: "Use when adding inline links corpus-wide in a gated wiki."
category: research
version: 1.0.0
author: AI agent
license: MIT
metadata:
  <AGENT_KEY>:
    tags: [wiki, linking, gates, screening, corpus]
    related_skills: [wiki-link-bulk-editing, wiki-inline-links, gate-debt-sweep, concept-screen-record-authoring]
---

# Bulk inline links in a screen-gated corpus

## When to Use

- The maintainer reports missing inline links on many pages, or asks to sweep one concept across the corpus.
- You are about to insert the same link into dozens or hundreds of pages.
- A link pass has just failed a gate by naming concepts you never touched.

A wiki that screens sources against concept pages reads **inline links as candidate evidence**. Adding
`[[motivation|motivation]]` to an article's synthesis makes `motivation` a screened candidate for that
article, and a candidate with no recorded decision fails the screen gate *by name* — on hundreds of
articles at once. The errors read like broken links; they are bookkeeping.

## Procedure

1. **Scan for unlinked mentions, but classify by screen record before inserting.** Load the record and
   intersect the candidate targets with what each article has already been screened against:

   ```python
   sc = {e['article']: e for e in yaml.safe_load(open('concept-screen.yaml'))}
   allowed = set(sc[slug].get('integrated') or []) | set(sc[slug].get('no_change') or [])
   ```

   Anything outside that union (and outside the page's facet values) needs a decision first, or the
   mention stays unlinked. Measured volume: 461 articles scanned, 4,416 unlinked summary mentions,
   about 250 linkable without new decisions.
2. **Record decisions in the shape the gate parses.** For a pointer, the reason reads
   `<page> ('<keyword>' N): a first-mention link in the synthesis, not a new claim` — vaguer wording is
   rejected. `concept-screen.yaml` is gitignored: never stage it.
3. **Insert into the body only**, masked against existing links, never in frontmatter or headings. A
   substring guard on the raw file links inside YAML fields and produces `methods: [[benchmark|...]]`,
   which fails both the facet validator and the link checker.
4. **Run the changed-page gates before committing** — `run-gates.py --changed`. A hand-picked subset is
   not the suite CI runs.
5. **Expect pre-existing debt to surface on every page you touch** — a changed-page gate audits the
   whole file. Pages carrying an old date defect, an unlabeled practice bullet or a 2,000-word body
   fail once your link makes them "changed". Revert those files (`git checkout -- <path>`) rather than
   rewriting them in the same pass.

## Pitfalls

- **Inserting a link makes its sentence "added" for the prose gate.** `check-concept-prose.py` diffs
  against `HEAD`, so a 60-word sentence that was legal yesterday is reported as a new over-long
  sentence today. Revert that page's links; do not start rewriting its prose inside a link sweep.
- **A concept page whose narrative did not change must not get an `updated` bump**, and one whose
  narrative did change must — the bump gate fails in both directions.
- **Never run the sweep unguarded and then try to repair it.** An unguarded pass produced hundreds of
  screen failures plus prose, integration and timestamp failures, and a regex revert loop over FAIL
  lines destroyed more files than the sweep had touched. Per-page or per-small-batch application with
  a gate run between batches is the only reliable shape.
- **A phrase rejected corpus-wide is not a broken reject.** `REJECT_PAIRS` suppresses a word because one
  sense is wrong ("a benchmark of 68.0" is a threshold, not a benchmark suite). For the right sense on
  specific pages add `ALLOW_PAIRS[(page_slug, phrase, slug)]`, thread a `page` argument into
  `context_rejected(nar, s, e, tgt, page=None)`, and keep the global reject so the wrong sense stays
  suppressed everywhere else.
- **Report three numbers**: candidates found, links shipped, and the rule that blocked the rest. "4,416
  found, 250 shipped because every new link needs a screen decision" is an honest pass; "250 links
  added" invites the question of what happened to the other 4,000.
