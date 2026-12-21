---
name: wiki-ingest-gate-decisions
description: "Use when ingest gates reject facets or finding prose."
category: research
version: 1.0.0
author: hermes-agent
license: MIT
metadata:
  <AGENT_KEY>:
    tags: [wiki, ingest, gates, facets, prose]
    related_skills: [wiki-ingest-verification, wiki-typed-facet-repair, wiki-page-prose-gates]
---

# Wiki ingest gate decisions

Use this alongside `wiki-ingest-verification` for the check order and `wiki-typed-facet-repair` for
the full facet procedure. These are the decisions that repeatedly cost an extra edit cycle during an
ingest.

## Facet fields and `research_method` are different vocabularies

Facet fields (`foundations`, `pedagogy`, `technology`, `assessment`, `ethics`, `institutions`) take concept slugs
from `src/data/facetVocab.ts`. A concept belongs to exactly one registry section; the section is not
inferable from its name. Current examples: `ai-literacy` and `cognitive-offloading` are `foundations`;
`academic-integrity` and `assessment` are `assessment`; `self-efficacy` and `self-regulated-learning`
are `pedagogy`; `inclusive-learning` and `trust` are `ethics`; `governance` is `institutions`.
`educational-policy-ai` is not a `foundations` value; `validate-facets.py` names the owning section.
A validator error naming the owning section is authoritative: move the value to that field rather
than deleting it.

`research_method` is not a facet section. Its values are lowercase, space-separated labels in the
`enumList` in `src/content.config.ts`, for example `survey`, `structural equation modeling`,
`longitudinal study`, `design and evaluation study`, `theoretical analysis`, `instrument
development`, `delphi`, `literature review`, `action design research`, `policy analysis` and
`thematic analysis`. Registry-looking values such as `quantitative-research` or
`longitudinal-research` fail even when those concepts exist elsewhere. There is no `mixed methods`
token in the current enum; use `survey` for a mixed-method survey or `design and evaluation study`
for a mixed-method evaluation. `delphi study` -> `delphi`, `systematic review` -> `literature
review`, and `design-based research` -> `action design research`.

Run `python3 tooling/scripts/validate-facets.py` before reading the prose. It validates the whole
corpus in seconds and names the section or enum that rejected the value.

## Key Findings has a coefficient budget

`audit-article-sections.py` rejects a Key Findings list when most items carry coefficients; five of
eight is enough even if `check-summary-plain-language.py` passes. State each finding in words in Key
Findings and put beta, R², confidence intervals, and p values in the body's results section. A
percentage such as "the model explained 65% of the variance" is prose, not a coefficient, and can
stay in the finding.

## Split prose in the English page and its twin

`check-concept-prose.py` caps an added paragraph at 150 words and a sentence at 55. When you split a
paragraph or sentence to satisfy it, make the same structural split in the Spanish twin. Parity
compares section and paragraph shape as well as links, so an English-only split produces a warning
or a failing twin. Re-run `check-translation-parity.py --page <slug> --locales es --strict` after the
split.

## Screen dismissals need numeric evidence

Every slug in `integrated` needs its own `"was missing ..."` phrase. A discipline or level page
listed in `no_change` also needs page-specific numeric evidence, for example
`higher-ed ("engineering" 4) is the setting.` A generic `"is the setting"` or `"many"` fails. Get
the count with:

```bash
grep -oiF '<keyword>' content/en/concepts/<page>.md | wc -l
```

## Tool invocation pitfalls

`run-gates.py --help` starts the gate suite instead of printing usage and can occupy the tool until
timeout. Read the script, or run a real mode such as `--changed`. Run the targeted article and
concept checks first so a failure names the page rather than a gate number.
