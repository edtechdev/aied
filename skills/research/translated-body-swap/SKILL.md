---
name: translated-body-swap
description: "Use when installing translated bodies into locale files."
version: 1.0.0
author: hermes-agent
license: MIT
category: research
metadata:
  <AGENT_KEY>:
    tags: [localization, translations, parity, scripting]
    related_skills: [translated-twin-repair, locale-delta-porting, translation-batch-fanout, wiki-page-prose-gates]
---

# Installing translated bodies into locale files

Use when subagents returned bodies (whole pages or sections) and the parent writes them into
`content/<locale>/...`. `translated-twin-repair` diagnoses one failing page; `locale-delta-porting` moves one
English edit everywhere; this skill is the write path they both end in, and it is where waves silently corrupt
files.

## Procedure

1. **Normalize the payload keys.** Children return `{slug: body}` about as often as `{collection/slug: body}`.
   Detect keys without `/` and prefix `concepts/` before splitting; a `ValueError: not enough values to unpack`
   on the first item is this, not a missing file.
2. **Repair the target's own frontmatter before rebuilding it.** If `yaml.safe_load` on the existing header
   fails, fix the delimiter first (see pitfalls), then rewrite. Never take the header from the English file —
   `translation_of`, `source_updated` and the `ai_assist` history live only in the twin.
3. **Set both stamps from one place.** `source_updated` = the English page's `updated`; `updated` = a single
   timestamp constant reused for the whole wave, so a wave cannot produce a dozen different "now" values.
4. **Evaluate the body on its own terms.** Reject empty strings and bodies that still carry frontmatter or an
   H1; both mean the child returned the wrong slice, and writing them produces a page that passes word counts
   and fails the gate.
5. **Re-add the notice only if it is genuinely missing.** Test
   `first.startswith('*') and first.endswith('*') and not first.startswith('**')` on the first non-blank line.
   Children are briefed inconsistently about the notice — some return it, most strip it — so the installer
   must be idempotent in both directions.
6. **Validate before writing, then write.** `yaml.safe_load(out.split('---',2)[1])` under `try`, collecting
   failures into a list instead of aborting the loop; report the failures with their message.
7. **Verify with the gate, per page, then whole-locale.** `check-translation-parity.py --all --locales <loc>`
   and take the count from the `Compared N page(s); X failing` line, not from `grep -c '^FAIL'`.

## Pitfalls

- **Rebuilding the header glues the closing delimiter to the body.** `write('---' + fm + '---' + body)`
  produces `---> **Synthesis:** …` whenever `fm` has no trailing newline, and the gate reports
  `frontmatter block missing` for every file in the wave while the prose is perfect. Write
  `'---' + fm.rstrip('\n') + '\n---\n\n' + body`.
- **The mirror defect is already in some files.** A closing delimiter fused to the END of the last key line
  (`connected_resources: [a, b]---`) parses as valid-looking text and breaks the gate the same way. When a
  batch reports the same `frontmatter block missing`, sweep the tree with `re.match(r'^([a-z_]+:.*?)---$', line)`
  and split those lines; fix all 33 locales at once rather than the one locale you were editing.
- **A comparison view is not a storage format.** Scripts that strip leading blanks and the italic notice to
  compare structure must write back the ORIGINAL body plus the edit; writing the stripped view deletes the
  notice from every page it touched and the gate errors on all of them. Keep two variables.
- **Link edits need a uniqueness assertion, not a `replace`.** `t.count(old) != 1` means the anchor matched
  zero or several times; collect those as misses and leave the file untouched, then re-dispatch only those
  pages. Silently replacing the first of two matches corrupts a different sentence than the one reviewed.
- **An English edit that adds a section invalidates every twin at once.** Adding an H2 to English changes the
  paragraph vector for all N locales; expect the parity gate to fail them until the wave lands and say so in
  the report, or the failures read as a regression you introduced.
- **Check the English page's own gates before translating it.** `check-us-english.py` rejects British spellings
  in new prose (`behaviour`, `recognise`, `modelling` → US forms), and `check-concept-prose.py` caps an added
  paragraph at 150 words with a bullet BLOCK counted as one paragraph — a five-bullet glossary trips it at 185.
  Fixing either after 32 locales exist costs a second wave.

## Reporting

Report per wave: how many bodies installed, how many were rejected and why, the resulting
`Compared N page(s); X failing` figures for the locale, and which pages still owe work. A wave that reports
"all bodies installed" without the gate numbers is unverified — the install succeeded, the corpus did not
necessarily.
