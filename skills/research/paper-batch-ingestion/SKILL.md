---
name: paper-batch-ingestion
description: "Use when PDFs arrive to ingest, singly or as a batch."
category: research
---

# Ingesting a batch of papers

The wiki's full ingestion procedure lives in the user-owned wiki skills (`research-wiki`,
`wiki-concept-narrative`, `research/wiki-faq-pages`, `wiki-batch-ingestion-qa`) and cannot be edited by
a curator-managed agent. This skill carries only the rules that decide whether a batch comes out right,
written where they can be kept current.

## Adjacent research

If a paper is about AI but was not conducted in an educational setting, use the
`adjacent-research-ingestion` skill and `<WIKI>/docs/adjacent-research.md` before drafting. Record a
Tier 1, 2, or 3 disposition first; a related subject is not a reason to ingest. Tier 1 article pages
set `evidence_context: non_educational` or `mixed`, separate the measured result from the education
bridge, and state what remains untested. Tier 2 cites the original publication directly in a concept
and never invents an internal article slug. Tier 3 stays in the private backlog.

## Order of operations

1. **Identify before archiving.** For each PDF: `pdfinfo` for page count, then `pdftotext` page 1 for title,
authors, journal and DOI. Do not start work from the filename.

   **A two-column report needs its reading order rebuilt first.** Plain `pdftotext` and `-layout` emit the
   columns as horizontal bands, so a sentence about faculty workload runs into an unrelated clause from the
   other column, and a quoted phrase that crosses the break will never match the source. Rebuild the text from
   `-bbox-layout` coordinates (`multicolumn-pdf-text-extraction` has the script), then land THAT text as
   `raw/papers/<slug>.md`: `verify-number-grounding.py` compares against the raw copy, so a clean extraction
   left only in scratch means the gate ran against mangled text.

   **The page `title:` is that verbatim title, never a headline you write.** The failure mode is subtle
   because a descriptive title reads better: one batch produced "Forensic AI Is Ahead of Forensic Teaching:
   A Systematic Review That Says So" for a paper actually titled "Artificial intelligence applications in
   forensic science and their implications for education and training", and 19 of 20 pages in that batch
   carried invented headlines while their own `## Citation` block held the real title. Treat the citation
   link text as the authority and copy it byte-for-byte into `title:` — then the H1, the citation, the RSS
   entry and the llms files all agree. A machine check is cheap: for every article, compare `title:` against
   the text of the first `[..](https://…)` in `## Citation`; anything beyond case differences is a rewrite.

   **All-caps or styled titles: take the sentence-case title from Crossref.** Some journals print the title
   in uppercase display type, or the PDF's Title field holds only a running title. Query the DOI
   (`curl -s https://api.crossref.org/works/<doi>`) and use its `title` string — sentence case, colons
   included — for BOTH `title:` and the Citation link text; the same response settles author initials,
   volume, page range (`page` / `article-number`), and whether the piece is online-first, which is cited as
   `Advance online publication.` after the venue instead of a volume. A 403 from `doi.org` on that curl is a
   publisher bot block, not a dead DOI — Crossref still answers.

   **DOI and year fields for reports and accepted manuscripts.** A report PDF can omit its DOI while the
   publisher's landing page carries one; check the publication page before declaring "no DOI", and cite
   only the DOI that identifies that exact report/version. An accepted manuscript with no DOI or URL cites
   the venue with `(accepted manuscript)` and no link; `check-article-style.py` may warn about the missing
   source link, which is preferable to inventing one. A journal PDF footer may print an issue year that
   differs from the online-first date; take `published` and the citation year from the online publication
   record and keep the volume/article number as Crossref reports them.

2. **Dedupe with the repo's own checker**, not an ad-hoc grep:

   ```bash
   python3 tooling/scripts/check-ingested.py --slugs-file dois.txt
   ```

   It exits 1 if any DOI is already ingested and names the owning page, reading the article's
   `doi:` frontmatter first and falling back to the paper's own DOI in the head of
   `raw/papers/<slug>.md`. The exit is per batch, not fatal: when the user announces N PDFs and one line
   reads `ALREADY INGESTED -> <slug> (frontmatter doi)`, read the per-line output, keep landing and
   drafting only the new inputs, and tell the user which input was the duplicate and where its existing
   page lives — do not abort the batch or draft a second page. A batch of publisher PDFs re-sent to you is
   the common case: the titles match exactly under slugs that look nothing like the filenames, so a
   filename-level glance says "new" for a corpus that already holds all of it.

   **Never dedupe on DOI against page frontmatter alone.** Older pages in this corpus carry only
   `sources: raw/papers/<slug>.md` and no `source_url:` or `doi:`, so a DOI query returns zero hits
   for every input however many are ingested. Confirm the field exists before trusting a zero:

   ```bash
   grep -l '^doi:' content/en/articles/*.md | wc -l
   ```

   If it returns 0, dedupe on (a) the DOI printed inside `raw/papers/<slug>.md` and (b) a
   normalized-title match against `title:` (lowercase, punctuation stripped, stopwords removed,
   `difflib` ratio or token Jaccard at 0.9 or above). Report the match; do not draft a second page.

   `grep -rl -F '<doi>' content/ raw/` returns every page whose **reference list cites** that DOI, so a
   batch of six hits can mean the paper is new and simply well cited. One run reported six hits for two
   untouched papers, all of them bibliography lines. A hit in a page's `source_url:` is an ingestion;
   anything else is a citation. Report which page already holds an ingested paper rather than silently
   dropping an input the user counted. Two files with the same title are often different papers; two
   batches of the same paper are often different filenames.

   **A DOI or title hit may be the same study re-served.** Confirm identity by two or three printed
   statistics (paired means, a test statistic, a scale score) rather than by the title: identical numbers
   mean one study and one page, and the only edit is the metadata the earlier version lacked — typically
   journal volume and page range in `## Citation`. The procedure is in `preprint-to-publication-update`;
   do not draft a second page and do not rewrite a body whose figures already match.
3. **Land the source copies in the same step as the page**, because the gates read them and their absence
is silent: `pdf-sources/<slug>.pdf`, `pdf-sources/<slug>.pdf.txt` (`pdftotext -layout`), and
`raw/papers/<slug>.md` (the same extraction). Both directories are gitignored. `verify-number-grounding.py`
prints `[no raw source found - cannot verify]` and exits 0 for a page whose raw file is missing, so a
half-copied batch reads as fully verified.
4. **Slug as `<first-author>-<claim>-<year>`,** and give the article page only that one file to write.
5. **Screen concepts and FAQs after the prose exists,** then record the screen. Links and facets count as
declarations, so a record written from frontmatter alone comes back short.
6. **Gates, then one commit.** See "Gates that matter for a batch" below.

## Classify the paper before writing anything about it

- **Empirical:** numbers go in the body only if they appear in the raw text. State figures exactly as the
  source prints them; a rounded value can fail grounding when the source gives three significant figures.
- **Quote the results text, not the abstract, when the two disagree.** An abstract compresses subgroups
  into one range and the body splits them: an abstract reading "private and charter schools score
  0.23-0.44σ lower" sat above results giving charter schools 0.23-0.33σ against traditional public
  schools, with the private-school figures elsewhere. Copying the abstract ships a number no estimate in
  the paper supports, and grounding cannot catch it because the sentence really is printed on page one.
  Locate every headline figure in the results text or its table, write that per-group value, and say in
  the report that the abstract's range merges the groups. The same pass catches the reverse defect — a
  scale number in the abstract that the body reports for a subsample only (one paper's "two years after
  adoption" gain is the third treated spring, not the first).
- **A working paper with no DOI cites its series and number, with no link.** `(Discussion Paper #2026.16),
  MIT Blueprint Labs` or `(BFI Working Paper No. 2026-82), Becker Friedman Institute` is the whole citation;
  do not substitute the repository homepage, which resolves but is not the paper. Say in the report that
  the source prints no DOI, and do not describe the paper as peer-reviewed when its own front matter says
  it has not been reviewed.
- **Conceptual, or a design proposal:** add the italic no-data notice and present every figure it cites about
  other studies as an attributed claim, not as its finding. Say in the page (and the report) why you called
  it conceptual, ideally quoting the authors' own description of their contribution.
- **Proof-of-concept evidence deferred elsewhere** ("detailed in manuscripts under review") is not a result.
  Treat such a paper as conceptual.

## Keep a scan batch inside the turn budget

- **Cap new articles per unattended run at about six, and write each page before reading the next paper.** Selecting ten or more papers, fetching all their texts, and only then planning the pages spends the run on reading; the cron run can stop at the turn ceiling, deliver its compaction or planning summary, and still be marked `last_status: ok`. Pick a ranked shortlist, then for each paper read full text → write its article page → move to the next. Track turns and reserve the last ~20 for weaves, gates, commit and report.
- **A cron status of `ok` is not proof of an ingest.** Before reporting a scan's status, check `git log --oneline` since the run start, `git status --porcelain`, and `content/en/articles/<slug>.md` for the selected slugs. A failed run may have left only `raw/papers/` and `pdf-sources/` files (which are gitignored) and no commit; resume from those staged raw files instead of refetching.
- **A scheduled job that exhausts its turn budget needs its prompt capped.** Put the per-run article cap and the incremental-writing rule into the job prompt; the ceiling itself lives in `agent.max_turns`, and the full skill preambles loaded into each run dominate per-turn context. When editing a job prompt directly, back up `jobs.json`, verify the job afterward with `cronjob_manage list`, and preserve the other job fields. `cronjob_manage list` shows only a prompt preview; confirm the new cap phrase and the incremental-writing paragraph in the job's actual `prompt` field.
- **Mine the stopped run's output before re-reading sources.** When a run stops before writing pages, its saved output under `<AGENT>/cron/output/<job_id>/<timestamp>.md` (or the `.txt` delivery) often contains a planning or compaction summary with the selected slugs, fetched metadata, facets and planned weave targets. Extract one spec file per slug from that summary and pass each spec plus `raw/papers/<slug>.md` to a drafter; this preserves triage and fetching already done instead of repeating the run.

## Drafting in parallel, weaving yourself

A batch of five to ten papers drafts roughly ten times faster as one subagent per paper, and the split
that works is: children write ONLY the article page (raw text path, slug, verbatim title, the frontmatter
key order, the section contract, and the gates to run), while the parent does the concept screen, the
weaves, the twin sync and the commit. Screening and weaving is where judgment lives and where a wrong
call costs a page's argument; page drafting is transcription against a contract.

- **Pre-write one spec per paper before dispatching.** Put the raw path, target path, exact frontmatter
  block with facet sections pre-assigned, key facts with exact figures, and a proposed synthesis angle in
  a small spec file; then the child's job is prose rather than taxonomy. Still run `validate-facets.py`
  yourself: children will occasionally move a facet the validator rejects, and their report is where you
  learn which one shipped.
- Tell each child to `git add` its page before gating (`--changed` skips untracked files) and to run the
  plain-language, article-style, first-mention and recent-article-audit checks above, which the scoped
  suite omits. Give the child the practitioner-summary-writing standard explicitly (APA in-text opening,
  one or two numbers in the synthesis, one per finding, audience-labeled practice bullets): a child
  briefed only on the section skeleton produces an encyclopedia entry that passes the shape gates.
- **Body links are mandatory; synthesis links do not count.** Every new article must carry at least 2
  inline concept links in the prose OUTSIDE the `> **Synthesis:**` blockquote before `## Citation`
  (target 3–5). `check-concept-first-mentions.py` is satisfied by synthesis links alone, so a page
  with six links in the blockquote and zero in the body passes every scoped gate. Put this sentence in
  every child brief verbatim, and run the recent-article audit yourself before committing:
  `DEFECT body links 0/1` is a hard stop. Link natural concept terms across the body sections, not in
  a single rattled-off list.
- **Give each child an explicit body word target and require `audit-article-sections.py`.** Say
  750–1,000 body words, hard ceiling 2,000. A draft at 1,997–2,279 words passes the individual style
  and section-name gates and fails the parent's section audit as `over the 2000-word budget`; a
  child's self-reported word count can differ from the auditor's. Run `audit-article-sections.py
  --changed` yourself after staging, and send an over-budget page back to the SAME child with
  `delegate_task(action='continue')`, a concrete target range and the instruction to preserve every
  inline link; re-run the audit on the returned page.
- Expect children to move a facet the validator rejects rather than invent a value; read the facet they
  shipped in the report instead of assuming yours landed.
- Children report "N with numbers to review" as clean. Run the digit check yourself across the batch
  before trusting it; the per-page gate can report nothing while five pages hold their figures.
- Never let a child commit. Ingest commits are one per batch, with the weaves and twin sync inside them.
- **A child's description of the frontmatter it wrote is not evidence.** Check the key in the staged file
  (`grep -c '^ai_assist:' <page>`) instead of trusting the report: a staged page has arrived claiming the
  mandated disclosure entry while carrying no `ai_assist` key at all, and its sibling claimed a title
  change the file did not contain. The key-set check in the install step is what catches both, which is
  why pages are installed through it rather than copied into `content/` by hand.
- **Close the back-link side once the page exists.** An older article may already name the study in prose
  before its page is created (author + "and colleagues", an online-first version). After landing the new
  page, grep `content/en/articles/` for the first author's surname and distinctive title words, read each
  hit in its sentence, and wrap the first mention as `[[new-slug|Author et al.]]` — the new page's link
  graph is not complete until existing mentions point at it (see `wiki-inline-links` Step 1).

## The concept screen: expect to skip most pairs

After any weave, close it before moving on: add the article to `connected_articles`, add/refresh the
concept's `ai_assist`, bump `updated`, copy the English `connected_articles` line into every locale
twin, and run `check-translation-parity.py --page <concept>` until it prints `0 failing`. A weave that
skips the twins leaves 20–40 translated pages failing parity even though the English page is perfect.

- Candidate set = every typed facet the article declares (slugified) plus every inline wikilink. Enumerate
  both in one pass; a screen built from its own reading of the article misses pairs the gate counts.
  **`methods` is one of those fields, and it is the one people forget.** `quantitative-research`, `rct`,
  `survey` and `meta-analysis-systematic-review` are concept pages, so a record built from the concept
  facets alone (foundations, pedagogy, technology, ethics, institutions) comes back with
  `N concept candidate(s) with no recorded decision` after everything obvious is settled. Write the entry,
  run `check-concept-screen.py`, and expect to patch the record once for the methods slug — that failure is
  a bookkeeping miss, not evidence of a weave you should add.
- **Append the record through `yaml.safe_dump` and back it up first.** Reason strings carry apostrophes and quotes (`students' own`, `'keyword' 12`), so a hand-built single-quoted YAML block breaks parsing; load the list, append dictionaries, dump with `sort_keys=False`,  re-parse with a count assertion, and keep a backup because the file is gitignored.
- **Name the discipline page from the study setting, not just from the written frontmatter.** The
  gate can only see `discipline:` values and inline links, so an omitted field hides the page from
  every check. For each article ask which discipline page owns the course, program, population or
  training pathway (a third-year psychology course -> `psychology education`; an introductory
  Python course -> `cs education`; adult ESL -> `english education`; counselor training ->
  `psychology education`), set `discipline:` to that enum value and make sure the page appears in
  the screen. If the enum has no honest value, still add the discipline page slug to the screen
  manually with page evidence rather than letting the missing field stand as a no-change verdict.
  A clean `run-gates.py` pass is not evidence that the discipline page was considered when the
  field was never written.
- **A later link repair enlarges that article's candidate set.** Adding body wikilinks to an
  already-screened page makes the new targets candidates; `check-concept-screen.py` then fails
  `N concept candidate(s) with no recorded decision`. Amend that article's EXISTING entry — add
  pointer-only slugs to `no_change` and extend its `reason` — rather than appending a duplicate
  record, then rerun the gate. A repair that adds body links must therefore end with a screen
  update, not only the style gates.
- Acceptance runs near 10 percent. A batch that integrates most of its candidates is padding.
- A pair qualifies when it changes what the page says: a property the page treats as a byproduct becomes a
  designed layer, a study quantifies a gap the page only asserts, or it replaces the axis the page sorts on.
- **A conceptual paper qualifies through the framing it changes and only there.** It cannot qualify where the
  page's claim is empirical: with no results the honest sentence is a proposal, which weakens a page built on
  measured findings.
- Every `no_change` verdict carries grep evidence from THAT page (`'unnatural attentiveness' -> 1 hit`). A
  dismissal without a matching line is a claim nobody checked.
- **A declared discipline or level is a candidate on the same standard, never a "setting".**
  When `discipline:` or `level:` names a concept page, the finding may belong on that page.
  `teacher-education` was dismissed from a study of 52 pre-service teachers as "a population",
  although that page's own bullets describe what pre-service teachers learn and the paper's
  practitioner note (compose groups on preconception diversity) belonged there and nowhere else.
  Dismiss one only with a coverage count from THAT page, written as
  `teacher-education ('group formation' 0)`; `check-concept-screen.py` now fails a discipline or
  level dismissal that lacks one.
- The implication often belongs on the discipline or level page rather than the process page. A
  process finding ("uptake differed by group composition") and a domain finding ("energy
  preconceptions decided whether the AI became concept talk") are different sentences on
  different pages, and a batch that writes only the first has skipped the disciplines.

- **A source with no PDF still gets a `raw/papers/` archive, and it has to be built, not saved.**
  A web research release has no `pdf-sources/` entry, so grounding has nothing to read unless you
  extract the page yourself. Fetch the HTML, keep only the article element, drop the per-number
  provenance tooltips (`span.prov-pop`), review forms, buttons and embedded notebook cell source,
  and preserve the printed values: those are what `verify-number-grounding.py` matches. Write
  `raw/papers/<slug>.md` with a header giving the title, author, release name and version, the URL,
  the DOI (or a statement that this revision has none), the retrieval timestamp and the source page's
  sha256, and keep the raw HTML under `raw/prefetch/` for provenance. A revision can lack a DOI
  while the version it corrects has one: record that, and cite no DOI the page in hand does not print.

- A page that already carries the finding from the same source is a drop, even when the source is new to the
  wiki: check whether the *finding* is on the page, not whether the article is.

## The significance bar, and what it costs to ignore it

- **Most weaves are padding, and over-correcting after a missed discipline is the usual cause.**
  A single empirical paper typically changes one to three concept pages, and a broad multi-strand
  report four to six. More than that is annotation: the batch starts listing every page the paper
  touches rather than the pages whose claims it moves. Screening a discipline or level page properly
  means giving it the same evidentiary standard, not compensating by wiring in everything nearby.
- **Every integration has to name the gap.** In the record, each integrated slug is followed by what
  the page was missing before the weave (`was missing the distinction between ...`). If that sentence
  cannot be written, the weave does not belong: `check-concept-screen.py` fails an integration that
  does not state it, which is the check that caught a 10-page weave of one paper.
- **A page that would only gain an example, an analogy, or a name is a no_change.** A naming parallel
  (writing borrowed from coding), a second taxonomy in a field that counts its taxonomies, or a
  corroborating case beside a claim the page already makes with better evidence all fail the test.

## The FAQ screen is a separate pass

One or two FAQs per batch is normal; four plausible candidates yielding one edit is normal too.

- **A paper that introduces a DESIGN AXIS the FAQ never mentions qualifies.** Grep the FAQ for that axis's
  own vocabulary (`pacing`, `deadline`, `schedule`, `notification` -> 0 hits) before claiming coverage.
- **An unvalidated design proposal does not qualify for a FAQ built on measured results.**
- **Same subject is not same claim:** a study of post-training a tutor's reward signals does not change a
  FAQ about whether to design a tutor that withholds answers. Check the object of the study.
- **Put the limits in the FAQ prose.** Cross-course comparisons, uncontrolled cohorts and the privacy
  question raised by nudging study timing belong in the answer, not only on the article page.
- House style holds: zero external URLs, zero tables, wikilinks only, `updated` bumped, `ai_assist` entry
  appended INSIDE the list.

## Gates that matter for a batch

**Before trusting any local green, run the suite the way CI does:** `python3 tooling/scripts/run-gates.py --changed --cold`.
`--changed` scopes the page gates but runs the corpus gates IN FULL, and three of them (12 currency escapes, 20 AI
disclosure, 21 evidence context) fail only in that form. A hand-picked set of page gates can be green while CI rejects the
push on all three. The three defects, all produced by this workflow and all cheap to prevent:

- **Escape `$` in every figure you write.** `$3.8 per pupil — $3.71 median` renders as math. Write `\$3.8`. Children
  drafting pages write plain `$` almost every time, and the same gate reads concept-page weaves, so a parent's
  weave bullet can ship a bare `$0.10` even when the article pages are clean. Run gate 12 on the batch before committing.
- **Every new page created on or after 2026-09-22 needs both `ai_assist` and `contributors` naming a human** (here:
  `contributors: [editor]`). Machine translations get the first and miss the second, which costs 168 pages in one push.
  If a generator writes translation pages, have it add `contributors` itself.
- **A repair to an existing article bumps `updated` and appends a `revision` entry inside `ai_assist`.**
  Preserve the `drafting` history and add `model`, `role: revision`, `date`, `agent`; when editing
  frontmatter with a script, split the full `---` frontmatter and verify indentation after writing.
  Record any new link candidates in the same repair (see the concept-screen section), then run
  `check-created-dates.py` after the commit.
- **Every new article from 2026-11-08 needs `evidence_context`**: `educational`, `non_educational` or `mixed`.

Before the gate run, stage the pages and concepts you wrote, then run the recent-article probe:

```bash
python3 skills/research/wiki-recent-article-audit/scripts/audit_recent_articles.py \
  --since "$(date +%F)"
```

It catches the four defects the ordinary gate suite lets through: bullet-style Key Findings,
fewer than two links in the prose outside the synthesis, same-text pipes, and leading H1s.
**`audit_recent_articles.py` is not one of the `run-gates.py` gates and is the only check that sees
body-link thinness.** `check-concept-first-mentions.py` reads the synthesis blockquote, so pages with
all their links in the synthesis pass every scoped gate. Run this audit on the batch date window and
require no `DEFECT body links` before committing; `REPORT body links 2 (target 3+)` is still worth
fixing to 3–5.

```bash
tooling/scripts/validate-facets.py                       # facet placement, names the correct section
#   Run this before the commit, not after CI fails: `research_method` is a closed enum of method
#   labels (`system development`, `design and evaluation study`, ...), so a methods-section facet
#   slug such as `design-based-research` is rejected even though it is a valid concept link. A
#   design report that deploys a system with no measured outcome is `research_method: [system development]`.
#   Read the comment above the enum before proposing a new value: exclusions are deliberate
#   (`design-based research` was removed 2026-09-20 so a method is not stated twice), and the
#   mapping is `design and evaluation study` for classroom DBR, `action design research` for the IS variant.
python3 tooling/scripts/verify-number-grounding.py --changed
python3 tooling/scripts/check-article-style.py --changed   # APA author opening, linked title, numeric load
tooling/scripts/audit-article-sections.py --changed       # word budget + canonical section names
tooling/scripts/check-concept-screen.py --changed         # fails until every pair is recorded
tooling/scripts/check-concept-prose.py --changed          # weave length and duplication
python3 tooling/scripts/check-us-english.py <article> <every woven concept page> <every revised FAQ>
python3 tooling/scripts/check-citation-attribution.py
python3 skills/research/wiki-inline-links/scripts/check_list_formatting.py . --all   # not in the local list above
```

- **Numbered findings must be one contiguous list.** A blank line between items turns six findings into six
  one-item lists, which `check_list_formatting.py` rejects (CI gate 11) while every local gate stays green.
  Subagents asked for an "ordered list" produce the loose form about as often as the tight one, so run this
  gate on anything a subagent drafted before the commit.
- **Key Findings carry findings, not coefficients.** `check-summary-plain-language.py <slugs>` (CI gate 16)
  rejects any Key Findings item containing statistical notation — `SD = 8.1`, `p = .001`, `F = 0.548` — and
  a delegated draft violates it roughly half the time, because the figure is the most compact way to state
  the result. Put the comparison in words ("4.04 against 3.85") and move the notation to the analytic
  section that discusses it; the page keeps every number and the practitioner surface stays readable.
  Run it on the batch's article slugs, since it is not in the local scoped suite above.
- **Write for educational practitioners, not encyclopedia readers.** The audience is a teacher, coach,
  principal or dean deciding how AI helps or hurts student learning and under what conditions — not a
  Wikipedia reader, a blog visitor or a buyer. The synthesis opens in APA in-text style
  (`Campos et al. (2026) ...`, surnames and year, never given names) and carries one or two numbers at
  most; each Key Findings item carries one at most, usually zero; most body paragraphs carry none.
  Study-housekeeping numbers (sample sizes, response rates, states, coefficient runs) move to the raw
  source; translate the effect that matters into a benchmark a practitioner knows.
  `check-article-style.py` is only an upper bound — the full standard and a worked example are in
  `practitioner-summary-writing`.
- **Every declared concept is linked where it is FIRST named, and the synthesis blockquote counts.**
  `check-concept-first-mentions.py <slugs>` (CI gate 7) reads the synthesis line by line; a page can link
  `[[assessment|assessment]]` in the body three paragraphs later and still fail, because the first naming is
  in the synthesis. Fix with a piped link at that first mention rather than a bare one, so the sentence
  case survives. This gate is invisible locally on a clean tree (its `--changed` set comes from CI's push
  base), so pass it the range's article slugs explicitly before pushing — and only article slugs: hand it
  the concept slugs instead and it scans nothing and prints `OK - N page(s)`, the same green a real pass
  prints, while the article that fails is never opened.
- **The citation's link text is the title, byte for byte, quotes included.** A paper titled with curly
  `“…”` needs those same characters inside `[*…*]`; a straight-quoted copy of a curly-quoted title fails the
  title check that compares `title:` against the first link in `## Citation`.
- **Do not keep a dead citation URL.** Resolve every one with `curl -s -o /dev/null -w '%{http_code}' -L`.
  A DOI that 403s to a bot but resolves in a browser is fine; a publisher page that 404s, or a domain that
  never answers, is not — cite the venue and issue with no link, and say in the report that the source prints
  no DOI, rather than shipping a URL a reader cannot open.

- `audit-article-sections.py` requires its canonical practice heading (e.g. `What this means for practice`);
  a heading invented as "What this means for teachers" fails even when the section is correct.
- `validate-facets.py` is the arbiter of which field a slug belongs in, and `level: teacher education` is
  valid while a hyphenated `teacher-education` is not.
- US English must be run on the WOVEN CONCEPT PAGES and the revised FAQ, not only the article: a weave is new
  prose that `check-us-english.py <article>` never reads.
- **`--changed` skips untracked files, so a brand-new page passes by not being seen.** A drafted page is
  untracked until `git add`, and `verify-number-grounding.py --changed` then prints `0 with numbers to
  review` for it while the page holds a number the paper never prints. `git add` the new pages before the
  gate run, or pass the bare slug (`verify-number-grounding.py tan-llm-homogenization-teaching-2026`) and
  treat a suspiciously clean number result on a fresh page as a skip rather than a pass. It takes slugs,
  not paths: a path argument is read as a slug, finds no raw source and prints
  `[no raw source found - cannot verify]` with exit 0 — the run looks clean and compared nothing.
  After staging, take the second opinion: `python3 scripts/digit_grounding_check.py <slug> …`
  (in this skill) diffs every numeric token in each body against `raw/papers/<slug>.md` and prints
  the ones that are not literal there. A five-page batch otherwise reports five empty review lists,
  and the only figures anyone read are the ones the drafter chose to mention.
- **`check-concept-prose.py` caps an ADDED sentence at 55 words.** A weave bullet that carries four
  percentages in one sentence fails even though the content is right; split it at a sentence boundary
  (numbers in the first, the consequence in the second) rather than dropping a figure.
- **Run `date -Iseconds` before stamping anything.** A batch stamped its pages to 13:00 against a machine
  clock reading 07:38, and gate 18 rejected every one of them as a future date. The clock is a tool call,
  never an assumption about what time it feels like.
- Before the build, parse every changed file with a YAML loader that rejects duplicate keys at any depth. An
  appended `ai_assist` entry that leaves two `agent:` lines in one item passes a top-level key scan and then
  fails `astro check` with `Map keys must be unique`, after the content is finished.
- **An `ai_assist` entry goes inside the existing list, never at the end of the frontmatter.** Frontmatter is
  a mapping, so a `  - model:` block appended after the last key is an orphan list item unless `ai_assist`
  happens to be that last key — valid on some pages and invalid YAML on others, so a weave script that worked
  on one page silently breaks the next five. Insert after the last indented line of the existing `ai_assist:`
  list, and write the key itself when the page has none. `check-frontmatter-dates.py` reports the result as
  `frontmatter is not valid YAML (while parsing a block mapping)` pointing at column 3 of the first appended
  line, which is the signature of this defect rather than of a bad quote.

## Two defects the gates pass and the Pages build rejects

Both were found by pushing a finished 52-file batch, and both cost a CI round trip because no local gate
reads the Astro content schema.

- **An unquoted `published: 2026` is an integer, and the schema rejects it.** `published` is a union of date
  and string; a bare four-digit year YAML-loads as a number and `astro build` dies at content sync with
  `published: Did not match union ... Expected type "date", received "number"` before rendering a page. One
  subagent's unquoted value was the whole failure while every other page quoted the year. Check every new
  page's `published` and `created` are quoted strings; `astro sync` is the real check but OOM-kills on a
  loaded host, so a plain YAML load over the changed pages is the cheap substitute.
- **`created` later than the commit that adds the page fails gate 18 in CI, not locally.** The gate compares
  the stamp against the adding commit's time; a subagent running on a clock ahead of the commit produced
  `created 07:30` for a 06:49 commit. `check-created-dates.py --changed` passed locally because HEAD~1 was
  that same commit, so the local base hid it. When the real creation time is unknown, stamp the page at or
  just before the commit — and run `python3 tooling/scripts/check-created-dates.py` (no `--changed`, it is
  cheap over the whole corpus) *after* the commit lands, when the adding commit is HEAD and the comparison is
  real. If it names a page, do not retype a guess: `git log -1 --format=%cI <sha>` on the adding commit is the
  value, and the repair is a one-line follow-up commit rather than an amend of shipped work.

## What to tell the user

- Which inputs were duplicates and where each already lives.
- Per paper: empirical or conceptual, and the evidence for that call.
- Per weave: the distinguishing claim in one line. Per drop: that it was screened, not forgotten.
- That a woven concept page or revised FAQ is now stale in every locale that translates it, so a locale
  refresh is queued work rather than a surprise.
- Commit subject-line only, from a message file (`git commit -F` or the repo's commit wrapper), never `-m`:
  backticks and `$` in the string are evaluated by the shell and truncate the message mid-sentence. The
  wrapper still accepts `-m`, which is the trap: a message containing a backticked identifier failed with
  `published:: command not found` and committed nothing.
- **The commit wrapper validates `--role` against a closed enum**: `drafting`, `revision`,
  `link classification`, `summarization`, `translation`, `none`. `--role ingest` exits with
  `error: role 'ingest' is not one of: ...` and commits nothing, which reads like a hook failure rather than
  a bad argument. An ingest commit is `--role drafting`.
- **A defect in a page you only touched for metadata is a report line, not a repair.** Touching a citation
  brings the whole page under gates that were already failing it — a section-order note, a stale `ai_assist`
  list — and fixing those inside the batch mixes an editorial rewrite into a one-line change. Name it in the
  report as pre-existing and leave it for its own pass.
- Nothing is pushed on the strength of "the batch is done". Push is its own authorization, and after it watch
  the run: `gh run watch <id> --exit-status` times out against a 10-minute build at the 600s foreground cap,
  so poll `gh run view --json status,conclusion`, then curl each new URL for a 200 and a distinctive phrase.
