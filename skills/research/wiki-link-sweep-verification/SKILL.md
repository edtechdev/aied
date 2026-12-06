---
name: wiki-link-sweep-verification
description: "Use when verifying a batch inline-link sweep before commit."
category: research
version: 1.0.0
author: AI agent
license: MIT
metadata:
  <AGENT_KEY>:
    tags: [wiki, wikilinks, gates, verification, sweep]
    related_skills: [screened-link-sweep, wiki-inline-links, gate-debt-sweep]
---

# Verifying a batch inline-link sweep

Companion to `screened-link-sweep` (screen-decision bookkeeping) and `wiki-inline-links` (the per-page
pass). This carries the checks that only bite on a **multi-page `--apply` run**, in the order they are run.

## When to Use

- You just ran `inline_link_scan.py … --apply` over a set of pages and are about to commit.
- The request is "check for links that can be added to the pages added recently".
- A link pass turned a previously green gate red on pages you only meant to link.
- A resource page reports zero suggestions and you are inclined to believe it.

## Scope the sweep by frontmatter, and confirm the collections

Build the slug list from `created:` in the frontmatter, never from file mtime, and pass the slugs
explicitly. Then confirm the script's collection list: it must include `resources`. Resource pages are
narrative pages with the same linking convention, and a scanner that walks only `articles`/`concepts`/
`faqs` reports nothing for them while a page like `skillnet` carries "open-source" unlinked in its first
sentence with only the Connected Concepts list linking it. A zero-suggestion result on a resource is a
claim to check against the script, not a clean page.

## Guard the insertion target, not just existing links

A guard that only detects `[[` … `]]` will insert a concept into a markdown link destination and ship
`/articles/owston-ai-tutor-pro-[[pedagogy]]-privacy-trust-2026/` and
`/[[ai-education|aied]]/resources/mindrouter/` — the href is now a 404 with brackets in it. `is_in_link`
must treat all three as no-go zones:

- a markdown destination, i.e. a `](` with no `)` after it before the match position;
- an inline code span (odd number of backticks earlier on the same line);
- a bare URL / `www.` token.

After every run, verify independently of the script:

```python
for m in re.finditer(r'\]\(([^)]*)\)', text):
    assert '[[' not in m.group(1), m.group(1)
```

## Three gates a link pass reds by construction

1. **`check-summary-plain-language.py` — "practice bullet has no audience label".** A link inserted inside
the bold label (`- **[[educational-technology-developers|Edtech developers]].** …`) means the bullet no
longer starts with a plain audience name. Keep labels plain; link the same concept in the bullet's body
prose instead.
2. **`check-concept-screen.py --changed` — "concept candidate(s) with no recorded decision".** Any inline
link on an article created on or after `concept_screen.since` is a screened candidate, so one sweep
produces dozens of failures naming concepts you never touched. Append the new slugs to each entry's
`no_change` in `concept-screen.yaml` and extend the reason with what actually happened: "inline-link pass
added first-mention links to a, b, c; referential, not claims, not re-screened". Then say in the report
that a real screen of those pairs is queued — a record that reads as a screening never performed is the
padding the gate exists to catch.
3. **`check-concept-prose.py` / timestamp gates** — see `screened-link-sweep`; revert the page rather than
rewriting its prose inside a link sweep.

## Triage the diff by phrase, not by page

Group inserted links by `(display, target)` and read the risky classes first, because the same alias
error repeats across a batch:

- **product and organization names** — `Teacher Hive`, `AI Education Labs`, `Google Analytics`,
  `Learning Design Alliance`, `Society for the Teaching of Psychology`, `MBS Cultural Analytics Assistant`;
- **quoted text and instrument names** — a definition inside quotation marks, `Artificial Intelligence
  Anxiety Scale`;
- **adjective and verb senses** — `gamified` (not game-based learning), `readability` (a grade level, not
  reading pedagogy), `explanation quality` (an instructor's explanation, not XAI), `philosophical` (an
  idiom), `prompting` of groups or students (not prompt engineering), `video generation` in a modality list.

Revert with plain `str.replace('[[slug|label]]', 'label')` — no regex — and add the `(phrase, slug)` pair
to `REJECT_PAIRS` in the same change so the next batch cannot re-apply it. Sample the *bulk* insertions too
(`pedagogical`, `curriculum`, `self-report`, `longitudinal`, `professional development`) by reading two or
three sentences each; a systematic error there is invisible in a per-page review.

## Closeout order

1. Revert the wrong links and add the `REJECT_PAIRS` entries; sync the script to its repo mirror.
2. Full-file verification over every touched page: no self-links, no heading links, balanced brackets, no
   nested brackets, and every target resolving to a concept, article, FAQ, resource or redirect.
3. `run-gates.py --changed` until green, then commit **content and tooling separately** — a scanner fix in
   the same commit as 120 page edits hides which change a later bisect needs.
