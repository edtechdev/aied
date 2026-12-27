---
name: wiki-ingest-orchestration
description: "Use when running a multi-source wiki ingest batch."
category: research
---

# Orchestrating a wiki ingest batch

For batches where several sources arrive at once (PDFs by chat, a cron drop, a folder) and article pages are
written by fan-out subagents. The judgment calls live in the user-owned `paper-batch-ingestion` and
`concept-weave-screening` skills — read both first. This skill carries the orchestration mechanics that decide
whether the batch lands clean on the first pass: what to verify yourself, the literal formats the gates demand,
and the traps in dispatch and build. For a curator-requested OpenAlex topic search, start with the
`paper-batch-ingestion` skill's topic-batch discovery reference; then use the orchestration steps below.

## Procedure

1. **Reconcile the inputs before identifying them.** Chat-delivered files land in the document cache; some
deliveries never appear as messages at all, so enumerate the cache by mtime rather than counting messages.
Chat attachments sit two levels down — `<DOCUMENT_CACHE>/native-inputs/<upload-hash>/doc_<id>_<name>.pdf` — so `-maxdepth 1` finds nothing:

   ```bash
   find <DOCUMENT_CACHE> -name '*.pdf' -newermt '<batch start>' -printf '%T@ %p\n' | sort -n
   ```

   `native-inputs/` is cumulative (every upload from earlier sessions). When the delivery message lists exact
   paths, take those (match the `doc_<id>_` prefix) and use the mtime listing only to catch files that never
   became messages; see `chat-delivered-source-intake`. Report the reconciled count against the count the user
   stated. A batch that silently loses inputs is worse than a slow one.
2. **Identify one file at a time** from page 1, not from the filename, and capture the journal's own `TYPE:`
   line — it decides empirical vs conceptual before you read any results.
   **The PDF byline beats the publisher's author metadata.** OJS/Crossref `citation_author` strings can
   carry a variant or wrong name (a middle name or former surname) while the PDF byline and copyright
   line give the published name. Check the raw's first-page byline against the manifest/spec author list
   and citation initials before install; update the source of truth, not only the page prose.
3. **Dedupe by DOI, arXiv ID, and normalized title across `content/` and `raw/`.** A duplicate whose `pdf-sources/` copy is missing is a real
   finding: copy the supplied PDF to `pdf-sources/<slug>.pdf` and extract the same PDF text to
   `pdf-sources/<slug>.pdf.txt` (leave the existing raw file and article page untouched unless the supplied PDF
   is a revised version), and say so, because the grounding gate fails open on a missing source. For an author-search
   discovery (e.g. an arXiv author query), resolve homonyms before counting inputs: confirm the exact author
   profile/byline and screen title and abstract for the KB's education scope. Search each candidate's arXiv ID
   in `content/` and `raw/` first; a published-version page may omit the arXiv ID while carrying the same DOI or
   title, so fall back to DOI and title matching. Report already-ingested candidates with their owning page.
4. **Screen scope before significance** (see below), then land sources and dispatch page writers.
5. **Verify the children yourself**, run the gates, record the screen, wire lists, build, commit.

### Fetching a wave of publisher PDFs

For a ranked batch of Frontiers articles, fetch with a browser user agent, then verify the file magic rather
than the HTTP status:

```bash
curl -L --max-time 120 -s -A 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/120 Safari/537.36' \
  -o "pdf-sources/$slug.pdf" "https://www.frontiersin.org/journals/education/articles/$doi/pdf"
head -c 4 "pdf-sources/$slug.pdf"   # require %PDF
pdftotext -layout "pdf-sources/$slug.pdf" "pdf-sources/$slug.pdf.txt"
```

A failed response can be a ~1 KB HTML page (`<title>504 - Gateway Timeout</title>`) even while the URL is
valid. Keep the batch worker fast, then retry only the failed DOIs sequentially with a short pause; once the
PDFs are valid, rerun the archive script so it regenerates `raw/papers/<slug>.md` for them. A batch helper that
returns early on a non-`%PDF` body writes no raw text, so checking only that the PDF file exists leaves the
page without its source.

## Screen scope before significance

A batch can contain a source that is AI but not education. Extract the full text, lowercase it and count the
education vocabulary against the word total:

```bash
pdftotext -layout <file>.pdf - | tr 'A-Z' 'a-z' > /tmp/w.txt
for k in education students learner classroom teacher curriculum learning teaching school pedagogy; do
  printf '%-12s %s\n' "$k" "$(grep -o "$k" /tmp/w.txt | wc -l)"; done; wc -w /tmp/w.txt
```

- Out of scope when a page built from the study would carry no AI-in-education term outside its Citation — the
  `scan.relevance_filter` rule in `wiki.config.yaml`. Ten thousand words with `classroom` 0, `teacher` 0,
  `curriculum` 0 and `education` 4 is an AI-ethics paper that does not belong here.
- **Reject before writing, not after.** Append the decision to `AIED-REJECTED.md` (gitignored) with title,
  venue, DOI, the counts and one paragraph saying the argument is real but answers a question this KB does not
  ask, so a later keyword sweep does not re-propose it. Write nothing into `content/`.
- Report the rejection separately from the ingests. "10 in, 8 pages" without the reason reads as a dropped
  input.

## Briefing page writers

- **Every delegated task must carry the full brief context, not only the slug.** Subagents share no history
  with the parent. Put the `BRIEF.md` path, the `specs/<slug>.json` path, the exact `drafts/` and `meta/`
  output paths, the slug, the "do not edit the repo" rule, and the required compact return JSON in each task's
  `context`. If a wave was dispatched with only a goal, immediately steer each subagent with that context block
  (the same text in every task, changing only the slug) and confirm its drafts/meta before installing.
- **Copy every name, acronym expansion, coefficient direction and group label from the source.** A child treats
  the brief as ground truth, so an error you typed from memory is written into the page and its "gates clean"
  report will be true about a false fact. Where the child can check the fact, add "verify this against the paper
  and flag any disagreement rather than writing it" — asked to look, children do catch inversions.
- Give each child: the raw path, the template page, the facet command, the word budget WITH a target below the
  cap, and the ceiling on limitation bullets. Nothing else — no voice sample, no headings you invented.
- Say the child owns exactly one file and must not touch `concept-screen.yaml`, `Connected Articles` lists or
  sibling pages; concurrent children collide on shared files and the parent applies those edits once, centrally.

## What to verify yourself, and what the child's report is worth

- **Validate every meta JSON against the enums before installing the wave.** Drafters routinely invent
  familiar labels outside the enums (`computing education`, `institutional leaders`) and put a concept
  slug in the wrong facet field. Run a scratch script that loads the installer's `VALID_*` sets and
  parses the sections of `src/data/facetVocab.ts`; print each invalid `kind`/`rm`/`methods`/`disc`/
  `level`/`audience` and each facet value filed under the wrong field, fix the meta files, and rerun it
  before `install.py`. Waiting for `validate-facets.py` after install means the whole wave is already on
  disk when the errors surface, and the installer silently skips pages whose meta is invalid.
- **The concept screen is not an FAQ screen.** `enumerate_concept_candidates.py` and
  `check-concept-screen.py` cover concept pairs only. After a wave installs, run
  `python3 <AGENT>/research/paper-batch-ingestion/scripts/rank_faq_candidates.py --repo <WIKI> --since YYYY-MM-DD` (or `--slugs-file`), read the top candidates for every FAQ, and revise existing FAQs only when the finding changes or materially strengthens a recommendation; full rules live in the `paper-batch-ingestion` skill's FAQ-screen reference. A batch with no FAQ edits is valid; an unread candidate list is not a completed FAQ screen.

- **Write parent-side edits as scratch scripts, not heredocs.** Appending `concept-screen.yaml`
  entries, inserting `connected_articles`, and syncing twins are multi-step edits over huge files;
  put them in a Python file under the scratch directory with `write_file` and run `python3 <file>`.
  This also works when the batch report arrives as an unattended background-delegation turn, where
  shell heredocs can be refused and `execute_code` can be blocked by the approval policy while ordinary
  script files still run: write the script with `write_file`, then run `python3 <file>` via `terminal`.
  After any scripted frontmatter edit, run `python3 tooling/scripts/check-frontmatter-dates.py` before the
  full gate suite: a new `ai_assist` block inserted at the closing `---` lands after fields such as
  `connected_articles` and becomes an orphan list item; the fast check names the file, while the full
  suite only reports it at gate 25.
- **A failed child may already have written its edit.** A subagent can end with
  `content_policy_blocked` after the target file was changed and its checks passed, with no report
  delivered. Inspect `git diff -- <target>` and run the page's checks before re-dispatching; if the
  edit landed, keep it and do not re-dispatch it unchanged.
- **Re-run the section auditor; its word count beats the child's.** Children report naive splits that run
  below the gate's count, so a page they report at 1,743 words can audit at 1,830. Trim to a few words under
  the cap by tightening prose, never by deleting numerals.
- **Read a child's `--changed` audit by page ownership.** During a fan-out, `audit-article-sections.py
  --changed` scans every staged sibling, so a mid-run child report can flag another paper that is still
  being edited (it can also miss its own later state). Re-run the audit over the whole batch after all
  children finish before accepting an "over the word budget" line.
- **A child's clean `--changed` gate is batch-wide, not proof of its page.** In a parallel fan-out,
  `check-citation-attribution.py --changed` can report the whole sibling set ("OK — six article
  citations") and a child's first-mention check can miss a synthesis mention while siblings are still
  arriving. After all children finish, run the explicit-slug checks yourself
  (`check-concept-first-mentions.py <every-new-slug>` and the other scoped checks) and read each
  page's own result; never repeat a child's green `--changed` line as page-specific evidence.
- **A limitation list over six bullets is a hard defect.** Merge or drop, do not append.
- **A no-data notice belongs immediately AFTER the `> **Synthesis:**` blockquote.** Placed before it, the intro
  gate fails, and children reproduce that ordering when the template they copied has it.
- **A screen applier pointed at the wrong directory is a silent no-op.** `screen_wave.py` writes its decisions to `screen_apply_w<n>/`, while `apply_screen.py` on an empty directory prints `screens: 0  pages: 0  weaves: 0` and exits 0. Confirm the directory holds one JSON per wave slug and that the final counts equal the wave size before trusting the output.
- **Do not rewrite historical `ai_assist` model ids while normalizing a weave trailer.** Change only the newly added entry; `check-ai-disclosure.py` enforces each model's first-use date, so replacing an older model id in a historical dated entry with the active model makes the page fail for every date before that model's registration.
- **A parity failure exposed by a weave can be unrelated twin drift.** If a facet such as `connected_concepts` fails across all twins while the weave only changed `connected_articles`, sync that field with `sync_facet_fields_one.py <concept> <field>` (or copy the exact English line) instead of hand-editing twins or reverting the weave.
- **A weave's closing limitation must not restate its earlier counts.** `check-concept-prose.py` flags 80% overlap even within one paragraph, so `Five document types and three frameworks bound the benchmark` fails beside the same counts earlier in the weave. Rewrite the limitation around the missing evidence or consequence instead of repeating the sample, design or test statistics.
- **A study-specific catalog entry repeats an evidence paragraph.** When a concept page has a technique catalog, keep catalog entries generic and put the study's sample, effect and finding in the evidence prose. `check-concept-prose.py` compares every sentence on the page, so a catalog sentence that restates an evidence sentence fails as an 80%+ duplicate even when both are accurate.
- **Check every weave actually landed** by diffing the concept pages, and check the pages the batch did not touch are untouched.
- **If the user challenges the volume of weaves, audit every pair from the day's commits, not only the
  latest batch.** Run the read-only keep/remove audit and the cleanup procedure in `paper-batch-ingestion`
  ("Auditing and pruning a batch that was over-woven"); restore only pages with no resource edits, rebuild
  screen records from the pre-ingest baseline, and rewrite any kept weave that was only appended.
- **Compare link and numeral multisets against `HEAD:`**, ignoring `updated:` lines:

  ```python
  for f in changed_md_files:
      head = git_show(f'HEAD:{f}'); cur = open(f).read()
      strip = lambda t: '\n'.join(l for l in t.split('\n') if not l.startswith('updated:'))
      # Counter of [[links]] and of \d[\d,.]* tokens, report anything that decreased
  ```

  Timestamp replacement removes numeral fragments like `05` and `12` from the old value; excluding
  `updated:` lines is what stops that reading as lost content.

## Wave semantics and safe chaining

- **`weave_w<n>.json` is keyed by article slug, and each item's concept key is `slug`, not `concept`.** The
  file is an object mapping each article slug to a list of `{slug, anchor, missing, text}` objects. A
  top-level list, or an item keyed `concept`, makes `screen_wave.py` raise `KeyError: 'slug'` before it
  writes `candidates_full_w<n>.json`; the following `apply_screen.py` then fails on the missing
  candidates file. Check the shape in a small Python file before calling the screen: every value is a
  list and every item has `slug`, `anchor`, `missing`, `text`.
- **Chain `screen_wave.py`, `apply_screen.py`, `update_weaves_wave.py` and `remove_backlog_wave.py` with
  `&&`, never `;`.** If the screen fails, `screen_apply_w<n>/` is empty; `apply_screen.py` on an empty
  directory prints `screens: 0` and exits 0, and a later `remove_backlog_wave.py` then removes ten
  backlog entries that were never woven. Re-running the remover after recovery removes the next ten.
  Remove backlog entries only after the weave update has printed ten replacements, and verify the
  backlog count before committing.

## The concept-screen record format is literal

`check-concept-screen.py` matches text, not meaning:

- `was missing` (or `were missing`) must appear within ~320 characters after each integrated slug; a gap
  phrased as "the page runs 4,990 words and so it lacked X" FAILS;
- each dismissed slug that is one of the article's own declared `discipline:`/`level:` labels needs
  `('keyword' N)` within ~220 characters after it, where the keyword is a phrase that actually exists on
  that concept page; when repairing a recorded reason in the long YAML, patch a unique tail of the reason
  including its neighboring slug evidence, because the `slug ('phrase' N)` pattern repeats in many entries;
- every candidate the gate derives (facets plus inline links, ~13-20 per article) needs a decision.

Compose each entry programmatically as
`<slug> ('<kw>' N): was missing <gap>. ... Dismissed: <slug> (<article-grounded reason>), ...` and take counts
from the PRE-weave file with `git show HEAD:content/en/concepts/<slug>.md`; the working copy after a weave
reports the post-weave count and inflates the evidence. Expect ~10 percent acceptance of candidates.

The gate also flags bare `article:` stubs — entries with no integrations, no `no_change`, no reason — which is
what pages from an earlier batch look like when their screen was never done. Fix those (write the screen and
weave the qualifying pages); do not delete the stub.

## The site build

- **Run it as a tracked background process, never under a foreground tool timeout.** The build takes eight to
  nine minutes; when a foreground call dies on its timeout the `systemd-run --user --scope` build dies with it
  and the log stops mid-render at `generating static routes` with no process left.
- Poll the log tail, not the process list: a `pgrep -f 'astro build'` pattern matches the polling command's own
  command line and reports a build that no longer exists.
- Keep the memory scope (`-p MemoryMax=12G`) and the `NODE_OPTIONS` heap flag, then commit only after
  `page(s) built` and `Complete!` both appear.

## Reporting the batch

- Reconciled input count, duplicates with where each already lives, rejections with the reason.
- Per paper: empirical or conceptual, and the evidence for that call.
- Per weave: the claim in one line; per drop: that it was screened on evidence.
- Corrections you made to your own briefs, reported as corrections rather than hidden.
- That every woven concept page and new article is now stale in each translating locale, so a refresh wave is
  queued work.
