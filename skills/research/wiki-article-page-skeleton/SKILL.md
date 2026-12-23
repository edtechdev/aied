---
name: wiki-article-page-skeleton
description: "Use when writing a wiki article page's headings or facets."
version: 1.0.0
author: hermes-agent
license: MIT
category: research
metadata:
  <AGENT_KEY>:
    tags: [wiki, article-pages, frontmatter, facets, gates]
    related_skills: [wiki-batch-ingestion-qa, wiki-article-quality, paper-batch-ingestion, wiki-citation-format]
---

# The skeleton and metadata every wiki article page must carry

Use when creating an article page in the AI-in-education wiki (`<WIKI>`) or reshaping one.
The prose can be perfect and the page still fails a gate on a heading string or a facet value, and
both are decided BEFORE the prose. Siblings cover the writing procedure (`paper-batch-ingestion`),
per-page repair (`wiki-article-quality`), the narrative weave (`wiki-concept-narrative`) and the
citation line (`wiki-citation-format`); this one is the shape the gates enforce.

## The three failures the structure gate cannot see

`audit-article-sections.py` checks that the headings exist and are in order. It does not read the
title, it does not care how long the page is, and it accepts a Key Findings list made of
coefficients. Each of those shipped and had to be rewritten:

- **The title is the source's title, verbatim.** Not a headline you wrote after reading the paper, not
  a shortened version, not one with the subtitle dropped. Copy it from the PDF's first page or the raw
  record's `title:` field, keep its capitalization and any subtitle, and repeat the same string in the
  `## Citation` line. A page titled "Note-taking beat an LLM on reading comprehension" when the paper
  is "Effects of LLM use and note-taking on reading comprehension and memory" breaks the one link
  between the page and the thing it summarizes.
- **A rewrite starts from the source PDF.** `pdf-sources/<slug>.pdf` (or its `.pdf.txt`, the same
  text as `raw/papers/<slug>.md`) is re-read before the synthesis is rewritten; the previous draft
  is not authoritative. A sentence carried over from it is a sentence nobody checked.
- **The synthesis opens by naming the authors in APA style.** Its first sentence says who did the
  study with surnames and a year — `Campos et al. (2026) present...`, `Cervera (2026) asks...`,
  `Campos and Singleton (2026) fielded...` — never given names. A page that opens "In an
  asynchronous statistics course..." has no attribution in the one paragraph most readers read.
  `check-article-style.py --changed` fails it. The author-opening regex accepts only Latin-1 capitals (`A-ZÀ-Ý`), so a first surname beginning with a letter such as `Ş`, `Ž` or `Ł` may not count as a match even when the synthesis names the author correctly. In that case name a coauthor with an accepted capital in the first sentence (for example `Şimşek, Direkci, and colleagues (2026)`) or use one consistent ASCII spelling in both the citation and the opening; rerun the gate on the slug.
- **A summary is not a table flattened into prose.** The reader is an educational practitioner, not an
  encyclopedia reader: ask whether a teacher, coach or dean would act differently because of the
  number. Synthesis one or two numbers; each Key Findings item one at most, usually zero; body ~3
  numbers per 100 words with most paragraphs number-free. `check-article-style.py` warns above 4
  synthesis numbers / 2.5 per finding / 6 per 100 words and fails above 8 / 4.0 / 8 — an upper
  bound, not a target. Coefficients and test statistics live in the prose section and Limitations.
- **A survey that reports a percentage for every item still has to read as prose.** The density
  warning fires even when each percentage is a real finding, because the gate counts digits: write
  Key Findings in spelled proportions (`about two in five agreed…`, `more than nine in ten…`) and
  keep the exact percentages in the results section. When the warning names a section, measure each
  H2's digits per 100 words and trim the table-like section (drop sub-percentages, runner-up tools,
  optional breakdowns) instead of thinning the synthesis.
- **The citation must hyperlink the title.** A bare DOI or URL after the venue is not a link; wrap
  the title in `[*Title*](url)`. A citation containing a URL the title does not wrap fails
  `check-article-style.py`.
- **`## Key Findings` is the first H2 after the synthesis blockquote.** Always. Body sections go
  after it. A findings list buried at the bottom, above the citation, is invisible to a reader
  scanning for the answer.
- **Findings are claims, not statistics.** "Note-taking produced better learning than the chatbot
  alone" is a finding. "β = 1.92, d = 0.44, p < .001" is a table that lost its table. Keep
  coefficients in the body section that reports the model, and write each finding so a practitioner
  can act on it without decoding a symbol.
- **Practice bullets open with the audience.** `- **Instructors.** ...`, `- **Instructional
  designers.** ...`, `- **Administrators.** ...` — period inside the bold run; the colon form fails
  `check-summary-plain-language.py`. A bullet that starts with a verb and no actor could have been
  written for anyone, which is how a practice section becomes advice nobody owns.
- **Budget 750-1,000 words target; the gate ceiling is 2,000.** The soft cap is what an outlier may reach, not
  the target. A page over about 1,100 words is usually two pages or a page with a restated method
  section; cut before adding.

## Section skeleton, in order

Frontmatter, then the `> **Synthesis:**` blockquote, then these headings with these EXACT strings:

1. `## Key Findings` — 5-7 bold-numbered items.
2. The body sections — 3-4 prose H2s, titles free.
3. `## What this means for practice`
4. `## Limitations`
5. `## Citation` **last**.

- **Carry the paper's DOI in frontmatter.** `doi: "10.1016/j.caeai.2026.100647"`, bare, no
  `https://doi.org/` prefix, placed after `source_url:` / `venue:` / `published:` when those exist.
  It must match the DOI in the `## Citation` link exactly. Dedupe and re-ingest checks read this
  field, so a page without it is invisible to them; omit the field only when the source prints no
  DOI (some preprints and agency reports). arXiv abstract pages usually print a DataCite DOI
  (`10.48550/arXiv.<id>`), which belongs in frontmatter and the citation; do not assume "arXiv"
  means "no DOI."

- **A topical heading is not a substitute for a fixed one.** `audit-article-sections.py` matches the
  string, so `## What the sequence adds, and what it does not` in place of `## What this means for
  practice` fails as `missing section: What this means for practice` while the section exists and
  reads correctly. Put the framing in the prose under the canonical heading.
- **Do not start a prose H2 with `What this means for…`.** `audit-article-sections.py` treats any
  heading beginning that way as an older practice-type heading and reports a cleanup note even when
  the canonical `## What this means for practice` is also present. Title prose sections by their topic
  (`The educational picture for secondary schools and families`, `What the design can and cannot tell
  us`) and reserve `What this means for` for the canonical practice section.
- **Do not title a prose section `Limits and scope`, `Limitations and future work`, or `Constraints,
  ethics, and open questions`.** The same auditor treats a heading beginning with `Limits`/`Limit`/`Constraints`
  as an older limits-type heading and emits a cleanup note even when the canonical `## Limitations` also
  exists. Title the discussion by its topic (`What the evaluation does not settle`, `Institutional
  conditions and open questions`) and keep the exact `## Limitations` section separate.
- No H1 in the body (the title lives in frontmatter), no wikilinks inside headings, one blank line
  between bullet items and around blockquotes.
- Body budget is 750-2,000 words, frontmatter end to `## Citation`; the breakdown lives in
  `wiki-article-quality`.

## Facets are enums, not descriptors

`research_method`, `audience`, `level`, `discipline`, `category` are closed enums in
`src/content.config.ts` (`enumList(...)`); the concept-facet vocabulary is generated into
`src/data/facetVocab.ts`. Read the arrays before writing frontmatter.

- **Assign `discipline` from the course, program or population, not from convenience.** A
  course-level article gets the matching enum value (`psychology education` for a third-year
  psychology course, `cs education` for an introductory programming course, `english education`
  for adult ESL); leaving the field out hides the discipline page from the screen gate, which
  sees only declared fields and inline links. Set it before drafting, link the discipline page
  at its first synthesis mention, and screen the page like any other candidate.
- `research_method` takes the DESIGN's umbrella term: `survey`, `experiment`, `quasi-experiment`,
  `interviews`, `longitudinal study`, `theoretical analysis`, `position paper`, `structural equation
  modeling`. Describing the analysis instead of the design (`correlational analysis`, `mediation
  analysis`) fails `validate-facets.py` with `value ... is not in the research_method enum`. A
  cross-sectional mediation survey is `survey`.
- A concept slug belongs to exactly one facet SECTION (`pedagogy`, `technology`, `methods`,
  `foundations`, `ethics`); check which section owns it rather than filing by intuition, and never
  list one slug in two fields. The per-slug field table is in `wiki-batch-ingestion-qa`.
- **Commonly misfiled slugs.** `learning-analytics` is `technology`, not `methods`; `feedback`,
  `peer-assessment`, `educational-measurement`, and `group-work` are `assessment`; `misconceptions` is
  `foundations`; `personalized-learning` and `student-modeling` are `technology`. Grep
  `src/data/facetVocab.ts` for the slug under the section header before drafting; `validate-facets.py`
  rejects a slug placed in the wrong section. `special education` is a `level` value, not a
  `discipline` enum value; for a special-education reading study use the subject discipline (for
  example `reading education`) and put `special education` under `level` only if that is the level
  the paper studied.
- **A declared facet whose slug is a concept page is a concept-screen candidate.**
  `research_method: [survey]` makes `quantitative-research` a candidate the screen must record, so a
  finished TOPICAL screen still fails `check-concept-screen.py` on `1 concept candidate(s) with no
  recorded decision`. Screen the methods and level facets too, and dismiss them with a design-level
  reason (the method the page already documents versus what this study adds), not a topical one.
- **`evidence_context` records where the evidence was collected, not what the page is about.**
  Every new article must carry one: `educational` for a study of educational populations, activities,
  settings or learning outcomes; `non_educational` for evidence from another setting or a technical
  evaluation whose classroom implications are extrapolated; `mixed` when the paper contains both
  educational and non-educational investigations. A conceptual or theoretical paper with no data uses
  `non_educational` when its argument is about general cognition or work and only its implications are
  educational; a conceptual paper whose subject is an educational institution, process or policy can
  use `educational`. `check-evidence-context.py` fails an omission on a new page (and rejects the field
  on concept, FAQ and resource pages).

## The check order that catches both, before the commit

```bash
cd <WIKI>
python3 tooling/scripts/validate-facets.py
python3 tooling/scripts/audit-article-sections.py --changed
python3 tooling/scripts/check-article-style.py --changed
python3 tooling/scripts/verify-number-grounding.py --changed
python3 tooling/scripts/check-concept-first-mentions.py --changed
python3 skills/research/wiki-recent-article-audit/scripts/audit_recent_articles.py --since "$(date +%F)"
python3 tooling/scripts/check-citation-attribution.py --changed
python3 tooling/scripts/check-summary-plain-language.py --changed
python3 tooling/scripts/check-us-english.py <page> <every concept page you wove into>
python3 tooling/scripts/check-concept-prose.py --changed
python3 tooling/scripts/check-concept-screen.py --changed
```

- **Body links outside the synthesis are mandatory and invisible to `check-concept-first-mentions.py`.**
  That gate reads the synthesis blockquote as the first mention, so a page can pass it with every link
  in the synthesis and none in the body. Every new article needs at least 2 inline concept links in
  prose outside the blockquote (target 3–5). Run `audit_recent_articles.py --since "$(date +%F)"`;
  `DEFECT body links 0/1` is a hard stop, and a `REPORT body links 2 (target 3+)` should be raised to 3–5.
- **US-English runs on the concept pages too.** A weave is new prose on the concept page, so
  `check-us-english.py <article-page>` never reads it, and the miss survives every per-article check.
- **`check-concept-prose.py` caps an ADDED sentence at 55 words.** A weave carrying three statistics
  lands over the cap: split it into two or three sentences inside the same bullet rather than
  trimming the finding out.
- Every figure on the page must exist verbatim in `raw/papers/<slug>.md`; quote the source's own
  precision (`74.376`, not `74.38`).
