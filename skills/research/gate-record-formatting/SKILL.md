---
name: gate-record-formatting
description: "Use when a gate rejects a record's wording, not its content."
category: research
---

# Records that gates parse by pattern

Several gates in this corpus do not judge a record by what it means; they regex the reason text for an
exact string form and fail the record when it is absent. The verdict then reads as a content complaint
("dismissed without page-specific grep evidence") when the record was right and its punctuation was not.
Recognize the shape before rewriting a decision you already made correctly.

## The forms

- **Candidate slugs are hyphenated.** `level: [k 12, higher ed, primary education]` yields the candidates
  `k-12`, `higher-ed`, `primary-education`. A record built from the raw facet values keeps the spaces and
  every level or discipline page reports as "dismissed without page-specific grep evidence", whatever the
  reason says. Slugify with `re.sub(r'\s+', '-', value.strip().lower())` when writing both the `no_change`
  list and the evidence strings.
- **Dismissal evidence is `slug ('keyword' N)`**, the keyword counted in that candidate page, inside the
  reason text. A level or discipline page with no file on disk still needs the form, with N = 0.
  Keep the quoted keyword to 2–40 characters: the checker's evidence regex rejects a longer phrase,
  so a copied section heading fails as no page-specific grep evidence even when its count is right.
  Use a short distinctive phrase from the page body instead.
- **Integration evidence is `slug: was missing <the gap>`** in the same reason string. The weave being
  present on the page does not satisfy it: the gate wants the sentence naming what the page lacked.
- **Enum facets are candidates too.** Audience, level, discipline, methods and page-kind values enter the
  candidate set, so a page that declares `level: [higher ed, undergraduate]` owes a decision on both, even
  though neither is a thematic page the author would think to screen.

## Emit every entry, never a sample

A reason that lists evidence for the first ten candidates and stops fails on candidates eleven onward.
Build the list from the full `no_change`, and rebuild the whole reason rather than appending a second
sentence: repeated salvage passes leave two competing reason blocks in the YAML and only the last parses
into the field.

## Worked shape

```yaml
- article: author-claim-year
  date: '2026-12-02'
  integrated: [some-concept]
  no_change: [higher-ed, k-12, primary-education, survey, quantitative-research]
  reason: >-
    some-concept: was missing the distinction between X and Y. Dismissal counts, each from its own page:
    higher-ed ('topic' 4); k-12 ('topic' 0); primary-education ('topic' 2); survey ('topic' 1);
    quantitative-research ('topic' 1).
```

## Verify before believing the failure

Run the gate directly on the record rather than through the suite, so its message is not truncated:

```bash
python3 tooling/scripts/check-concept-screen.py --changed     # prints one line per unsatisfied form
```

When the message names a slug whose evidence string is visibly in the reason, suspect a character-level
mismatch — space versus hyphen, doubled quotes from a `safe_dump` round trip, or an entry duplicated under
an older slug. `yaml.safe_load` the file and search for the article key: a stale duplicate entry fails the
gate while the current entry passes.

## Related

Screening decisions themselves: `concept-weave-screening`. Landing the prose those decisions describe:
`concept-weave-application`. Generic YAML structure and duplicate keys: `yaml-record-maintenance`.
