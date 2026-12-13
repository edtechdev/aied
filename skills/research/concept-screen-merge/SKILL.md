---
name: concept-screen-merge
description: "Use when merging staged concept-screen fragments."
category: research
---

# Merging a fan-out's concept-screen decisions

Use when a batch of articles was screened by parallel subagents (or by several sessions) and each
child wrote its decision to `draft_work/screen/<article-slug>.yaml` while `concept-screen.yaml`
stayed parent-only. `concept-screen.yaml` is gitignored and has no git recovery, so every write here
is parse → extend → re-emit → re-parse, never a text append.

## Procedure

1. **Back up before touching it.** `cp concept-screen.yaml /tmp/`, then `yaml.safe_load` — the file is
a list of dicts with keys `article`, `date`, `integrated`, `no_change`, `reason`.
2. **Retarget retired slugs first.** An article merged or renamed earlier in the batch leaves a record
keyed to a slug that no longer exists. Map old → new (`RETIRED = {...}`) and rewrite `article:` on
those records *before* building the by-article index, or the merge appends a second record for the
same page and the gate compares against a page that is gone.
3. **Merge each fragment.** If a record exists for that article: union `integrated`, subtract the
newly integrated slugs from `no_change`, and concatenate the fragment's reason onto the existing one
(the existing record usually carries the older screen's evidence and must not be lost). If no record
exists: append the fragment as a new entry.
4. **Re-emit and count-assert.** `yaml.safe_dump(entries, allow_unicode=True, sort_keys=False,
width=1000)`, then parse the written file and assert its length equals what you meant to write. This
reformats the whole file, which is fine — the gate parses YAML — but it is the only corruption check
you get.
5. **Iterate the gate; do not try to guess the candidate list.** `check-concept-screen.py --changed`
names, per article, the concept candidates that still have "no recorded decision". Those candidates
are the gate's own computation — facets plus inline links plus level/discipline pages — and it
excludes some values your own frontmatter scan will include. Loop: parse the gate's list, add the
missing slugs to `no_change`, re-run, repeat until green.
6. **Finish with the gate's own evidence sentences.** For every newly dismissed candidate append the
house sentence to `reason`: `Also screened no_change (facets and inline links): a, b, c.` Re-run.

## Why reasons fail the gate (the three wording rules)

- **An integrated slug must state the gap, not the gain.** The reason must contain
  `<slug> ('<term>' <count>): was missing <the gap>`. "now carries …" is rejected even when the
  bullet does add exactly that. Rewrite the clause; do not add a second one.
- **Dismissing a discipline or level page needs page-specific evidence.** `higher-ed`,
  `language-learning`, `k-12`, `primary-education`, `special-education`, `vocational-education`,
  `teacher-education`, `adult-learning`, `stem-education`, `writing-education` are rejected when the
  reason merely lists them: the gate wants `<slug> ('<keyword>' <count>)` with the count grepped from
  that concept page. Pick a keyword the page actually uses (the page's own framing, not the slug).
- **Quote the reason as a double-quoted scalar.** A reason is prose full of apostrophes; emitting it
  single-quoted produces `''` sequences that `yaml.safe_dump`-style rewriting and hand patches mangle
  into a parse error. When a patch through the file editor fails on YAML, that is the cause.

## Pitfalls

- **The child fragments carry only `integrated` and `reason`.** Candidate coverage is the parent's
  job; a child that reports "my five decisions are staged" is correct and still leaves every other
  candidate undecided.
- **Regex-replacing the evidence sentence duplicates it** when a record is visited twice; replace the
  whole `Also screened no_change …` clause rather than appending a second one.
- **Two children may report the same article** (one weaving it, one translating a page it wove into).
  Merge by article slug, not by fragment filename, and keep the first reason's evidence.
- **A record for a page that failed a weave decision is not a failure record.** When a child's
  fragment disagrees with the final weave (the bullet was later replaced), the reason must describe
  the bullet that shipped; re-read the concept page before signing off.

## Verify

- `check-concept-screen.py --changed` prints `OK - N article(s) … all carry a recorded concept-screen
  decision`.
- `check-concept-updated-bump.py <concept-slug> …` still passes for every integrated page.
- `grep -c '<new-slug>' concept-screen.yaml` equals the number of articles you merged, not twice it.
