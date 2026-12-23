---
name: wiki-resource-pages
description: "Use when adding a resource page (tool or collection)."
category: research
---

# Resource Pages

A **resource page** (`content/en/resources/<slug>.md`) points readers at an external tool, collection, instrument
or open format they can go and use. It is not a paper summary: there is no study to ground, so the
page carries no `sources`, no `research_method`, no `page_kind`, no Citation and no
practice/Limitations pair. Everything about the page type lives in `tooling/SCHEMA.md`
(“Resource page structure”) — read that first; this skill is the procedure and the failure modes.

## When to create one

Create a resource page when the thing is (a) external, (b) usable by a reader today, and (c) worth a
one-page explanation of what it does, who it suits and what caveats it carries. A paper, a news
item, a vendor blog post or a tool the site itself ships is **not** a resource. Ten to twenty pages
is a healthy corpus: this is a curated shelf, not a directory.

**Currency is part of the test.** Check the resource's publication/update year and technical generation before drafting. A tool or research demo that predates current LLM-based practice, or that has been unchanged for several years in a fast-moving AI area, is a historical note or a declined recommendation, not a shelf resource. Free access is necessary but not sufficient: when asked whether a resource is worth adding, report its age and underlying technology before recommending it, and if it is an old pre-LLM simulation or rule-based generator, recommend not adding it. Do not let a companion article create a resource by inertia; the same currency bar applies to the article.

An **open-source release of a paper already in the base is a resource, not a second article**: the
paper page keeps the study, the resource page carries what the code offers today, and the two are
joined by frontmatter (below). Check for an existing page on the topic first — the study is often
already there under a different slug, so the tool arrives as a resource plus a connection rather
than a new article.

## Procedure

1. **Open the resource before writing a word.** Fetch the landing page *and* its own about, pricing,
   get-started and FAQ pages. A search-result snippet is not a source: access terms, license,
   ownership and gating are usually stated on those secondary pages and nowhere else. For a code
   release, the raw README's feature and quick-start sections, the license badge and the repo's own
   paper link are the primary sources — fetch the raw README rather than GitHub's rendered page.
   **Then open the linked toolkit or tool itself.** A program page often names its components in
   outline while the actual routine, lesson or workflow sequence lives on a linked subdomain; the
   overview is not enough to describe what a reader will use. When a toolkit renders client-side
   and the extractor returns only a shell, read its live DOM in a browser and open any full/browse-all
   view before writing the routine names, sequences and design rules. If its collection rows are fetched
   from a public Google Sheet and the live DOM still says "No matching content", treat the item count as
   unavailable, not zero: describe the named sections and linked subpages without inventing counts. For an **EdTech Books**
   collection, the landing extractor may omit the chapter TOC even though it is in the page DOM:
   read the live link list (`a[href^="/<book-slug>/"]`) to count sections and chapters, and take the
   DOI and license from the landing page. A `/pdf/<id>` endpoint that answers with a Cloudflare challenge to curl is a blocked download, not evidence the book is closed; cite the book page and DOI rather than claiming the PDF was read.
   For an **open-access edited collection or institutional playbook**, enumerate the live TOC, section/category counts, and per-article structure rather than relying on the landing summary; record the selection basis (for example, a call for submissions) and describe self-reported classroom accounts as descriptive, not controlled outcome evidence.
2. **Classify honestly.** `resource_type` comes from the closed list in `SCHEMA.md`; a creator
   platform that also hosts a gallery is `[software, collection of tools]`, not `[software]`.
3. **`access` is what the reader gives up**, from `free` / `free with account` / `freemium`. Do not
   write `free` because the marketing page is silent — check the FAQ or pricing page, and when a
   free tier exists behind a signup or a workshop, `free with account` is the honest value. Say in
   the body when "free" covers the software but not the inference bill (bring-your-own API keys).
   **A free research demo need not be open source.** If the site works without login or payment but
   publishes no repository or license, set `access: [free]`, omit `source_code` and `license`, and
   say in Notes that it is free to use but not open source. A related paper saying code and data are
   available "by contacting" the project does not make the live demo open source. Test the advertised
   core action (generate the table, download the CSV) and separate working features from "planned"
   tabs or research-prompt placeholders before describing what a reader can do.
4. **`license` only when the site states one.** Never infer a license from a Creative Commons badge
   on a neighbouring project; for code, take it from the repo's `LICENSE` or badge.
5. **`last_verified` is today's real date** (read it from the clock, never guess). The field is the
   audit hook for link rot.
6. **Write the body as encyclopedia prose**, US English, roughly 200–350 words, with `[[wikilinks]]` to
   concepts in the prose. Put the concepts the resource serves in the `connected_concepts` frontmatter
   field: the page template renders the Connected Concepts section from that field, so never write a
   `## Connected Concepts` heading or list in the body — it renders a second section with a duplicate
   anchor id.
7. **Separate the platform's claims from facts.** Vendor comparisons, compliance badges and
   “current as of <month>” capability tables are the vendor's own marketing: attribute them and say
   where a district should verify them (the data processing agreement). Never restate a claim as a
   finding. Adoption counts (stars, forks) belong with the month they were read.

## Connecting it to the knowledge base

Resources are **not** in the markdown wikilink resolver: `src/lib/markdown.ts` routes `[[slug]]` as
articles > faqs > concepts, so a `[[resource-slug]]` written in any markdown body resolves to
`/concepts/<slug>/` and 404s. In markdown bodies, link a resource with a plain markdown link, or not
at all.

The supported connection is the **`connected_resources` frontmatter field**, which validates against
`content/en/resources/` and renders a *Connected Resources* section. It works on **article, concept and FAQ
pages as well as resource pages** — that is how a paper page points at the software release of the
same work, and how two sibling tools point at each other. Never hand-write a `## Connected
Resources` body section.

`connected_faqs:` on a resource page is a separate field for relevant FAQ pages. Bidirectional FAQ
links can also be added through `connected_resources:` on the FAQ page itself. Neither FAQ-side link
counts as a host for `resource-wiring.yaml`: the wiring gate resolves `hosts:` only against
concept pages in `content/en/concepts/`.

**A `resource_type` change is a locale-wide facet sync.** `check-translation-parity.py` compares `resource_type` byte for byte across every twin regardless of stamp, so adding a tag to one English resource page requires rewriting the same `resource_type:` line in all 42 `content/<loc>/resources/<slug>.md` twins before the gate runs. Sync the line mechanically; `facet_copy.py` does not accept resource pages, so loop over the 42 resource twins directly or use a small script. Keep the existing first type (it decides the index group). The twins' prose and `source_updated` stay stale until a separate translation pass — say so when only the English body was rewritten.

**Tag audit rule.** On a corpus-wide check, classify from the page's own summary and body: add `agent skill` when it explicitly ships Agent Skills, `SKILL.md` packages, or installable Claude/Codex skills; add `developer tool` for an MCP server, connector, plugin, gateway, CLI or SDK; add `application` when it is a direct-use app. Do not tag guides, prompt libraries, or pages that merely mention Gemini Skills or Claude Code skills as `agent skill`; they are not Agent Skills packages. Search the English resource files for `agent skill`, `SKILL.md`, `skills add` and `MCP`, compare the hits with `resource_type`, then sync each changed line to all 42 twins. The decision table, candidate scan command and locale-sync checklist are in `references/resource-tag-audit.md`.

**Sync the new slug to translated twins.** `facet_copy.py` copies a `connected_*` line only across
concept twins; FAQ twins are not covered. When you add the resource to an English FAQ's `connected_resources:`, run the skill's `scripts/sync_faq_connected_resources.py <faq-slug...>` from the repo root to copy that exact line into every `content/<locale>/faqs/<slug>.md` twin (replace an existing line, or insert it beside `connected_faqs:`/`connected_concepts:`), then run `python3 tooling/scripts/check-translation-parity.py --changed`. Stage with `git add content`, not just `content/en`, so the twin edits and the resource page commit together.

`index.md` and `journal.md` do use `[[slug]]` for resources, and are rendered by their own builders,
which do resolve resources — do not generalize that form to markdown bodies.

A resource may share a slug with an article (the routes differ: `/resources/<slug>/` vs
`/articles/<slug>/`). That is legal and `[[slug]]` keeps resolving to the article, but check the
outcome rather than assuming it.

## Wiring checklist

- (No page index to update: (`index.md` and `journal.md` were retired on 2026-09-27: the site's journal page renders from the content collections, so there is nothing to regenerate or recount.)) Old instruction kept for reference: `index.md` — add the page to `## Resources` **and** increment the `Resources:` count on the first
  line; the counts line and the section must agree. Rebuild the section by listing the actual
  `content/en/resources/*.md` slugs and sorting them rather than hand-inserting a line — a hand-inserted entry
  is easy to place out of order or duplicate, and it stays invisible until the page renders.
  Journal totals are **articles + concepts + resources** (FAQs are not journalled).
- The `/resources/` index is generated from the collection, but its grouping, card tags, filters and client-side behavior live in `src/components/pages/ResourcesPage.astro` plus the locale `resources.<locale>.ts` modules; per-slug pages are generated by Astro. Keep markdown resource pages as the source of truth — do not replace the collection with a single JSON index. The index defaults to newest-first by `created` date, a one-sentence intro, and a wrapping set of radio-style category pills in the toolbar rather than a second sidebar, dropdown, or horizontally scrolling chips; keep those defaults when editing the toolbar, categories, or sort. When adding a `resource_type`, changing a group label, or changing index behavior, read `references/resource-index-ux.md`.
- `python3 tooling/scripts/check-resource-links.py` — re-checks every external URL and reports the
  `last_verified` dates to bump. It audits the whole resource corpus rather than a single slug, so
  pre-existing dead or redirected URLs from other pages can appear in your output; judge the new
  page's own URL separately and do not fold unrelated link debt into the page-add commit.
- **Weaving into a concept page.** When the request is to weave a resource into a concept page, add
  the slug to that page's `connected_resources`, write a prose sentence in the relevant section with
  a plain markdown link (`[AI-Ready Learning Pathways](/aied/resources/ai-ready-learning-pathways/)`),
  and record the page under `hosts:` in `resource-wiring.yaml`. Put the new mention in its own
  paragraph when the surrounding line carries sentences over 55 words, and run
  `check-concept-prose.py <slug>` — the prose gate treats a line whose link targets changed as new.
  Bump `updated` and append an `ai_assist` revision entry on every concept or FAQ page touched for
  the connection, then verify with `check-created-dates.py` after the commit.
- EPUB/PDF exports include resources as a closing “Free Tools and Resources” chapter, but those are
  **committed artifacts built only on an explicit request** — never rebuild them because a page was
  added.
- `llms.txt` / `llms-full.txt` deliberately exclude resources (their content lives off-site); the
  READMEs say so. Regenerate the llms files only when articles, concepts or FAQs changed.
- When an article changed too, it still needs the standard gates: `audit-article-sections.py
  --changed`, US English, list formatting, facets.

## Pitfalls

- **Every new resource page needs the human-plus-AI disclosure pair.** Gate 8 requires both `contributors` (which must name a **human** id from `site.config.json`, e.g. `[editor]`) and an `ai_assist` entry (a `model` listed in `AI-USE.md`, a `role` from the fixed set: drafting, revision, link classification, summarization, translation, none) on any page created on or after the date per-page records began. `reviewed_by` alone does not satisfy it, and a resource page is easy to forget because the section does not read like a research page. Run `python3 tooling/scripts/check-ai-disclosure.py` before the full suite — it takes two seconds, while the suite takes fifteen minutes because the inline-link scan dominates.
- **A `resource-wiring.yaml` reason needs YAML-safe quoting.** A hand-written single-quoted `reason:` containing an apostrophe (`project's`) breaks the parser at that line and prevents `check-resource-wiring.py` from loading any entries. Use double quotes around the reason or double the apostrophe (`''`), then rerun `check-resource-wiring.py` before the full gate suite.
- **Stamp `created` and `updated` from the clock before writing the file.** A timestamp written a few minutes ahead of the real clock fails the site's date gate; read `date -Iseconds` first and use that value, not a guessed time.
- **A facet value can be a real enum member and still fail the gate.** `src/content.config.ts` decides whether a word is allowed at all; `validate-facets.py` additionally requires every `foundations` / `pedagogy` / `technology` / `ethics` / `assessment` / `methods` value to be a concept belonging to that field's registry section. `learning-design`, `design-thinking` and `academic-integrity` are all valid page metadata and all live under **foundations**, so writing them under `pedagogy` or `ethics` passes any enum check and then fails gate 2 with "is not a concept in that registry section". Read section membership from the generated `src/data/facetVocab.ts`, put each value in its own field, and never list one concept in two facet fields. When nothing fits, omit the field rather than guess.
- **Enumerating enum values from memory.** `access`, `resource_type`, `level`, `audience`,
  `discipline` and every facet field are validated against `src/content.config.ts`. An invented value
  fails the build; when no enum fits, omit the field instead.
- **Confirming a URL answers ≠ confirming what the page says.** `check-resource-links.py` proves the
  link resolves; it says nothing about access terms.
- **A green build is not evidence the page is wired.** The gates check facets, links and formatting,
  not whether a frontmatter connection rendered. After building, confirm the real hrefs in
  `dist/resources/<slug>/index.html`, the Connected Resources link on the connected article or
  concept page, and that the slug appears in `dist/resources/index.html` and in the EPUB nav.
- **Every descriptive claim is checked against the linked page in the session you write it, never
  from memory or from copy you wrote earlier.** A sentence composed for one destination (a card on a
  landing page, another resource page) carries its errors into the new page with fresh confidence.
  Three claims in a single resource page each failed this check and had to be cut: that a worksheet
  "saves drafts in the browser" (it has print and download, no local saving), that a checklist is
  "built from three questions" (its headings are "What are you working with?" and "Check. Fix. Verify
  with a person."), and that a linked guide is "openly licensed" (it is CC BY-NC, so say
  "non-commercial Creative Commons"). Read the target's own HTML for each claim.
- **Reuse the heading set the other resource pages use**, so the section list stays predictable:
  "## What you can do with it", "## Who it is for", "## Notes and caveats". Do not add a
  "## Connected Concepts" section; the template renders it from `connected_concepts` frontmatter.
  The one-line description is the lede — do not give it its own "## What it is" heading.
- **Overwriting a page's caveats with enthusiasm.** The value of a resource page is the honest note —
  that access is gated, that the comparison is the vendor's, that the free tier needs a workshop.
- **Long resource pages drift.** A platform with many capability areas tempts a 500-word page; fold
  minor capabilities into one sentence instead. Only a genuinely many-featured platform sits at the
  top of the documented range.
- **Body prose in US English only** — “canceled”, “license” as a noun; `check-us-english.py` is the gate.

## Wiring a resource in — the two steps that get forgotten (2026-09-28)

A new resource page is not finished when it renders. Two defects appeared across fifteen of
twenty-seven resource pages at once, and a green build caught neither, so both are now
gated by `tooling/scripts/check-resource-wiring.py`:

1. **The prose must carry 1-3 `[[concept]]` links.** Links in the `connected_concepts`
   frontmatter list do NOT count: that list is the page's own navigation, while prose links are
   how a reader moving through the text meets the concepts. Attach links to concepts the
   prose already names; do not add claims to manufacture a link. Targets must be existing
   concept slugs — read `tooling/concept-index.md` rather than assuming — and a resource slug
   never resolves in a markdown body, so an external tool is linked with plain markdown.
2. **Decide whether any concept page should list it, and record that decision in
   `resource-wiring.yaml`.** Not every resource belongs on a concept page: some are only useful
   inside another tool's ecosystem, and forcing a host invents a connection no reader needs.
   The review itself is not optional, because the failure mode is a resource reachable only from
   the `/resources/` index while the reader of the concept it serves never learns it exists.
   Where a host does belong, add the slug to that concept page's `connected_resources:` array
   (creating the field if absent). Keep the field in flow form beside the other `connected_*` lines
   (`connected_resources: [slug]`), bump `updated`, append the `ai_assist` revision entry, and run
   `facet_copy.py --replace` so the same line lands in every twin. The record entry carries `hosts: [...]` or an empty `hosts:`
   with a `reason:`, and the gate verifies a claimed host actually lists the resource — the same
   pattern as the article concept-screen record. Another *resource* listing it is not a concept
   home; check for one of those too, since that is what makes a resource look wired when it is
   not.

Run `python3 tooling/scripts/check-resource-wiring.py` for all pages, or pass slugs for just
the ones you touched. It is declared in `build.gates` and scoped to changed pages by
`run-gates.py`. Note the counterpart failure this gate cannot see: a page can pass both
checks and still overreach, so the delete test from `wiki-concept-narrative` still governs
what a resource page asserts about a concept.

### Two mistakes to avoid when adding the prose links

- **A resource page must not cite itself.** Two pages had a prose link pointing at their own
  slug (or at the article slug for the study they implement), which the gate reports as "found
  links that do not resolve to concepts". If the page describes a study, link the concept the
  study demonstrates — `[[intelligent-tutoring|the DeepTutor study]]` — not the paper or the tool.
- **Check an existing link's target, not just its label.** One page carried
  `[[assessment|feedback]]`, which renders as the word "feedback" but sends the reader to the
  assessment page. A mislabelled link passes every mechanical check.
### Enum traps in the two fields you will reach for first

`audience` has no `students` member - the value is **`learners`**, and `students` fails the Astro
build with "value must be one of the allowed options" only after the page is written. `discipline`
is a list of *education* disciplines (arts education, cs education, learning sciences, information
technology, ...): a source from a field outside it, such as human-computer interaction, has no
honest value, so **omit the field** rather than filing the page under the nearest education
discipline. Both mistakes landed on one page in the same pass. Read the enum from
`src/content.config.ts` before writing the frontmatter, not after the build rejects it.
