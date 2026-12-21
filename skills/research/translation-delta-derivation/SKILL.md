---
name: translation-delta-derivation
description: "Use when a stale twin needs only the English changes."
version: 1.0.0
author: hermes-agent
license: MIT
category: research
metadata:
  <AGENT_KEY>:
    tags: [localization, translation, deltas, git, parity]
    related_skills: [locale-delta-porting, parity-content-pass, locale-parity-audit, translation-sweep-ops, staged-translation-gates]
---

# Deriving the exact English delta for a stale twin

Use when `check-translation-parity.py` flags a translated page and the fix is *only* what English gained
since that twin was made — not a retranslation. Route the work with `locale-delta-porting`, prove the wave
with `locale-parity-audit`; this skill is how to produce the diff you hand to a translator, and how to
verify what comes back.

## 1. Find the base commit by matching `updated`, not by date

A twin carries `source_updated`, which is a copy of the English `updated` at translation time. That value is
a timestamp string, and file dates, commit dates and the string do not agree often enough. Walk the English
file's history and stop at the commit whose version of the file carries exactly that `updated`:

```python
import re, subprocess

def base_commit(path, want):
    log = subprocess.run(['git', 'log', '--format=%H', '--', path],
                         capture_output=True, text=True).stdout.split()
    for commit in log:
        text = subprocess.run(['git', 'show', f'{commit}:{path}'],
                              capture_output=True, text=True).stdout
        m = re.search(r'^updated: "?(.*?)"?$', text, re.M)
        if m and m.group(1) == want:
            return commit
    return None
```

Then `git diff -U3 <base>..HEAD -- content/en/concepts/<slug>.md`. Deltas produced this way are small
(20-60 lines) on a 15 KB page, which is what makes hand application realistic.

- If no commit matches, the English page was edited without bumping `updated`, or the twin's stamp is
  wrong. Diff from the newest commit whose `updated` is *older* than `source_updated` and say so in the brief.
- Write each diff to `draft_work/deltas/<locale>/<slug>.diff`. One file per page, never one combined diff:
  a translator that has to slice a multi-file patch mis-places hunks.

## 2. Decide whether this is delta work at all

Run parity on the single page first and read the defect, because two other classes produce the same signal
and are cheaper:

- `wikilink target multiset differs; missing={'x': 1}` with matching block tuples — a later English link
  pass linked words the twin already contains. Wrap them; do not send a translator (see
  `parity-mechanical-repair`).
- Section count or paragraph vector differs — the twin is missing blocks, so it *is* delta work.
- `words against English` alone is a ratio warning, not staleness.

## 3. Brief the translator: delta only, full file out

Use `templates/delta-fix-brief.md`. The three rules that keep the result reviewable:

- The existing twin is the base; untouched prose must be byte-identical, so the reviewer's diff shows only
  the delta.
- Apply each `+` hunk at the position the hunk shows, in the twin's existing terminology; mirror glued
  blocks (a paragraph English glues with no blank line stays glued, or the paragraph vector flips).
- Frontmatter: change only `updated` and `source_updated`. Replacing `ai_assist` or reordering keys turns a
  one-hunk update into an unreadable diff and can drop provenance.

## 4. Verify what comes back before installing

Parity is vacuous on a staged file: `check-translation-parity.py --page <slug> --locales <loc>` prints
`Compared 0 translated page(s); 0 failing` whenever the twin is not installed, which reads like a pass and
proves nothing. Either install into a throwaway content root first, or have the translator compare
heading-level vectors and the link-target multiset directly and report both numbers.

After installing, re-run parity on the page. Expect `0 failing, 0 warnings`; a new warning usually means a
link order or label drift introduced by the new sentence.

## Pitfalls

- **A repair made only on the installed file is lost on the next install.** Staged files are the source for
  the installer, so any paragraph join or link fix must land in `draft_work/<loc>-stage/<slug>.md` as well
  as in `content/<loc>/`. Re-installing otherwise reverts it and the same parity failure returns.
- **A paragraph-count failure on a delta page is usually a blank line, not a missing paragraph.** When the
  vector is off by exactly one block in one section, the twin split a block English glues; join with a
  single newline (not a blank line) so the rendered shape stays identical.
- **A punctuation-only English edit still leaves the twin stale.** The twin body may already match; run
  `check-translation-staleness.py --list` after the body pass and stamp `source_updated` (and `updated`)
  on twins whose English change was only punctuation. No translator is needed, but parity can be green
  while the locale remains stale.
- **Reuse the twin's wording for a concept it already names.** When added English carries a wikilink whose
  target already appears in the twin, wrap the phrase the twin uses rather than inventing a second label
  for the same concept; two labels for one slug read as different concepts to a reviewer.
- **Stage paths are per locale.** Keep `draft_work/deltas/<locale>/`, `draft_work/<loc>-stage/` and
  `draft_work/fix-stage/<locale>/` distinct; a shared `stage/` mixes Simplified and Traditional output and
  the installers accept the wrong script silently.

## Support files

- `templates/delta-fix-brief.md` — the brief to hand a subagent: inputs, insertion rules, frontmatter
  rules, self-check, and the hard limits on what it may touch.
