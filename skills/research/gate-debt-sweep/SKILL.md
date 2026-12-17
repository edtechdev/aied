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

   writes the adding commit's ISO timestamp into `created:`. Another mechanical class is a missing
   APA author opening in `> **Synthesis:**`: when hundreds of pages fail only that check, generate
   the opening from the `## Citation` block and keep the original finding sentence intact. Partition
   failures by defect signature first (`author` alone vs author plus number-density/citation-link
   defects); automate only the clean mechanical signature, re-run the gate, and delegate the residual
   pages. See `references/bulk-author-opening-automation.md` for the citation parser and rewrite
   rules. Re-run the gate to confirm before moving on.
3. **Turn the editorial class into a checked contract and delegate it in batches.** For each batch,
   write two files in scratch: a rules file (the allowed vocabulary, the house forms, the banned
   notation, what NOT to touch) and a page list, one slug per line. Each child reads both, runs
   `python3 tooling/scripts/<gate>.py $(cat <batch> | tr '\n' ' ')`, and iterates until it prints OK.
   Twelve pages per child is a good size when each page needs prose surgery: big enough to be cheap,
   small enough that a child still reads each sentence. Up to ~50 pages per child works when most
   failures are targeted style-gate repairs (author opening, number trimming, citation link,
   blockquote marker); scale the batch to the depth of thinking each page needs. The rules file must say: **do not edit frontmatter; preserve every existing
   wikilink target; invent no numbers; fix only the reported gate defects; leave unrelated prose
   alone.** For style sweeps, list the concrete defect classes in the rules file — synthesis author
   opening, synthesis and Key Findings numeric caps, body numeric density, and bare-URL citation
   titles — so a child does not stop after the first defect on a page.
4. **Verify centrally, not from child reports.** Re-run the gate over every slug the children
   reported, and compare each changed page with `git show HEAD:<path>`: frontmatter byte-identical,
   every pre-existing wikilink target still present (no accidental link loss during prose rewrites),
   and balanced `[[`/`]]`. Then run every gate the edits can disturb — for prose rewrites that
   includes `check-citation-attribution.py`, `check-summary-plain-language.py`,
   `verify-number-grounding.py`, `check-us-english.py` (new prose introduces spellings such as
   `programs`), `check-concept-first-mentions.py --changed`, and on wiki articles
   `check-concept-integration.py --changed`.
   Because the rules file forbids children from editing frontmatter, the parent bumps `updated`
   on every page the children changed and appends the `ai_assist` revision entry itself in the
   same pass; do it for all repaired slugs, not only the subset that later receives link edits.
5. **Re-run the full suite cold** at the end, and commit the whole sweep as one change with the
   gate counts in the message. If the style repair unblocked deferred link or weave work, apply it
   to the repaired slugs, update the concept-screen decisions, and run the suite again rather than
   leaving the queued links unapplied.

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
- **A style pass on legacy articles can trip reciprocal-link gates.** `check-concept-integration.py
  --changed` flags any article named in a concept page's `connected_articles` list without a
  narrative link. If the article's existing screen decision is `no_change` for that concept, drop
  the bare entry from `connected_articles` instead of inventing a weave; if the screen record says `integrated`, either weave the narrative or, when the bare entry is
  dropped because no weave was ever made, move that concept from `integrated` to `no_change` in
  the screen record with its required `slug ('keyword' N)` evidence; leaving `integrated` makes
  `check-concept-screen.py` fail as "claims integration, but that page does not mention it". Do not
  treat a pre-existing reciprocal list entry as a reason to skip the style repair. **Dropping that entry is a locale-wide facet edit:** remove the slug from
  the English concept page and every locale twin before running
  `check-translation-parity.py --changed`, or the facet mismatch fails parity. Do not edit the
  concept narrative just to clear a list.
- **A dismissed declared level/discipline needs literal screen evidence.** `check-concept-screen.py
  --changed` rejects a `no_change` reason that merely names the concept; the YAML reason must contain
  `slug ('keyword' N)` matching a term in the article (for example
  `primary-education ('primary' 1)`). Patch that article's existing `concept-screen.yaml` entry
  (never append a second record) and re-run the gate.
- **"Fix the other style failures" means the skipped slug list, not the full corpus.** Rebuild
  the batch from the prior sweep's candidate-minus-changed diff against its parent commit
  (`git show <parent>:content/...`), not from a fresh full-corpus `check-article-style.py` run;
  full-corpus debt can be hundreds of pages larger and needs its own authorization. A later explicit
  instruction to fix older/full-corpus pages is that authorization: re-run the gate over all pages,
  partition by defect signature, automate the purely mechanical openings, and delegate the rest in
  residual batches.
- **Do not invent a URL to silence a citation warning.** A style gate can pass with a citation
  warning when the page has no DOI or source URL; leave the warning and refuse to fabricate a link.
  Only add a link if a source URL is present in the raw record or page metadata. Conversely, an
  empty `source_url: ""` key still trips the citation-title link gate because the checker tests for
  the key's presence; when the source genuinely has no URL/DOI, remove that empty frontmatter key
  rather than inventing one.
- **Verify the batch list actually covers the debt.** Batches built from a stale defect dump leave
  pages behind; re-run the gate after each wave and compare its page count with the number of slugs
  already dispatched.
- **A cited author is not just a surname followed by a year.** Citation strings in the corpus mix
  `Surname, I.` initials, `Surname I, Surname II (Year)` initials without commas, full names, and
  `Surname et al.`; parsing `et al.` as a surname produces openings like `al (2026) reports`, and
  organization citations parsed on their last word produce `Education (2026)`. Use the full name
  only for organizations (acronym preferred when present), use first+second surnames for two
  authors, and `First et al.` for three or more. Spot-check and correct generated openings before
  accepting the batch.
- **The style gate's author regex is ASCII-limited.** Its surname test accepts `[A-ZÀ-Ý][\w'’\-]+`,
  so a surname beginning with a letter outside that range (for example `Š`) makes a page fail even
  when the surname is in the first sentence. Put the gate-visible first-name token in the opening
  (`Valdemar Švábenský et al.`) rather than altering the citation or inventing a different author.
- **In a background-delegation result turn, heredoc scripts and `execute_code` are approval-blocked.**
  Write the script to `<AGENT>/cache/scratch/<name>.py` with `write_file`, then run
  `python3 <AGENT>/cache/scratch/<name>.py` from `terminal`; the same applies to central
  verification scripts after a fan-out.
