---
name: concept-weave-application
description: "Use when applying screen decisions into concept pages."
category: research
---

# Applying a screen's decisions into concept pages

This is the mechanical phase after `concept-weave-screening` has decided *which* pages a source
changes. Judgment lives in that skill; this one covers landing the text so the gates accept it, and
the defects the apply step itself introduces.

The screen returns one JSON per article: `{article, candidates, integrated[], no_change[]}`, where each
integrated entry carries `slug`, `missing`, `anchor` and `text`. Applying means: insert `text` after
`anchor` in the concept page, bump `updated`, append `ai_assist`, and record the entry in
`concept-screen.yaml`.

## Procedure

1. **Validate the decision file before touching a page.**
   `set(candidates) == set(integrated) | set(no_change)`; each `missing` begins "was missing"; every
   `anchor` occurs exactly once in its page (`assert body.count(anchor) == 1`); every inline link target
exists on disk. A file that fails any of these is re-dispatched, not repaired downstream — a wrong
anchor silently lands the passage in the wrong section, and the prose gates cannot see that.
2. **Insert, then land the citation link.** Inserting `text` alone leaves the screen gate failing with
   `claims integration into <slug>, but that page does not mention it`: the gate dereferences the
   integration against the page **narrative** (everything before `## Connected Concepts`), so a
   `## Connected Articles` line is not enough. Append ` ([[<article>|Author et al., Year]])` before the
   final period of the inserted passage — `scripts/link_weave.py` does exactly this for a whole screen
   directory, and is safe to re-run: it skips pages whose narrative already mentions the article.
3. **Derive the label from frontmatter, not from the citation string.** One author `Surname, Year`;
   two `A and B, Year`; three or more `A et al., Year`. Parse `authors:` with a YAML loader and take
   `authors[0]` up to the first comma. Splitting the raw flow list on `[","]` yields an empty first
   token because the list starts with a quote, and the page then carries a link label of `( 2026)` —
   syntactically valid, visibly broken, and invisible to every gate.
4. **Re-run the gates on the woven pages, in this order** — each catches a different apply defect:

   ```bash
   check-concept-screen.py --changed     # every candidate decided, every integration mentioned
   check-concept-prose.py --changed      # added-prose duplication and the 55-word ceiling
   check-self-reference.py --changed     # "the corpus" in a weave reads as the wiki describing itself
   check-concept-first-mentions.py --changed
   ```

4b. **Sync the facet and close the weave.** Append the article slug to `connected_articles`, add or
   refresh the concept's `ai_assist` record, bump `updated`, then copy the English
   `connected_articles` line byte-for-byte into every `content/*/concepts/<slug>.md` twin. Run
   `python3 tooling/scripts/check-translation-parity.py --page <slug>` and require `0 failing`.
   Skipping this step leaves 20–40 translated pages failing even when the English weave is perfect.

5. **Split, do not trim to fragments, when the prose gate rejects a length.** An inserted passage plus
   its citation link is routinely 1–5 words over 55; the fix is to cut the second clause into its own
   sentence, or to drop a redundant mid-sentence qualifier, not to delete the finding. A 90-word
   passage that arrived as one bullet is two bullets.

## Defects the apply step introduces

- **Two inserts on one page read as one paragraph.** When two sources land on the same page in one
  screen round, the second lands after an anchor inside the first's passage and the pair reads as a
  single 190-word block that fails the gate. Check for passages over ~150 words across the whole page
  after applying, not just per insert.
- **"the corpus" is a self-reference in this corpus.** A weave that says the paper "reports the corpus
  twice" trips `check-self-reference.py`, whose pattern includes `the corpus` for the wiki's own body of
  pages. Say "its included set", "its study pool", "the 45 studies it screened" — the paper's own
  collection needs its own noun.
- **Rewriting the yaml tail can eat earlier entries.** `concept-screen.yaml` is gitignored and
  append-only with no recovery. Remove only the entries whose `article:` is in the current batch
  (`^ - article: <slug>` up to the next `- article:`), re-emit those, and assert the total entry count
  rose by exactly the batch size before and after.
- **Applying to only part of a batch leaves the gate red on the rest.** The gate names every article
  with no entry, so a batch applied in two waves fails between the waves; that failure is expected
  progress, not a signal to start merging yaml entries.

## Scripts

- `scripts/link_weave.py <screen_dir> <batch_slugs.json>` — appends the article citation link to every
  integrated passage whose page does not yet mention the article. Accepts a JSON list or a single-object
  batch file; prints any passage it could not locate so those are fixed by hand rather than guessed at.
