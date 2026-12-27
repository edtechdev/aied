# Ingest gate quirks: raw-source lookup and translation parity

## PDF-extracted titles can carry soft hyphens

`pdftotext` can insert a soft hyphen (U+00AD) after an ordinary hyphen when a publisher wraps a title across lines, so a title extracted with that soft hyphen looks correct in a terminal. Inspect `repr()` on any wrapped title before copying it into frontmatter. Use the printed form with an ordinary hyphen and make the raw H1, `title:`, and the `## Citation` link text match byte for byte; an invisible soft hyphen can survive into the citation or slug and fail a title check later.

These are failure modes where a gate reports a state that can mislead a batch operator.

## `verify-number-grounding.py` picks the first `.md` token in frontmatter

The checker opens the article, extracts frontmatter, and takes the first token matching
`[\w\-./]+\.md` as the raw source path. A URL containing `.md` before `sources:` wins:

- `source_url: "https://www.mdpi.com/2075-4698/17/1/6"` yields `//www.md`, not
  `raw/papers/<slug>.md`.
- The checker then prints `<slug>: [no raw source found - cannot verify]` and exits 0.

**Fix:** put `sources:` above `source_url:` in the installed page frontmatter, or otherwise ensure the
raw path is the first `.md` token, then rerun `verify-number-grounding.py <slug>` and confirm the
`[no raw source found]` line disappears before crediting the numbers check. Do not treat this message as
proof that the raw archive is missing when a `.md` URL is present.

## Weave-exposed parity drift can name untouched facets

`check-translation-parity.py --page <concept>` compares every facet, not only the one you changed. After a
weave, a pre-existing English-vs-twin drift in `assessment`, `connected_concepts`, `pedagogy`, or another
one-line field can surface as 26–42 failing twins.

1. Run the parity report and read the failing field list.
2. For `connected_*`, run:
   `<AGENT>/devops/committed-range-push-verification/scripts/sync_concept_facet_lines.py <concept>`
3. For every other failing field, copy that field's complete line verbatim from the English page into
   every `content/*/concepts/<slug>.md` twin. `facet_copy.py --replace` works for a one-line facet when
   available; a small Python line-copy is fine for a one-off.
4. Stage the twins, then rerun parity until it reports `0 failing`. A clean result with only warnings is
   acceptable; resolve failures, not historical warnings.

Keep the English page unchanged for these sync repairs; the drift is in the twins. Record the sync in the
commit diff so it is not mistaken for a content rewrite.
