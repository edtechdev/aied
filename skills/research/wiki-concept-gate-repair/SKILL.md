---
name: wiki-concept-gate-repair
description: "Use when a concept-page gate fails; diagnose the cause."
category: research
---

# Wiki concept-gate repair

Use when a concept page — new or edited — fails a gate and the message does not tell you what to change. The
shipping procedure lives in `wiki-concept-page-closeout`; this is the diagnosis half, and the two are
complementary rather than overlapping.

## Run the scoped set, not just `run-gates.py --changed`

`run-gates.py --changed` skips the registry and corpus checks, so a scoped green pass proves nothing about the
generated concept views.

```bash
python3 tooling/scripts/check-self-reference.py --changed
python3 tooling/scripts/check-concept-prose.py --changed
python3 tooling/scripts/check-us-english.py --changed
python3 tooling/scripts/check-concept-first-mentions.py --changed
python3 tooling/scripts/validate-facets.py
python3 tooling/scripts/check-concept-integration.py --changed
python3 tooling/scripts/check_concepts.py
python3 tooling/scripts/gen-concept-artifacts.py --check
```

## Gate by gate

### `check-self-reference.py` — prose about the page, not the subject

Flags "this page", "this page's subject", "on this page", and pointer phrasing: "is collected under",
"is gathered under", "see X". Rewrite as a claim about the subject — "The wider argument that … is developed
under [[slug|Title]]." Reciprocal-link sentences are the usual offender.

### `check-concept-prose.py` — over-long paragraphs and duplicate sentences

Two checks. Paragraphs over 150 words warn (the `## Questions to Consider` list trips this and is acceptable).
The duplicate check is the one that wastes time, because of how the "added" set is built:

> The added sentences come from the git diff, and a changed paragraph contributes **every** sentence in it —
> not just the line you touched.

So a one-line reciprocal link inserted into an existing paragraph can surface a near-duplicate sentence that
has been in the page for months, and the gate reports it as your defect. Two ways out:

- Move the edit to a different paragraph — a later section, or a bullet under the relevant theme.
- If the edit is abandoned, restore the paragraph **byte-for-byte** from `git show HEAD:<path>`.

Retyping it by hand is the trap: a dropped trailing period or a reflowed clause keeps the paragraph in the
diff, and the gate keeps failing on prose nobody changed.

### `check-us-english.py` — British spellings in body prose

Runs on concept pages too, not just articles. Use the pair list in `respell-us-english.py`, and never touch the Citation block.

### `validate-facets.py` — the value is not in the enum

Every facet value must exist in the enum in `src/content.config.ts`, mirrored in the generated
`src/data/facetVocab.ts`. `pedagogy: [transformative-learning]` fails even though the page is about exactly
that. Look the value up before inventing one; if a real concept needs a new value, extend the enum and
re-run `gen-concept-artifacts.py` rather than quietly dropping the facet.

### `check-concept-integration.py` — a listed article nobody links

Every slug in the page's `connected_articles` facet must also appear as a wikilink in the narrative. Either
add the inline link where it belongs or trim the facet to what the page actually cites — do not leave the
facet as a reading list.

### `check_concepts.py` — registry consistency

`sidebar lists '<slug>' twice` means a slug is still present in a second group. `src/data/conceptIndex.ts is
stale` means `gen-concept-artifacts.py` has not been re-run since the registry changed. Both are fixed in the
registry/generator, never by editing the generated file.

## Pitfalls

- **A green `--changed` run is not a green site.** Finish with `gen-concept-artifacts.py --check` and
  `check_concepts.py`; those are the checks the scoped suite deliberately omits.
- **Do not "fix" pre-existing prose a gate surfaced.** The duplicate and over-budget reports are often
  months old and unrelated to your edit. Relocate your edit instead of rewriting someone else's page.
- **Reciprocal links go inline, in a sentence that earns its place.** Appending a `See also` paragraph adds
  words, trips the self-reference gate, and can push an article over its word budget.
