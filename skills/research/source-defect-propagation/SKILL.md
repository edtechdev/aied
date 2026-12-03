---
name: source-defect-propagation
description: "Use when a translation reveals an English defect."
version: 1.0.0
category: research
metadata:
  <AGENT_KEY>:
    tags: [translations, corpus-repair, parity]
    related_skills: [translated-twin-repair, locale-delta-porting, fanout-staging-queues, new-locale-onboarding]
---

# A translation that trips over its own source

Translators are a defect detector for the English corpus: a child forced to keep heading counts and
wikilink multisets equal cannot smooth over a spliced weave, a duplicated sentence or a missing clause
without breaking parity, so it reports the source instead. Treat that report as a finding about English,
not as a translation failure.

## Procedure

1. **Read the flagged line in the English page before deciding anything.** Open the exact paragraph the
   child named and look for the mechanism it describes (repeated sentence, weave spliced mid-sentence,
   paragraph glued to the next). If the mechanism is not there, the child is wrong and its page fails
   validation — the report and the artifact are separate claims.
2. **Fix the English page.** Cut the duplicated or spliced text so the paragraph reads as one argument.
   Bump `updated` — the corpus requires it, and the timestamp is what twins are checked against.
3. **Re-cut every twin of that page that you own.** A translation made from the pre-fix English carries
   the defect in its own language, and the fix changes the English `updated`, which every twin's
   `source_updated` must equal. Repair the twins in the same pass; a twin left at the old timestamp is
   reported stale by the next gate run against work that looked finished.
4. **Say which twins you did not touch.** Other locales' copies of the same page carry the same defect
   and an older revision besides; that is a corpus sweep with its own scope, not a loose end of this one.
5. **Scan for siblings of the defect class across the corpus** before closing. One duplicated paragraph
   usually has the same shape elsewhere; a repeated-window scan over every English page answers whether
   this instance is unique in seconds.

## Cutting a duplicated tail

Find the **longest suffix of the line that also occurs earlier in the same line**, then cut exactly that:

```python
best = 0
for n in range(len(line) - 60, 60, -1):
    if line[-n:] in line[:-n]:
        best = n
        break
if best:
    line = line[:len(line) - best].rstrip()
```

Do not locate the seam with a backwards search for the sentence boundary (`line.rfind('. ', 0, pos)`):
`et al.`, initials, decimals and numbered lists put sentence-ending periods inside the duplicated text,
so the cut lands mid-clause and deletes the paragraph it was supposed to keep. A suffix that matches
verbatim is unambiguous where punctuation is not.

## Verify the twin after the cut

Recompute the wikilink slug multiset and the `##` heading count against the corrected English page. A
duplicated tail carries duplicate links, so the cut should bring the multiset into equality — if it still
differs, the twin was translated from an older revision and needs the delta pass
(`locale-delta-porting`), not more trimming.

## Reporting

State the defect, the line, what the cut removed, and the link counts before and after. A reviewer
checking `197 -> 195` against the English confirms the repair without re-reading either page.
