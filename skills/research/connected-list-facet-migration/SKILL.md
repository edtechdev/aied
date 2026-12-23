---
name: connected-list-facet-migration
description: Use when editing connected Concepts/Articles lists.
metadata:
  <AGENT_KEY>:
    tags: [wiki, astro, migration, gates, connected-lists]
---

# Connected Concepts/Articles are frontmatter facets, not body sections

Since the 2026-11-19 migration (`da9a36a91`), the closing Connected Concepts / Connected
Articles lists live in frontmatter facets `connected_concepts` / `connected_articles`
(slug arrays) on concept, FAQ and resource pages, in every locale. They render via
`ConnectedList` from each target's own localized title — like connected FAQs/resources/
podcasts/videos. **Article pages carry none of these four sections (rule change 2026-09-27):**
never add `connected_concepts`, `connected_articles`, `connected_faqs` or `connected_resources`
to an article page — the content schema rejects them and `audit-article-sections.py` fails
them; an article's concept links live inline in its body, and only Connected Videos /
Connected Notebooks render on an article. **The em-dash gloss prose is gone; do not re-add
body lists or glosses.**

## When to Use
- Adding/removing a connected concept or article on a concept, FAQ or resource page: edit the
  facet array, not the body (on an article page, do neither).
- A gate or exporter seems to miss connected Concepts/Articles: it must read the facet.
- Running a large mechanical refactor that touches many pages.
- A page renders two Connected Concepts sections, or the built HTML shows two `id="connected-concepts"` anchors.

## How it is wired
- `src/content.config.ts`: `connected_concepts`/`connected_articles` accepted on the concept,
  FAQ and resource collections (string arrays, no existence refine — missing targets skip at
  render); articles accept only `connected_notebooks` and `connected_videos`.
- `TranslatedPage.astro` + `src/pages/{concepts,faqs,resources}/[slug].astro`: render the
  facet lists with headings from `src/i18n/sectionHeadings.ts` (`CONNECTED_HEADINGS`), add TOC
  entries. The article template renders none of them; article JSON-LD derives about/mentions
  from the body's inline concept links.
- `tooling/build-epub.py`: renders facets with localized headings; concepts anchor to chapters,
  articles link out to the live site (articles are not EPUB chapters).
- Parity + concept-integration gates read the facets. `generate-llms-files.py`,
  `check-translated-headings.py`, `check-concept-screen.py`, `check-resource-wiring.py` auto-adapt.

## Refactor-aware gate scoping (do not remove)
`tooling/scripts/connected_migration.py` detects pages whose ONLY change vs HEAD is this
migration (narrative byte-identical once connected sections/facets are normalized), and the
reverse refactor where connected facets are removed with the narrative unchanged (the article
cleanup that restored the 2026-09-27 rule). The changed-page gates (parity, concept-screen/prose/
first-mentions, summary-plain-language, self-reference) skip those pages. Rationale: a structural refactor that preserves narrative
cannot introduce the prose/parity defects those gates check, so it must not be blocked by
pre-existing backlog in untouched content. The test is conservative — any real narrative or
frontmatter edit disqualifies a page. If you add a new changed-page gate, wire the same filter.

## Duplicate rendered section: a body list left beside the facet

The template already renders the facet, so a page that still carries a hand-written `## Connected
Concepts` body list shows two `<h2>Connected Concepts</h2>` with the same `id="connected-concepts"`
and a doubled "On this page" entry. Pages written after the migration from stale guidance (the
resource-page recipe once said to add that list) carry both.

Sweep the class, English first:

- Find offenders with `grep -rn '^## Connected Concepts' content/en` and confirm the same pages have a
  non-empty `connected_concepts:` facet. A curated body section named `## Connected Resources` with no
  matching facet is not a duplicate — check the facet before deleting.
- Before deleting a body list, assert every `[[slug]]` in it is already in the facet (parse both,
  compare sets); add any missing slug to the facet rather than losing the link.
- Locale twins carry the translated heading. The per-locale text and variants are
  `CONNECTED_HEADINGS[locale].connectedConcepts` and `CONNECTED_ALIASES[locale].connectedConcepts` in
  `src/i18n/sectionHeadings.ts`; match the LAST `##` heading against that set, and require everything
  after it to be link, bullet and punctuation only (some locales write the list inline, e.g.
  `[[a|A]]、[[b|B]]`).
- Remove the section from English and all twins in one pass, leaving the facet untouched. Bump the
  English `updated`; set each twin's `source_updated` to the new English `updated` when you make the
  identical structural edit, then run `check-translation-parity.py --page <slug>` for every slug and
  require `0 failing, 0 warning(s)`. A twin that was already stale keeps its stamp.
- Verify the built English pages: count `<h2…>Connected Concepts</h2>` and `id="connected-concepts"`
  in `dist/resources/<slug>/index.html` — both must be 1. A lean build does not emit localized content
  pages, so twins are verified by parity only.
- `tooling/scripts/check-resource-wiring.py` fails a resource page whose body contains
  `## Connected Concepts`, so a new page cannot ship with the duplicate.
- **Canonical templates lag the migration.** `AGENTS.md` and `tooling/SCHEMA.md` can still show
  `## Connected Concepts` / `## Connected Articles` as body blocks, `tooling/example/` can carry a
  sample page with body lists, and  the offline-artifact-rebuild note under `tooling/references` can still count
  `grep '^## Connected Articles'`. Grep those paths for `## Connected` after a sweep and rewrite
  templates and examples to the `connected_concepts` / `connected_articles` frontmatter fields and
  export-count commands to `/^connected_articles: \[[^]]/` — no gate reads these docs.

## Pitfalls
- Resources used an INLINE comma-separated wikilink list for Connected Concepts, not bullets;
  any extractor must pull every `[[target]]` in the section, not just `- [[…]]` lines.
- Extraction must apply the ENGLISH-canonical slug list to every locale twin so facets stay
  byte-identical (parity compares them).
- `astro build` gets SIGTERM (exit 143) when run as a terminal BACKGROUND process; run it in the
  FOREGROUND with `NODE_OPTIONS=--max-old-space-size=6144` (fits the 600s cap, ~8 min). Default
  heap OOMs `astro check`.
- `build-epub.py` needs `pikepdf`, present in `<PYTHON>` but NOT AI agent venv python
  (which also lacks pip). Run offline builds with `<PYTHON> tooling/build-epub.py --locale <code>`.
- Pre-existing locale drift (e.g. cognitive-surrender numbered list, learning-design missing
  `repertoire`) is backlog for the normal locale-refresh passes, not the migration's responsibility.
