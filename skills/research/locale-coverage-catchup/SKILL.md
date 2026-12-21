---
name: locale-coverage-catchup
description: "Use when one locale must catch up to full corpus coverage."
version: 1.0.0
author: hermes-agent
license: MIT
category: research
metadata:
  <AGENT_KEY>:
    tags: [translations, localization, subagents, validation]
    related_skills: [corpus-translation-sweep, translation-batch-fanout, locale-parity-audit, stale-translation-triage]
---

# Catching one locale up to full coverage

A locale sits on a core subset (32 concept pages) while the corpus carries 255. The missing unit is a
whole page, so there is no base version to diff into ops (`corpus-translation-sweep`) and the fan-out
axis is pages, not locales (`translation-batch-fanout`). Children write complete pages to a staging
directory; the parent validates and installs.

## Scope before you commit to a number

1. **Count per collection, across every locale.** Print `<collection> en=<n> <locale>=<n>` for all
   locales side by side. If no locale carries a collection at all — in this corpus no locale
translates `articles` — that collection is out of parity by design and its thousands of "missing"
   pages are not work. Without this table, "bring X to parity with English" reads as five thousand
   pages when the job is two hundred.
2. **Inventory missing and stale side by side**, with bytes. Missing = source slug with no twin.
   Stale = twin `source_updated` != source `updated`; compute it yourself if the stock script's
   `--locales` flag is unproven, because a script that ignores the flag prints the whole corpus and
   looks like an answer.
3. **Report bytes and median page size**, not just page count: task splitting depends on size, and a
   66 KB page needs its own child.

## When the gap is a page split, not a backlog

The job can be two pages across eighteen locales rather than a backlog, and that number comes from the
registry, not from a corpus-wide count. Take the `sections` entry in `concepts.registry.yaml` that holds
the page, and for each locale diff that section's `items` against its `concepts/` directory: eighteen
locales missing exactly `ai-literacy-development` and `critical-ai-literacy` while holding every other
page of the same section is a split artifact, not partial coverage.

The split is a real loss, and it reads green everywhere. The parent page was condensed, so its twins
translate fine and pass parity; the material English moved into the child page now exists in no locale
page at all. Queue the child pages for every locale that lacks them, and say in the commit that removed
the material which locales are still missing their destination page.

Two facts make those pages cheaper than they look:

- **Links to pages the locale lacks are safe.** Locale routes that do not exist fall back to English
  (`src/lib/routeFallback.ts` builds one 404 document that maps every default-locale route), so a new twin
  can carry its full English link set — even when most of its hundred targets have no local twin — with
  no pruning and no build break. Never watermark the link set down to what the locale already has.
- **Nothing else needs wiring.** The registry already lists the page under its section, so the sidebar,
  the concept index and its counts pick the new twin up the moment the file exists. Do not edit nav files
  or add i18n strings for a page the registry already carries.

Write the twin frontmatter as a copy of the source's, not a fresh invention: facets verbatim (a
critical-literacy page carries an `ethics` line its parent does not), `translation_of`, `source_updated`
equal to the source `updated`, `translation_note` exactly the string the locale's other concept pages use,
one `ai_assist` `translation` entry, and `connected_concepts`/`connected_articles` byte-identical. Derive
the translated title from the locale's PARENT page, not by translating the English title cold, or the pair
of pages will name the same concept two different ways.

A twin whose `title:` is byte-equal to the English title is a defect even when the locale keeps that
term as a loanword in prose. Children reason "this locale says *formative assessment* in English
anyway" and leave the source title; the install check must reject it (`title == english title`), and
the fix is the locale's gloss form — a translated phrase with the English term in parentheses — not a
relaxed check. Verify the form against installed twins before the wave: in a mature locale no concept
twin carries an English-only title.

One exception, and it has to be evidenced rather than assumed: a page whose title is a bare **label**
rather than a phrase — a grade band like `K-12`, an acronym — may keep the English string. Check the
same slug in the other locales before forcing a gloss: when one mature locale ships `title: K-12` and
the rest translate only a parenthetical, the label is untranslated corpus-wide and the install check
needs an explicit per-slug exemption (`--title-exempt k-12`), not a looser comparison. Never relax the
check globally to clear one page; the strict test is what catches a child that left the whole title in
English.

The same evidenced exemption covers a term the locale has adopted outright rather than translated:
`benchmark` appearing hundreds of times untranslated across the corpus, links already rendering
`[[privacy|privacy]]`. A gloss there invents vocabulary no reader of that locale has seen, so add the
slug and locale to the exemption list — per (locale, slug), because the same page may need a gloss in
one locale and none in another. The test for it is corpus usage, not the child's judgment: grep the
locale for the English term and count, and check how installed links already display that slug. Also
check what the MATURE locales ship for that slug before treating the English title as the defect: when
`id` and `tr` both carry `title: Vibe Coding` bare and the term runs untranslated through the locale's
concept prose, the honest output is the English string on an exemption, not a coinage that appears in
no other page.

One child per locale holding both pages fits when the pair runs to about 8k English words; tell it to
compose in segments (frontmatter plus the first sections, then three or four appends, or fragments
concatenated by a script it writes) and to gate both files with `check-translation-parity.py --page
<slug> --locales <loc>` plus `validate-facets.py` before reporting.

## Plan and brief

- Split tasks by **source bytes**: ~35-40 KB of English per child (~9-10k words of output), maximum
  three pages per task, large pages alone. Give the user the wave count, not the page count, and derive
  it from the pack: a 138-page backlog packed at ~2,300 words a page is 55 tasks, so ten children carry
  25-30 pages a wave and the campaign closes in five or six waves of that size, not the eighteen that
  one-page tasks would need. Recount from the tree as waves land — the estimate in the brief you wrote
  on  day one is the one number in this workflow that is always stale.
- **For a delta campaign, pack by substantive added words, not raw file bytes.** A bulk English sweep
  that removes trailing body `## Connected Concepts`/`Articles` sections and rewrites `[[slug|label]]`
  links makes the raw diff several times larger than the translation work: strip trailing Connected
  sections and heading lines, then diff the remaining nonblank lines before sizing. Normalize links to
  their display text (`[[slug|label]]` → `label`, `[[slug]]` → slug), not just to `[[slug]]`: an inline
  link added around an existing word is a line-level replace, so it counts the whole paragraph as new
  prose in a raw word diff. A 264-concept refresh measured 5.2 MB of raw diff but 224k added words, and
  a 264-concept Chinese link pass measured 236k raw added words against 36k after stripping link labels;
  the rest was a mechanical link pass, not translation. Greedy-pack slugs by the plain-text added-word
  count (~9-10k words per child with a ~14-page cap) rather than by original page size; a
  27-task/three-wave plan replaced an imagined ~130-task campaign.
- Write **one brief file** every child reads, and keep task goals to a pointer plus the slugs. The
  brief carries: source and output paths, the exact italic machine-translation notice as the first
  body line, which frontmatter keys may change versus copy verbatim, the link contract (`[[slug]]`
  byte-identical, display text translated; in-page `#heading` anchors must be re-localized to the
  translated heading slug), the citation rule (author-year in Latin script, numbers
  byte-identical), and the one validation command they must run before reporting.
- **Tell children to build the file on the English line skeleton.** The parity gate counts blank lines
  as structure, so the cheapest correct composition is a script that reads the English body, replaces
  each non-blank line with its translation and copies every blank line verbatim; the child supplies
  only the translated lines, in fragments. The brief should name this as the method, not leave
  composition to taste: children that draft prose freely then check counts spend a repair per page,
  and three waves run this way finish with zero structural rejects where the first wave had two.
- **Say explicitly that `reviewed_by` is dropped.** Machine translations must not assert a review that
  did not happen; leaving it to judgment yields two frontmatter shapes in consecutive waves.
- Tell children to scratch in a **per-page** directory — `work/<locale>/<slug>/` — never in the staging
  dir, and never to touch `content/` or git. A shared `work/<locale>/` makes ten siblings write the
  same helper names (`shape.py`, `nums.py`, `build.py`), so half of them get a write refusal they
  report as a file-mutation failure; that warning is about a helper, not the staged page, so validate
  the page centrally rather than re-dispatching on it.
- **Forbid helper names that shadow the standard library.** A child writing `work/<locale>/struct.py` makes
  `import yaml` fail for every sibling that runs a validator from that directory — Python imports the local
  `struct.py` first and the error surfaces as a broken validator, mid-wave, in children whose own pages are
  fine. Prefix helpers with the slug or task number (`t41_rct_struct.py`) and run validators from the page's
  own subdirectory; `python3 -I` isolates a child that inherits a polluted directory. `struct`, `types`,
  `copy`, `json`, `token`, `string`, `queue` and `inspect` are the names that bite — all plausible helper
  names, none safe. `inspect.py` is especially costly: it shadows the standard library for any parent
  script run from that directory and breaks `argparse` inside the child or installer with `AttributeError:
  module 'inspect' has no attribute 'signature'`; delete or rename such helpers before running validators
  (or run the validator with `python3 -I`).
- **One batch at a time, and reconcile a short wave from disk, not from reports.** Ten children is the
  ceiling. Running two ten-child batches in parallel to double throughput does not queue the second —
  it fails a dozen children with provider concurrency errors that arrive looking like ordinary task
  failures, and no report names the pages they never staged. When a wave delivers fewer staged pages
  than you dispatched, diff the staging directory against the dispatched slug list: install everything
  present, then write the shortfall into a re-dispatch queue file (`redispatch.txt` — locale, slugs,
  cause) so it survives a context rebuild. `scripts/reconcile_wave.py` does the diff: it walks the plan
  for a task range and prints one row per page as `installed` / `staged` / `MISSING`, with `--queue`
  appending the missing ones in dispatchable form. Re-dispatching from a mental list of which children
  finished is how a page gets translated twice or skipped entirely.
- **One source diff, one ops plan, many locales: share the ops, not the translation.** Locales at the
  same `source_updated` baseline (for example `zh`, `zh-hant`, `ja` and `ko` after one English sweep)
  need different wording, titles and notice strings, but the English insert/replace/delete operations
  are identical. Generate the batch JSON once from the English delta, then feed it to separate locale
  batches with separate staging directories and validate each locale on its own. Do not re-derive
  the ops per locale, copy one locale's translated bodies into another, or regenerate one with
  OpenCC.

## Validate centrally, then install

- **Calibrate the validator first**: point it at the locale directory itself. Every twin that is
  already installed and current must pass. That run is how you learn the locale's real conventions —
  Vietnamese runs 1.65-1.73x the English word count because it is syllable-spaced, and older pages
  write `translation_of` unquoted. A validator written from first principles rejects correct pages.
- Checks that matter, in this order: full frontmatter key set and every shared value (not a whitelist
  of facets you remembered); `source_updated` byte-equal to the source `updated`; notice line first in
  the body; `##` heading count; multiset of wikilink slugs; **per-section paragraph and line counts**;
  length ratio inside the calibrated band; untranslated-prose screen **stopped at the Citation
  heading**, since a bibliography stays in the source language.
- **Reject duplicate top-level frontmatter keys before building, not after.** A child can leave the
  same `connected_faqs` / `connected_concepts` / `connected_articles` lines a second time below the
  `ai_assist` block. `yaml.safe_load` keeps the last copy silently, `check-translation-parity.py`
  compares values and never sees the duplicate, and `check-frontmatter-dates.py` passes — then the
  Astro build fails on its stricter YAML parser. Scan every touched locale file with `yaml.compose`
  (top-level mapping keys must satisfy `len(keys) == len(set(keys))`) or run
  `scripts/check_frontmatter_duplicates.py <wiki> <locale>`; remove the later copy, keep the first,
  re-run parity, then run the locale build before reporting done.
- **Reuse an existing twin instead of retranslating it.** A slug can have a twin that was already
  translated against the CURRENT English revision — same `source_updated`, and its line skeleton
  matches English at a fixed offset of one line for the notice. That page needs no child: copy the
  existing prose into the staging file, fix any term the earlier pass left in English or calqued, and
  install. Reading the installed twin before briefing a child is one command and occasionally saves a
  whole task.
- **Grouping is structure, and the gate counts it.** `check-translation-parity.py` compares each
  section's (paragraph count, line count) against English, so blank lines are part of the contract:
  where the source glues several paragraphs or bullets into one block, keep them glued; where it
  separates them, separate them. A child that "tidies" the source's glued bullets produces a page
  whose every word is right and whose parity run fails on counts alone. When it does, do not
  re-translate: diff the two bodies' non-blank lines first — if they map one-for-one, only the blank
  lines differ, and `scripts/regroup_to_source.py` rebuilds the twin's grouping from the English
  pattern in place.
- **A prose paragraph glued to a bullet block is invisible to the prose count.** The gate classifies
  a block by its first line, so a translated paragraph immediately after a bullet with no blank line
  counts as part of the bullet block: the text is present and the prose count is one lower. A
  successful `regroup_to_source.py` run does not guarantee this is fixed when raw line counts still
  match. Inspect each block's first line (`- ` versus prose); add a blank line before the prose
  paragraph and between adjacent prose paragraphs, and also split a `##` heading or `For example:`
  line glued to the text above it. Do not add or retranslate prose to close the gap.
- **A `regroup_to_source.py` line-count refusal is not proof of missing text.** English soft-wrapping
  and two translated bullets on one line can change raw line counts while every paragraph is present;
  compare the block's text and first-line types before adding content. The tool is for blank-line
  regrouping, not for diagnosing prose loss.
- **A moved section is a section-order defect, not a prose rewrite.** The gate pairs `##` sections by
  position, so a child that appends a new section after its siblings can produce a warning cascade
  that looks like paragraph drift. Compare the `##` heading sequences with English before editing
  prose; restore the English section order, then run `scripts/regroup_to_source.py`. The regroup tool
  assumes matching sections and will report a line-count mismatch when one side has shifted. The
  vector is `(prose blocks, bullets)`: `(1, 6)` against `(6, 0)` means six bullets in the twin where
  English has six prose paragraphs. Remove the bullet markers **and insert a blank line between the six
  paragraphs**; merely stripping `- ` leaves them one glued block and the vector becomes `(1, 0)`, not
  `(6, 0)`. When two sections carry each other's headings and content, map each by shape, rename it
  to the heading its content requires, and place it in English order. Do not rename and also swap
  them: the rename already fixes the heading/content pairing, and a second swap re-inverts them.
  Recheck the heading sequence before regrouping.
- **Copy the notice string out of an installed twin; never retype it.** A hand-typed `translation_note`
  one character off (`nasuri` for `nasusuri`) rejects every correct page in the wave, and the failure
  reads as if the children got the string wrong. Extract it once from the locale's own pages
  (`grep -h '^translation_note:' <locale>/concepts/*.md | sort | uniq -c | sort -rn | head -1`).
  For a full-body replacement of an existing page, keep that page's own first-line notice and
  `translation_note`: some pages within one collection carry a shorter variant, so the most common
  string is not safe to stamp on every page.
  When the installer rejects with `translation_note not the locale string`, the staged file is one or
  two characters off in the same way — compare the staged value with the expected string at the first
  differing index and replace it in the frontmatter AND in the first body line, because the notice is
  duplicated in both places. Re-dispatching costs a whole translation for a two-character fix.
- `check-translation-parity.py --locales` takes `nargs='+'`: `--locales ms,tl` is parsed as one unknown
  locale and prints `Compared 0 translated page(s); 0 failing`, which reads as a pass. Pass
  `--locales ms tl`.
- **A page the inventory called missing may already exist, so the installer must preserve `created`.**
  Two slugs in one 232-page plan had twins all along, and installing them rewrote `created` from the
  dates the pages actually shipped to today. `check-frontmatter-dates.py` cannot catch that: a falsified
  `created` still precedes the commit, so the gate stays green while provenance is gone and nothing in
  the tree records it. The installer reads the destination first and keeps its existing `created`,
  bumping only `updated`; it also prints `overwrite` for each page whose destination existed, so the
  parent can judge whether replacing a curated twin is wanted. Before dispatching the next wave, grep the
  installed slugs for a `created` equal to the wave stamp — every hit is a page whose birth date a
  previous install destroyed.
- Install with `created`/`updated` stamped once by the parent, and keep a ledger of installed slugs so
  a re-delivered wave cannot install twice. `scripts/install_staged_translations.py` does the whole
  step: it rebuilds frontmatter from the English source (facet and `connected_*` lines copied
  byte-for-byte), keeps the staged title and translation fields, rejects any file failing the checks
  above, stamps the dates, and appends to the ledger. Args are the locale, `--note <locale notice>`,
  `--staging <dir>`, `--ledger <file>`, then the slugs; `--dry-run` validates without writing.
  Running one validator over already-installed twins first is still the calibration step — the
  script's band and notice string have to match the locale, not a generic guess.
  `scripts/install_pending_wave.py --repo <wiki> --locale <loc> --staging <dir> --installer <that
  script>` runs the per-wave loop: pending = staged − installed, install, gate each newly installed
  twin, and print the rejects as PROBLEM rows. It is idempotent, so the second run after a repair
  installs only the page the repair fixed.
- **FAQs and newsletters need their own installer; the concepts installer cannot reach them.**
  `install_staged_translations.py` and the campaign installers validate against
  `content/en/concepts/<slug>.md` and write into `content/<loc>/concepts/`, so a staged `takeaways`
  FAQ or a `newsletters/<issue>` twin is rejected on the path or lands nowhere, and newsletters are
  not in the parity script's collections at all. `scripts/install_staged_extras.py --locale <loc>
  --collection faqs --staging <dir> --note "<locale notice>" <slug>` runs the same checks with the
  collection as a parameter and keeps an existing page's `created`. Accept the result with
  `check-translation-parity.py --page takeaways --locales <loc>` for a FAQ and
  `audit-newsletter-locales.py <issue> <loc>` for an issue; each check is blind to the other
  collection, so neither substitutes for the other.
- **`ai_assist` is allowed even when the English source has none.** A key-set check built as
  `set(english_keys) - {reviewed_by}` rejects a correct twin whose page came from a source with no
  `ai_assist` block, reporting an invented key while the parity gate demands that block. Add
  `ai_assist` to the allowed set unconditionally, not only when English carries it.
- **A staged page with no `ai_assist` at all is rejected, and one inserted block fixes it.** When English has
  no `ai_assist`, some children ship the twin without one and the installer refuses with `ai_assist must be
  exactly one translation entry`. Insert the single `role: translation` / model / date / agent entry before the
  first `connected_*` line so key order matches the locale's other pages, re-install, and do not re-dispatch —
  the body is complete and only the disclosure record is missing.
- **A wave can report `installed N page(s)` while a page never landed.** The installer prints one `REJECT`
  line and then a summary line, and a wrapper that tallies pending slugs prints the dispatch count, so a
  rejected page disappears while the arithmetic still looks right — and because coverage is usually read from
  a directory count that nobody re-checked, the gap only surfaces when the same slug is dispatched again and
  its staged file is still there. Assert existence per slug after every install
  (`for s in $SLUGS; do test -f content/<loc>/<collection>/$s.md || echo MISSING $s; done`) and recount the
  locale directory before writing the commit; treat any `REJECT` line as unfinished work for that slug, never
  as noise beside a passing tally.
- **A staged page with no notice line is a page that reads as original prose.** Children drop it by
  starting at the blockquote or the first `##`; insert `*<locale notice>*` plus a blank line as the
  first body line, re-run the installer, and install. Do not re-dispatch for it — the body is
  otherwise finished, and the validator is what caught it.
- **Packet the backlog by bytes into one plan file per locale**, so a resumed session picks up where
  the last wave stopped instead of re-deriving the list: greedy-pack the missing slugs into tasks of
  ~45-50 KB of English (at most three pages), give every page over the cap a task to itself, and
  sort descending so the large pages are not stranded at the end. In this corpus a 230-page catch-up
  lands at 137 tasks per locale, which is the honest estimate to give the user before starting — a
  wave of ten children is ~2% of it. `scripts/pack_tasks.py <repo> <locale> <collection> --out <dir>
  --cap 48 --max 3` does the packing and writes one `tNN.txt` slug list per task, which is the file each
  child's brief names as authoritative. The per-wave command sequence, sizing snippet and commit
  contents are in `references/wave-loop.md`.
- **Re-pack the plan when the remaining pages shrink, or late waves run at half throughput.** Packing
  is a function of page size, and the backlog's size distribution is not flat: the first waves take
  60-73 KB pages one per child, then the tail is 24-26 KB pages where a 48 KB cap leaves a child with
  one page when two would fit. Recompute the packing from the pages still missing whenever the
  remaining median has roughly halved, and give children two or three pages each; the same ten
  children then carry 16-20 pages per wave instead of 10, and a campaign that looked like 23 waves
  closes in 15. Do not simply raise the cap — a child given 70 KB of English writes four fragments and
  still fits its budget, while one given 100 KB truncates a page in the middle and reports success.
- **The corpus gates are not in the parity run, and an install wave is where their debts land.** Three
  gates read every page at push time rather than the pages the wave gated, and a new twin feeds each of
  them: gate 20 wants `ai_assist` AND a `contributors` entry naming a human
  (`contributors: [editor]`) on every page created on or after its cutoff, and a machine translation
  carries the first and never the second — 168 twins went up that way and the push paid for it, so have
  the installer add the line itself; gate 21 wants `evidence_context` (`educational`, `non_educational`,
  `mixed`) on every article created after its cutoff; gate 12 rejects an unescaped `$`, and a twin copies
  the English figures byte-identical, so a `$3.8` beside a `$3.71` renders as math and the escape has to
  be fixed in the SOURCE before the twins inherit it. None of the three appears in a per-page parity run,
  and none fails on the wave's own pages when the wave is gated by hand: run
  `run-gates.py --changed --cold` before committing a wave, because `--changed` scopes the page gates but
  runs the corpus gates in full and it is the only local form that predicts the push.
- **A section tuple short by one list item is a lost bullet marker, and the bullet may carry no bold lead.**
  The gate reports the vector only — `(3,3)` against English `(2,4)`, or `(1,3)` against `(1,4)` — never the
  line. The commonest case is a translated bullet that lost its `- ` and merged into the paragraph above it;
  the trap is the second case, where English itself keeps a bullet with no bold lead (a paragraph-as-item
  under a list of `**Lead.**` bullets), so a screen for `**` or for lines starting with `- ` misses the page's
  one affected line. Diff the two bodies' non-blank lines positionally and restore the marker on the line
  that corresponds to an English `- ` item. Fix the installed twin AND the staged copy: repairing only the
  twin leaves a re-install able to put the defect back.
- Re-run the locale parity gate over the whole locale at the end, then the full gate suite, then one
  commit for the batch. In a campaign of twenty-odd waves, commit **per wave** instead: a failure at
  wave nineteen must not strand the thirty pages that shipped clean at wave two. Stage only the files
  the installer touched, and write the message to a file and pass it to the repo's commit wrapper —
  inline `-m` bypasses the wrapper's role/model trailer and the message style the repo checks. Run the
  gates before composing the message and quote their output verbatim for the tallies: a facet total or
  backlog count written from memory is wrong as soon as the wave lands, and the commit body is the
  record the next session trusts over its own recollection. **Take the file count from `git show --stat`
  after staging, not from the installer's `installed N page(s)` line:** that line counts pending slugs, and
  a wave whose pages replace existing twins changes fewer files than it installed pages, so a subject built
  from the installer tally overstates the diff and needs an amend. When the count and the page list
  disagree, the diff is the authority; say in the body why a Tagalog wave can hold more pages than files. When the campaign pauses or finishes and the
  user asks to publish, squash the wave commits into one — `git reset --soft origin/main`, then re-commit
  through the wrapper with the tree hash recorded before and after as proof that only the boundaries
  moved; the procedure is in `repo-push-authorization`.
- **Expect terminology drift between children, and sweep it later.** Ten children translating the same
  new pages independently coin different renderings for the same construct ("learning gain" as
  *keuntungan pembelajaran* on one page and *pencapaian* on another; two display texts for one linked
  slug). This is not a parity defect and not worth a per-page fix mid-campaign — fixing it page by
  page just moves the inconsistency into the next wave. Finish coverage, then run one display-text
  one display-text sweep over the locale's links and headings.
- **Scope the final verification to the dispatched set, not every file in the locale.** A full-locale
  scan also reports current pages from earlier passes that lack today's `ai_assist` model entry or
  today's `updated` stamp; they are not unfinished work. Verify the dispatched slugs against their
  English sources (`source_updated` and parity) and do not restamp untouched pages to make the
  whole-locale count look uniform.

## Pitfalls

- **Never run a site build that moves locale directories while writers are editing them.** `build-site-lean.sh` holds every non-English `content/<locale>` directory out of `content/` for the build, and `build-locales.sh <loc>` holds every unnamed locale in the same way. A writer saving into `content/<locale>/` while it is held creates a fresh directory that collides with the restore (`REFUSING to restore content/<locale>: that path already exists`) or loses its file when the held copy returns. Run lean/locale-subset builds only before dispatching or after the wave's writers have all finished; verify the locale directories are back and the hold directory is gone before continuing.
- **A staging directory holds every page ever translated, so installing everything staged is not a
  resume.** The staged copy of a page installed weeks ago is an old body, and re-installing it overwrites
  the current prose: the installer's `created` guard preserves provenance, not content, and no gate
  reports a body that regressed. Diff the staged slugs against the locale's installed directory and
  install only `staged - installed`; the rest are leftovers from earlier waves.

- **A task plan cut once goes stale as pages land, and installing over an existing twin replaces its
  body silently.** The missing list is a function of the tree, not of the plan: a slug can arrive through
  another route (an earlier campaign, a sibling task that listed it too, a repair child) while the plan
  still names it. Installing then rewrites a body nobody re-read — `created` survives, the prose does
  not, and no gate compares old against new. Regenerate the missing list immediately before each wave
  and drop any slug whose destination already exists and is current; when the installer reports
  `overwrite` for a slug you did not mean to replace, keep the destination and discard the staged copy.

- **Facet whitelist instead of a full frontmatter diff.** A child dropping `page_kind`, or inventing a
  facet, sails through a subset check and reports OK. Diff key sets, then values.
- **A translated page exposes a defect in the English source.** An orphaned wikilink line, a weave
  inserted inside a sentence (link line, then an unrelated paragraph, then the sentence's own verb), a
  soft-wrapped paragraph. Children spot these and say so. Split them by kind: prose defects (a sentence
  with a stranded link, a weave landed mid-sentence) get fixed in English and the page re-translated;
  **structural defects the parity gate counts — an empty `##` section, glued paragraphs, a bullet joined
  to the next heading — get mirrored in the twin and fixed in English separately.** Grep English once
  at the start of the campaign for those classes (`^## ` immediately followed by `^## `, a heading with
  no body) so the list is complete before any twin mirrors them: this corpus accumulated four empty
  `## Introduction` sections found one wave at a time, and each one discovered late is another twin
  pair to re-sync after the fix. Fixing English first
  forces the twin to be rewritten twice, and a wave that stops on every source quirk never finishes.
  Record the English defect in the commit or the wave report so it is not lost.

  **A child that repairs the source defect inside the translation diverges silently, and the gate
  will not tell you.** Fixing a comma splice or a sentence fragment while translating produces a twin
  that reads better than its English page while parity still passes, because parity compares structure
  and links, not prose. Both halves of one wave reported doing exactly this on the same page. Treat it
  as a prose defect: either have the child mirror the source and fix English separately in the same
  session, or fix English first and let the twin's repair become a faithful translation of the
  corrected sentence. What must not ship is a pair that silently disagree, because the next
  re-translation will follow English and undo the improvement.
- **A child's gate claim is not a gate run.** The parity gate reads installed twins, so it cannot see a
  staged file at all; a child that reports "parity 0 errors on the staged page" has validated with a
  wrapper it wrote itself, and one that reports "all gates green" may have run none. Run the real gate
  yourself after installing, and treat a green child report as a claim about intent. The same applies
  to every frontmatter claim: children report an `ai_assist` translation entry, a translated title and
  an inserted notice line that are simply not in the staged file — the installer's key-set check is
  what catches it, which is why installation is never skipped for a wave whose children all reported
  success. One honest method
  is worth naming in the brief: copy the staged file into a throwaway twin layout and import
  `check_pair` from `tooling/scripts/check-translation-parity.py` — that is the real comparator, so its
  verdict is worth reading, but it still does not replace the parent's run over installed twins because
  the installer, not the child, writes the final frontmatter.
- **A sibling's "your other file is truncated" is hearsay.** Ten children write at once; a file gets
  flagged mid-write and is often complete when you validate. Validate centrally rather than
  re-dispatching on the report.
- **Shared staging dirs collect part files.** `_b1.md`, `part2.md`, `_fm.tmp` are parsed as pages by a
  glob-all check and every child in the wave reports the crash. Filter staged files to slugs that have
  a source page.
- **A page swapped with its display text is invisible to a slug-multiset check.** All slugs survive
  while one points at the wrong target. Spot-check link order or require per-line slug equality on the
  longest pages.
- **A long page cannot be written in one call, and a truncated one is not obviously truncated.** Compose
  a 6,000-word page in segments — frontmatter plus opening sections, then appends, or fragment files
  concatenated by a small script — and run the parity gate over the finished file, because it compares
  per-section block vectors and so catches exactly what a visual pass misses. Heredocs are refused in
  unattended turns, so the child writes its helper to a scratch path and runs it by name.
- **Do not judge a new twin's link set against the locale's page count.** A complete, correct translation
  of a hub page cites many pages that locale has not translated; that is the designed fallback, not
  overreach. Judge the link multiset for equality with English instead.
