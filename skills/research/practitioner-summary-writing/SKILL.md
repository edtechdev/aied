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

## What the page is for

The reader is an educational practitioner — a teacher, instructional designer, principal, or
district leader — trying to decide how AI can help or hurt student learning and under what
conditions. It is not an encyclopedia entry, not a Wikipedia article, not a blog post or a
marketing page. Every section should move toward "what does this mean for a classroom or
program, and when does it hold?" Detail that does not change a decision (sample sizes, model
specs, dozens of coefficients, study counts) is archive material, not page material.

For the register, read one or two practitioner FAQ pages in `content/en/faqs/` (for example
`ai-help-hurt-collaborative-learning.md` or `ai-save-instructor-time.md`): short paragraphs,
concrete classroom situations, conditions before verdicts. Article prose should match that voice,
not a literature review's.

Rewrite from the source PDF itself (`pdf-sources/<slug>.pdf` or its `.pdf.txt`, the same text as
the `raw/papers/` extraction), read again — not from the previous draft. The earlier page may be
wrong; the source is the authority. A sentence carried over unchanged from the old draft is a
sentence nobody checked.

## Open with the authors in APA style

A synthesis begins with the study's authors in APA in-text form — surnames only, year close
where it reads naturally:

- two authors: "Campos and Singleton (2026) fielded...";
- three or more: "Campos et al. (2026) link..." or "Kaya and colleagues (2026) find..."; when the names are spelled out, use the serial (Oxford) comma before *and* or *or* in any series of three or more, e.g. "Toffolo, Vaassens, and Hargis (2026)";
- one author: "Cervera (2026) asks...".

The serial (Oxford) comma applies to every series of three or more throughout article, FAQ, and
concept prose, including author triples. Source titles stay verbatim even when they omit it.

Never given names ("Christopher Campos, Eric Chyn, Ryan Lee and John Singleton" is a
bibliography, not a sentence), never "the authors" alone, never an impersonal finding with no
attribution. `check-article-style.py --changed` fails a page whose first sentence names none
of the citation's authors.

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
   article. The exception is explicit: when the user authorizes expansion for an unusually long
   source (for example a 133-page systematic survey), grow the page with task-by-task substance,
   concrete examples and genuine inline links rather than republishing numbers. An `audit-article-sections.py`
   over-budget note is then an authorized cleanup note, not a defect; report the final word count.
5. **Numbers a practitioner cannot use.** A Synthesis and Key Findings block can carry no β, d,
   p, CI or M/SD and still be a results table flattened into prose: "5.35 points on the 60-point
   AI literacy scale, 10.235 on the physics scale, 47.62% of moves, 99.4% in one study". The gate
   regex reads symbols, not usefulness. The test for each number is not "is it in the paper?" but
   "does a teacher, coach or dean do something differently because of it?" Most study numbers fail
   that test: sample sizes, response rates, number of states or studies, standard deviations,
   percentage points, subscale means, internal-consistency coefficients, exact percentages that
   only mean "most". Those belong in `raw/papers/<slug>.md` or at most one crowded sentence in the
   body; they are not the summary.

   Practitioner-first budget (corpus median body density is ~3 per 100 words):
   - **Synthesis (150-220 words):** one or two numbers at most, only when the number itself is
     the finding ("a few dollars per student", "only in middle schools"). If a number needs a unit
     the reader must decode, cut it or translate it into words ("modest gains"); where one effect
     matters, give a benchmark the reader already knows ("about the same as giving middle-school
     math teachers ready-made lesson plans") instead of a standard deviation.
   - **Key Findings (5-7 items of 25-35 words):** at most one number per item, usually zero.
     State what changed for students or teachers in plain terms: "Test scores rose modestly,
     mostly in middle school."
   - **Body prose:** most paragraphs carry no numbers; a results paragraph may carry a few where
     the comparison genuinely needs them, in the section that reports that comparison. The gate
     warns above 6 per 100 words and fails above 8; do not write to the cap.
   - **Where the rest goes:** coefficients, test statistics, p-values, confidence intervals,
     effect sizes and sample details go in Limitations or the raw source — never the Synthesis,
     Key Findings or a practice bullet.
   - `tooling/scripts/check-article-style.py --changed` enforces the opening sentence, the
     citation link and an upper bound on density (synthesis >8, Key Findings average >4.0, body
     >8 per 100 words fails; half those values warn). It cannot see whether a number is useful;
     that judgment is yours, and the default should be to cut.

## Order that produces this shape

1. Read the source PDF (or the `raw/papers/` extraction) itself, not only the abstract or the old
   draft. Paste the source's own title into `title:` and the citation before writing anything. Open
   the synthesis in APA style — `Campos et al. (2026) ...` or `Campos and Singleton (2026) ...` —
   surnames only, never given names.
2. Draft Key Findings first from the source's results, in plain language. If a finding cannot be
   stated without a statistic, it is not yet understood well enough to summarize. One number per
   item at most, usually none.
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
  recognize (`## Key findings` in lowercase), so grep for `^[0-9]+\.` and for `p =`/`SD =`/`F =`
  above `## Citation` when auditing a page rather than trusting a green run.
- **Coefficients in a finding are the most common rejection, and the fix is a move, not a deletion.**
  Rewrite the item in words, then carry the same notation into the body sentence that discusses that
  comparison, so the page loses no figure and the gate passes on the next run.
- **The previous draft is not a source.** A rewrite done by paraphrasing the old page repeats its
  errors: wrong study details, full given names, numbers that never matched the PDF. Re-open the
  source PDF (or `raw/papers/<slug>.md`) for every rewrite; if the page changes but the source was
  not read, stop and read it.
- **Links only in the Synthesis blockquote leave the body unlinked for audit purposes.**
  `check-concept-first-mentions.py` counts the blockquote, so a page can pass with zero body links.
  Put 3–5 genuine inline concept links in body prose outside the blockquote;
  `audit_recent_articles.py --since "$(date +%F)"` is the check that catches `DEFECT body links 0/1`.

## References

- `references/practitioner-rewrite-example.md` — a before/after of one article rewrite and the
  moves that carried it (given names → APA, SD → benchmark, conditions, caveats).
