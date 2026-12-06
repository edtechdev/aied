---
name: gate-debt-sweep
description: "Use when pre-existing gate failures span hundreds of pages."
category: research
version: 1.0.0
author: AI agent
license: MIT
metadata:
  <AGENT_KEY>:
    tags: [gates, wiki, delegation, batching, cleanup]
    related_skills: [batch-prose-rewrite, practitioner-summary-writing, gate-suite-parity]
---

# Clearing gate debt across a corpus

CI only audits *changed* pages, so defects merge green and accumulate: a few hundred pages that
no one is editing carry failures no one sees. Use this when a full-suite run reports defects on
hundreds of pages and the maintainer wants them gone.

## Procedure

1. **Run the suite over the whole corpus, not `--changed`, and count per gate.** A single gate's
   debt is a batch job; twenty gates' debt is a triage problem. Record the defect count and page
   count per gate before touching anything.
2. **Fix the mechanical classes yourself first.** They collapse in one pass and shrink the delegated
   batch. `check-created-dates.py` is the model: a `created:` stamp later than the commit that added
   the file is repaired exactly —

   ```bash
   git log --diff-filter=A --format=%aI --follow -- <path>
   ```

   writes the adding commit's ISO timestamp into `created:`. Re-run the gate to confirm.
3. **Turn the editorial class into a checked contract and delegate it in batches.** For each batch,
   write two files in scratch: a rules file (the allowed vocabulary, the house forms, the banned
   notation, what NOT to touch) and a page list, one slug per line. Each child reads both, runs
   `python3 tooling/scripts/<gate>.py $(cat <batch> | tr '\n' ' ')`, and iterates until it prints OK.
   Twelve pages per child is a good size: big enough to be cheap, small enough that a child still
   reads each sentence.
4. **Verify centrally.** Re-run the gate over every slug the children reported. Their self-reports
   are not evidence.
5. **Re-run the full suite cold** at the end, and commit the whole sweep as one change with the
   gate counts in the message.

## Pitfalls

- **A gate with an unstated shape rule invites drift.** House form for practice bullets is a period
  inside the bold run (`- **Instructors.** text`), never a colon; give children the exact string and
  an allowed label list, or half of them will produce `**Instructors:**`.
- **Gate blind spots are inherited, not fixed.** `check-summary-plain-language.py` reads only `- `
  bullets under `## Key Findings`, so numbered findings lists and a lowercase `## Key findings`
  heading pass green while carrying β, p, χ² and fit indices. Tell children to fix those too and
  report them separately, then record the blind spot in the gate's own docs.
- **Children will "restore" a frontmatter change they did not make.** In a dirty tree, a page can
  carry an unrelated `created:` fix; a child reading `git diff` may revert it as suspicious. State in
  the rules file which unrelated changes exist and that frontmatter is out of scope — then re-check
  the date gate afterwards, because one will still get through.
- **A URL checker that reports 404 is not proof of a dead link.** `check-resource-links.py` flagged a
  leaderboard page that loads fine in a browser; HEAD/GET handling and JS-rendered routes produce
  false negatives. Open the URL before "fixing" it.
- **Debt is not uniform in cost.** Labels and notation are mechanical; trimming a page over a word
  budget is editorial surgery. Ship the mechanical classes, report the rest with counts, and do not
  let a 55-article trimming job block a 665-page cleanup.
- **Verify the batch list actually covers the debt.** Batches built from a stale defect dump leave
  pages behind; re-run the gate after each wave and compare its page count with the number of slugs
  already dispatched.
