---
name: gate-exemption-semantics
description: "Use when a gate's green run may be exempting your records."
version: 1.0.0
author: hermes-agent
license: MIT
category: research
metadata:
  <AGENT_KEY>:
    tags: [gates, verification, metadata, localization]
    related_skills: [parity-mechanical-repair, locale-wave-verification, corpus-edit-integrity]
---

# Gates that exempt records by a claim field

Use before trusting any green gate run, and especially before changing the metadata a gate reads.
A checker that compares content usually does so only for records that *claim* to be current, and
reports the rest as warnings. The pass you just read then says "these records are exempt", not
"these records are correct" — a distinction that costs whole campaigns when it is missed.

## Read the predicate before acting on the result

Open the checker and find where it chooses `errors` vs `warnings`. In this corpus the parity gate
uses:

```python
current = (en_updated and twin_source and twin_source >= en_updated) and body_changed
errors if current else warnings   # H2 count, link multiset, paragraph vector
```

Any difference is only an error once the twin's `source_updated` reaches the English `updated`.
Consequences to hold onto:

- **Never infer "content matches" from a green run on an unstamped record.** Stamping is the switch
  that turns the comparison on; the green run happened while the switch was off.
- **The pass is silent, not reassuring.** A twin can carry a pre-split body, an extra section and
  twenty dead links for months because its stamp never moved.
- **Stamp last, and only after a green run you took *after* the body changed.** A wrong stamp is worse
  than a stale one: it silences the check that would have caught the defect.

## Stage the stamp instead of doing it in bulk

When N records look green and you want to stamp them:

1. Stamp a sample (20–30) and re-run the same gate scope. The new FAILs are the real backlog; they
   were always there.
2. Estimate before committing to the full sweep: `fail_rate = sample_fails / sample_size`.
3. Stamp the rest only after the sample's failures are fixed — or fix them in the same wave, with the
   stamp applied *after* the fix.

Bulk-stamping 155 pages off an exempt run in one pass converted a clean report into 94 failures, all
of them pre-existing and none of them new. The stamp did not cause them; it revealed them, and it
left a tree no reviewer could distinguish from damage.

## The same shape elsewhere

This pattern recurs whenever a checker keys on a claim rather than a fact: `asserted human review` in
AI-disclosure checks, `last_verified` in link health, `source_updated` in translation parity. Before
running one of them, ask what field decides whether it grades you — and set that field last.

## Verify a delegated wave yourself

A subagent's "0 failing, 0 warning(s)" is a claim about a mirror it built, not about the tree you
will commit. Re-run the gate in the live tree after applying any batch, compare the count to the
pre-wave baseline, and only then believe the wave. Two waves reported clean while the applied tree
carried 21 heading welds and 94 failures.
