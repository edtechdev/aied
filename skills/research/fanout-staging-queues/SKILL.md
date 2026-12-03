---
name: fanout-staging-queues
description: "Use when a parent installs artifacts subagents staged."
version: 1.0.0
category: research
metadata:
  <AGENT_KEY>:
    tags: [delegation, staging, validation, translations]
    related_skills: [subagent-file-ownership, locale-coverage-catchup, translation-batch-fanout, delegated-fanout-closeout]
---

# Staging queues for parent-installed fan-out work

The shape: children write finished artifacts (translated pages, drafted sections, screening JSON) into a
staging directory; the parent validates each one against its source and installs the ones that pass.
This is the queue discipline for that shape. Page-level procedure lives in `locale-coverage-catchup`
(missing pages) and `corpus-translation-sweep` (stale pages); who may write a file mid-flight lives in
`subagent-file-ownership`.

## Three directories and one ledger

- `*_out/` — **pending only.** One artifact per slug, nothing else. Children scratch in `/tmp`, never
  here; a glob-all check parses `part2.md` and `_fm.tmp` as artifacts and every child in the wave reports
the crash.
- `*_applied/` — installed or rejected artifacts, moved here the moment the parent acts on them.
- ledger JSON — slug → installed, so a re-delivered wave cannot install twice and "what is pending" is a
  directory listing rather than a memory.

**Move on install, without exception.** An applied file left in the queue is re-validated on the next
pass against a source that has since moved on, and prints failures worded exactly like live ones. The
parent then re-reads four files it already installed, and starts discounting the validator that
produced the alert — the real cost is the lost trust in the check, not the wasted minute.

## Validation order

1. Filter the queue to slugs that have a source; everything else is a part file or an orphan.
2. Re-derive the expected value from the source at validation time (`source_updated` compared to the
   source's `updated`, frontmatter key set diffed, link multiset compared). Never trust the child's own
   report: children compute their pass before their last repair, so a report of `links match True` and a
   file that matches can differ by one edit.
3. Install passing artifacts in one call, stamping the timestamps once in the parent.
4. Move them out, then report the wave as installed / failed-with-reason counts.

## Only parent-side validation counts

Siblings read the shared queue and report each other's half-written files ("your other file is 88/89
links"). Those alerts are true at read time and usually stale by completion — the owning child repairs
before it reports. Do not re-dispatch on a sibling's warning and do not repeat it to the user as a
defect; validate the finished artifact centrally. Keep the one exception: a sibling reporting a defect in
the **source** page is worth acting on, because no child owns that file.

## A brief that leaves a field to judgment produces two shapes

When the brief says which keys may change but not what happens to a leftover key (`reviewed_by` on a
machine translation, a review stamp, a provenance block), waves diverge: one child drops it, the next
keeps it, and the corpus ends with two frontmatter schemas for the same kind of artifact. Enumerate the
optional keys explicitly, including the ones to remove, and add the removal to the validator so a
re-delivered batch cannot reintroduce them. Fixing it afterwards means a sweep over every installed
file — cheap to prevent, annoying to repair.

## Sizing the wave

Split by source bytes, not by artifact count: ~35-40 KB of source per child keeps output inside one
response, large sources get a child alone, and small ones can share three per task. A tail of small
pages runs efficiently at three per child; the same split applied to 60 KB pages truncates them.
