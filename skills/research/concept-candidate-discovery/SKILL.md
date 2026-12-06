---
name: concept-candidate-discovery
description: "Use when a source's weave candidates may be incomplete."
category: research
---

# Finding every concept page a source touches

Use when screening a new source for weaves, and when re-checking a batch that was screened
earlier. The judgment about which candidate earns a weave lives in `concept-weave-screening`;
this skill is only about making sure the source was put in front of the right pages, which is
the failure that happens silently.

## The closed set is the bug

The screen gate builds its candidate list from the article's typed facets plus its inline
wikilinks. That list is closed, and it is closed around the vocabulary the screen already
has: it contains the construct the paper names, never the page named after the signal, the
tool, the sensor or the population. A survey of mind-wandering detection declares
`learning-analytics` and `privacy` and links neither, while `sensor-and-gaze-analytics` — the
page whose "inferential gap" section the paper's central result belongs in — is a candidate
that never surfaces.

So two passes, in this order:

1. Gate pass: `check-concept-screen.py <slug>` to enumerate facets and links, and to see what
the gate will check.
2. Term pass: grep the concept corpus for the source's two or three core terms, then for the
   population and the tool it studies. `grep -ril 'gaze\|eye-tracking\|biometric' content/en/concepts/`
   and the same for the source's own construct. Every page whose title or headings carry one of
   those terms joins the candidate set on the same evidentiary standard as the declared ones.

A page found by the term pass is a real candidate, so a weave on it needs its own `integrated`
entry in `concept-screen.yaml`. Recording the primary page alone leaves the gate green while the
batch claims a single home it does not have.

## Re-screening a batch that already shipped

Screens written before the term pass existed are worth re-running, because the miss is silent.
Do it by querying the corpus for every article in the window rather than re-reading articles:

- Index `content/en/concepts/*.md` with BM25 (stdlib; a few seconds for ~250 pages), stripping
  frontmatter, wikilink markup and emphasis first.
- Query per article: title x3, synthesis blockquote x2, Key Findings x2, body x1. Keep the top
  five pages.
- Keep a pair only where the page ranks high AND shares almost none of the article's distinctive
  vocabulary (tf >= 4 in the article, document frequency <= 8 across concept pages, minus
  statistics and manuscript words). High rank with near-zero distinctive overlap means the page
  is topically relevant and has never absorbed the paper.
- Expect a few hundred raw pairs and a handful of real ones. Read the top of the list against the
  pages' section headings and keep only pairs where the page could not make its claim without
  this source. Four or five weaves out of a dozen reviewed pairs is a normal hit rate; a much
  higher one means the overlap filter is too loose.
- Above about 500 articles the raw pairs run past a thousand and the kept rate falls under 1%.
  Review grouped by page rather than in list order: a page with 40 candidates usually surfaces
  the same five or six papers, and the page's own section headings tell you within a minute
  whether the claim is already there.
- Skip pages that already discuss the article in prose even when the link is missing from the
  page's connected list: the weave exists, only the index does not.
- `scripts/rescreen-candidates.py --repo <wiki> --since YYYY-MM-DD` does the index, the scoring
  and the pair filter.

## Recording the additions

- Add the new page to the article's `integrated` list and write a `page (note): was missing <gap>`
  clause for it. The gate reads each integrated slug, so a reason that only explains the first
  page fails for the second.
- Keep the existing reason text; a re-screen adds a clause, it does not replace the evidence for
  pages dismissed earlier, including the `page ('keyword' N)` counts for discipline and level
  pages.
- Run `check-concept-prose.py` on every page touched. A weave paragraph is capped near 150 words
  and a single added sentence near 55, so a long argument goes in as two paragraphs, not one under
  the limit by trimming the evidence.
