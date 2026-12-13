---
name: inline-link-change-closeout
description: "Use when retargeting an inline link in gated content."
category: research
---

# Closing out an inline-link change

Changing a link target in this corpus is never a one-line edit. The link is also a declared
concept (screen records), a sentence the prose gate re-reads as new, and a `connected_articles`
entry that the integration gate now verifies. This skill is the closeout for that class of edit:
retargeting, unwrapping, or adding a link in `content/en/**`.

Companions, not duplicates: `concept-link-targeting` decides WHICH page a phrase belongs to;
`corpus-text-sweep-safety` covers sweeps that are not link edits; `concept-screen-record-authoring`
and `gate-record-formatting` explain record wording in depth. Use this one for the order of
operations and the failures that recur.

## 1. Decide retarget or unlink before touching anything

The display text is the author's claim about the phrase; the target can be stale. Sweep for stale
targets whenever a concept page is new: list pages whose `created:` falls in the window, read their
`title:`, then scan every `[[target|display]]` for a display that equals or contains a new title.

Then classify by the frame, not the words:

- **Construct sense** — the sentence is about the field, the course, the practice. Retarget.
- **Set-arithmetic sense** — the word is counting something ("sample composition", "group
  composition", "data composition", "part-of-speech composition"). This is not a retarget; unwrap
  the markup and leave plain text. Generic words get linked everywhere once, and moving them to a
  nearer page repeats the error with a fresher target.
- **Deliberate exemption** — a display that fits a third page better ("multimodal composition"
  staying on the multimodal page because the composition page says nothing multimodal). Keep it and
  say so in the reply; residual scan hits are expected.

## 2. Protect slugs from prose sweeps

A US-English (or any) respelling pass over markdown will rewrite slugs inside links: `judgement` →
`judgment` turns `[[thai-ai-disciplinary-judgement-management-2027|...]]` into a link to nothing.
Run link edits and spelling edits as separate passes, and in a spelling pass skip `[[...]]`
regions or re-verify every slug afterwards against the file list. A broken slug is invisible to the
prose gate and fails only at the integration gate, as a bare list entry with no narrative.

## 3. Screen records: edit in place, never append a second entry

After the links change, `check-concept-screen.py` re-derives each article's candidates from inline
links PLUS every facet field (foundations/pedagogy/technology/assessment/methods/institutions/
ethics/discipline/level). Adding a new record for an article that already has one does not satisfy
the gate: the duplicate is ignored and the original still fails. Update the existing block instead.

When rebuilding a block, include every candidate in `integrated:` or `no_change:`, and note:

- An `integrated` claim is verified against the page body — the narrative must contain `[[slug`,
  not just a parenthetical citation.
- Records with no `reason:` line fail once the article is in scope; add one.
- `integrated` entries need a gap clause: `<page> ('<keyword>' N): was missing <what the page
  lacked>`. A generic "covered" phrase is rejected.
- Dismissed discipline/level pages need a count: `<page> ('<label>' N): no change - ...`, with N the
  real occurrence count in that page.
- The failure message lists ALL candidates, not the missing ones; compute the set difference
  yourself or you will chase concepts that are already recorded.

## 4. Expect the prose gate to re-read edited sentences

`check-concept-prose.py` compares sentences against the previous revision. Change a link inside a
long existing sentence and the whole sentence counts as ADDED, so a 60-word sentence that shipped
long ago now fails the 55-word rule. Split it — do not fight the gate — and keep the split natural
(the clause after the link is usually the seam). Re-run until clean; warnings about very large
added paragraphs are expected when a block really was rewritten.

## 5. Bump and re-verify

- Any concept page whose narrative changed needs `updated:` set to the current full timestamp;
  `check-concept-updated-bump.py` compares narrative text, so a link-only edit still counts.
- Run `check-concept-integration.py --changed`. A retarget can expose a pre-existing defect: an
  article listed in `connected_articles` that the narrative never mentions now has a concept
  candidate it did not have before, and the gate calls it "listed only". Either weave one sentence
  that earns the entry or drop the entry — dropping is right when the article's home is elsewhere.
- Finish with the full suite on the staged diff, then report retargets, unwraps and exemptions as
  separate counts; they are different edits and the user reads them differently.

## Pitfalls

- **Bulk `re.sub` on `[[oldslug|`** moves every occurrence including the narrow sense. Work from a
  reviewed list of (file, display, action).
- **Appending screen records** looks like compliance and changes nothing; the gate reads the first
  record for a slug.
- **Trusting a green prose run before the link edit** — it only reaches sentences it sees as
  changed, so long sentences fail late.
- **Leaving extraction `.txt` copies** of sources inside the repo tree fails the pdf-store gate;
  stage them outside the repo or remove the directory after copying PDFs into `pdf-sources/`.
