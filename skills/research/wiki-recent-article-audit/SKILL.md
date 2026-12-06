---
name: wiki-recent-article-audit
description: "Use when double-checking recently added wiki articles."
version: 1.0.0
author: hermes-agent
license: MIT
category: research
metadata:
  <AGENT_KEY>:
    tags: [wiki, article-pages, qa, links, structure]
    related_skills: [wiki-article-quality, wiki-article-page-skeleton, wiki-inline-links, wiki-batch-ingestion-qa]
---

# Auditing recently added wiki articles

Use when the maintainer asks to double-check the articles added over the past few days for
structure, writing for the audience, and inline links. The unit is a date window of article pages,
not one page: the point is to find defects that a per-page ingest gate lets through.

## Procedure

1. **Enumerate from `created`, not file mtime.** Build the slug list by reading each page's
   frontmatter; mtime moves whenever a later sweep touches the file and makes an old page look new.
   `python3 scripts/audit_recent_articles.py --since YYYY-MM-DD` prints the window and the checks below.
2. **Run the official section auditor first.** `audit-article-sections.py --since <date>` catches
   missing/misordered headings and bad practice/limitations counts. Fix those before interpreting
   anything else.
3. **Run the shape probe for the blind spots the auditor does not see:** bullet-style Key
   Findings, findings counts outside 5-7, leading H1, redundant identity pipes (label equals the
   target's title; lowercase-preserving `[[slug|slug]]` is intentional), broken slugs, and body
   links that exist only inside the synthesis blockquote. Convert bullets to one contiguous
   numbered block; trim or split findings without adding a claim; restore the raw title's
   capitalization and subtitle punctuation.
4. **Audit links from the written page, not from the scanner summary.** Check no self-links, no
   links in headings, balanced brackets, every target resolves to a concept/article, at least two
   links in the prose outside the synthesis, and no audience label carries a wikilink. Then run the
   scanner in report mode over the same slugs and add only high-confidence missing concepts,
   preferring multiword phrases (`item generation`, `high school`, `distance learning`) over
   generic single words.
5. **Fix in named batches and re-run the gates.** A shape repair is not done until
   `check_list_formatting.py --all`, the first-mention gate, and `run-gates.py --changed --cold`
   pass; a link repair can create new concept-screen candidates, so expect a second screen pass.
6. **Build and spot-check rendered output.** A numbered list is only fixed if the built HTML has
   an `<ol>`; title fixes are only fixed if the `<h1>` and card show the raw string.

## Pitfalls

- **Never put a wikilink inside an audience label.** `--apply` will happily turn
  `- **Learning analytics designers.**` into `- **[[learning-analytics|Learning analytics]] designers.**`,
  and the plain-language gate then rejects the bullet as unlabeled. Grep
  `^- \*\*\[\[` after every apply and unwrap those hits; labels are chrome, not prose.
- **A corrective regex is not page-scoped.** A pattern matching a linked audience label will
  rewrite every article that ever had one. Pass an explicit slug list and compare
  `git status --porcelain content/en/articles | wc -l` to that list before continuing. If the count
  is larger, restore the collection and redo from the exact list rather than unwinding page by page.
- **`research-methods-aied` is a concept, not a synonym for any method.** Auto-links from
  "study design" or "research methods course" point at the AIED research-methods page and are
  semantically wrong. Read the sentence and unlink; keep `qualitative-research`,
  `quantitative-research` and `longitudinal-research` where those are the actual designs.
- **A green section audit does not mean the page is structurally clean.** It does not count Key
  Findings, does not care whether they are numbered, and does not compare titles. The probe in step 3
  is the missing check.
- **Do not pad a short synthesis just to hit the house range.** Recent pages often carry 100-140
  well-written words where the template says 150-220. If the summary is plain, complete and names
  the finding, treat the length as an observation and spend the edit on a real defect; only expand
  when the summary omits what the study found or who it affects.
- **Repeated concept links across sections are usually intentional.** A first mention in the
  synthesis and a later mention in the method or practice section can both serve the reader. Do not
  mass-remove second links; remove only duplicates in the same paragraph or links that distract from
  the sentence.

## Support files

- `scripts/audit_recent_articles.py` — deterministic probe for the date window: key-findings style
  and count, exact-title mismatch, body length, link integrity, and links outside the synthesis
  blockquote. Run with `--since YYYY-MM-DD` from the wiki root; exit 1 means a hard defect.
