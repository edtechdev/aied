---
name: llms-text-exports
description: "Use when changing, sizing, or publishing llms*.txt exports."
category: research
version: 1.0.0
metadata:
  <AGENT_KEY>:
    tags: [llms, exports, attachment-size, split, release]
    related_skills: [offline-edition-release-publication, wiki-epub-export, offline-edition-release-publication]
---

# The llms text exports

`tooling/scripts/generate-llms-files.py` writes the machine-facing copies of the knowledge base: a
catalogue (`llms.txt`), the concept pages (`llms-concepts.txt`), the whole corpus (`llms-full.txt`, default
locale only, because articles and FAQs are not translated), and now the attachment-sized English parts.
The export builds and publishes cleanly while being wrong in ways no gate checks — the file is too large to
attach, a theme is missing from it, or a link in the copy points at a path the site does not serve. That is
what this skill is for; the build/publish mechanics live in `offline-edition-release-publication`.

## Sizing is measured in bytes, and the owner's answer is no cap

- **Never size these files by word count.** `len(text.split())` measures nothing in a script written without
  spaces. The Thai concepts file reached 13 MB while `split()` reported 136k "words", so a word budget could
  not see the problem it existed to catch; Hindi and Bengali were over the same 10 MB line and looked fine.
- **The standing preference is no ceiling at all.** A partial concepts dump is worse than a large one for a
  file whose whole purpose is answering from the complete knowledge base. Translated files ship whole at any
  size (Thai ~13 MB, Hindi and Bengali ~11 MB). Do not add a size cap, and do not print a size warning — a
  warning nobody can act on trains people to ignore warnings.
- **The English corpus is the one meant for attaching, so it is split instead of trimmed**:
  `llms-concepts-1/2/3.txt` and `llms-faqs.txt`. The translated locales get no parts, because the FAQs and
  articles are not translated and an English FAQ file under a Thai name is the kind of dishonesty the
  disclosure fields exist to prevent.

## Cutting a concepts file

- **Cut on page boundaries, balanced by bytes.** Fill to `total/parts` by encoded bytes; the concepts are
  ordered foundations-first and page sizes vary, so a page-count split yields parts of different weight
  (greedy byte fill gave 78/92/86 pages that came out equal within 1%).
- **Never cut by taking the first N pages.** With a foundations-first taxonomy that deletes whole themes at
  the end of the order — the first attempt removed every assessment page from the Thai file, which is a
  worse artifact than one that is too big.
- **A cut file states what it is missing.** Each part carries `part k of n`, its page range, and the names of
  the other parts and the FAQ file, so an assistant handed one part knows what it does not have.
- **Verify by concatenation, not by size.** Extract the `## [title]` headings from the parts in order and
  compare the sequence to the whole file: equal counts and an identical list is the only proof that no page
  was split, duplicated or dropped.

## Checking the export actually changed

- `generate-llms-files.py --locale <loc>` rewrites `public/llms*.txt`, which is gitignored: the diff will
  not show in `git status`, so compare `wc -c` against the release before and after.
- **Regenerate the file before publishing it, not after a content change.** A file published weeks earlier
  is stale whenever concepts were woven since; the publish log prints per-locale sizes, which is the cheapest
  place to notice that the number you are uploading is the old one.
- A truncation summary line that formats a `None` budget (`{CONCEPTS_WORD_BUDGET:,}`) raises `TypeError` the
  first time anything truncates. When enabling any budget, run one locale before trusting the path.

## Adding a new exported file

A new filename is not a new asset until five places know about it, each failing differently. The checklist
is in `references/new-export-format.md`.

## Reporting

Give the byte size, the page count, and what the split does and does not cover. When a translated file stays
large, say so plainly rather than apologising for it: that is the decided shape. When a file was truncated
and then restored, say which pages came back.
