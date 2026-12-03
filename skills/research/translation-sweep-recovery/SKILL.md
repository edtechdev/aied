---
name: translation-sweep-recovery
description: "Use when an op-based locale apply damaged pages."
version: 1.0.0
author: hermes-agent
license: MIT
category: research
metadata:
  <AGENT_KEY>:
    tags: [localization, translations, recovery, git, subagents]
    related_skills: [translation-sweep-ops, corpus-translation-sweep, locale-parity-audit, translated-twin-repair]
---

# Recovering from a destructive translation apply

Companion to `translation-sweep-ops` (the machinery) and `corpus-translation-sweep` (the scope). This
skill is the failure path: an op-based apply wrote a paragraph into the wrong slot, and the page now
shows deleted prose plus a duplicate.

Use when a sweep child reports overwriting the wrong paragraph, when a page's audit gains `extra`
links it did not have, or when a page loses an author or citation it previously carried.

## The failure this prevents

An op's `index` is the English paragraph ordinal. A twin that merged or split paragraphs has a
different ordinal, so an applier that falls back to `index` when its `tw` anchor is not found deletes a
live paragraph and pastes the new text beside its twin. Every status line still prints
`applied, 0 failed` — the child reports what it wrote, the ledger records success, and the damage only
surfaces in the audit or in review.

**Rule: a page whose `tw` cannot be found fails; it never falls back to the ordinal.** One unreconciled
page costs a repair task; a fallback costs a rebuild of the page.

## Detect it

- The link diff is not sufficient on its own. A pasted duplicate carries the same wikilinks as the
  paragraph it duplicates, so the page can look link-clean.
- Add a duplicate probe to the audit: two paragraphs in one twin with identical text after normalising
  whitespace. That is the signature.
- Cross-check the page against `git show HEAD:<path>` for an author, citation or section that vanished.
- Trust the child's *notes* over its summary line: a child that says "kept `tw`, the English content
  already sits one paragraph later" is telling you the anchor was wrong.

## Recover by reverting, not by patching

1. `git checkout HEAD -- content/<loc>/<collection>/<slug>.md` for each damaged page. The overwritten
   paragraph no longer exists in the working file; HEAD is the only reliable copy.
2. Drop `loc/slug` from the applied/done ledger so the page is eligible again.
3. Re-extract the deltas. The reverted twin is stale by definition, so the extractor regenerates its
   ops against the same base version it used the first time.
4. Write a small dedicated task for exactly those pages (one page per bundle item, 10-20 ops) and brief
   it explicitly: anchor **by content** — the author, study or claim the English paragraph carries —
   and when the content is already on the page, return that page paragraph with only the missing
   links/sentences added, never a second copy.
5. Re-run the audit plus the duplicate probe; only then let the page count as done.

Recovery is the normal outcome for a page whose twin paragraph count differs from English by more than
the op count. Do not spend the first pass trying to make the ordinal fit.

## Pitfalls

- **Reverting one page of a task also reverts its siblings' good work.** Revert only the pages named in
  the child's note, and re-run just those, not the whole task.
- **A reverted page must leave the ledger**, or the next batch skips it and the page stays stale while
  every report says the sweep is complete.
- **Deferring a suspicious page is cheaper than apply-and-repair.** When a child flags
  `tw`-anchor drift for a page before applying, put `LOCALE/slug` on the skip list and send it to the
  repair pass instead.
- **Do not "fix" the duplicate in place while the paragraph it replaced is still missing.** The two
  defects are one edit apart: restore from HEAD first, then apply.
