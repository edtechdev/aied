---
name: ingest-gate-defect-checklist
description: "Use before an ingest commit; gate defects to clear first."
category: research
---

# Ingest gate defects and their fixes

A page can pass drafting and still fail the ingest gate suite on defects that are cheap to clear in one pass
and expensive to find commit by commit. Run this list over the whole batch after the pages and weaves exist
and before the commit. Every item was seen on pages that had already had a per-page gate run.

## The checklist, in run order

1. **Stage first.** `git add` the new pages; `--changed` skips untracked files and reports clean for a page
   it never read.
2. **Recent-article probe**
   `python3 skills/research/wiki-recent-article-audit/scripts/audit_recent_articles.py --since <date>`.
   Two defects no other gate catches: fewer than two links in prose outside the synthesis, and a
   **redundant identity pipe** (`[[agentic-ai|Agentic AI]]`). Fix links by naming the construct in a sentence
   that needs it rather than stacking a bare link; fix the pipe with display text that differs from the slug.
3. **Plain language** `check-summary-plain-language.py --changed`. It reads the `> **Synthesis:**` blockquote
   as well as the numbered findings. `M = 4.20`, `SD = 0.95`, `Cohen's d = 1.18`, `F = 10.69, partial η² =
   0.16` all fail in either place. State direction and comparison in words, leave coefficients in the H2
   prose. A batch that fixed only the findings came back once more for the blockquote.
4. **First mentions** `check-concept-first-mentions.py --changed`. Every concept declared in the page's
   facets must be a wikilink at its FIRST mention inside the synthesis. Drafted pages link the second or
   third mention and leave the first bare; one ten-page batch raised six. Fix the synthesis sentence.
5. **Currency escapes** `check-currency-escapes.py .`. A cost renders as math unless the sign is escaped:
   write `US\$9–38`, not `US$9–38`. The gate names the file and paragraph.
6. **Self-reference** `check-self-reference.py --changed`. "…this page's advice rests on …" is
   self-reference; open on the subject ("The interaction theories that distance-education advice rests on
   …") and the claim survives unchanged.
7. **Concept stamps** `check-concept-updated-bump.py --changed`. Any concept whose narrative changed needs a
   new `updated`, even when a script added the paragraph.
8. **US spelling on woven pages** `check-us-english.py <article> <every woven concept>`: weave prose is where
   `behaviour` and `programme` survive, because an article-only run never reads it.
9. **List formatting** `skills/research/wiki-inline-links/scripts/check_list_formatting.py . <slug>`: a blank
   line between numbered findings turns six into six one-item lists.
10. **Concept screen** `check-concept-screen.py --changed`. The candidate set is typed facets plus every
    inline wikilink, so build the record from the gate's own failure list: each line reads `<slug>: N concept
    candidate(s) with no recorded decision: a, b, c`. Append those slugs with one evidence clause each,
    re-run, repeat. Two passes is normal; a hand-written set came back 13 short, then 99 short.
11. **`reason:` quoting.** It is a single-quoted YAML scalar, so every apostrophe doubles (`paper''s`). One
    unescaped apostrophe ends the string early and the loader reports a line thousands of lines away, which
    reads like corruption. Validate with one `yaml.safe_load` after editing.
12. **`was missing` is literal.** For an integrated page the reason must contain `was missing <gap>`; a
    better sentence meaning the same thing ("supplies the contrast that fixes …") still fails.

## Proving the numbers are grounded

`verify-number-grounding.py <slug>` can answer `0 with numbers to review` without having resolved the raw
record at all, and its path form and bare-slug form disagree about whether a source exists. Clean output is
not evidence. Prove it directly: extract every numeric token from the article and require each to appear in
the raw text.

**An MDPI-style `source_url` can masquerade as the raw path.** The loader takes the first `.md` substring in the frontmatter as the raw filename; a URL such as `https://www.mdpi.com/...` resolves to `//www.md`, so the gate reports `[no raw source found - cannot verify]` even when `raw/papers/<slug>.md` exists. In the installed page, put the `sources:` line above `source_url:` (the generated order often puts it below) and rerun; otherwise the clean result rests on a false pass.

```python
nums = sorted(set(re.findall(r'\d+\.\d+|\d{2,3}%|\b\d{3,4}\b', article)))
missing = [n for n in nums if n.rstrip('%') not in raw]
```

What should remain is exactly the tokens that are not findings: the DOI prefix, a model id such as
`gpt-oss-20b`, a year. Anything else is a number to re-read in the PDF, with its column or panel, before the
commit. Report the count checked rather than "grounding passed".

## Editing the corpus pages

- **Re-read the diff after a fuzzy patch.** The patch tool reports `Non-exact match (context_aware)` and can
  trim trailing text at the match boundary; one edit silently dropped a clause from the sentence it anchored
  on. When the warning appears, check the diff for text that vanished beside the edit and restore it.
- **Keep weave paragraphs one block.** Inserting before a heading with a bare newline glues the new paragraph
  to the previous one; markdown needs the blank line, and the prose gate counts paragraphs per H2.

## Translations are deferred to a batch

Standing preference: do not translate after each ingest or each paper. English lands, twins go stale, and a
wave runs when the maintainer asks. Therefore:

- Close the English side only: `connected_articles`, `ai_assist`, `updated`, prose gates. Do not edit locale
  files, and do not hand-translate "just one paragraph" to quiet a gate.
- `check-translation-parity.py --changed` will fail on the twins of every English concept change. Report it as
  queued work with the shortfall (concepts, locales, page count), not as a defect in the commit.
- When the batch runs, scope by page: `--page <slug> --locales <list>`. `--all` compares the whole corpus
  (tens of thousands of pages, hundreds of pre-existing failures) and says nothing about what you changed.
- After a fan-out, find what a child missed rather than trusting its report: count modified twins per concept
  (`git status --porcelain | sed 's|.*/concepts/||' | sort | uniq -c`), then run `--page <slug> --locales
  <all>` for the failing list. A six-child wave reported success and had left nine locales and a whole
  concept untouched.

## Reporting the batch

Lead with what changed and what is stale: duplicates and where they already live; per paper the design and
its call (empirical, conceptual, review, perception-only); per weave the claim in one line; the translation
shortfall; and any paper that took no weave with the reason. Flag source defects the page had to absorb —
printed effect sizes that contradict the printed test statistics, a text layer that mangles digits so figures
must come from tables, a title saying "perceived" where nothing else was measured.
