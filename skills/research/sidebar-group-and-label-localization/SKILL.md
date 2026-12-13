---
name: sidebar-group-and-label-localization
description: "Use when adding a sidebar group or renaming a section label."
category: research
metadata:
  <AGENT_KEY>:
    tags: [wiki, taxonomy, i18n, sidebar]
    related_skills: [wiki-taxonomy-reorganization, concept-page-umbrella-rewrite]
---

# Adding a sidebar group and its label

A group is a labeled cluster of concept pages inside an existing sidebar section. Creating one is
cheap and safe; renaming a section, or moving a page to a different section, is a facet migration and
belongs to `wiki-taxonomy-reorganization`. Read that skill first if the request might be the second
kind — the user's word "subsection" means group unless they name another top-level section.

## Decide group or section before editing

- **Group inside a section:** sidebar-only. No facet vocabulary changes, no frontmatter migration, no
translation churn. This is what "these pages should be clustered" almost always wants.
- **Across sections:** the registry section defines which frontmatter field may carry a slug
  (`FACET_SECTIONS` in `gen-concept-artifacts.py`), so every page citing it must move fields in every
  locale. One well-used slug cost 2,142 pages; 560 of them had it as their only `foundations:` value
  and needed the line deleted rather than emptied.
- A cluster that spans a section boundary (a policy page in Foundations, its enforcement pages in
  Assessment) is still worth grouping on the side where the working pages live, with the odd one out
  left in place and cross-linked. Say so explicitly rather than moving it for tidiness.

## Procedure

1. **Pick the label before the items.** Group labels in this wiki are short noun phrases ("Essentials",
   "The field", "Core pedagogies"). Name the cluster for what its pages do, not for one member.
2. **Edit `concepts.registry.yaml` only.** Remove the item lines from their old groups, add the new
   `- label:` block with its items in curated order, and delete any group the move empties. Never
   grep-replace a slug: it also appears in the aliases list and the redirects map.
3. **Translate the label into every locale.** `src/i18n/locales.json` holds a `taxonomyHeadings` map per
   locale, and `src/i18n/config.ts` falls back with `taxonomyHeadings?.[label] ?? label`. No gate fails
   when a key is missing — the site silently renders one English heading into 42 localized sidebars.
   Insert one line per locale directly after the neighbouring label, textually. Do not re-serialize the
   file with `json.dump`: it reformats the whole document and makes the diff unreviewable. Compose each
   translation from the terms the locale already uses on the concept pages (a locale's own page title is
   the best source), and prefer a natural plural cluster noun over a literal compound — German is
   `KI-Kompetenzen`, not "KI-Literalität und -Kompetenz".
4. **Regenerate the derived views:** `python3 tooling/scripts/gen-concept-artifacts.py`. It writes by
   default; `--check` verifies. The label never appears in these files, so a stale one means the
   registry edit did not land.
5. **Verify in the generated sidebar, not the registry or the markdown index.**
   `grep "label: '<Label>'" src/data/conceptIndex.ts` and read the items array; `tooling/concept-index.md`
   sorts items alphabetically and will not show the order you curated.
6. **Validate:** `python3 tooling/scripts/check_concepts.py` and
   `python3 tooling/scripts/gen-concept-artifacts.py --check`, then
   `python3 tooling/scripts/check-locale-modules.py` for the string modules.

## Pitfalls

- **A group label is vocabulary, not prose.** It must exist in all 42 non-English locales; there is no
  gate that enforces it and no warning at runtime. Build one locale page and look at the sidebar if you
  doubt it.
- **Section blurbs are also localized, in a different file.** The blurb under each section heading lives
  in `src/i18n/pages/concepts.<locale>.ts` under `strandBlurbs`. If a regroup makes the English blurb
  inaccurate ("the cross-cutting themes (AI literacy, …)" after literacy got its own group), the fix is
  43 module edits, and editing a quoted TS literal means handling both quote styles and `\'` escapes.
  Do it in one scripted pass rather than leaving 42 locales describing a structure that no longer exists.
- **The registry has two places to touch, and they fail differently.** A sidebar item without a
  `concepts:` entry gives `exists but is missing from the registry`; an entry without the sidebar item
  gives `sidebar lists X which is not a concept`; a missing generated view gives `is stale`.
- **Do not invent an acronym alias for a new page.** Grep the corpus for the bare acronym first: `CLT`
  already meant complexity leadership theory and critical language testing in this corpus, so aliasing it
  to a cognitive-load page would have silently retargeted other pages' prose.
- **Promoting a redirect into a page is three registry edits.** Delete the `  <slug>: <target>` line from
  the redirects map and the `- <slug>` line from the never-link list, move the aliases the target had
  claimed, then add both the concept entry and the sidebar item.

## Reporting

State the group's position (which section, which neighbours), the number of locales that received the
label, and whether any page moved across a section boundary — because that number is the only thing that
tells the reader whether translations are affected.
