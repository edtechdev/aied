---
name: locale-delta-porting
description: "Use when one English edit must reach every locale twin."
version: 1.0.0
author: hermes-agent
license: MIT
category: research
metadata:
  <AGENT_KEY>:
    tags: [localization, translations, parity, delta]
    related_skills: [translation-batch-fanout, translated-twin-repair, stale-translation-triage, locale-parity-audit]
---

# Porting one English edit across every locale twin

Use when a single English page changed — a weave, a new bullet, a frontmatter facet — and the request
is "update the translations of <page>". The unit of work is one DELTA per locale, not a re-translation
of the page: N locales times a few hundred words is cheap and reviewable, while N full pages invites
drift in every paragraph that was already correct.

Siblings: `translation-batch-fanout` is the whole-document version, `translated-twin-repair` fixes one
defect on one page, `locale-parity-audit` is the verification layer this skill calls.

## 1. Measure all twins in one command

```bash
cd <WIKI> && PYTHONPATH=tooling/scripts python3 tooling/scripts/check-translation-parity.py --page <slug>
```

Omit `--locales` and it checks every twin of that slug and reports one line per failing locale. Read the
SUMMARY line (`Compared N translated page(s); X failing`) for the count; `--limit` truncates the printed
detail, never the count, so a `grep -c '^FAIL'` under-reports.

The gate prints only its first one or two differences per page. Re-run after every fix — a locale that
passes the facet comparison can still fail the wikilink multiset.

## 2. The diff type selects the fix

| Reported difference | What it means | Fix |
| --- | --- | --- |
| `facet connected_articles differs` alone | slug list out of date; facets are locale-independent slug lists | insert the new slug at the English position, copying the English order |
| `wikilink target multiset differs; missing={'<new-article>': 1}` plus one extra paragraph expected | the twin lacks the new bullet | translate the bullet, insert at the English position |
| `missing={'<existing-concept>': 1}` while the sentence exists | link absent inside an existing sentence | wrap the word already there; never add a sentence |
| `3 H2 and 2 H3, English has 5 and 0`, or paragraph tuples that merge two sections | the twin is behind by EARLIER rounds | port the missing bullets and promote the headings; a facet edit cannot close this |
| `source_updated` older than English `updated` | the timestamp, not the text, is stale | see the parity gate's rule; do not stamp a twin whose content still differs |

Two failures that look cosmetic and are not: a heading-LEVEL difference (`###` where English has `##`)
merges two sections and fails the paragraph comparison, and a missing study bullet is invisible until
the wikilink multiset is compared — the twin's prose reads fine without it.

**A markup defect in English multiplies; fix it in English first and sweep the twins mechanically.**
The gate compares per-section `(prose, bullets)` counts, so a line that opens `— ` instead of `- ` is
counted as a paragraph. Every translator therefore preserves the defect, correctly: "fixing" it in one
twin alone turns that section into a shape mismatch. The result is one wrong marker mirrored across 40
twins, all green, reading as fidelity. When the source is wrong:

1. Fix the marker in the English page and bump its `updated`.
2. Apply the identical mechanical edit to every twin with one script — markers are not translated, so do
   not dispatch this to per-locale children — touching only lines that begin with the wrong marker.
3. Stamp each twin's `source_updated` to the new English `updated` and its `updated` to now. Without
   that stamp the sweep leaves every twin stale by the very edit that re-synced it.
4. Run `--page <slug>` to `0 failing` before committing. The intermediate state is red on every twin;
   the sweep and the stamp must land in one commit.

## 3. Mechanical edits in the parent, prose from children

Do the deterministic parts with a script: facet insert, `source_updated` -> the English `updated` value,
`updated` -> now. Save the two timestamps once and reuse, so children cannot drift them.

For the prose, dispatch one child per locale that returns ONLY the translated line — `output_schema`
with a single `line` string — and never edits the file. The parent inserts. This removes the whole class
of child-corrupted-file failures, and a failed child costs one line of retry instead of a page audit.

Each brief carries the English line verbatim plus: read the twin and reuse ITS terminology for the
recurring terms (prompt engineering, zero-shot, few-shot, chain-of-thought, scaffold), keep the wikilink
byte-exact including the slug and the label, keep numbers as digits, one bullet line, no code fence.

## 4. Insert deterministically

Anchor on the neighbouring study slug, not on prose:

```python
idx = [i for i, l in enumerate(lines) if l.startswith('- ') and '<neighbour-slug>' in l]
assert len(idx) == 1
assert lines[idx[0] + 1] == ''          # end of the list, not the middle of it
lines.insert(idx[0] + 1, bullet)
```

- **`text.count(slug)` returning 2 is normal**, not a duplicate: the same slug also appears in the
  frontmatter `connected_articles` list. Filter on `startswith('- ')` to find the body bullet.
- **Normalize the leading dash.** RTL locales (Arabic, Hebrew) routinely return the line without
  `- `; prepend it rather than inserting a paragraph.
- **Strip code fences** a child wrapped the answer in.
- **No blank line under the anchor.** The list stays tight; a blank line between items is a different
  markdown paragraph and fails the list-formatting gate.
- **Position matters.** Insert where English has it. Appending a translated bullet to the end of the
  section satisfies the link count and leaves the argument out of order, which no gate reports.

## 5. Wrapping a link into an existing sentence

When the twin has the sentence but no wikilink, wrap the noun phrase and leave the grammar outside the
link. Korean, Japanese and Turkish put the particle or suffix after the noun: `성찰하기)과
[[rubrics|과정 평가 기준 사례]]는` keeps `과`/`는` in the prose, while wrapping the noun together with its
particle breaks the sentence. Read the two characters on each side of the phrase before replacing.

## 6. Close out

```bash
PYTHONPATH=tooling/scripts python3 tooling/scripts/check-translation-parity.py --page <slug>   # expect 0 failing, 0 warnings
python3 tooling/scripts/run-gates.py --changed
```

Report per-locale: how many twins existed, how many were clean after the delta, and which ones needed a
repair rather than a port — the second number is what tells the user the page had older drift than this
edit, and it is usually not zero on a page that was last touched several rounds ago.
