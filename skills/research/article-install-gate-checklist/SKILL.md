---
name: article-install-gate-checklist
description: "Use when installing drafted article pages past the gates."
category: research
version: 1.0.0
author: hermes-agent
license: MIT
metadata:
  <AGENT_KEY>:
    tags: [wiki, ingestion, gates, frontmatter]
    related_skills: [paper-batch-ingestion, delegated-batch-drafting, wiki-page-prose-gates]
---

# Installing drafted article pages without a gate round trip

A subagent drafts the body; the parent writes frontmatter, installs, and clears the gates. The draft
usually arrives clean on prose and dirty on the fields no brief mentions. Run this checklist in order —
each item fails a gate that the previous one does not see.

## Procedure

1. **Write the frontmatter yourself**, from the live vocabularies, not from the brief: `src/data/facetVocab.ts`
   for the five concept facets, `src/content.config.ts` for `research_method`, `page_kind`, `level`,
   `audience`, `evidence_context`. A slug being real is not enough — it must sit in that field's section, and
   the fields are not interchangeable: `curriculum-design`, `feedback` and `assessment` read like pedagogy
   values and are not, `feedback` may appear under `assessment` but never under both `assessment` and
   `pedagogy` on one page, and a paper about feedback quality tempts all three at once. Derive the principles
   line from where the paper's claim actually sits (`foundations`, or `pedagogy` with a pattern value) rather
   than from its topic noun, and run `validate-facets.py` before any other gate — it names the field and the
   offending value, which is faster than reading four errors after the prose is final.
2. **Add the declaration fields every new page needs**, or three separate gates fail after the prose is
   finished and the page looks done:
   - `contributors: [editor]` — `check-ai-disclosure.py` fails any page created after the disclosure
     cutoff that carries `ai_assist` but names no human reviewer.
   - `evidence_context:` — `check-evidence-context.py` requires one on every page created after its own
     cutoff: `educational` for classroom studies, `non_educational` for lab, clinical and workplace work,
     `mixed` when both.
   - `published:` as a **quoted string** (`"2024"`), never a bare year: the content schema reads a bare
     four-digit value as an integer and the build dies at content sync after every local gate is green.
3. **Escape currency.** `check-currency-escapes.py` fails any paragraph whose `$` would open inline math —
   `$0.50` renders as LaTeX and swallows the rest of the line. Write `\$0.50`. A page about incentives
   (payoffs, prices, credits) is the common case.
4. **Give every practice bullet an audience label.** The plain-language gate rejects
   `- **Shorten verification instead of lengthening explanation.**` because the bold lead is a claim, not a
   role; the form is `- **Instructional designers.** <claim>`. Cheap to fix before the run, expensive after,
   because the page reads fine to a human.
5. **Link every concept the synthesis names, including by a synonym.** The first-mention gate matches the
   concept's sense, not its slug: a review called a "PRISMA systematic review" and a chatbot called
   "dialogue systems" are first mentions of `meta-analysis-systematic-review` and `conversational-ai` and
   must be linked in the `> **Synthesis:**` blockquote.
6. **Whitelist only concept slugs in the drafting brief.** `evaluation` is a `page_kind` value and
   `higher-ed` is a level label; a child handed either writes `[[evaluation|evaluation]]` and the section
   audit fails with `wikilink target does not exist`.
7. **Stage before gating.** `--changed` reads `git diff HEAD`, so an untracked page is invisible and every
   gate prints a clean result for work it never read. Gate by identity, not by path: the number-grounding
   check resolves the raw record from a bare slug, so passing a file path prints
   `[no raw source found - cannot verify]` — a silent no-op that reads like the page's numbers were fine —
   while the same page by slug reports what it actually checked.

## Screen-record mechanics

- **Quote the reason string.** `concept-screen.yaml` is parsed as YAML; a `reason:` value written inside
  single quotes breaks at the first `('keyword' 3)` clause, because the inner quotes end the scalar. Emit
  it as a JSON string or double-quote it and double every inner `'`.
- **Append exactly once.** A failed write followed by a retry leaves two entries for the same article; the
  gate reads the first, so the corrected verdict is silently ignored and the failure looks unfixed. Grep
  for `- article: <slug>` before appending and expect one hit.
- **Downgrade rather than weave under pressure.** When the gate says a claimed integration's page does not
  mention the article, the honest fix is usually `no_change` with a page-specific count, not a paragraph
  added to satisfy the checker.

## Splitting a page is a separate decision

Installing a detail page is the wrong fix for a page that is merely long. A split is legitimate only when
 the detail page owns a different **activity or object** (defining literacy vs building it); a page that
owns the same concept's **evidence** — `<host> Research`, `<host> Evidence` — reads as a duplicate and is
undone mechanically.

## Report

Name the gates that failed and what each wanted, then the commit. A batch that needed a second gate round
is worth saying out loud: the next session learns which fields the brief must carry.
