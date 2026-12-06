---
name: review-paper-ingestion
description: "Use when ingesting a systematic or scoping review."
version: 1.0.0
author: hermes-agent
license: MIT
category: research
metadata:
  <AGENT_KEY>:
    tags: [wiki, ingest, reviews, synthesis, facets]
    related_skills: [paper-batch-ingestion, article-page-gate-shapes, wiki-article-page-skeleton, concept-screen-record-authoring]
---

# Ingesting a review instead of a study

A secondary source needs a different page from a primary one: there is no sample to describe, no effect to
report, and the honest limits are the review's own method rather than its statistics. The procedure below is
the primary-source procedure with four substitutions, plus one screening trap that only reviews create.

## When to Use

- A systematic review, scoping review, meta-analysis-with-framework or conceptual review arrives as a PDF.
- Several reviews of the same construct are landing in one batch and the pages risk restating each other.

## Frontmatter: the two fields that always fail

`page_kind: [synthesis]` and `research_method: [literature review]`. There is no `systematic review` value
for either field, and the two are easy to conflate because the paper calls itself one. A conceptual review
with no pooling is still `synthesis`. Facets should name what the review is ABOUT (its roles, its theory
families, its constructs), not the review as a method.

## Key Findings lead with the corpus, then the contribution

Findings a review page can support: how many studies, over what years, from which databases and designs;
the taxonomy or framework the review proposes; the distribution across that taxonomy; and what the review
says it cannot conclude. Findings it cannot support: effects, effect sizes, or "X improves learning". Write
`31 of 48 systems at moderate autonomy` (a description of the corpus) but never `autonomy improved
learning` unless the review pooled an effect and said so.

## Four sections that replace the primary-study ones

1. A method section after Key Findings ("What the review covers" / "How the review was done"): databases,
years, inclusion rules, how many studies, and the coding-reliability check if the authors report one.
2. The substance: the taxonomy, roles or framework in prose, with the counts the authors give.
3. A section on where the argument stops: what a classification cannot show, what the sample excluded.
4. Limitations: no effect size, heterogeneity, thin subgroups, non-exclusive categories, conceptual work
excluded by construction. Name the paper's own admissions before adding your own.

## Screening: a second review of the same construct is a restatement risk

Before weaving, grep the candidate concept page for the statistics already there. If it already carries an
autonomy or role distribution from a sibling review, a third set of counts restates rather than adds, and
the screen should dismiss that page with the count that proves it (for example `agentic-ai ('autonomy' 25)`
with a note that Raman et al. already reports 57.1% unspecified). Weave where the review supplies a
DISTINCTION the page lacks (risk versus observed substitution; a named redistribution frame), not where it
supplies another frequency table.

## Reviews disagree quietly, and the page must say so

Two reviews of the same literature can hold different claims about evidence quality (one reports
reliability coefficients, another applies no quality weighting). Say which is which on each page rather
than merging them into one confident voice; a reader comparing the two pages should be able to see that
they are not measuring the same thing.

## Checklist before commit

- `page_kind` is `synthesis`, `research_method` is `literature review`.
- Key Findings describes the corpus and the contribution, with no effect claims.
- The Limitations section carries the review's own admissions plus the structural gaps.
- The screen dismisses any concept page that already holds the same statistics, with the count.

## Related

Section shapes and bullet labels: `article-page-gate-shapes`. Facets and title: `wiki-article-page-skeleton`.
Screen record wording: `concept-screen-record-authoring`. Batch procedure: `paper-batch-ingestion`.
