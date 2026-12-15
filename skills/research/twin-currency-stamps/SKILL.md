---
name: twin-currency-stamps
description: "Use when a repair has to land on every translated twin."
version: 1.0.0
category: research
metadata:
  <AGENT_KEY>:
    tags: [translations, parity, gates, corpus-repair]
    related_skills: [source-defect-propagation, parity-content-pass, locale-delta-porting, fanout-staging-queues]
---

# Repairing one page across every twin

An English page is fixed and thirty-odd translations of it now carry the same defect. The repair itself is
mechanical; what costs the session is the bookkeeping around it, because `check-translation-parity.py`
treats `source_updated` as a claim about content, and it will believe whatever you write there.

The deeper skills in this area live outside this profile's writable tier and are still the better read for
the defect classes themselves: `source-defect-propagation` (how a translation reveals an English defect),
`parity-content-pass` (residual parity backlog), `locale-delta-porting` (one English edit reaching every
locale). This skill carries the stamp rules those assume.

## Procedure

1. **Fix English first, in the form most twins already use.** Count how twins render the construct before
   editing: if twenty twins have the sentence as its own bullet and four carry a stray marker, the bullet
   is the target form. Inventing a third rendering (indented continuation, merged sentence) costs a twin
   pass on every locale.
2. **Bump the English `updated`.** `check-concept-updated-bump.py --changed` reads any body edit as a
   narrative change, including edits that move no words. Comply, and say in the commit message that the
   text is byte-identical either side so the timestamp is not read as a content change.
3. **Apply the same structural edit to every twin, then verify per twin, not per batch.** Assert before
   writing that `##` count and wikilink multiset are unchanged (a marker merge moves no text).
4. **Decide each twin's `source_updated` by recomputation.** See below. Never blanket-set it.
5. **Run the gate across all locales and read the failures as page-level facts**, then the full suite.
6. **Patch the staged copies too** when new-locale pages are still in a staging tree: a later `install`
   copies staging over `content/` and silently reverts the fix (`fanout-staging-queues`).

## Currency is earned, not stamped

`check_pair` raises content differences (link target multiset, per-section paragraph vector, heading count)
to **errors** for a twin whose `source_updated` reaches English's `updated`, and leaves them **warnings** for
a twin that trails. Structural invariants (facets, `translation_of`, notice line, `reviewed_by`, bidi) are
always errors.

So a blanket "set every twin to the new stamp" asserts parity for pages that may not have it: twins
translated from an older revision then fail on gaps that predate the repair, and the failures read as damage
the repair caused. Expect a lopsided split — on a page English revised earlier, a handful match and most do
not.

```python
import sys; sys.path.insert(0, '/repo/tooling/scripts')   # gate imports a sibling module
import importlib.util
spec = importlib.util.spec_from_file_location('g', '/repo/tooling/scripts/check-translation-parity.py')
gate = importlib.util.module_from_spec(spec); spec.loader.exec_module(gate)
from collections import Counter

en = gate.split_frontmatter(en_text)[1]
en_tg, en_par = Counter(gate.link_targets(en)), gate.paragraph_counts(en)
for twin in twins:
    b = gate.split_frontmatter(twin.read_text())[1]
    if Counter(gate.link_targets(b)) == en_tg and gate.paragraph_counts(b) == en_par:
        set_stamp(twin, en_updated)     # earned
    # else: leave stale — the staleness gate counting it is correct
```

Import the gate's own helpers; hand-written copies drift from what the gate measures. A twin that fails the
check is a translation of an older revision: it belongs to the stale backlog (`corpus-translation-sweep`,
`locale-delta-porting`), not to this repair.

### A stamp can be wrong in the other direction too

`source_updated` *ahead* of English's `updated` is not a stale twin; it is a bogus stamp, usually a wave that
wrote its own run clock. Parity passes before and after the edit, and the staleness gate lists the page on
every run, which reads like a body problem and is not. Compare the two timestamps first: a twin recording a
later time than its source needs a body check against English and a repointed stamp, which is a text-neutral
repair a script can land across a whole locale.

The packet stamp is the same asymmetry. A wave cut before an English change hands children the old
`english_updated`; a child that ports the post-packet block and stamps the packet value leaves a correct page
reading stale, and one that stamps the live value without porting the whole delta hides a real gap behind a
green adjudication. Copy the stamp from the live English file, and only after the parity run is 0/0.

## Pitfalls

- **Never revert the English fix to quiet the gate.** The red is about the twins. Reverting restores the
  defect on the page every translator reads and leaves the corpus worse for a green number.
- **A twin that passes because it is stale is not verified; a twin that fails because you stamped it is a
  self-inflicted failure.** Both directions of the same rule: stamps move only after a content check.
- **Twin block structure can differ per locale, so a corpus-wide marker merge needs a gate run.** Merging in
  English and merging every twin file leaves per-section vectors aligned in English and misaligned wherever
  a twin's marker sat in a different section. The parity failures name those pages exactly — fix them, do not
  re-derive the sweep.
- **The same marker defect hides across the whole corpus, not just the page in front of you.** A line holding
  only `- ` with the sentence on the next line renders an empty bullet. One scan finds the class:
  ```python
  hits = [(p, n) for p in Path('content').rglob('*.md')
          for n, l in enumerate(p.read_text().split('\n'), 1) if l.strip() == '-']
  ```
  Sweep it only if the same merge produces no vector divergence; if twins hold the marker in different
  sections, confine the fix to pages whose vectors agree and leave the rest to a section-by-section pass.
- **Report the mixed result, not a rounded one.** "Five twins re-earned currency on links and paragraph
  vectors; thirty-one are missing a paragraph English gained later, so their stamps stay put" is complete.
  "All twins updated" when most were merely restamped is the failure this skill exists to prevent.
