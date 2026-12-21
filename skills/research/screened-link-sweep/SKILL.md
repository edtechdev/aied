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

   `concept-screen.yaml` is a top-level list of entries, not a dict with an `articles` key. A synthesis-only sweep (`wiki-inline-links` Step 6d) follows the same rule at the blockquote level: keep a `(slug, target, term)` log for every inserted link, then add `no_change` for every new unrecorded pair in one record rewrite before rerunning `check-concept-screen.py --changed`.

   Anything outside that union (and outside the page's facet values) needs a decision first, or the
   mention stays unlinked. Measured volume: 461 articles scanned, 4,416 unlinked summary mentions,
   about 250 linkable without new decisions.

   For a large batch, delegate the review rather than running `--apply`: give each editor ~15–20
   slugs, the linking rules, and a per-page candidate brief built from TWO sources — (1) the page's
   declared-but-never-linked facet concepts with the matched alias phrase and a context snippet
   (discipline/level values too: "mathematics" → `math-education`, "university" → `higher-ed`; the
   first-mention gate skips those fields and single-word aliases, so a page can pass it with its own
   subject unlinked — see `wiki-inline-links` Step 6c), and (2) the scanner's report-mode suggestions.
   The scanner report alone is both too noisy (practice-bullet bold labels, bare "writing"/"bias") and
   too conservative; editors sent it alone left most pages' declared concepts plain. Editors insert
   reviewed links in body prose only. Editors never touch `concept-screen.yaml` — they see only their
   own page set, so parallel YAML rewrites keep the last writer's change and drop the rest. They
   report the slugs they linked; the parent recomputes the declared-concept coverage audit and the
   `candidates − decided` diff over the whole batch with the gate helpers and rewrites the record once.
2. **Record decisions in the shape the gate parses.** For a pointer, the reason reads
   `<page> ('<keyword>' N): a first-mention link in the synthesis, not a new claim` — vaguer wording is
   rejected. When the target is a newly created concept page, articles that only link to it from their
   own prose are pointers (`no_change`); only articles whose findings are woven into the concept page's
   narrative are `integrated`. `concept-screen.yaml` is gitignored: never stage it.

   **Repairing the record after a reviewed kept-link sweep.** When links were inserted anyway (each
   read in context and kept), add the undecided candidate targets to the article's `no_change` list
   rather than reverting. Compute the candidates with the gate's own helpers so the shapes match:
   import `concept_candidates(text, concept_slugs)`, `declared_labels(text)`,
   `has_page_evidence(reason, slug)` and `label_slug` from
   `tooling/scripts/check-concept-screen.py` (via `importlib`, it is a script not a package). For a new
   candidate that is a declared `discipline`/`level` label, append an evidence snippet
   `slug ('<keyword>' N)` to the entry's `reason` (count the keyword in the concept page for that
   slug — existing entries use page-side counts); other candidates need no evidence in the reason,
   though writing the same `slug ('<keyword>' N)` for every dismissal matches the existing record. Back up the YAML first, rewrite it with
   `yaml.safe_dump(entries, sort_keys=False, allow_unicode=True)`, then re-run
   `check-concept-screen.py --changed` until it passes. The record is local only — CI has no file
   and SKIPs the gate — so the failure only shows on the machine that holds it.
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

- **Never splice `no_change` lines or reason evidence into `concept-screen.yaml` with regex/sed.** Entries mix
  folded `>-` reasons with inline single-quoted and plain scalars. An insertion that omits a newline merges
  list items (`- profile-analysis  - secondary-education`), and appending evidence after a closing quote
  leaves the whole file unparseable (`yaml.parser.ParserError`). Back up the file, load with `yaml.safe_load`,
  append the decision dictionaries, and dump with `yaml.safe_dump(entries, sort_keys=False, allow_unicode=True)`.
  If a line-based update did run, re-parse immediately; on failure restore the backup and reapply through YAML
  rather than hand-repairing dozens of blocks.
- **Pre-filter a wide sweep by the article-style gate, and apply links only to clean pages.** A
  changed-page run audits the whole file: a 209-page level-link sweep surfaced 106 pre-existing style
  failures (number-heavy syntheses, missing APA author openings) unrelated to the links. Before
  inserting, run `check-article-style.py` on the candidate slugs, write the failing set to a skip
  file, apply the sweep only to the rest, and report the skipped set as separate style debt. Do not
  fold style rewrites into the link pass; reverting the link edits and reapplying to the passing
  subset is faster and keeps the gates honest.
- **Resolve level labels before auditing unlinked concepts, and dedupe targets per page.** `level:
  [middle school]` and `level: [secondary]` both resolve through `src/data/metadataLinks.ts` to
  `secondary-education`, while `k 12` resolves to `k-12` and `graduate` to `graduate-education`;
  `declared_unlinked_audit.py` mirrors this map. Dedupe concept targets before inserting or two
  values produce two links at the same phrase. Skip capitalized proper-name matches for `higher-ed`
  (`University of …`) and never link bold audience labels in practice bullets.
- **`inline_link_scan.py --apply` does not consult the screen record.** It links every
  non-denylisted match across the page set and thereby creates candidates the record never decided:
  a blanket pass over a week of articles produced hundreds of links and 155 undecided-candidate
  failures, and had to be reverted. Restrict targets to the article's decided set
  (`integrated` ∪ `no_change`) or run the scanner in report mode and insert reviewed links only; if
  you do apply wide, the deliverable is a new `no_change` decision for every pair it linked.
- **Inserting a link makes its whole line "added" for the prose gate.** `check-concept-prose.py` diffs
  against `HEAD`, and its canonical form changes whenever a link is inserted, so a sentence over 55
  words that was legal yesterday is reported as a new over-long sentence today. Measured on the concept
  corpus: 163 of 264 pages carried 529 such sentences, so a link-only pass over those pages fails en
  masse. Two honest options: (a) revert the links on that line, or (b) when the sweep is also a clarity
  pass, make splitting the sentence part of the editor's job — give each editor the page's sentence list
  (`check-concept-prose.py` helper `sentences(narrative)` flags `>55` words) and require every edited line
  to end with all sentences ≤55 words. Never leave the link in and hope; check each page with
  `check-concept-prose.py <slug>`. Concept pages have no `concept-screen.yaml` entry — their link pass
  answers only to this prose gate plus US-English and self-reference.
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
