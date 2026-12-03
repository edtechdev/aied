---
name: asset-format-onboarding
description: "Use when adding a new downloadable asset format to the site."
category: research
version: 1.0.0
author: hermes-agent
license: MIT
metadata:
  <AGENT_KEY>:
    tags: [release-assets, catalog, manifest, copy-modules, gates]
    related_skills: [llms-text-exports, offline-edition-release-publication, offline-release-catalog-sync]
---

# Onboarding a new asset format

## When to Use

Load this when a new downloadable file joins the release alongside EPUB, PDF and the llms text exports — a
split export, a translation bundle, a new text format — or when a publish run reports "0 asset(s)" for a
format you just added. It is the plumbing checklist; the decision to add the file is a separate one (see
`llms-text-exports` for the llms family).

## The five places, in the order they fail

1. **Catalog entry first** (`tooling/offline-editions.json`). `publish-offline-editions.py --locales X
   --formats newFormat` selects rows FROM the catalog, so a missing row reports `0 asset(s)` and exits 0 —
   the run looks successful and published nothing. Append `{locale, format, filename, bytes, sha256,
   source_commit, built_at, published_at, verified_at, asset_id, build_id, provenance}`, computing byte size
   and digest from the staged file, then re-sort by (`configured_locales(site)`, `offline_release.FORMAT_ORDER`)
   so the diff stays reviewable.
2. **Filename allowlist** (`tooling/scripts/offline_release.py`). `FORMAT_ORDER` decides ordering;
   `parse_filename` decides acceptance. That allowlist is deliberate — it keeps cover PNGs and ad-hoc files
   out of a managed release — so an unknown name raises `CatalogError`. Add a numbered family as one pattern
   (`re.fullmatch(r'llms-concepts-([1-9])\.txt', filename)`) rather than a branch per file.
3. **Manifest consumers for the site** (`src/lib/offlineArtifacts.ts`). `ArtifactKind` and
   `DEFAULT_FILENAMES` feed two behaviors: `localizeArtifactLinks()` rewrites `${siteBase}/<filename>` and
   `${base}/<filename>` to the manifest URL, and the same loop substitutes `{<kind>Size}` from the manifest's
   `bytes`. Miss the first and the copy keeps a path that 404s; miss the second and a literal `{...Size}`
   string prints to the reader.
4. **The link or list entry.** The site does **not** serve `/llms*.txt` (or the edition binaries): those
   paths are stripped from `dist/` to keep the Pages artifact small. A 404 from `curl https://<site>/llms.txt`
   is expected, so verify a link by reading the built HTML for the release URL and then curling that URL.
5. **Manifest, catalog and copy in one commit.** `gen-offline-manifest.py` then `check-offline-manifest.py`
   must pass with "matches the catalog (N entries across M locales)"; commit `tooling/offline-editions.json`
   together with `src/data/offlineArtifacts.ts` and the copy change, or the site ships stale sizes.

## Copy modules are a parity surface, not free text

`check-locale-modules.py` (gate 27) requires every locale's copy module to match its English sibling on
**keys, order, placeholders AND href sets**. So content that exists only in English cannot be appended to a
translated array: adding four items to `techItems` in `ai.en.ts` fails 36 locales with
`tags en=['a','a','a','a'] loc=['a','a']`, and adding one English link to `howNoteHtml` fails with
`hrefs en=['/aied/llms-concepts-1.txt', ...] loc=['/aied/llms-concepts.txt']`.

The working shape for an English-only addition is the page component, next to the mapped list:

```astro
{s.techItems.map((item) => <li set:html={localizeArtifactLinks(item, locale)} />)}
{locale === 'en' && (
  <li set:html={localizeArtifactLinks('<a href="/aied/new-file.txt">new-file.txt</a>: ..., {newKindSize}', locale)} />
)}
```

with a comment saying why, so the next reader does not "fix" it by pushing the string back into the module.
When the same English-only text must also appear in translated prose, the alternatives are translating it
into all locales or leaving it in the component — not a silent English insertion.

## Reporting

State the format name, byte size, digest prefix, and the stable URL. Say explicitly which of the five places
changed, because a future reader diagnosing a 404 or a stale size needs to know which link in the chain was
last touched.
