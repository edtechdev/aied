---
name: translation-wave-gate-coverage
description: "Use when a translated wave needs coverage proof."
version: 1.0.0
author: AI agent
license: MIT
category: research
metadata:
  <AGENT_KEY>:
    tags: [translation, gates, verification, i18n, git]
    related_skills: [translation-batch-fanout, newsletter-localization, locale-wave-verification, locale-parity-audit]
---

# Proving a translated wave actually covered what it claims

A fan-out of translated pages can report green while pages, or whole page families, were never
examined. This skill is the coverage layer that sits on top of the per-page parity work: confirm the
gate you ran can even see the collection, count the target from disk instead of memory, and keep a
running wave from being committed half-written.

## Confirm the gate covers the collection before trusting a green run

`check-translation-parity.py` scans only `articles`, `concepts`, `faqs`, `resources` and `pages`. Pointed
at a newsletter it exits 2 with `No English page named '<date>'`; a wave that keeps the last stdout line
as "the gate line" then reports success on pages nothing looked at.

- Read the script's `COLLECTIONS` tuple before using any collection it does not obviously list, and
  treat exit 2 / `No English page named` as *not verified*, never as a pass.
- For a collection outside it, use that family's own auditor (newsletters:
  `audit-newsletter-locales.py <issue-date> <locale>`), and if the auditor is hardcoded to one issue's
  metadata, generalize it to derive expectations from the English page instead of copying it per issue.
- With no auditor, do a structural comparison against the English page and report it as such: heading
  counts (`##` and `###`), wikilink-slug multiset, markdown URL multiset, and per-section
  paragraph/bullet vector. Anything the page family owns — notice as first body line, `issue`/
  `status`/`type`/`spotlight` byte-exact, `source_updated` equal to the English `updated` — belongs in
  that comparison too.

## Derive the per-locale target from the collections

A target carried between turns drifts by one and every later progress report inherits it. Sum the
collections at check time:

```
for c in concepts faqs resources newsletters; do printf '%s %s\n' "$c" "$(ls content/<loc>/$c/*.md 2>/dev/null | wc -l)"; done
```

Also diff the filename sets per collection (`comm -3 <(ls content/en/$c | sort) <(ls content/<loc>/$c | sort)`):
a page written under a mistyped slug shows up as one missing plus one extra, where a bare count would
have looked correct.

## In-page anchors follow translated headings

A contents entry `[Section](#anchor)` must point at the slug of the heading it names in the same file.
Keeping the English anchor because "URLs stay byte-exact" dead-links every entry once the headings are
translated — the generated id changed with the text. Every locale translates its anchors.

When repairing anchors positionally, map the n-th anchor to the n-th *section it names*, not the n-th
heading: a contents list normally omits the "Contents" heading, so a straight index map lands one
heading early and leaves exactly one anchor dangling. Assert `anchor_count == heading_count - 1` before
mapping, and re-run the auditor until it reports `ok` for every issue.

## Commit a running wave without catching half-written files

`git add content/<loc>/<collection>` while children are still writing sweeps whatever exists, including a
file a child is midway through rewriting; the committed copy is then a stale draft whose later
refinements sit uncommitted on disk. Prefer staging the exact paths the finished wave reported, and
when a directory-wide add is unavoidable, re-run the per-page gate over every file afterwards and
commit the follow-up diff before claiming the collection is complete.

After a wave settles, grep for near-miss heading variants inside the locale (a child that misspells a
recurring translated heading usually fixes it, but not always): pick the two or three recurring
headings and `grep -rl` a plausible misspelling across the locale tree. A hit means a page whose heading
will not match the canonical map.

## Report

State, per locale: pages present per collection against the derived target, the filename-set diff, which
gate ran for which collection, and any check that was structural rather than a gate. An unverified
collection must be named as unverified rather than folded into a "green" summary.
