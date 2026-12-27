# FAQ screen during batch ingestion

The concept screen does not cover FAQs. `enumerate_concept_candidates.py` and
`check-concept-screen.py` return concept pairs only; a green concept screen says nothing about
whether the batch should revise an existing FAQ. Run the separate FAQ pass after each wave
installs its articles and before the commit.

## Candidate ranking

```bash
python3 <AGENT>/research/paper-batch-ingestion/scripts/rank_faq_candidates.py \
  --repo <WIKI> --since YYYY-MM-DD --top 4
# or --slugs-file <wave_slugs.txt>
```

The script reads each article's title, synthesis, and Key Findings against the full FAQ text and
excludes articles already linked from that FAQ. It is a lexical candidate ranker, not a verdict:
read the top matches for every FAQ and open the full FAQ and candidate article before deciding.
A batch with no FAQ edits is valid; an unread candidate list is not a completed FAQ screen.

## When a FAQ edit qualifies

- **When asked whether a batch suggests new pages, recommend before creating.** Grep the existing
  FAQ and concept pages for the proposed question first. A new FAQ earns a recommendation only
  when no existing FAQ answers that question directly and the batch has empirical evidence behind
  it; a single conceptual or framework paper is not enough. A new concept page needs a recurring
  cross-source construct, not one author's framework: route single-author frameworks into existing
  `ethics` and `theories-and-frameworks` pages, and say plainly when the right move is a weave
  rather than a new node. Do not create the suggested pages until the user asks.
- **A paper that introduces a DESIGN AXIS the FAQ never mentions qualifies.** Grep the FAQ for
  that axis's own vocabulary (`pacing`, `deadline`, `schedule`, `notification` -> 0 hits) before
  claiming coverage.
- **An unvalidated design proposal does not qualify for a FAQ built on measured results.**
- **Same subject is not same claim:** a study of post-training a tutor's reward signals does not
  change a FAQ about whether to design a tutor that withholds answers. Check the object of the
  study.
- **Put the limits in the FAQ prose.** Cross-course comparisons, uncontrolled cohorts and the
  privacy question raised by nudging study timing belong in the answer, not only on the article
  page.
- **For any FAQ edit, load `kb-faq-page-editorial` and follow its revision procedure before
  editing.** Keep the evidence threshold above.
- **Allow a compact comparison table.** A compact table works for a genuine comparison such as
  "What you see / What to do / What to avoid"; prefer prose or bullets when the table would
  contain paragraphs. Preserve a useful existing table. For agent-written prose, otherwise keep
  zero external URLs, wikilinks only, `updated` bumped, and `ai_assist` appended INSIDE the list.
  A user-supplied replacement draft may keep its tables and authoritative primary-source links; do
  not strip them unless the user asks.
- **Revise an existing FAQ when it already owns the question.** Bump its `updated`, append
  `ai_assist` inside the list, and say that its locale twins are stale. Do not create a near-duplicate
  FAQ just because the new study has a new label.

## Auditing a FAQ backfill when the user asks whether weaving was missed

When the user asks whether recent ingests were checked for FAQ weaves, run a corpus audit rather than
answering from memory. Build the article set by `created` date for the window the user names, then run
`rank_faq_candidates.py --slugs-file <recent_slugs.txt> --top 4` (or `--since YYYY-MM-DD`) and read the
top matches for every FAQ. Open the candidate article and full FAQ before editing. Revise an existing
FAQ only when the new evidence changes, tightens, or materially strengthens a recommendation; no FAQ
edits is a valid outcome when the candidates are already stated. Update `updated`, append `ai_assist`
inside the list, and flag translated twins stale. A single named example is a lead to check, not proof
that the whole FAQ screen was skipped: search the FAQ for the article slug before claiming it was
missing.
