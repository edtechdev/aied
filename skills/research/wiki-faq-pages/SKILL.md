---
name: wiki-faq-pages
description: "Use to create, wire, or verify AIEd FAQ pages, including metadata, links, index entries, and inline handouts."
category: research
---

# Wiki FAQ Pages (AI in Education research wiki)

Use when creating or wiring a FAQ page in the AI-ed wiki at `<WIKI>`, extending the FAQ page type,
fixing FAQ rendering or indexing, or verifying a FAQ change. This skill owns page setup, links,
metadata, index entries, inline handout markup, and checks. Route new questions, supplied drafts,
substantive rewrites, and updates from a study to `kb-faq-page-editorial`; add
`multi-audience-faq-page` when separate audience sections need to stand on their own. For a
mechanical metadata or broken-link fix, preserve the prose.

## The FAQ page type (architecture added 2026-08-24)

- **Body H1 is OMITTED (normalized 2026-10-21, commit 87f45d97e).** An FAQ body does NOT start with `# {title}`. `renderMarkdown` in `src/lib/markdown.ts` drops a leading H1 that matches the page title, so a body H1 is a **no-op**: the page renders identically either way. The rule matches AGENTS.md ("NO duplicate H1 headings in body").
- **`audience` is expected on every FAQ (backfilled 22/37 → 37/37 on 2026-10-21).** Derive it from the page's own prose (the stakeholder group each answer is written for) and take every value from the schema enum in `src/content.config.ts`, never from the source document's vocabulary. `audit-metadata.py` prints FAQ coverage per field; check it after any FAQ batch.
- **`page_kind` is OPTIONAL on FAQs and is usually omitted; do NOT backfill it.** The enum has only `framework` / `synthesis` / `evaluation`, and the 5 FAQs carrying it all say `evaluation` while being practice-guidance pages. Absence claims nothing; a mis-filed genre is a real defect. **32/37 absent is the correct state, not a gap**; do not treat it as one.
- **Content collection** `content/en/faqs/` registered in `src/content.config.ts` (glob `content/en/faqs/*.md`; the schema spreads `structuredMeta` and `provenance`, so FAQs carry the same typed facets, `contributors` and `ai_assist` as articles and concepts, and `connected_faqs`/`connected_resources`/`connected_concepts`). **`tags` is not used on FAQ pages**: 0 of 37 carry it, and `structuredMeta` supersedes it, so do not add a `tags:` line to a new FAQ. FAQ slugs live alongside `content/en/articles/` and `content/en/concepts/`.
- **Page template** `src/pages/faqs/[slug].astro` mirrors the article/concept templates. Its `renderInline` resolves `[[wikilink]]`s across ALL THREE sets (concept → `/aied/concepts`, article → `/aied/articles`, faq → `/aied/faqs`), so a FAQ body can link to other FAQs.
- **Ordering (2026-09-04): FAQs are ranked by a `weight` frontmatter integer, NOT `created`.** the maintainer wants the FAQ page and left-sidebar list to surface the most useful and important FAQs first, not newest or oldest. `weight` is a field in the faqs schema (`z.number().catch(0).transform(...).optional()`). `faq.astro` and `BaseLayout.astro` (sidebarFaqs) sort by `weight` **descending**, tie-break by `created` ascending. Assign each FAQ a weight proportional to its visitor usefulness; current anchors: top-10-findings = 100 (#1), misconceptions-by-stakeholder FAQ = 95 (#2). When adding a NEW FAQ, give it a weight you deem appropriate, and keep top-10-findings at #1 unless the user explicitly asks for a prominent FAQ; an explicit prominence request can use a weight above 100 (for example 115) and add `essentials` to its `faqIndex` categories. The **journal** still groups by `created` (its purpose); weight does NOT affect journal ordering.
- **Category membership is order-sensitive; `essentials` must come first.** The FAQ page checks `categories.includes('essentials')`, but the taxonomy/sidebar JSON groups each entry by `categories[0] === category.key`. To move an existing FAQ into **Essential questions**, put `essentials` first (`['essentials', 'assessment']`), not appended: appending moves it on the FAQ page but leaves it in its old sidebar section. Essential questions are sorted by FAQ `weight` descending; the `faqIndex` array order controls sidebar order within a group.
- **Index page** `src/pages/faq.astro` → `/aied/faq` lists all FAQs by weight desc (❓ title + date).
- **Header icon** ❓ in `src/layouts/BaseLayout.astro` (`.header-icons` group) → `/aied/faq`, `title`/`aria-label` = "FAQ".
- **Journal** `src/pages/journal.astro` merges FAQs into the reverse-chron index with a ❓ badge and their own `/aied/faqs/<slug>` route.
- **PageFind** auto-indexes FAQ pages at build (any page with `data-pagefind-body` is indexed by astro-pagefind; no extra config). Each FAQ template sets `data-pagefind-filter="page_type:faq"`.
- **llms files** `tooling/scripts/generate-llms-files.py` collects `content/en/faqs/` too: `llms.txt` gets a `## FAQs` section, `llms-full.txt` a `# FAQs` section. Re-run after every FAQ add or substantive revision.

## Publishing conventions

- **Preserve the page identity.** Keep existing titles, slugs, incoming anchors, original `created`, weight, typed facets, provenance, and connected resources and media unless the task calls for a specific change.
- **Update provenance for substantive edits.** Bump the quoted `updated` timestamp and append the actual revision to `ai_assist` inside the existing list. Never invent human review. Flag translations needing refresh.
- **Start a new FAQ from a nearby current example.** Use a plain-language question that names the educational context and check for an existing answer to extend. Use `src/content.config.ts` for valid audience terms and `src/data/faqIndex.ts` for index membership. Each new slug gets one entry with the relevant categories; weight alone does not register a page.
- **Keep content protections.** Preserve verified inline wikilinks. Avoid a duplicate title, manual Connected or Citation sections, and research-article word budgets. Keep the existing link, prose, disclosure, and rendering checks for real FAQ edits.

## Gap check before proposing a new FAQ

- **Check the FAQ corpus before drafting a question.** Count recent articles on the theme to see whether
  the batch actually drives it, then search FAQ titles *and bodies* for the candidate vocabulary. A theme
  can have dozens of articles and still be answered by an existing FAQ.
- **When an existing FAQ already carries the construct, update that page rather than creating a near
  duplicate.** Report the candidate as an update and the existing FAQ as its home (for example, AI
  dependence belongs in `reducing-over-reliance`; teacher readiness evidence belongs in
  `faculty-development-ai` until a distinct readiness question is written). A new FAQ needs a distinct
  practical question, not merely a new phrase.

## Adding a new FAQ

1. **Draft with the editorial skill.** Load `kb-faq-page-editorial` before writing an answer. Answer the reader's practical question first; use its numbered-list guidance only when the question promises a list, and add `multi-audience-faq-page` when separate audience sections need to stand alone.
2. **Clean an agent-written draft.** Replace hard URLs with `[[slug|Display text]]` wikilinks and add inline links to every concept or article mentioned in the narrative, using the same standard as article bodies. Keep the "productive struggle → productive failure" terminology per the maintainer's standing preference.
3. **Frontmatter.** `title` is the question; `created`/`updated` are the actual creation time (full ISO timestamp, not future-dated; see Pitfall 1); include the typed facets, not a `tags:` field; set **`weight`** to a usefulness integer for FAQ list ordering (required; see the Ordering bullet above). Validate every facet field with `python3 tooling/scripts/validate-facets.py`; a term's facet is its registry section, not the section its name suggests (`framing-ai-use-for-students` is `foundations`, `ai-use-disclosure` is `ethics`, `governance` is `institutions`). Fix the field, not the slug, when a draft puts a valid concept in the wrong facet. Escape currency `$` as `\$` in prose; `check-currency-escapes.py` fails the page otherwise.
4. **Verify links.** Every `[[slug]]` must exist in `content/en/concepts/` ∪ `content/en/articles/` ∪ `content/en/faqs/` (plus redirects). No same-text pipes, no self-links, no broken slugs.
5. **Numbered lists.** If an answer has a numbered list where items carry nested paragraphs, use manual bold numbering `**1.**`… (see Pitfall 2).
6. **Wire Connected FAQs.** Add `connected_faqs: [<faq-slug>, ...]` to the frontmatter of each concept, article, or FAQ page the FAQ substantially relates to. Judge relevance; a FAQ usually connects to 2-4 concepts. The `## Connected FAQs` section auto-renders at the bottom of concept, article, or FAQ pages ONLY when `connected_faqs` is non-empty (conditional block in the templates). A new FAQ can also name its core concept pages in `connected_concepts`; the FAQ template renders that Connected Concepts section too. Bump `updated:` and append `ai_assist` on every page you touch, then sync translated facet lines (see "Sync connected facets with translated twins" below).
7. **Register the index entry.** Every new FAQ must appear in `src/data/faqIndex.ts` exactly once with the relevant categories; `python3 tooling/scripts/check-faq-index.py` fails a missing or duplicate entry. Revising an existing FAQ does not change its entry.
8. **Deploy.** Regen `llms*.txt` → `npm run build` → commit and push → verify `gh run list` is green AND curl the live FAQ URL for HTTP 200 (green build is not deployed).

## FAQ titles (user rule, 2026-10-02)

A FAQ title has to be readable by the audience it is written for, and it has to show its educational connection on its own. Two failure modes, both flagged by the user on a developer-facing FAQ:

- **Do not name a specialized technique in the title.** "Should we fine-tune a model, or is prompting or retrieval enough?" is precise and unreadable to an education developer who does not know those terms. Rewrite in plain language ("How can we make AI better at supporting learning in our own subject?") and put the technical vocabulary in the body, where it can be defined. "Train" is acceptable (everyday English); "fine-tune", "LoRA", "PEFT" and "RAG" are not.
- **Name the educational context in the question.** A title that could sit on a generic ML blog gives the reader no reason to click. Add the subject, the students, or the teaching situation.

When a title carries one of these defects, check the rest of the batch: the same defect tends to appear in every question written in the same pass.

A title may need a technical word to stay distinct from a neighbouring FAQ. That exception is deliberate, not an oversight: "How do we **train** an AI tutor to guide students rather than answer them?" keeps "train" because it is the only thing separating it from the existing tutor-design FAQ, which pursues the same guiding behavior through hint ladders. Say so in the commit message.

Keep the page's established title wording and change one word at a time when the audience shifts (`instructors` -> `educators` broadens it past teaching staff; do not rerun the title from scratch). Never change the slug to match a retitle: `src/stores/stars.ts` keys default-starred pages on `faq/<slug>` and `src/data/faqIndex.ts` lists the slug, so a rename silently breaks the star even though the build is green. The visible title lives in frontmatter; the URL stays.

## Wiring a batch of new FAQs

- **`connected_faqs` works on FAQ pages too (as of 2026-10-02).** It did not originally: the faqs collection declared only `connected_resources` and the FAQ template had no rendering block, so all 99 pages carrying the field were concepts, articles or resources. If you need FAQ-to-FAQ links rendered as a section rather than inline, add `connected_faqs: connectedFaqs` to the `faqs` collection in `src/content.config.ts` and the conditional `ConnectedList` block to `src/pages/faqs/[slug].astro` (mirroring `concepts/[slug].astro`), including the TOC push. Filter out the page's own slug; a FAQ listing itself is a defect the concept template does not guard against.
- **Append, do not replace.** Check for an existing `connected_faqs:` and merge the new slugs in; six of the thirteen concept pages wired for one batch already had one, including `pedagogical-safety` with four entries. Anchor the insert on `updated:` rather than `type:`; 17 of the 35 FAQs have no `type:` line.
- **Derive candidates, then curate.** Rank pairs by shared structured metadata (`technology` and `assessment` carry the most signal, then `pedagogy`/`foundations`/`ethics`) plus existing inline cross-links, then review the picks by hand. Default to at most four links per page. When the user explicitly asks to connect the new FAQ to related concept pages and FAQs, reciprocal wiring is expected and may exceed four; wire the pages the FAQ genuinely addresses and report the counts rather than padding unrelated pages. Reciprocity is a nice property but not a requirement; do not pad a list to force symmetry.
- **Bump `updated:` on every page you touch.**
- **Weight the batch as a cluster** so it surfaces together in the sidebar rather than scattered. A developer-facing batch belongs beside `developing-ai-tutor` (weight 74).
- **Expect gate 11 (US English) to catch British spellings in fresh prose**: `analyser`, `behaviour`, `labelling` were all flagged in one batch. The gate scans every content file, so a re-run takes about a minute.
- **FAQ pages are covered by `check-ai-disclosure.py`** (`COLLECTIONS = ('articles', 'concepts', 'faqs', 'resources')`), so a FAQ created on or after 2026-09-22 needs `contributors` and an `ai_assist` block.

### Sync connected facets with translated twins

- Adding `connected_faqs` to a concept or FAQ page changes a facet line that `check-translation-parity.py` compares byte for byte against every twin. After wiring, run `python3 tooling/scripts/check-translation-parity.py --page <slug>` for each edited slug and require `0 failing`; paragraph-count and wikilink warnings remain translation debt.
- For concepts, `python3 tooling/scripts/facet_copy.py <slug> 'connected_faqs: [...]' --replace` rewrites the existing line on twins. The script only searches `content/*/concepts`; for FAQs copy the exact English `connected_faqs:` line into every `content/*/faqs/<slug>.md`, inserting it after `type:` when a twin lacks the field.
- If parity also reports other `connected_*` or typed-facet drift on a page you touched, copy those lines from English too before closing the task. Touching a page makes its pre-existing facet drift your gate failure.
- Stage explicit paths with `git add <changed paths>`, not `git add content` or `git add .`: a parallel session can leave an untracked article page under `content/` that rides into your commit. Check `git diff --cached --name-only` before committing.

## Revising an existing FAQ

**Start with `kb-faq-page-editorial` and follow its revision procedure.** Supplied whole-page drafts
are authoritative prose under that skill. This section covers page-level consequences after the
editorial decision.

1. **Preserve page identity and publishing metadata.** Keep existing title, slug, incoming anchors,
   original `created`, weight, typed facets, provenance, and connected resources and media unless
   the task calls for a specific change.
2. **Update provenance.** For a substantive edit, bump the quoted `updated` timestamp and append
   the actual revision to `ai_assist` inside the existing list. Never invent human review. Flag the
   translated copies as stale; leave the locale pass as explicit queued work.
3. **Keep content protections.** Do not add a duplicate title, manual Connected or Citation
   sections, or research-article word budgets. Preserve verified inline wikilinks and existing
   link, prose, disclosure, and rendering checks.
4. **Verify on the built page, not the source.** Rebuild and grep `dist/faqs/<slug>/index.html` for
   a distinct phrase from each new paragraph and, on a list page, for the final numbered item.
5. **Check handout fragments** if any `### Handout for ...` heading changed. Recompute the slugified
   IDs and update every fragment in the page's navigation list to match. Run
   `node --experimental-strip-types --test tests/handouts/sections.test.mjs` (the takeaways fixture
   expects eight handouts with their audience URLs and filenames), `python3 -m unittest
   tooling/tests/test_faq_handouts.py -q`, `python3 tooling/scripts/generate-llms-files.py --locale en`,
   and a site build; then grep the built page for a changed phrase and each new handout title.

### If the answer is a numbered list

Put these rules after the general revision steps above.

- **A title that promises a count must deliver it.** "The top 10 findings" followed by six numbered
  items is a defect every reader sees, and no gate counts it. Before adding anything, count the
  enumerated items against the number in the title and opening paragraph; when the page also has
  argument sections below the list, map each numbered item to the section that carries it.
- **Growing a numbered promise is a renaming job, not an edit.** Changing "top 10" to "top 15"
  changes the slug, the title, the 32 translated titles, the redirect map and every inbound link.
  Fold the new evidence into the existing items unless the additions are genuinely new decisions,
  and offer the expansion separately when the user floats it, with that cost stated.
- **New evidence goes into the item it changes, not into a new item.** Cite the study with its
  design and sample, keep every figure grounded in the source page, and let the item's existing
  claim carry the new result. A top-N page that grows by appending has stopped being sorted by
  decision.
- **Verify the count and links after revision.** Count the numbered entries and related-link lines,
  and confirm the title's promise, the study links, related links, and original slug are intact.

## Optional printable handouts

A handout is optional. It earns its place when someone would print, share, or reuse it away from
the FAQ; avoid a second copy of the answer or a required PDF download. Keep the current inline
mechanism and content in the body so it remains available on the web, in PDF, and in EPUB.

Write the complete handout once in the answer. Use an unindented H2 with the reserved prefix and a
unique, plain title. No upload or frontmatter is needed.

```markdown
## Handout for students checking AI feedback

Pick a suggestion. Find the sentence it refers to and the relevant grading criterion.
Explain why you will accept, adapt or reject the suggestion.

## What else can I try?
```

The next heading of equal or higher rank ends the handout. Use H3 inside an audience section and
H4 for its subsections. Do not nest handouts. Name the reader and include a concrete task that
works on its own. Keep established heading links stable. For the eight `takeaways` roles, retain
the public H2s, order, jump links, and download names in `src/data/takeawayAudiences.ts`; place a
standalone `### Handout for ...` immediately under each role heading. For translations use the
locale prefix in `src/i18n/handouts.json`. The page supplies tools and attribution. Preview the
first and last lines, the jump target and any table in each format. Do not add manual credits in
the FAQ body (the exporter supplies the credit footer), repeat the text or rely on JavaScript to
write it.

After changing handout markup or the exporter, run both handout test suites
(`node --experimental-strip-types --test tests/handouts/sections.test.mjs` and
`python3 -m unittest tooling/tests/test_faq_handouts.py`) and rebuild the English offline files.
Verify the expected handout headings are inline in both EPUB and PDF and follow the link-leak
checks in `wiki-epub-export`.

Keep the handout credit footer's source URL as **plain text**, never a Markdown autolink
(`<https://...>`). `check-edition-links.py` counts an autolink to the FAQ's own site URL as a
site link to an in-book page and fails the edition; the plain URL still gives readers the address
without adding a live link. Cover this in the exporter test (`assertNotIn('<https://', chapter)`)
so a later credit-line edit cannot reintroduce the leak.

## Task-list checklists

- **Markdown `- [ ]` items render as disabled inputs.** GFM emits `<ul class="contains-task-list">`
  with `<li class="task-list-item"><input type="checkbox" disabled>`. Pico's custom checkbox styling
  makes them look like faint squares, and the `disabled` attribute blocks clicks.
- **Enhance them once in `BaseLayout.astro`.** Add global CSS for `.contains-task-list` and
  `.task-list-item` that clears bullets, gives the input a visible border and checked state using
  `var(--primary)` and `var(--icon-checkbox)`, and an inline script that removes `disabled`, adds an
  `aria-label` from the item text, and stores state per page in `localStorage`. Return early when no
  task list exists; the static HTML remains readable without JavaScript. Put the CSS in a
  `<style is:global>` block: Markdown is injected with `set:html`, so an ordinary scoped Astro style
  does not match it. Keep selectors scoped to `.contains-task-list` so search-facet checkboxes are
  never touched.
- **Verify in the built page, not the source.** Confirm the built HTML still contains the
  `<input type="checkbox">` nodes, then in a browser click one, assert `.checked` and the item class
  change, reload and assert persistence.

## Verification commands

```bash
cd <WIKI>
python3 tooling/scripts/validate-facets.py
python3 tooling/scripts/check-faq-index.py
python3 tooling/scripts/check-self-reference.py --changed
python3 tooling/scripts/run-gates.py --changed --cold
node --experimental-strip-types --test tests/handouts/sections.test.mjs
python3 -m unittest tooling/tests/test_faq_handouts.py -q
```

For a numbered-list revision, count entries, related lines, and links with a short read-only script
before and after; the section rules above define what the counts should be. Read the rendered page
as well as the gate report.

## Pitfalls

### 1. Future-dated `created`/`updated` mis-orders the journal (the maintainer caught this)
The journal page sorts items by the **`created` frontmatter timestamp**, NOT file mtime. Subagent-created pages historically carried **arbitrary future timestamps** (e.g. `14:30` stamped when the file was actually written at `05:31`), so they sorted at the TOP of the day even though they were created earliest. **Always set `created` (and `updated`) to the real creation time**; when a subagent made the file, normalize its frontmatter to the actual mtime before building. Fix pattern: read `os.path.getmtime` for the true time and rewrite `created`/`updated`.

### 2. Custom renderer restarts numbered lists at "1" when items have nested paragraphs
`renderMarkdown` in the `[slug].astro` templates only renders a **single-line** ordered list. If each `1.` item is followed by a blank line + an indented second paragraph, the renderer closes the `<ol>` and the next item opens a fresh list starting at "1" → every item shows "1.". **Fix:** for FAQ answers (and any content with multi-paragraph numbered items), number manually with bold labels: `**1.** …`, `**2.** …`, each a separate paragraph. Verify the built HTML has no `<ol>` and that `1.`…`N.` are all present.

### 3. `connected_faqs` is optional and conditional
The schema field is optional (`z.any().transform(...).optional()`); only pages that list at least one FAQ render the section. Adding the field to a page is what makes its "Connected FAQs" appear; no template change needed per-FAQ.

### 4. Unescaped currency markers fail the corpus gate
`check-currency-escapes.py` scans every page and fails on a bare `$` followed by a number, because the Markdown renderer may treat it as math. Write `\$100,000` in prose, including inside legal or policy examples.

## Support files
- No support script is bundled yet; add one only if the future-dating pitfall recurs.
