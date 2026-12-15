---
name: staged-translation-gates
description: "Use when validating staged translations before install."
version: 1.0.0
category: research
metadata:
  <AGENT_KEY>:
    tags: [translations, staging, parity, gates]
    related_skills: [translation-install-verification, locale-coverage-catchup, locale-parity-audit]
---

# Gates that cannot see a staged file

The repo's translation gates read `content/<locale>/<collection>/` — installed twins. A staged draft lives
elsewhere (a staging dir the parent installs from), so the gate's green line can be about an empty set. This
skill covers what to check before install, and how to repair what the real gate finds afterwards.

## The parity gate is post-install, always

```bash
python3 tooling/scripts/check-translation-parity.py --page <slug> --locales <loc>
```

takes a **slug**, not a path (a path prints `no such article page` and exits non-zero for the wrong reason).
On a slug whose twin is not yet installed it prints:

```
Compared 0 translated page(s); 0 failing, 0 warning(s).
```

That is a pass over zero pages. Children told to "run the parity gate until it is green" will report it,
believe it, and hand back work nothing checked. Read the `Compared N` count, never only the verdict.

Give children a staged-file self-check instead, as a runnable file (`draft_work/<loc>_selfcheck.py` reading
`SLUG` from the environment), covering: `translation_of` family and slug; frontmatter key set and every
shared value equal to English; `source_updated` byte-equal to English `updated`; `reviewed_by` absent; the
locale's notice line first in the body; heading-level sequence equal; wikilink target multiset equal;
numeric-token multiset equal.

Hand it to them as a **path**. Multi-line `python3 - <<'PY'` and long inline `python3 -c "…"` are refused by
the command guard, and each child then improvises a different check with different rules.

## Parent validator and installer, one file

Write one script with `check` and `install` modes. `install` restamps `updated` (and optionally `created`),
writes into `content/<locale>/<collection>/` derived from `translation_of`, and appends to a ledger so a
re-delivered wave cannot install twice. Move installed staged files to `_applied/` after each install — a
staging glob that keeps delivered pages re-validates them next wave, and any page whose English has since
moved re-reports failures as if the translation were new.

## The per-locale notice line is data, not prose

Harvest it; never compose it:

```bash
grep -h '^translation_note:' content/<loc>/{concepts,faqs,resources}/*.md | sort | uniq -c
```

Two locales of the same language differ in wording, not only in script (a Simplified string will fail every
correct Traditional page). Put the harvested string, asterisks included, in the brief's rule, in each child's
output, and in the validator constant. A composed string rejects the whole wave and reads as total failure.

## Residual parity failures after install are block shape

Compare with the gate's own rule, not with blank-line groups: it scores each H2 section as (prose-anchored
blocks, bullet lines), folding a bullet-only block into the prose above it. A raw blank-line group compare
fails pages that separate a glued bullet properly and passes pages that dropped one. The preamble above the
first H2 is never compared, which is why the italic notice — an extra body line there — is not a shape
defect; a self-check that starts at the first non-frontmatter line will flag it as one.

The two shapes, and their one-line repairs:

- `paragraphs per section [(…,12,14)] vs [(…,11,14)]` — one prose paragraph too many. The child broke a
  soft-wrapped English paragraph into two blocks. Join the pair with a **single** newline; a blank line
  leaves them split and raises the count again.
- `(…,40,9) vs [(…,40,10)]` — a bullet lost its `- ` prefix and is counted as prose. Restore the marker.

Diagnose by listing each block with its type and first characters (`P` prose, `L` list, `H` heading) on both
sides of the section, then align. Do not re-dispatch a page for this class of defect.

## Do not trust "staged, all checks green" without the count

A child that reports `link multiset equal: True 172 172` has usually run its own re-implementation. Treat
child reports as claims; the parent's check over every staged file, then parity after install, is the result.
