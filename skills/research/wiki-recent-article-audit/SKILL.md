---
name: wiki-recent-article-audit
description: "Use when double-checking recently added wiki articles."
version: 1.0.0
author: hermes-agent
license: MIT
category: research
metadata:
  <AGENT_KEY>:
    tags: [wiki, article-pages, qa, links, structure]
    related_skills: [wiki-article-quality, wiki-article-page-skeleton, wiki-inline-links, wiki-batch-ingestion-qa]
---

# Auditing recently added wiki articles

Use when the maintainer asks to double-check the articles added over the past few days for
structure, writing for the audience, and inline links. The unit is a date window of article pages,
not one page: the point is to find defects that a per-page ingest gate lets through. This audit is
not part of `run-gates.py`; run it by hand on the date window (`--since YYYY-MM-DD`).

## Procedure

1. **Enumerate the window, then cross-check it against git.** Build the slug list from each page's
   `created` frontmatter (not file mtime — mtime moves whenever a later sweep touches the file);
   `python3 skills/research/wiki-recent-article-audit/scripts/audit_recent_articles.py --since YYYY-MM-DD` prints the window and its checks.
   Then list files actually added in the same period:
   `git log --since=YYYY-MM-DD --diff-filter=A --name-only --format= -- content/en/articles | grep '\.md$' | sed 's#content/en/articles/##;s#\.md$##' | sort -u`.
   Drop any slug with no file before handing the list to a gate — a stale slug makes
   `audit-article-sections.py --slugs-file` report a hard "page does not exist" defect for the
   whole run. Write the reconciled list to `/tmp/window.txt` and reuse it for every gate below.
2. **Run the official section auditor first, in JSON mode.**
   `python3 tooling/scripts/audit-article-sections.py --slugs-file /tmp/window.txt --json` — the
   summary line only counts "items for a cleanup pass", so parse `reported[]` to get the slugs:
   a prose `## Limitations` paragraph is a report item (exit 0), not a hard defect, and ships
   unless someone reads the JSON. Convert every prose Limitations to 2-6 bullets.
3. **Run the shape probe for the blind spots the auditor does not see:** bullet-style Key
   Findings, findings counts outside 5-7, leading H1, redundant identity pipes (label equals the
   target's title; lowercase-preserving `[[slug|slug]]` is intentional), broken slugs, and body
   links that exist only inside the synthesis blockquote. Convert bullets to one contiguous
   numbered block; trim or split findings without adding a claim; restore the raw title's
   capitalization and subtitle punctuation.
4. **Run the style gates over the same slug list — these catch what the probes above cannot:**
   - `python3 tooling/scripts/check-article-style.py $(cat /tmp/window.txt)` — synthesis first
     sentence names an author; Citation hyperlinks the title; numeric density and Key Findings
     numbers (see the pitfalls below).
   - `python3 tooling/scripts/check-summary-plain-language.py $(cat /tmp/window.txt)`.
   - `python3 tooling/scripts/check-self-reference.py $(sed 's#^#content/en/articles/#;s#$#.md#' /tmp/window.txt)`
     — articles are opt-in for this gate, so pass the paths; a bare `--changed` checks none.
   - `check-citation-attribution.py`, `verify-number-grounding.py`, `check-us-english.py` on the
     same list, and `python3 tooling/scripts/check-currency-escapes.py .` (after any rewrite that
     puts a `$` amount back into body prose, the sign must be `\$`).

   A green style gate is an upper bound, not a pass on readability: a page can carry a handful of
   numbers and still read as an encyclopedia entry. The writing standard is
   `practitioner-summary-writing` (audience, APA opening, numeric budget, worked example). When a
   summary has to be rewritten, re-read the source PDF (`pdf-sources/<slug>.pdf` or `.pdf.txt`)
   rather than the old draft, and calibrate the register against a practitioner FAQ page
   (`content/en/faqs/ai-help-hurt-collaborative-learning.md`).
5. **Audit links from the written page, not from the scanner summary.** Check no self-links, no
   links in headings, balanced brackets, every target resolves to a concept/article, at least two
   links in the prose outside the synthesis, and no audience label carries a wikilink. Then run the
   scanner in report mode over the same slugs and add only high-confidence missing concepts,
   preferring multiword phrases (`item generation`, `high school`, `distance learning`) over
   generic single words. Also run the discipline check below before trusting the screen.

   **Check the `discipline:` facet against the paper's actual subject, then link the corrected page.**
   The metadata table maps a discipline value to the concept page of the same slug (`arts education`
   -> `arts-and-media-education`, `music education` -> `music-education`). A generic tag is therefore
   both a wrong metadata link and a blind spot: music lesson-planning or composition papers tagged
   `arts education` never make `music-education` an inline-link candidate. For every article in the
   window, read its title and opening, name the discipline page that owns it, and correct the facet
   when the paper is in a narrower field. Add the missing `[[<discipline-slug>]]` link at the first
   genuine mention in the body. If the study contributes a distinct claim to that concept page, weave
   it into the concept narrative and `connected_articles`, and update the screen entry to `integrated`
   with a `was missing` reason; otherwise record `no_change` with page-side evidence. A declared
   discipline slug is often already present in the article's `no_change` list even when the body never
   linked it, so adding that link needs no screen edit — only a corrected facet value or a new link
   target needs a new decision. A link-only fix is incomplete when the finding belongs on the concept
   page: do the applicable concept weaves in the same pass.
6. **Fix in named batches and re-run the gates.** A shape repair is not done until
   `check_list_formatting.py --all`, the first-mention gate, and the style gates pass on the exact
   slug list; a link repair can create new concept-screen candidates, so expect a second screen
   pass. When a script does the repair, assert `text.count(old) == 1` before each replace and
   re-read the file afterwards; when a summary is rewritten, diff the `[[wikilink]]` target SET
   before and after (`set(re.findall(r'\[\[([^\]|]+)', body))` must not shrink) and bump
   `updated:` on every touched page, mechanical edits included.
7. **Build and spot-check rendered output.** A numbered list is only fixed if the built HTML has
   an `<ol>`; title fixes are only fixed if the `<h1>` and card show the raw string.

## Pitfalls

- **Never put a wikilink inside an audience label.** `--apply` will happily turn
  `- **Learning analytics designers.**` into `- **[[learning-analytics|Learning analytics]] designers.**`,
  and the plain-language gate then rejects the bullet as unlabeled. Grep
  `^- \*\*\[\[` after every apply and unwrap those hits; labels are chrome, not prose.
- **A corrective regex is not page-scoped.** A pattern matching a linked audience label will
  rewrite every article that ever had one. Pass an explicit slug list and compare
  `git status --porcelain content/en/articles | wc -l` to that list before continuing. If the count
  is larger, restore the collection and redo from the exact list rather than unwinding page by page.
- **`research-methods-aied` is a concept, not a synonym for any method.** Auto-links from
  "study design" or "research methods course" point at the AIED research-methods page and are
  semantically wrong. Read the sentence and unlink; keep `qualitative-research`,
  `quantitative-research` and `longitudinal-research` where those are the actual designs.
- **A green section audit does not mean the page is structurally clean.** It does not count Key
  Findings, does not care whether they are numbered, and does not compare titles. The probe in step 3
  is the missing check.
- **`'http' in citation` is not a link check.** A Citation can print its DOI as bare text at the end
  (`... *Journal*. https://doi.org/...`) — `audit_recent_articles.py` and
  `check-citation-attribution.py` both pass it. Require a markdown hyperlink on the title
  (`](https?://`), wrap `[*Title*](url)`, and drop the trailing duplicate; `check-article-style.py`
  fails an unlinked URL.
- **Body density does not catch a Key Findings dump.** A page can sit at 4-5 numbers per 100 words
  while every Key Findings item carries five to nine numbers (corpus median is two per item).
  Measure synthesis numbers, per-item Key Findings average and body density separately —
  `check-article-style.py` reports all three.
- **The plain-language gate accepts any bold-period bullet as a label.** `- **Teach the evaluation
  move.** ...` passes its regex; the house form names who acts (`- **Instructors.** ...`). Read the
  practice bullets and grep the labels for an audience word.
- **A trim is a subtraction; a rewrite is re-grounded in the source.** De-numbering a summary
  without re-reading the paper is a trim: keep every claim already on the page and every
  `[[wikilink]]` target; cut statistics or move them into the prose section that reports the
  comparison and into Limitations; introduce no new number. When the request is to rewrite or
  enhance a summary, open the source PDF (`pdf-sources/<slug>.pdf` or its `.pdf.txt`, same text as
  `raw/papers/<slug>.md`) and write from it — the old draft is a draft, and copying its framing or
  numbers forward preserves its errors. Re-run `verify-number-grounding.py` after either.
- **An author-naming opening means APA in-text, never given names.** "Campos et al. (2026) ...",
  "Campos and Singleton (2026) ...", "Cervera (2026) ..." — surnames and year. "Christopher Campos,
  Eric Chyn, Ryan Lee and John Singleton" in the first sentence reads like a bibliography pasted
  into a sentence. The test: would you write it that way opening a journal article?
- **The audience is educational practitioners, not encyclopedia readers.** The page answers how AI
  can help or hurt student learning and under what conditions — not a Wikipedia entry, a blog post
  or a marketing page. Cut study-housekeeping numbers (sample sizes, response rates, states,
  coefficient runs, percentage points) unless they change a decision; translate the one effect
  that matters into a benchmark a practitioner knows ("about the same as giving middle-school math
  teachers ready-made lesson plans"). The numeric budget and worked example are in
  `practitioner-summary-writing`.
- **Converting a prose Limitations paragraph sentence-by-sentence can exceed the 2-6 bullet cap.**
  Group sentences into bullets when the count would pass six; after stripping a leading connector
  ("Finally, ...") re-capitalize the first word; re-read the section and re-run the auditor.
- **Do not pad a short synthesis just to hit the house range.** Recent pages often carry 100-140
  well-written words where the template says 150-220. If the summary is plain, complete and names
  the finding, treat the length as an observation and spend the edit on a real defect; only expand
  when the summary omits what the study found or who it affects.
- **Repeated concept links across sections are usually intentional.** A first mention in the
  synthesis and a later mention in the method or practice section can both serve the reader. Do not
  mass-remove second links; remove only duplicates in the same paragraph or links that distract from
  the sentence.

- **A green `run-gates.py --changed --cold` does not mean the body has inline links.** The scoped
  suite's first-mention gate reads the synthesis blockquote, so synthesis-only pages pass it. Run
  `audit_recent_articles.py --since "$(date +%F)"` separately: `DEFECT body links 0/1` fails, a
  `REPORT body links 2 (target 3+)` is worth raising to 3–5, and `--since` covers every page created
  in the window, not only the batch being edited. Fixing those links changes the candidate set for
  the concept screen: amend the existing entry for each touched article (`no_change` + `reason`),
  do not append a second record, and rerun `check-concept-screen.py --changed`.
- **A green screen gate does not mean every discipline page was considered.** The gate sees only
  `discipline:` values and inline links, so a missing field makes the page invisible to it. For
  every article in the window, name the discipline page that owns its course, setting or training
  pathway (a psychology course -> `psychology education`, an introductory programming course ->
  `cs education`, adult ESL -> `english education`), confirm the field is set and the page appears
  in the concept-screen entry, and fix any article where the page was never screened. A clean
  `check-concept-screen.py` run on a page that omitted the field is a bookkeeping pass, not a
  discipline decision.

## Free artifact scan

When the request is to look across the recent date window for free tools, benchmarks, models or libraries, this is a resource-availability survey, not an article-defect audit. Follow `references/artifact-availability-scan.md`: enumerate the same `created:` window, extract repository/dataset URLs from raw bodies before the reference list, verify README contents and access status, and report verified public artifacts separately from paper claims that are placeholders or gated. Keep the survey read-only unless the user asks to create resource pages or edit articles.

## Support files

- `scripts/audit_recent_articles.py` — deterministic probe for the date window: key-findings style
  and count, exact-title mismatch, body length, link integrity, and links outside the synthesis
  blockquote. Run with `--since YYYY-MM-DD` from the wiki root; exit 1 means a hard defect.
- `references/artifact-availability-scan.md` — procedure for verifying code, dataset, benchmark, model and library availability across a recent-article window.
