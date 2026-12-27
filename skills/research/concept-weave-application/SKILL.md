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
integrated entry carries `slug`, `gap`, `claim` and `where` (the concept-page section heading). The parent
composes the insertion from `claim`/`gap` and chooses an exact existing anchor under `where`; if an entry
also carries `text` and `anchor`, use those directly. Applying means: insert the passage at the chosen
anchor, append the article link to `connected_articles`, bump `updated`, append `ai_assist`, and record
the entry in `concept-screen.yaml`.

## Procedure

1. **Validate the decision file before touching a page.**
   `set(candidates) == set(integrated) | set(no_change)`; each `gap` begins "was missing"; every `where`
   is an existing section heading on the concept page; if exact anchors are supplied, each occurs exactly
   once (`assert body.count(anchor) == 1`); every inline link target exists on disk. A file that fails any of these is re-dispatched, not repaired downstream — a wrong
anchor silently lands the passage in the wrong section, and the prose gates cannot see that.
2. **Insert, then land the citation link.** Inserting `text` alone leaves the screen gate failing with
   `claims integration into <slug>, but that page does not mention it`: the gate dereferences the
   integration against the page **narrative** (everything before `## Connected Concepts`), so a
   `## Connected Articles` line is not enough. Append ` ([[<article>|Author et al., Year]])` before the
   final period of the inserted passage. No weave helper is bundled; make the edit paragraph by
   paragraph and skip pages whose narrative already mentions the article (re-runs are manual).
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

   The candidate set that gate enforces is wider than the passages the screen cites: it unions the
   article's facet values with its inline link targets, so an umbrella page (`ai-education`) or a broad
   one (`feedback`) that the body never links still needs a recorded decision. Seed the record from the
   gate itself — run it once before writing `concept-screen.yaml`, then set `no_change` to exactly its
   candidate list minus `integrated`. A record hand-written from the prose ends with
   `N concept candidate(s) with no recorded decision` naming pages nobody thought were in scope.

   `methods` is one of the typed facets the gate counts, not just a display field: a hand-rolled
   candidate extractor that unions the six facet fields but omits `methods` fails with unaccounted
   research-method slugs such as `qualitative-research`. Include all seven facet fields, the slugified
   `discipline` and `level` labels, and the inline-link targets.

   **`check-concept-first-mentions.py` takes ARTICLE slugs, not the concept slugs you just edited.** It
   looks inside article pages for concepts first named in the `> **Synthesis:**` blockquote without a
   link, so running it over the woven concept slugs scans nothing and prints `OK - N page(s)`, which
   reads exactly like a pass. Run it over the batch's article slugs, and treat a synthesis that links a
   concept only later in the body as the defect it flags.

4b. **Sync the facet and close the weave.** Append the article slug to `connected_articles`, add or
   refresh the concept's `ai_assist` record, bump `updated`, then copy the English
   `connected_articles` line byte-for-byte into every `content/*/concepts/<slug>.md` twin:
   `python3 tooling/scripts/facet_copy.py <slug> 'connected_articles: [...]' --replace`. Run
   `python3 tooling/scripts/check-translation-parity.py --page <slug>` and require `0 failing`.
   Skipping this step leaves 20–40 translated pages failing even when the English weave is perfect.
   **If every twin fails with the identical facet diff, fix the English line and rerun `facet_copy.py`; never hand-edit twins.**
   A regex rewrite of `connected_articles:` whose pattern ends in `\s*$` can consume the newline before
   the closing `---`, leaving `...]---`; `facet_copy.py` then copies that corrupted value into every
   twin. Restore the newline on the English line first and rerun `facet_copy.py`, which replaces all
   twins cleanly.
   **`--replace` is load-bearing once a twin already carries the key:** without it the tool inserts
   only missing keys, skips every twin whose line is stale, and reports a clean run while the parity
   gate still fails on all of them —   the shape of a facet added to English long after the last copy.

   **Copy into the idle locales only while a translation wave is in flight.** Children rewrite those
   same twin files, and the child's write wins: the copied line disappears, parity goes red on pages no
   one will touch again, and the parent cannot tell the loss from a child that never had it. Exclude the
   locales whose chunk children hold the files, name them in the commit body, and re-run the copy for
   them once their wave lands.

   **Append inside the key's list block, never at the end of the frontmatter.** Concept pages do not
   share a key order — `ai_assist` sits above `confidence` on one page and below the `connected_*`
   lines on the next — so an entry appended after the closing keys is a stray list item at mapping
   level and the file stops parsing (`block sequence start where mapping expected`). Locate `ai_assist:`,
   then walk forward while each line is a `- model:` item or a continuation of one, inserting after the
   last of those — **stop at the first line that starts a new key at column 0, not at the first blank
   line**, because concept frontmatter routinely runs `ai_assist:` straight into `connected_articles:`
   with no separator and a blank-line walk appends the entry after `connected_articles`, where it parses as a stray sequence and the page stops loading. At the end of the frontmatter the
   same walk can step past the trailing blank line before the closing `---` and append the entry after
   it, leaving `hermes-agent---`; keep the closing delimiter on its own line and `yaml.safe_load` the
   split frontmatter after writing. Dedupe as you insert: a page revised twice in one
   day with an identical model/role/date carries one entry, not two. Some pages have no `ai_assist:`
   key at all — a long-lived page whose only edits were others' — so the writer must branch: insert the
   key with its entry immediately before the first `connected_*` or `confidence` line rather than
   assuming the list exists. Validate every written file with `yaml.safe_load` on the frontmatter before
   moving on; a parse check catches both the stray-item and the missing-key cases in one call.

   **Twins that received only the link copy will warn, and that is correct.** Their bodies do not yet
   carry the new paragraph, so parity reports `0 failing, 2 warning(s)` per twin — staleness, not a
   defect. Leave them unstamped, and say in the commit body that those locales are stale on purpose and
   belong to the next translation wave. Stamping them to look finished is what turns a deliberate
   deferral into a red gate later.

5. **Split, do not trim to fragments, when the prose gate rejects a length.** An inserted passage plus
   its citation link is routinely 1–5 words over 55; the fix is to cut the second clause into its own
   sentence, or to drop a redundant mid-sentence qualifier, not to delete the finding. A 90-word
   passage that arrived as one bullet is two bullets.

## Defects the apply step introduces

- **Never bulk-rewrite historical `ai_assist` model ids.** `check-ai-disclosure.py` rejects an entry whose active model id is dated before that model's first use in `site.config.json`; replacing an older id across the whole frontmatter makes several old entries fail. Change only the newly appended revision entry, and if a sweep already rewrote history, restore the old id only on entries dated before the active model's first-use date, leaving dates untouched.
- **Two inserts on one page read as one paragraph.** When two sources land on the same page in one
  screen round, the second lands after an anchor inside the first's passage and the pair reads as a
  single 190-word block that fails the gate. Check for passages over ~150 words across the whole page
  after applying, not just per insert.
- **"the corpus" is a self-reference in this corpus.** A weave that says the paper "reports the corpus
  twice" trips `check-self-reference.py`, whose pattern includes `the corpus` for the wiki's own body of
  pages. Say "its included set", "its study pool", "the 45 studies it screened" — the paper's own
  collection needs its own noun.
- **Pointing at the page's own earlier paragraphs is the same defect.** "The contrast with the studies
  above is the design" or "as noted earlier on this page" tells the reader the page was already right
  and delays the finding; the gate reads it as the wiki describing itself. Write the new claim first
  ("The design is the difference: access was optional and anchored to the text") and let the evidence
  follow. This failure survives every prose gate because the paragraph is novel in wording and
  redundant in purpose — check it by eye after inserting, not by rerunning the suite.
- **Rewriting the yaml tail can eat earlier entries.** `concept-screen.yaml` is gitignored and
  append-only with no recovery. Remove only the entries whose `article:` is in the current batch
  (`^ - article: <slug>` up to the next `- article:`), re-emit those, and assert the total entry count
  rose by exactly the batch size before and after.
- **Applying to only part of a batch leaves the gate red on the rest.** The gate names every article
  with no entry, so a batch applied in two waves fails between the waves; that failure is expected
  progress, not a signal to start merging yaml entries.

## Scripts

No helper script is bundled for this weave; apply the insertion rule by hand per paragraph, and
skip any page whose narrative already mentions the article.
