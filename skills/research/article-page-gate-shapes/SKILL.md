---
name: article-page-gate-shapes
description: "Use when article gates reject section shape or labels."
category: research
version: 1.0.0
author: AI agent-Agent
license: MIT
metadata:
  <AGENT_KEY>:
    tags: [wiki, articles, gates, prose]
    related_skills: [wiki-article-page-skeleton, wiki-page-prose-gates, paper-batch-ingestion]
---

# Article section shapes the gates enforce

Four section-shape rules are checked mechanically, and each fails a page whose prose is otherwise correct.
They apply to every new article page, and a drafting subagent will break two or three of them unless the
brief states them.

## When to Use

- Article gates reject a drafted page on section shape, bullet labels or notation.
- Briefing subagents to draft article pages from full text.
- A page passes review but the gate suite still refuses it.

## `## Key Findings` carries no statistical notation at all

The gate splits the section into items and fails when more than half carry notation. A numbered list with
no blank lines between entries parses as ONE item, so a single `β`, `p <`, `CI`, `χ²`, `d =`, `SE =`,
`R²` or `t =` anywhere fails the whole section. Trimming two or three items fixes nothing: a page with
eight items and six carrying notation still fails.

Write each finding as a bold claim plus plain numerals — "a direct path of 0.039 against a total effect of
0.834", "51.19% of the indirect effect", "a mean gain of 11.58 points on a 40-item test". Coefficients,
confidence intervals and test statistics belong in the thematic section that discusses them; when you move
them, keep every numeral on the page so grounding still passes, and drop only the notation symbols.

## Practice bullets take a period-label, and there are 3 to 5

Every bullet opens `- **Instructors.** ` — the audience noun and a period, then the sentence. Both
`- **Instructors:** text` and `- **Instructors: make thinking visible.** text` fail. Subagents asked for
"bold audience labels" produce the colon form about half the time. More than five bullets also fails, so
merge two same-audience bullets rather than deleting one.

## Limitations takes 4 to 6 bullets, practice before limitations, citation last

Any section after `## Citation` fails, and so does practice sitting below limitations. The word budget for
the body region is 750–2,000 with 1,300–1,700 the target for a full-text paper.

## `title:` is the citation link text, byte for byte

Copy from page 1 or from the `## Citation` link text, including an en dash (`K–2`) or a lowercase word the
journal prints after a colon (`exploring`). A descriptive headline of your own reads better and is wrong:
it disagrees with the H1, the citation, the RSS entry and the llms files.

## Check the shape in one pass before the suite

```bash
python3 tooling/scripts/audit-article-sections.py --changed
python3 tooling/scripts/check-summary-plain-language.py --changed
python3 tooling/scripts/check-concept-first-mentions.py --changed
python3 tooling/scripts/check-us-english.py
```

The first two name the exact defect per page. `check-concept-first-mentions.py` is the one usually
forgotten: the first mention of each linked concept inside the `> **Synthesis:**` blockquote must itself be
the link, not a plain phrase linked again later in the paragraph.

## Related

Frontmatter facets and section order: `wiki-article-page-skeleton`. Batch-level procedure:
`paper-batch-ingestion`. Weave prose that lands after these pass: `concept-weave-application`.
