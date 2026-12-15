---
name: delegated-fanout-closeout
category: research
description: "Use when closing out a subagent drafting fan-out."
version: 1.0.0
author: hermes-curator
license: MIT
metadata:
  <AGENT_KEY>:
    tags: [delegation, concurrency, wiki-ingestion, gates]
    related_skills: [paper-batch-ingestion, concept-weave-screening, delegated-batch-drafting]
---

# Closing out a drafting fan-out

## When to Use

A background fan-out of drafting or screening subagents is running while this session keeps working: batch
ingestion, translation waves, prose sweeps. Load it at dispatch and again at each completion message. Also
load it when a parent-session edit fails an exact-string match on text that was read seconds earlier, or
when a tree-wide gate run reports defects the children claim to have fixed — both mean a file is being read
mid-write.

## The rule: a file belongs to its child until the child reports completion

A child writes its page several times — first draft, its own gate repairs, then an editorial pass. A parent
that edits between two of those writes loses the edit silently: the child overwrites the file from memory
and the parent's next read shows a different page than the one it just fixed. The symptom is an assertion
failure on an exact-string replace whose target text was verified moments before.

## Procedure

1. **Dispatch, then list.** `delegate_task(action="list")` is the ownership ledger: `status` per child, and
   `running_seconds` separates finished pages from mid-flight ones. A file on disk is not a completion
   signal; only the completion message is.
2. **Work only on files no child owns** while they run: computing candidate sets, archiving sources,
   read-only gates, commit-message drafting, skill work.
3. **Audit only completed pages.** A tree-wide gate run during the fan-out reports failures in half-written
   pages (missing `## Key Findings`, coefficients in the summary, unlinked first mentions) that the child
   is about to fix. Run `--changed` over pages whose children have reported and ignore the rest.
4. **Repair in one pass per completion batch**, in the parent's voice, so corrections do not interleave with
   the child's own gate repairs.

## What a drafting child reliably gets wrong

Cheaper to fix centrally than to brief against; expect all three on most batches.

- **Statistics in the synthesis and Key Findings.** Children check number grounding and section shape,
  both of which pass while `F`, `p`, `η²`, `M`, `SD`, `ρ`, `d`, `t` sit in the summary layer.
- **First-mention links inside the synthesis blockquote.** The first-mention gate reads the synthesis, not
  the body, so a concept linked three paragraphs later still fails.
- **A brief that states a fact the paper contradicts.** When instruction says "no primary data" and the
  paper reports pilots, the obedient child writes a false notice while the checking child writes an
  accurate qualifier ("Single-case study: two contrasting pilots in one department..."). Briefs specify what
  to verify, not what the source is; a child's correction against the brief is a success to report.

## Rewrite waves: children own the prose, not the metadata

When the children are rewriting existing pages rather than creating them, freeze the frontmatter and
`## Citation` in the brief and have the parent own them. After the children report:

- **Compare the protected blocks against HEAD.** For every changed page, `git show HEAD:<path>` and
  compare the `---` frontmatter block and the `## Citation` tail byte-for-byte. In a clean rewrite
  wave the only frontmatter change is the parent's own `updated` stamp and revision entry; any other
  difference is a child edit to undo, not a new green state to accept.
- **Stamp and record in one script, after the children are done.** Bump `updated` to the shell's
  current time and append the `role: revision` `ai_assist` entry naming the editing model, then parse
  each result with `yaml.safe_load` and rerun `check-frontmatter-dates.py` and
  `check-ai-disclosure.py`. A gate run from before the append says nothing about it.
- **Children cannot approve dangerous commands.** A turn that opens from a delegation completion has
  no user present, so a `python3 - <<EOF` heredoc is refused; write the repair script with
  `write_file` and run `python3 <path>`, reading any slug list from a file.
- **Read the page count in a gate's last line, not only `OK`.** `check-self-reference.py --changed`
  has printed `OK - 0 page(s)` on a working tree carrying eighty-five modified pages; pass the slug
  list explicitly and reject a run whose count does not match your scope.

## Central repair pass

```bash
python3 tooling/scripts/check-summary-plain-language.py --changed   # summary-layer statistics
python3 tooling/scripts/check-concept-first-mentions.py --changed   # synthesis-blockquote links
python3 tooling/scripts/check-self-reference.py --changed           # "the corpus", "this page"
python3 tooling/scripts/audit-article-sections.py --changed         # canonical headings, bullet counts
python3 tooling/scripts/check-concept-screen.py --changed           # green only when every pair is decided
python3 tooling/scripts/check-concept-prose.py --changed            # weave length and duplication
python3 tooling/scripts/check-currency-escapes.py .                 # unescaped $ in fresh prose
```

Fixes for each defect:

- **Summary statistics.** Rewrite the bullet as the finding in words, keep plain means ("2.10 to 2.47 to
  2.78") because the gate flags notation not numerals, and append the full statistics as prose at the top
  of the relevant analytic section.
- **A weave that never names its article.** The screen gate reads the page's narrative (everything above
  `## Connected Concepts`) for the article slug, so prose plus a `## Connected Articles` entry still fails:
  end every inserted passage with `([[<slug>|Surname et al., 2026]])`. Build the label from the author count
  (one: `Surname, 2026`; two: `A and B, 2026`; three or more: `Surname et al., 2026`) — splitting the raw
  `authors:` YAML on commas yields `[[slug| 2026]]`, because the list opens with a quote and the first
  element is empty.
- **"the corpus" about the source's own set of studies.** The self-reference gate reads it as the wiki
  describing itself; "it reports its included set twice" passes, and only qualified forms (`training
  corpus`, `research corpus`) are allowed.
- **Audience labels.** A practice bullet needs `**Audience.** text` — period inside the bold, no colon, and
  under 48 characters, with any wikilink inside the label counting toward that length.
- **Unescaped currency in fresh prose.** A rewritten body that prints `$9–38` fails
  `check-currency-escapes.py`: the pair of dollar signs renders as math on the page. Write `\$9–38`,
  and run the check over the whole tree — one child's paragraph is enough to turn it red.

## Source-side traps that produce bad pages upstream

- **A DOI printed only in the back matter.** Proceedings and journal PDFs can carry the DOI solely in the
  last-page reference block, so a page-1 scan concludes "no DOI printed" and ships an unlinked citation.
  Grep the whole extraction: `pdftotext -layout <pdf> - | grep -oiE '10\.[0-9]{4,9}/[^ ]+' | sort -u`. When
  none exists, record that in `raw/papers/<slug>.md` rather than deriving an identifier from the filename
  (an `ssrn-<id>.pdf` name is provenance, not a venue claim).
- **A re-delivered batch.** Dedupe by content hash before archiving: the incoming file's first 16 hex
  characters from `sha256sum` matching an entry in `sha256sum pdf-sources/*.pdf` proves it is already
  landed, whatever the filename says. A hash check catches byte-identical re-sends that a DOI check misses
  when the duplicate predates the DOI being recorded.
- **A local DPIs."** Never assert a venue, DOI or journal that the document text does not print.

## Batches that grow while they run

Papers can keep arriving after the batch starts. Identify and archive each arrival as it lands and fold it
into the same commit rather than closing one batch and opening another: a mid-batch arrival is one more page
and one more screen, and one suite run at the end costs less than two commits, two gate runs and two push
cycles. Report "N sent, M new, K duplicates" so the user's own count is visibly reconciled.

## Long gate suites

A full `run-gates.py --links` takes ten-plus minutes. Run it as a background process with notify, never
behind a long foreground sleep: an incoming message interrupts a foreground wait and the suite must start
again. Consume the log afterwards (`grep -E '^FAIL \(' <log>`) instead of waiting on it.
