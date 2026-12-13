---
name: concept-split-reversal
description: "Use when a page split should be undone and merged back."
category: research
version: 1.0.0
author: hermes-agent
license: MIT
metadata:
  <AGENT_KEY>:
    tags: [wiki, concept-pages, editorial, gates]
    related_skills: [concept-page-umbrella-rewrite, concept-page-splitting, moved-prose-gate-repair]
---

# Undoing a page split

A split can be wrong after it ships: the detail page turns out to cover the same concept rather than a
different activity, and two titles differing by one noun read as a duplicate. Merging back is cheaper than
renaming, and it is a mechanical procedure plus one prose pass — not a rewrite.

## When to Use

- An umbrella/detail pair whose two pages answer the same reader question.
- A detail page titled `<host> Research`, `<host> Evidence` or `<host> in Depth`.
- The owner says two pages on one concept will confuse readers, or asks whether to reintegrate or rename.

Renaming never fixes this class: any name for the evidence page is still the same concept. Decide between
one page and a split along a construct boundary, nothing else.

## Procedure

1. **Confirm the original text still exists at the pre-split commit.** `git show <commit>:<path> | wc -w`
   and grep the headings. The pre-split body is what the translations were made from, so it is also the
   only version that will pass parity.
2. **Restore it verbatim**, do not hand-merge: `git checkout <pre-split-commit> -- content/en/concepts/<host>.md`.
   Framing written for the split ("where the detail lives") must not survive into the merged page; if the
   original already carried the distinction the split was meant to add, keep the original and add nothing.
3. **Delete the detail page and every declaration of it in one pass** — the file (`git rm`), its registry
   block, its aliases, and its item in the sidebar group's `items:` list. Then `gen-concept-artifacts.py`
   and `check_concepts.py`; the generated index should show the host alone in its group.
4. **Re-point the screen record.** Entries in `concept-screen.yaml` keyed `integrated: [<detail-slug>]` must
   go back to `<host>`, or `check-concept-screen.py` reports integrations into a page that no longer exists.
   Drop the `no_change:` slug and the `was missing` clause you added for the split in the same edit.
5. **Expect the whole file to be charged as new prose.** HEAD holds the short umbrella, so the restored
   page is one added block: every sentence over 55 words fails, and every internal repetition the live page
   had grandfathered becomes a DUPLICATE. Repair it rather than trimming content — `moved-prose-gate-repair`
   carries the mechanism. Typical findings are question lists restating body sentences, practice bullets
   restating paragraphs, and bold lead-ins that re-explain the sentence under them.
6. **Bump `updated` only; leave the content stamp alone when the text returns to an earlier version.** Twins
   are judged current against that stamp, and the restored text is what they already translate — so the
   revert 
   removes the host from the stale set instead of adding to it. Report the number: a merge that clears 42
   stale twins is a real gain, and readers of the report should see it.
7. **Run the suite over the revert, then commit it as its own change.** The delete, the registry edit and
   the prose repairs belong in one commit whose message says the split was wrong and why — not a follow-up
   to the split commit.

## Pitfalls

- **A restored page keeps its `connected_articles` but loses nothing else.** Do not re-sync before checking:
  the original list is the one the article pages were screened against, and re-syncing can silently add
  citations that were never woven in.
- **`source_updated` may not exist on older pages.** When the field is absent, `updated` is the twin currency
  signal; adding `source_updated` just to look consistent restamps every translation as stale.
- **The merged page is not automatically current.** If the detail page gained a finding while it existed,
  the restored body does not have it; decide explicitly whether to weave that finding back into the host's
  own section, and say which choice you made in the report.
