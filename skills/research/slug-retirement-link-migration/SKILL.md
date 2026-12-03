---
name: slug-retirement-link-migration
description: "Use when a wiki slug is retired, absorbed, or merged."
category: research
---

# Retiring a slug without sweeping the corpus

When a page loses its slug to a duplicate, a rename or a merge, the instinct is to substitute the old
slug everywhere. In a 37-locale corpus that turns one file edit into hundreds, and the sweep itself
becomes the defect. Retire a slug with a redirect and a bounded set of edits.

## Before deciding

1. **Count the inbound links by file type, not by hit count.** `grep -rl '<slug>' content/` returns a
   number that hides that most hits are locale concept pages carrying the same `[[slug|label]]` line,
   plus newsletters and FAQ pages. The English pages are the only ones you can edit by judgment.
2. **Check what the retreat actually buys.** If the surplus page is a cron-written duplicate with an
   author-shaped slug and the richer draft has a different slug, compare bodies and inbound links before
   picking a survivor; the per-pair table in `content-repo-duplicate-merge` still governs the choice.
3. **Know what a "locale twin" can be.** Article pages are English-only in this corpus; translations
   exist for concept pages, FAQs, newsletters and static pages. A stale article is not refreshed by
   translating the article — it is refreshed by translating the concept page whose English text gained
   the paragraph about it. Say this plainly when a request assumes article twins exist.

## Procedure

1. Install the survivor's body at the surviving slug's path, keeping its `created:` and its `sources:`
   (repoint `sources:` to the existing `raw/papers/` copy). Delete the surplus file and its duplicate
   archives.
2. Add `'<retired>': '<survivor>'` to `src/data/articleRedirects.ts`. This is what keeps locale
   concept pages, newsletters and FAQs working without a single translated file changing.
3. Repoint only the English files you are already touching by hand (concept `connected_articles`,
   inline weaves, FAQ links). Leave locale files alone.
4. Move the concept-screen record from the retired slug to the survivor; a record keyed to a deleted
   slug makes the gate compare against a page that no longer exists.
5. Bump `updated:` on every English concept page you edited, including one whose only change was a
   slug inside a wikilink.

## Verification

- `check-translation-parity.py --changed` — if it runs, it means locale files changed; a redirect-only
  retirement should not trigger it.
- `run-gates.py --cold` then a build, then confirm the retired route returns 200 with the meta-refresh
  and the survivor returns 200.

## Pitfalls

- **Parity compares wikilink target multisets, not prose.** Substituting a slug in 37 locales while the
  English survivor also gained a paragraph leaves every twin reporting missing links. Doing half the
  sweep (EN only) and half (locales only) both fail; the redirect is what avoids the question.
- **`git checkout -- <path>` restores from the index.** After a `git add`, it re-applies the edit you
  meant to undo. Use `git checkout HEAD -- <paths>` and confirm with `git status --porcelain`.
- **A mass slug swap also rewrites labels that no longer match.** After substitution, sentences that
  said "Hawi et al." can end up linking a differently named page; re-read the swapped lines rather than
  trusting the replacement count.
- **The redirect list is not a backlink fix.** A key in `articleRedirects.ts` makes the URL resolve; it
  does not make the locale page's prose current. Record that debt for the translation queue.

## Related

Duplicate choice and merge mechanics: `content-repo-duplicate-merge`. Proving a batch is new before
any of this starts: `incoming-batch-dedupe`. Locale sweeps that are unavoidable: `corpus-translation-sweep`.
