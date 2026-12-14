---
name: practitioner-summary-writing
description: "Use when writing summaries practitioners must act on."
category: research
version: 1.0.0
author: hermes-agent
license: MIT
metadata:
  <AGENT_KEY>:
    tags: [writing, summaries, editorial, wiki, articles]
    related_skills: [wiki-article-page-skeleton, paper-batch-ingestion, wiki-article-quality]
---

# Summaries a practitioner can act on

Applies whenever a source is turned into a page or briefing someone reads to decide what to do: wiki
article pages, digest entries, answer write-ups. Heading strings and facet enums belong to
`wiki-article-page-skeleton`; this skill covers what makes the prose usable.

## The opening sentence names the authors

A synthesis starts by saying who did the study: "Beauchamp, Walkington, and Pruitt-Britton
watched...", "Cervera (2026) asks...", "Tan and colleagues find...". This is the reader's
first handle on whose claim it is, and the one fact that identifies the page. A synthesis
that opens "In an asynchronous statistics course..." has buried it. Take the names from
the Citation's author list: both surnames for two authors, first author + "and colleagues"
for three or more. Never open with "the authors" or an impersonal finding alone.
`tooling/scripts/check-article-style.py --changed` fails a page whose first sentence names
none of the citation's authors.

## The five failures that pass every gate

Scripts check heading names, section counts and word ceilings. None of them read the page, so these
five defects ship green:

1. **A title that is a headline.** The page title is the source's own title, copied byte-for-byte from
   the PDF title block or the raw archive, and repeated identically in the citation. Never a summary of
   the finding, never a shortened or sentence-cased variant. A descriptive headline reads better and is
   exactly the failure: the page then contradicts its own citation line.
2. **A synthesis or Key Findings block that is a coefficient dump.** `β = 1.92, d = 0.44, p < .001`
   three to a line is not a finding, it is a table flattened into prose. This applies to the
   `> **Synthesis:**` blockquote as much as to Key Findings — it is the one paragraph a reader
   sees before deciding whether to read on, so a pooled model's path coefficients there cost them
   the finding and tell them nothing. Each Key Findings item is one sentence saying what was found
   and why it matters — "Note-taking produced better learning than the chatbot alone" — with no
   *d*, *β*, *p*, *F*, η², confidence interval, M/SD, correlation or stacked percentages.
   Coefficients belong in the body section that discusses that comparison, and in Limitations.
   Practice bullets carry no statistics either: an instructor acting on Monday needs the move, not
   the effect size behind it.
3. **Practice bullets with no addressee.** Every bullet opens with a bold audience label, in the
   house form `- **Instructors.** ...` — period inside the bold run, not a colon:
   `**Instructors.**`, `**Assessment designers.**`, `**Curriculum designers.**`,
   `**Programme designers.**`, `**Program leaders.**`, `**Faculty developers.**`,
   `**Administrators.**`, `**Researchers.**`. Instructors first when the paper speaks to
   teaching. An unlabeled bullet makes the reader work out whether it is for them.
4. **Length as padding.** Target 750-1,000 words of body; 1,400+ reads as padding even when every
   section is on-topic. Supporting detail belongs on the concept pages the article feeds, not in the
   article.
5. **A number dump that passes the plain-language gate.** A Synthesis and Key Findings block can
   carry no β, d, p, CI or M/SD and still be a table flattened into prose: "5.35 points on the
   60-point AI literacy scale, 10.235 on the physics scale... 47.62% of moves... 99.4% in one
   study". The gate regex reads symbols, not density, so this ships green.

   Numeric budget for an article page (corpus median body density is ~3 per 100 words):
   - **Synthesis (150-220 words):** at most about three numbers, and only where the scale is
     the point (e.g. sample size, one headline effect). A synthesis with ten numbers has turned
     into a results table; the gate fails above 8 and warns above 4.
   - **Key Findings (5-7 items of 25-35 words):** each item is one claim in words; at most one or
     two numbers that decide it. Median is 2 numbers per item across the corpus; the gate fails
     an average above 4.0 and warns above 2.5.
   - **Body prose:** about 3 numbers per 100 words, with at most one dense results paragraph per
     section. The gate fails above 8 per 100 words and warns above 6.
   - **Where the numbers belong:** standard deviations, test statistics, p-values, confidence
     intervals and effect sizes go in the prose section that reports that comparison and in
     Limitations — never the Synthesis, Key Findings, or a practice bullet. If a number does not
     change what a reader concludes or does, cut it; the full detail stays in `raw/papers/`.
   - `tooling/scripts/check-article-style.py --changed` enforces all of the above.

## Order that produces this shape

1. Read the source's own title, then paste it into `title:` and the citation before writing anything.
   Open the synthesis with the authors' names in its first sentence.
2. Draft Key Findings first, from the abstract and results, in plain language. If a finding cannot be
   stated without a statistic, it is not yet understood well enough to summarize. Keep one or two
   numbers per item at most.
3. Write 3-4 body sections: what was tested, how, what the numbers showed, what they do not show. This
   is where coefficients, sample sizes and effect sizes go.
4. Write practice bullets by asking "who acts on this?" per finding, one audience label each.
5. Limitations: 3-4 evidence-bound items, no boilerplate about "more research is needed".
6. Read the rendered page headings in order before the build, then re-read the Key Findings aloud as a
   practitioner would: if they do not scan, rewrite them.

## Pitfalls

- **A gate now reads the prose.** `tooling/scripts/check-summary-plain-language.py --changed` fails
  on statistical notation in a Synthesis blockquote or Key Findings bullet, and on a practice bullet
  without an audience label. Run it on the pages you touched before saying the page is done: a green
  `audit-article-sections.py` checks shape, not readability.
- **The plain-language gate does not count numbers.** It catches symbols (`β`, `d`, `p`, `CI`), not
  percentages, means, counts and percentage points in bulk — the things that turn a Key Findings list
  into a results table. `check-article-style.py --changed` is the density gate: synthesis numbers,
  Key Findings numbers per item, body numeric density, and the author-naming opening sentence. Run
  both on every page you wrote. Thresholds and the numeric budget are above.
- **Practice bullets are audiences, not actions.** `- **Teach the evaluation move.** ...` passes the
  gate's bold-period regex, but the label must be who acts: `- **Instructors.** ...`. The gate cannot
  tell an audience from a verb phrase; a reader can, and does. A batch of Dec 2026 pages shipped
  five action-label bullets and passed every gate.
- **A citation with a bare DOI at the end is not linked.** `... *Journal*. https://doi.org/10.x/y`
  prints the URL as text; the reader cannot click it and the source link is effectively missing.
  Wrap the title: `[*Title*](url).` `check-article-style.py` fails a citation that contains an
  unlinked URL, and `wiki-citation-format` has the canonical form.
- **A verbatim title can carry a spelling the house style rejects.** Keep the title as printed (house
  style applies to body prose, and the US-English checker skips frontmatter); do not silently respell the
  source's title or the citation stops matching the paper.
- **Reports are not studies.** A policy report or multi-stakeholder review has no new data: say so in one
  italic line under the synthesis, describe its method as documents plus consultations, and present its
  recommendations in practice bullets as proposals, not findings.
- **A practitioner summary answers "what would I do differently on Monday?"** If no bullet answers that,
  the page is a literature note, not a summary.

- **The checker reads numbered findings too, so do not rely on its silence.** It fails statistical
  notation in a `- ` bullet and in a numbered `1.` item alike, and names the notation it found
  (`carries statistical notation (p = .0)`). What still slips past it is a heading it does not
  recognise (`## Key findings` in lowercase), so grep for `^[0-9]+\.` and for `p =`/`SD =`/`F =`
  above `## Citation` when auditing a page rather than trusting a green run.
- **Coefficients in a finding are the most common rejection, and the fix is a move, not a deletion.**
  Rewrite the item in words, then carry the same notation into the body sentence that discusses that
  comparison, so the page loses no figure and the gate passes on the next run.
