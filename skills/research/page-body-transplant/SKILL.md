---
name: page-body-transplant
description: "Use when one page's body must be installed at another slug."
category: research
---

# Installing a body at another slug without breaking the source link

Two page files can describe one source: a thin earlier ingestion under one slug, a richer draft
under another. Consolidating means moving the body onto the survivor. The move is mechanical, and
it breaks silently — the page looks right, the gates that ground numbers and quotes stop checking
it, and nobody notices because their output still says OK.

Use this when a duplicate pair must be collapsed, when a page is re-drafted under a new slug, or
when a body is rebuilt from a fresh extraction of the same source.

## Choose the survivor by inbound links, not by body quality

The richer body goes onto the surviving slug; the question is which slug survives.

- **Old slug is linked from concept pages, newsletters or locale twins** → the old slug survives.
  Install the new body at its path, keep its `created:`, take the new `updated:`.
- **Old slug has no inbound links and misnames the paper** → the new slug survives. Delete the old
  page and add `'<old>': '<new>'` to `src/data/articleRedirects.ts`; re-key the screen record.
- **Old slug has no inbound links and names the paper fine** → only the body matters; either path
  works and the cheaper one is the old slug, because no redirect is needed.

Count inbound links across all locales before deciding, not just in English:

```bash
grep -rl -F '<old-slug>' content/ | grep -v "articles/<old-slug>.md" | wc -l
```

A hit that is a locale concept page still depends on the slug resolving — it is a reason to keep
the slug and redirect nothing, even though you cannot edit those files by hand.

## Procedure

1. Copy the surviving page's `created:` (the date gate compares it against the commit that first
   added the page, not the file's mtime) and take everything else from the new draft.
2. Splice frontmatter and body, stripping any leading `---` line from the body first — see the
   delimiter pitfall below.
3. Make the raw copies match the surviving slug:
   - `raw/papers/<survivor>.md` and `pdf-sources/<survivor>.pdf` (and `.pdf.txt`) must exist,
     copied from the fuller extraction;
   - rewrite the raw file's first line to `%% <survivor>`;
   - set the page's `sources:` to exactly `['raw/papers/<survivor>.md']`;
   - delete the surplus raw/pdf copies, so a later dedupe pass does not see two raws for one DOI.
4. Delete the surplus page file.
5. Move the concept-screen record: a record keyed to a deleted slug makes the screen gate compare
   against a page that no longer exists.
6. Re-run the grounding check on every transplanted page before trusting any other gate.

## Pitfalls

- **A body captured as `'---\n' + rest` already carries a leading `---`.** Splicing it onto a
  rebuilt frontmatter block leaves a doubled delimiter. The file still contains the two `---`
  lines a naive assert looks for, so the assert passes while consumers mis-parse the block. After
  any transplant, count the `^---$` lines in the first 40 lines — there must be exactly two.
- **`[no raw source found - cannot verify]` on a page whose raw file exists is a delimiter
  symptom, not a missing source.** Check for the doubled `---` before hunting the path; the
  message names the wrong cause and sends you looking in `sources:`.
- **The raw filename and its `%%` header are what the checkers resolve.** A survivor whose raw copy
  is still named after the retired slug reads as unverifiable, and the header pointing at a retired
  slug leaves two files that both look authoritative — the next pass re-ingests the paper.
- **`0 numbers to review` is not proof.** It is also what a checker prints after opening the wrong
  (shorter) extraction. Compare raw word counts before accepting the green line.
- **Screen-record keys are slugs.** Transplanting the body without moving the record leaves the
  gate demanding decisions against a candidate list computed from the old page.

## Verification

```bash
python3 tooling/scripts/verify-number-grounding.py content/en/articles/<survivor>.md
python3 tooling/scripts/audit-article-sections.py --changed
python3 tooling/scripts/check-concept-screen.py --changed
```

The grounding check is the one that proves the transplant: it must name the page and report a
non-zero number count, not "cannot verify".

## Related

Deciding whether the paper is a duplicate at all: `incoming-batch-dedupe`. Redirect mechanics and
locale consequences: `slug-retirement-link-migration`, `wiki-consolidate-duplicate-pages`. Frontmatter
editing rules in general: `frontmatter-batch-edit-safety`.
