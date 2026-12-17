---
name: wiki-citation-format
description: "Use when writing or auditing a page's Citation block."
category: research
---

# Wiki Article Citation Format

The bottom of every wiki **article** page ends with a `## Citation` section. There is exactly **one** rule, and it is non-negotiable:

> **APA format, with the article title hyperlinked to the source URL.**

## The canonical form

```
## Citation

Lastname, F. M., Lastname2, F. M., & Lastname3, F. (2026). [*Exact Title of the Article*](https://source-url). Venue.
```

Concrete example (correct):

```
Ganguly, A., Garika, S. S., & Johri, A. (2026). [*Uncovering Students' Mental Models of Generative Artificial Intelligence*](https://arxiv.org/abs/2607.11692). arXiv preprint.
```

## The rules, one by one

1. **Authors in APA "Last, I." form.** `Ganguly, A., Garika, S. S., & Johri, A.` — NOT `Amrita Ganguly, Sai Sharanya Garika, Aditya Johri`. Surname first, initials only, `&` before the final author. Use the serial (Oxford) comma before `&` when there are three or more authors, and the same comma in prose triples (e.g. `Toffolo, Vaassens, and Hargis (2026)`). Use `et al.` after roughly 6 authors.
2. **Year in parentheses** after the author list: `(2026).`
3. **Title italicized AND hyperlinked.** The title is wrapped in `[*…*](url)` — italics inside the link. The hyperlink goes on the **title only**, never on the authors, year, or venue.
4. **Hyperlink ONLY the title.** No other text in the citation is a link. One hyperlink per citation.
5. **Never fabricate a DOI/URL — but do not leave a real one as bare text either.** A citation whose
   source URL sits at the end as plain text (`... *Journal*. https://doi.org/10.x/y`) is the
   "missing source link" defect: the reader has nothing to click and the title is not the link.
   Pull the real URL from the article's `sources:` raw file (`raw/papers/<slug>.md`, its `source_url:`
   field), the page's `source_url:` / `doi:` frontmatter, the publisher page, or the DOI; wrap the
   title in `[*Title*](url)` and drop the trailing duplicate. Only when the source genuinely has no
   public link (rare — an internal report or unpublished paper) leave the title unlinked and say the
   venue. `check-article-style.py --changed` fails an unlinked URL; `check-citation-attribution.py`
   fails a citation with no author attribution.
6. **Venue after the link.** Keep a real venue if one exists (journal, conference, "arXiv preprint"). Do NOT append a redundant `arXiv:2607.28210.` / `(arXiv:xxxx)` / `arXiv:xxxx [cs.CY; cs.AI]` after the link — the URL already identifies arXiv. Strip it, but keep real venues like "EDM 2026", "Accepted at CSCW 2026".

## Inline author-year citations in prose

- When concept or article prose cites an article by author and year, hyperlink the **first prose mention** directly: `[[toffolo-critical-ai-engagement-sotl-2026|Toffolo, Vaassens, and Hargis (2026)]] redesigned...`. Do not append a second parenthetical citation at the end such as `([[slug|Author (Year)]])`; it repeats the attribution and renders as nested parentheses. If an earlier mention is unlinked and a trailing parenthetical already exists, move the link to the earlier mention and delete the trailing parenthetical.
- Use the same family-name form in the prose link text that the `## Citation` and frontmatter use. A compound-looking printed byline does not license a longer surname; take the Crossref `family` field for every mention and backlink display.

## Common mistakes (all wrong)

- `Amrita Ganguly, Sai Sharanya Garika, Aditya Johri (2026). [Title](url).` — full names, not APA; title not italicized.
- `Ganguly, A., et al. (2026). [*Title*](url). arXiv preprint arXiv:2607.11692.` — redundant arXiv ID after the link.
- `Ganguly, A., Garika, S. S., & Johri, A. (2026). [*Title*](url).` — fine, but missing venue is acceptable only if none exists.
- `[Ganguly, A., Garika, S. S., & Johri, A. (2026). *Title*](url).` — hyperlink on the whole citation, not just the title.

## Where the source of truth lives

- The article's `sources:` frontmatter names the raw file at `raw/papers/<slug>.md`. Read it for the **real** author names (frontmatter `authors:`, a `**Authors:**` line, or the paper byline) and the `source_url:`.
- The raw byline is not enough to split a personal name: use the publisher or Crossref record's `family` and `given` fields for the surname and initials. A multi-word printed byline can contain an extra given name before the family name, and treating the last two words as a compound surname gives the wrong citation. If the DOI record says the family name is one word, use that word in `authors`, the Citation, the synthesis attribution, and any concept-page backlink display; do not leave different variants across those places.
- Never invent authors, titles, or URLs — always pull from the raw source.

## Related

- `wiki-page-deepening` — HARD RULE #3: `## Citation` at BOTTOM, title-only hyperlink, never fabricate a DOI/URL.
- `wiki-astro-frontend/references/article-citation-audit.md` — the class-level sweep for mangled citations across many articles (author-garbage regexes, arXiv-strip order, re-audit pitfalls).

### Take the DOI from the paper's own suggested citation

The first DOI matched in a PDF's text is usually not the paper's. A quick regex over an
EdWorkingPaper returned `10.26300/81nh-8262`, which belongs to Wang et al.'s Tutor CoPilot (24-1054)
sitting in the bibliography; the paper's own suggested citation gave `10.26300/es6b-sm82`. On an
Elsevier article the trap is the same: the DOI in the header may be the journal's or a cited work's.

Read the suggested-citation or the title-page DOI line and use that. If the paper gives a version
date there - a 2022 working paper reissued as a June 2026 version cites itself as 2026 - take that
year too, since it is what every reader of the paper will search for.
