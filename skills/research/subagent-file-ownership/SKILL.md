---
name: subagent-file-ownership
category: research
description: "Use when subagents write files this session also edits."
---

# Who owns a file while a subagent is writing it

Use whenever a fan-out of drafting or screening subagents runs in the background while the parent
session keeps working: batch ingestion, translation waves, prose sweeps. The parent's instinct is to
start fixing pages as they appear on disk. That instinct corrupts work.

## The rule

**A file belongs to its child until the child reports completion. Until then, read it, never write it.**

A child writes its page several times: a first draft, then its own gate repairs, then an editorial pass.
A parent that edits between two of those writes loses the edit silently — the child overwrites the file
with its in-memory copy, and the parent's next read shows a different page than the one it just fixed.
The visible symptom is an assertion failure on an exact-string replace whose target text was verified
seconds earlier.

## Procedure

1. **Dispatch, then list.** After dispatch, `delegate_task(action="list")` is the ownership ledger:
   `status` per child, and `running_seconds` tells you whether a page on disk is finished or mid-flight.
   A file existing is not a completion signal; only the batch-completion message is.
2. **Do useful work that touches only files no child owns.** Computing candidate sets, archiving sources,
   running read-only gates, drafting commit messages, patching skills. All safe while children run.
3. **Audit only completed pages.** A gate run over the whole tree while children are writing reports
   failures in half-written pages — missing `## Key Findings`, coefficients in the summary, unlinked first
   mentions — that the child is about to fix itself. Separate the two: `--changed` over the pages whose
   children have reported, and ignore the rest until they do.
4. **Fix in one pass after each completion batch**, in the parent's own voice, so the corrections are not
   interleaved with the child's gate repairs.

## A closeout that crosses a running wave is still a write

An unrelated task can need a one-line change in every twin of a page a wave is translating right now —
copying a new `connected_articles` line into 136 twins while three locale children hold those same
files. Two failures follow if the parent ignores ownership: a child's next write silently reverts the
fanned-out line, and staging the whole set commits a page that is half-translated.

1. Run the mechanical pass over every locale the wave is NOT holding (the file set is derivable: skip
the locales of the running children), and commit that subset alone.
2. Name the excluded locales in the commit body as deferred to the wave commit. The next session reads
that body to decide what is still owed; a silent gap reads as "already done".
3. Re-apply the pass to the excluded locales after the children report, then gate them, so the line is
not lost by whichever child wrote last.
4. Gate the pages you DID touch before staging: a parity run over 136 one-line frontmatter edits is
   cheap, and `0 failing` on the touched set is the evidence the exclusions did not hide a real defect.
5. **Stage only the line when a running locale is in your commit.** If the fanned-out line must land on a
   locale whose child is still editing, do not `git add` the file. Read `git show HEAD:<path>`, replace
   only the `connected_articles:` line in that blob with the new English line, hash the result with
   `git hash-object -w --stdin`, and stage it with
   `git update-index --add --cacheinfo 100644,<sha>,<path>`. The index then carries the one-line change
   while the child's body edits remain unstaged; `git status` shows `MM` for that file.

## What a drafting child reliably gets wrong

These recur across nearly every page and are cheaper to fix centrally than to brief against:

- **Statistics in the synthesis and Key Findings.** Children check number grounding and section shape,
  both of which pass while `F`, `p`, `η²`, `M`, `SD`, `ρ` and `d` sit in the summary layer. Run
  `check-summary-plain-language.py --changed` on every completed page; rewrite the bullet as a finding in
  words and move the full statistics into an analytic section.
- **First-mention links inside the synthesis blockquote.** `check-concept-first-mentions.py` reads the
  synthesis, not the body, so a concept linked three paragraphs later still fails.
- **A brief that states a fact the paper contradicts.** When a brief says "no primary data" and the paper
  reports pilots, the child that follows the brief writes a false notice. Briefs tell a child what to
  check, not what the source is; ask the child to correct the brief in-page and say so in its report, and
  treat such a correction as a success, not a deviation.

## Batches that grow while they run

The user can keep sending papers after the batch starts. Identify and archive each arrival as it lands and
fold it into the same commit, rather than closing the first batch and opening a second: a mid-batch
arrival is one more page and one more screen, and re-running the suite once at the end costs less than two
commits, two gate runs and two push cycles. Report the count as "N sent, M new, K duplicates" so the
user's own count is visibly reconciled.
