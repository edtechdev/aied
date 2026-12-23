---
name: resource-page-refresh
description: "Use when editing an existing resource page."
category: research
version: 1.0.0
author: hermes-agent
license: MIT
metadata:
  <AGENT_KEY>:
    tags: [wiki, resources, editorial, links, locales]
    related_skills: [wiki-resource-pages, wiki-inline-links, content-page-locale-refresh]
---

# Refreshing an existing resource page

Revision pass for `content/en/resources/<slug>.md`: add the concept links the prose is missing, cut
detail that does not help the reader, and get the change verified and live without stalling on a
full-site build. Creating a page is `wiki-resource-pages`; this is the edit-and-ship loop.

## Procedure

1. **Read the page and the concept set before editing.** Load the whole file, then check candidate
   slugs actually exist: `os.listdir('<WIKI>/content/en/concepts')`. The link targets must
   be concepts, never the resource's own slug and never another resource. For a project with both a
   public site and a repository, keep `url` as the main public site and put the repository in
   `source_code`; both render in the resource bar, and replacing `url` with the repo drops the
   primary link. Audit `resource_type` before finishing: a capability added to the prose or body
   (Agent Skills, an MCP server, a direct-use app) is a tag miss if `resource_type` does not name
   it; follow the tag audit rule in `wiki-resource-pages`.
2. **Link the prose by hand.** The inline-link scanner (`skills/research/wiki-inline-links/scripts/inline_link_scan.py`) only knows
   articles and concepts — for a resource slug it prints `skip <slug>: not found`. Attach a link to
   every concept the prose already names, at first mention, body only, and never inside the
   `connected_concepts` frontmatter list. Typical resource-page candidates: the thing the tool builds
   (`knowledge-graph`), what it plugs into (`edtech-platform`), who uses it (`teacher-role`), what it
   measures (`assessment`, `feedback`, `llm`), and its license posture (`open-source`).
3. **Gate the wiring.** `python3 tooling/scripts/check-resource-wiring.py <slug>` requires 1–3 prose
   concept links that resolve. A page whose links all live in the connected list still fails — that is
   the defect the gate exists for.
4. **Cut the incidental detail from BOTH copy locations.** Founder and leadership names, founding
   history and vendor marketing are noise to this maintainer; keep the organization, the funder, the
   license, the access terms and the gating caveats, which are the page's value. Grep the whole file
   for the names: they usually sit in the frontmatter `summary` as well as the opening paragraph, so a
   body-only edit leaves the summary advertising what you removed. Folding a duplicate sentence (for
   example the funder stated twice) is part of the same pass.
5. **Fix mislabeled and miscased links while you are there.** A link's label must match its target's
   sense (`[[assessment|feedback]]` sends the reader to assessment). A bare `[[feedback]]` renders the
   target's TITLE, so a lowercase prose word becomes `Feedback` mid-sentence: write
   `[[feedback|feedback]]`. `check-same-text-pipes.py` rejects only the exact-identical `[[x|x]]`, so
   a case-only pipe is legitimate.
6. **Check the locale copies.** Every resource page exists under `content/<locale>/resources/<slug>.md`;
   those translations still carry what you cut and lack what you added. `check-translation-staleness.py`
   reports thousands of pre-existing stale pages, so CI will not flag this one. Either refresh them with
   `content-page-locale-refresh` or state plainly in the reply that the locales are stale. A
   taxonomy/facet-only English edit is mechanical, but it is NOT enough to copy `source_updated`:
   `check-translation-parity.py` compares every facet key in `FACET_KEYS` byte for byte, including
   `resource_type`, `technology`, `audience`, `foundations`, `connected_*` and the other lists. Add a
   tag such as `agent skill` to English and all 42 twins fail the parity check until the exact facet
   line is copied into every twin. Sync that line across every locale twin in the same edit, then run
   `check-translation-parity.py --page <slug>`; `facet_copy.py` handles concept twins only, so for a
   resource tag iterate `content/*/resources/<slug>.md` directly or write a small sync script. Prose can remain stale and only the unchanged
   translations need disclosure in the reply. `url`, `source_code` and `last_verified` are not in
   `FACET_KEYS` but render on every locale page; when a link or verification date changes, sync
   those fields mechanically across all twins too, then disclose that translated prose remains stale.
   See `facet-change-locale-propagation`. For a mixed
   new-plus-rewrite resource wave, `content-page-locale-refresh`'s `scripts/install_resource_wave.py`
   validates and installs the whole run while preserving existing provenance.
7. **Verify cheaply, then ship.** Confirm the concept hrefs in `dist/resources/<slug>/index.html`, run
   `check-us-english.py` and `check-ai-disclosure.py` on the page, commit, push only when the user
   has authorized the push, then `web_extract`
   the live URL and check the rendered prose and labels. Do not hold a prose edit for a full
   `npm run build` plus the fifteen-minute gate suite; build-runtime traps and the targeted checks are
   in `wiki-preview-and-release`, `references/build-runtime.md`.

## Pitfalls

- **A one-page edit must not take half an hour.** The maintainer notices. Edit, run the two or three
  page-scoped gates, commit, and push only when the user has authorized the push; the deploy
  workflow builds the site. Reserve the full gate suite for batches and structural changes.
- **Do not report success from the source file alone.** The built page is where a label or a stale
  summary shows up; read the rendered region, not a global `find()` (the sidebar repeats every concept
  href on every page, so a global hit proves nothing).
- **Removing a name is not a translation.** The English edit leaves 32 locale copies asserting the old
  text; say so rather than implying the site is uniformly corrected.
- **Do not add links to the `connected_concepts` frontmatter list during this pass.** That list is
  back-link territory; the edit belongs in the prose.
- **Do not put `[[resource]]` links or external product release numbers into an article when enriching it from a resource page.** Article pages connect through `connected_resources` (and the resource page links back with `connected_articles`); an inline `[[resource-slug]]` fails `audit-article-sections.py` as a nonexistent wikilink. Product versions, dates and install details copied from the website also fail `verify-number-grounding.py`, which requires every number in the article to appear verbatim in `raw/papers/<slug>.md`. Keep version, date, install and release details on the resource page; describe the article's current product in prose without those numbers.
- **A count that describes this corpus decays; round it when you touch the page.** A resource page that
  sizes itself against the library ("about 2,600 summaries against 3,058 article pages, 3,169 papers
  archived") is wrong within days, because every ingest session moves those numbers. Re-measure
  (`ls content/en/articles/*.md | wc -l`, `ls raw/papers/*.md | wc -l`) and write them rounded to the
  nearest hundred, then bump `updated`. Precision the reader cannot use is maintenance debt, and a page
  about to be translated freezes the stale figure in every locale at once.
- **State provenance, not suspicion.** A caveat that implies slant without evidence — that one summary
  covers a paper by the site's own developer, offered as a reason to discount the page — was removed at
  the maintainer's request. Say whose site it is and whose figures the reach and synthesis counts are,
  and leave the reader to weigh it; an insinuation is not a caveat and it damages a page that is otherwise
  a fair description of a competitor.
