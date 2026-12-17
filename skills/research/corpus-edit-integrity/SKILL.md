---
name: corpus-edit-integrity
description: "Use when a script edits gate-checked markdown or records."
version: 1.0.0
author: hermes-agent
license: MIT
category: research
metadata:
  <AGENT_KEY>:
    tags: [wiki, markdown, frontmatter, yaml, gates, integrity]
    related_skills: [corpus-frontmatter-batch-edits, markdown-frontmatter-editing, scripted-file-editing, wiki-gate-suite-triage]
---

# Proving a scripted corpus edit did not corrupt the file

Use when a script (or an `execute_code` block) rewrites frontmatter, a facet list, a body block, or a
YAML record file in a gate-checked corpus. These edits fail in ways the content never shows: the page
still reads correctly in an editor and still renders, while the frontmatter block is unparseable or the
gate silently stops comparing it.

## Assert the parse, not the appearance

After any programmatic frontmatter edit, re-read the file and prove the block parses before doing
anything else:

```python
import re, yaml
m = re.match(r'(?s)^---\n(.*?)\n---\n', open(path, encoding='utf-8').read())
assert m, 'frontmatter block not closed'
yaml.safe_load(m.group(1))
```

- **Never rebuild the delimiters by concatenation.** `'---' + fm + '---' + body` fuses the closing
  delimiter onto the last YAML line (`connected_articles: [...]---`) whenever `fm` lost its trailing
  newline in a regex edit. The file then fails every downstream consumer with `frontmatter block
  missing` — on the English page as well as on every twin, which reads like a corpus-wide problem rather
  than the one edit you made. Write `'---\n' + fm.rstrip('\n') + '\n---\n' + body` and assert the regex
  above. The opening delimiter has the same trap: joining YAML lines after a bare `'---'` drops the
  mandatory newline, so the file begins `---title:` and the block is no longer recognized as
  frontmatter. Prefix with `'---\n'` and keep the parse assertion above.
- **A split-then-rejoin edit must be followed by a parse check on every file it touched**, in the same
script, with a count printed. A silent `continue` in the loop is how a batch of broken pages ships.
- **Symptom to recognize:** `frontmatter block missing` reported for pages you never named. Search the
  corpus for `]---` and for facet lists whose last line ends in `---` before assuming the gate is wrong.

## YAML scalars in record files quote with doubled single quotes

Record files (`concept-screen.yaml` and siblings) hold long reasons in single-quoted block scalars. Any
apostrophe inside — including one added to document a grep count — must be doubled, or the whole file
fails to parse:

```yaml
reason: 'learning-sciences (''learning science'' 1) is a declared facet, not a target'
```

- A single `'` closes the scalar early and the parse dies later with `expected <block end>`, not at the
  apostrophe. Fix the quoting, then `yaml.safe_load` the whole file and print the entry count before
  re-running the gate.
- Prefer wording that avoids apostrophes when the text is generated.

## Reverse-diff is the only proof a body edit was additive

For an insert into a markdown body (one paragraph, one bullet, one subsection), verify by removing what
you added in memory and comparing to the pre-edit bytes. `text.count(slug) == 1` proves nothing about
placement, and a per-section paragraph count proves nothing about the paragraph beside it.

## Scripted prose transformations hit gates the file does not show

- **Text-preserving transforms still change a gate's count.** Splitting a prose `## Limitations`
  paragraph into bullets one sentence each can exceed the auditor's 2-6 bullet cap; group sentences
  into bullets and assert the resulting count is in range before writing. Stripping a leading
  connector ("Finally, ", "The first limitation is that ") leaves a lowercase first letter —
  re-capitalize, or the bullet reads as a fragment.
- **Re-check punctuation the renderer treats specially after any prose rewrite.** A `$` amount put
  back into a sentence must be written `\$` in markdown (two unescaped signs turn the span into math
  and eat the numbers); `python3 tooling/scripts/check-currency-escapes.py .` is the gate. The same
  applies to balanced `[[wikilink]]` brackets and ordered-list blank lines (run
  `check_list_formatting.py --all`).
- **Use `assert text.count(old) == 1` for every exact-string replace** and abort the whole batch on
  a mismatch rather than letting a `continue` leave one file half-edited; then re-read each changed
  file and run the gate named for that change.
- **When a bulk rewrite touches many pages, re-verify invariants before commit**:
  `git status --porcelain content/en/articles | wc -l` equals the slug list you wrote, every
  page's `updated:` bumped (mechanical edits too), and the wikilink target SET unchanged per page.

## Facet lists are copied verbatim, and inserted deliberately

When adding a slug to `connected_articles` on an English page, the twins need the same list verbatim.
When the list is long, insert in the file's existing order rather than appending, or the diff hides which
entry is new; diff the single line before and after to confirm only your slug moved.

## Close out

```bash
cd <WIKI>
python3 tooling/scripts/run-gates.py --changed     # union of the affected gates
```

`--changed` caches per input hash: a summary of `1 gate(s) passed, N cached` means the gates your edit
invalidated did not re-run, so they are not evidence. Re-run the failing gate by name before believing a
cheerful summary, and prefer the named pages (`--page <slug>`) when you need a real answer.
