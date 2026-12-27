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
`academic-integrity` and `assessment` are `assessment`; `self-efficacy`, `self-regulated-learning`
and `metacognition` are `pedagogy`; `inclusive-learning` and `trust` are `ethics`; `governance` is `institutions`.
`educational-policy-ai` is not a `foundations` value; `validate-facets.py` names the owning section.
`ai-use-disclosure` belongs in `ethics`, not `assessment`; `feedback` is also `assessment`, not
`pedagogy`, and `agentic-ai` is `foundations`, not `technology`. `ai-misuse-learning-harm` belongs in
`ethics`, not `foundations`; `institutional leaders` is not an `audience` value (use `institutions`),
and `civil engineering education` is not a `discipline` value (use `engineering education`).
`teacher-education` is not a
`discipline` enum value, and discipline values are spaced strings: use `language learning` (not
`language-learning`) and `math education` (not `math-education`); use `professions education` for
pre-service or in-service professional training. A validator error naming
the owning section is authoritative: move the value to that field rather than deleting it.

`research_method` is not a facet section. Its values are lowercase, space-separated labels in the
`enumList` in `src/content.config.ts`, for example `survey`, `structural equation modeling`,
`longitudinal study`, `design and evaluation study`, `theoretical analysis`, `instrument
development`, `delphi`, `literature review`, `action design research`, `policy analysis` and
`thematic analysis`. Registry-looking values such as `quantitative-research` or
`longitudinal-research` fail even when those concepts exist elsewhere. There is no `mixed methods`
token in the current enum; use `survey` for a mixed-method survey or `design and evaluation study`
for a mixed-method evaluation. `delphi study` -> `delphi`, `systematic review` -> `literature
review`, and `design-based research` -> `action design research`.

Run `level:` is its own enum, distinct from `discipline:`. Its values are `primary education`, `secondary` (not `secondary education`), `k 12`, `higher ed`, `undergraduate`, `graduate`, `middle school`, `preschool`, `adult learning` and `special education`; do not infer a spaced label from the concept slug.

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

## Derived totals and near-duplicate sentences

`verify-number-grounding.py` checks literal tokens in `raw/papers/`. If the source states a sample only as its components ("34 teachers and 83 adult educators"), writing the summed total ("117 respondents") fails even though the arithmetic is right. Write the components as printed, or a total that appears verbatim in the raw text; never compute a sample size, percentage, or difference for prose.

`check-concept-prose.py` rejects an added concept-page sentence at 80% token overlap with an existing sentence, even when the wording differs. Paraphrasing does not clear it: drop the shared tokens and state only the distinguishing question or result in a much shorter sentence. Inspect the reported line in the existing page before rewriting; cutting one clause often leaves overlap above threshold. Shared descriptors such as the country, sample, and statistical method can by themselves hold overlap above 80%; rewrite around the analytic contrast and omit those descriptors rather than rearranging the same study summary. **The overlap check also runs between sentences inside the added block itself.** A weave paragraph that states the study's measure and then repeats that wording in its closing caveat (`...scored higher on a researcher-developed comprehension test...` followed by `The comprehension test was researcher-developed, and classes were intact.`) fails against itself even though both sentences are true. Reword the caveat to name a different design property (for example, `Outcomes rest on a study-authored test, and the classes were not randomized.`) rather than restating the instrument; then rerun the gate.

## Screen dismissals need numeric evidence

Every slug in `integrated` needs its own `"was missing ..."` phrase. A discipline or level page
listed in `no_change` also needs page-specific numeric evidence, for example
`higher-ed ("engineering" 4) is the setting.` A generic `"is the setting"` or `"many"` fails. Get
the count with:

```bash
grep -oiF '<keyword>' content/en/concepts/<page>.md | wc -l
```

Keep the ignored slug as a plain list item under `no_change` and put the evidence in the same block's
`reason:` field as `vocational-education ('vocational' 8)`. Replacing the plain slug with a
parenthesized item makes the gate report the candidate as having no recorded decision, while putting
a sentence title instead of a page keyword still fails the evidence check.

## Audience labels and self-reference wording

`check-summary-plain-language.py` expects each practice label to be plain bold text. Do not put a
wikilink inside the bold label (`- **[[educational-technology-developers|Educational technology
developers]].**` fails). Keep the label plain and link the concept later in the sentence, for example
`- **Educational technology developers.** [[educational-technology-developers|Development teams]]
should ...`.

`check-self-reference.py` treats corpus-level wording such as "the corpus is dominated by North
American and European work" as the page referring to itself. Anchor the claim to the specific study
or evidence instead ("their 50 included studies are dominated by ...").

When the weave text adds words such as "labour" or "grey" to a concept page, gate 13 fails even if all
new article scans pass. Run `check-us-english.py` on the changed English concept paths as well as the
article slugs, and fix only the body prose, never the Citation or the verbatim `title:` field; a
British spelling in the paper's own title stays because the title must match the raw source.

## Author name matching is case-sensitive

`check-article-style.py` matches names from the Citation against the first synthesis sentence with a
case-sensitive regex. A citation printing `AL-Nasa’h` and a synthesis writing `Al-Nasa’h` fail even
though the surname is correct. Use the Citation's exact form in the synthesis; do not rewrite a
correctly mixed-case surname just to satisfy the check. A synthesis that opens with an initial before the surname (`M. Kamelabad et al. (2026)`) can also fail the author-named check while `Kamelabad et al. (2026)` passes; lead with the surname and keep initials in the Citation. All-caps citation names (`XIE`, `LIU`) are the
separate case covered in `paper-batch-ingestion`.

## Tool invocation pitfalls

`run-gates.py --help` starts the gate suite instead of printing usage and can occupy the tool until
timeout. Read the script, or run a real mode such as `--changed`. Run the targeted article and
concept checks first so a failure names the page rather than a gate number.
