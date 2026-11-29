---
name: wiki-content-change-delivery
description: "Use when shipping wiki ingest batches or deletions."
category: research
---

# Wiki content change delivery

Full procedures live in the user-owned `paper-batch-ingestion`, `delegated-batch-drafting`,
`batch-intake-reconciliation` and `wiki-article-deletion` skills. Those skills are loaded from
an external directory and cannot be patched from the active profile; this skill carries the
delivery-phase rules learned in the field that are otherwise easy to miss.

## Reconcile the batch before writing

1. Count the top-level `documents/doc_*.pdf` uploads by mtime. Re-enumerate after the first
   item is processed: announces can precede upload completion.
2. Dedupe the batch by **both** sha256 and DOI. A resend is either byte-identical (one hash,
   two files) or a distinct PDF carrying the same DOI. Report files, distinct hashes, distinct
   papers and the user's attempted count separately; a duplicate consumes a send without
   adding a page.
3. A DOI grep hit in a `raw/` file is usually a reference list, not an ingestion. Read the
   hit's own `source_url:` and `title:` before calling the send a duplicate.
4. Inputs outside the dominant publisher set (other journals, preprints, datasets without a
   DOI) get lower confidence, a Limitations bullet naming that status, and only identifiers
   actually printed on the PDF. Never invent a venue, volume or DOI.
5. Restore hyphenation lost to PDF line wrapping in titles (`AIenabled` → `AI-enabled`,
   `preservice` → `pre-service`) from the rendered title or citation paragraph before the
   title is copied into frontmatter, H1 and citation link.

## Draft and install under the concurrency cap

- Keep at most two drafting children running at once on the free tier. For more than a few
  papers, give each child a chunk of about five with a shared brief file and a per-paper slug,
  stamp and one-line claim. Verify and install each wave before dispatching the next.
- Tell children to quote intervals and p-values with the source's punctuation:
  `95% CI (.052,.235)` is not `95% CI [.052, .235]`. The number-grounding gate matches tokens
  in context, so normalizing brackets makes printed figures look ungrounded.
- Put `created`/`updated` stamps and `ai_assist.date` in each assignment, never in the shared
  brief; a template date stales a whole batch even when children notice the conflict.
- When a source names software and only a link is wanted, verify the URL and put it in the
  article body. Do not create a resource page unless asked.

## Gate, build, commit, ask

- Simulate CI before every push: `ORIG=$(git rev-parse HEAD); git reset --soft origin/main;
  python3 tooling/scripts/run-gates.py --changed --cold; git reset --soft $ORIG`. A clean tree
  makes every page-scoped gate report green while reading nothing, because CI resets HEAD to
  the base before running the same suite. Restore HEAD in the same shell command.
- After a deletion, clear the gitignored local stores too: the article's `concept-screen.yaml`
  entry, `raw/article-slugs.txt` line, raw text and PDF copies. Git only shows the article
  deletion, so silent local residue is invisible in the diff.
- A page-scoped gate can reject a deletion as `no such article page`: its changed-slug
  collector assumes every changed file still exists. Fix the collector to skip paths absent
  from disk rather than accepting a red suite or dropping the deletion.
- A green build does not put a deletion live. After push, wait for both workflows to finish
  before curling the removed URL for 404; an in-flight deploy still serves 200.
- **Never push in the same turn as an article deletion unless the user explicitly authorizes
  that specific push.** Commit, report the pending commits and ask. Push approval is
  per-occurrence, even when the deletion itself was requested plainly.
