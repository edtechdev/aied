---
name: wiki-multilingual-weave-closeout
description: "Use when a weave must reach all locale twins safely."
category: research
version: 1.0.0
author: hermes-agent
license: MIT
metadata:
  <AGENT_KEY>:
    tags: [wiki, translation, frontmatter, closeout]
    related_skills: [paper-batch-ingestion, locale-translation-closeout, frontmatter-batch-edit-safety]
---

# Closing out a multilingual concept weave

Use when a new article changes an English concept page and the same `connected_articles:` line must reach every locale twin, while only one locale (often Spanish) is being brought to parity. The English prose and the frontmatter line are separate deliverables; a batch that syncs one and not the other leaves warnings that look like content failures.

## Procedure

1. **Finish and verify the English concept page first.** Add the article to `connected_articles`, append a complete `ai_assist` item (`model`, `role`, `date`, `agent`), bump `updated`, and run `check-concept-prose.py --changed` and `check-concept-first-mentions.py --changed`.
2. **Propagate the exact English line.** For every locale twin, replace the whole `connected_articles:` line with the English line. Do not rebuild each twin from its own prior list; ordering and links diverge, and body parity cannot repair a frontmatter mismatch. Verify line equality across all twins as a separate check. Then run `check-translation-parity.py --changed`; if the concept page still fails, copy every mismatched English facet list it names (`pedagogy:`, `foundations:`, `connected_faqs:`, `connected_concepts:`) with `python3 tooling/scripts/facet_copy.py <concept> '<exact English line>' --replace`, not just `connected_articles:` (which the weave helper may already have synced). Each copy must print `failed: 0`; do not hand-edit every twin, and do not assume the weave helper refreshed these other lists.
3. **Translate the locale you are closing.** Insert the translated paragraph at the same anchor as the English insertion. Set `source_updated` to the English page's `updated` value and `updated` to the translation edit time, then append a translation `ai_assist` item. Run `check-translation-parity.py --page <concept> --locales <locale> --strict` until it prints `0 failing, 0 warning(s)`.
4. **Measure locale currency, not just parity.** Run `check-translation-staleness.py --list` and confirm the locale has no stale pages. Report the number of remaining twins and their parity warnings as queued translation work; do not imply every locale is current.
5. **Stage content only.** `concept-screen.yaml` may be gitignored by design; `git add content concept-screen.yaml` aborts and can leave the commit unrun. Stage `content/` and commit through the repo wrapper.

## The concept-screen record

The record is YAML, not frontmatter. Its `reason` values are single-quoted scalars; embedded grep evidence written as `('online' 8)` terminates the scalar and makes `check-concept-screen.py` die with a `ParserError` before it reports any content defect. Use double quotes inside (`("online" 8)`) or double the single quotes.

If a locale or level page is dismissed, write page-specific evidence such as `higher-ed ("undergraduate" 14)`; the gate rejects a bare setting dismissal.

## Pitfalls

- **Do not stop at frontmatter propagation.** The English prose changed, so every twin gets paragraph warnings until its body is refreshed. The frontmatter line is not evidence that a twin is current.
- **Do not translate every locale to silence warnings.** Close the locale you were asked to close, report the rest as queued work, and leave their existing bodies alone.
- **`--changed` is a no-op on a clean tree.** After committing, verify a named page with `--page` and an explicit locale; the `--changed` form only sees the working tree.
- **A capped parity printer hides the scale.** Use `--limit` large enough to enumerate the failing pages before claiming completion.
- **Commit the record?** Only if `git ls-files concept-screen.yaml` shows it tracked. An ignored record still gates locally but never reaches CI.
