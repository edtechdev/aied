---
name: corpus-identifier-backfill
description: "Use when a corpus needs a DOI or ID field backfilled."
version: 1.0.0
author: hermes-agent
license: MIT
category: research
metadata:
  <AGENT_KEY>:
    tags: [corpus, identifiers, doi, dedupe, frontmatter, gates]
    related_skills: [frontmatter-batch-edit-safety, paper-batch-ingestion, wiki-consolidate-duplicate-pages]
---

# Machine-readable identifiers on corpus records

Use when a corpus of pages or records needs a stable identifier (DOI, ISBN, arXiv id, accession)
that it does not yet carry, and when an incoming batch must be deduped against such a corpus.
The failure this prevents: dedupe queries that return zero hits for every input, so a batch of
re-sent papers is reported as entirely new.

## Before deduping: does the corpus even store the identifier?

A query against a field the corpus does not have returns zero rows for every input, and zero rows
reads exactly like "all new". Test the shape of the data before trusting the result:

```bash
grep -l '^doi:' content/en/articles/*.md | wc -l   # 0 means an exact-match dedupe cannot work
```

When it returns 0, use two independent signals and require both before calling an input new:

1. the identifier printed inside each record's own source copy (`raw/papers/<slug>.md`), and
2. a normalized-title match against the record's `title:` (lowercase, punctuation stripped,
   stopwords removed, `difflib` ratio or token Jaccard at 0.9 or above).

Report the matching record, not just "duplicate": the answer the user needs is which page already
holds the paper. A publisher's filename batch re-sent to you is the common case — titles match
exactly under slugs that look nothing like the filenames, so a filename-level glance says "new"
for a corpus that already holds all of it.

## Backfill procedure

1. **Register the field in the schema before writing it.** A content-collection loader with a
   declared schema silently drops or rejects undeclared keys. Add it optional with a comment
   stating what absence means (`the source prints no identifier`, never `unknown`).
2. **Take the value from the record's own body, not from a grep of the source corpus.** The
   `## Citation` line or the record's own reference block is authored and correct. The first
   identifier-shaped match in a raw extraction is frequently a funder identifier (`10.13039/...`
   in Crossref data), a publisher PII, or a cited reference — all of which look plausible on a
   spot check. Exclude known non-record prefixes explicitly and assert uniqueness per record.
3. **Dry-run, count, then write.** Report `added / already-had / no-identifier` before touching
   files; the third bucket needs a decision (preprint, agency report, repository record), not a
   guess.
4. **Insert after a stable anchor, skipping records that already have the key.** A fallback chain
   (`source_url:` → `venue:` → `published:` → `title:`) keeps frontmatter readable; the existence
   check makes a re-run idempotent. Position is cosmetic, but inconsistent placement makes later
   diffs unreadable.
5. **Parse every touched file immediately** (`yaml.safe_load` between the two `---` delimiters),
   then validate the value shape with a regex, then run the project's frontmatter gate.
6. **Prove the values resolve.** Sample a handful (eight catches a systematic-offset mistake) and
   resolve each through `https://doi.org/<id>` with
   `Accept: application/vnd.citationstyles.csl+json`, comparing the returned title to the record's
   `title:`. A regex-clean identifier can still point at the wrong paper.
7. **Rewrite the dedupe checker to read the field first**, falling back to the source-copy scan and
   saying which it used. A checker that keeps reporting "new" after the backfill wastes the work.

## Reading the gates afterwards

- **A metadata-only edit still widens the change set.** Gates scoped to "records changed since
  HEAD" will now audit every record you stamped — records that may never have passed those gates.
  The failures are pre-existing debt, not regressions from moving a key. Separate the two
  explicitly, fix the cheap ones in the same commit, and list the rest; never report the batch as
  broken because a gate saw old pages for the first time.
- **Check what `--changed` means in CI before trusting a verdict.** Where the runner diffs the
  working tree against the last commit, a committed push has an empty change set and the scoped
  gates check nothing: green in CI, red locally. Run the suite cold after committing and say which
  mode produced the number.

## Payoff to collect in the same pass

An exact-match identifier immediately exposes duplicate records that title heuristics missed — the
same value on two pages. Grep for it as part of the backfill's verification:

```bash
grep -h '^doi: ' content/en/articles/*.md | sort | uniq -d
```

Each hit is a duplicate-page consolidation (keep the older slug, transplant the richer body,
redirect the retired slug), and reporting it is worth more than the field itself.
