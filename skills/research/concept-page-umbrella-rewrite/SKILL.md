---
name: concept-page-umbrella-rewrite
description: "Use when a page must become an umbrella plus detail page."
category: research
version: 1.0.0
author: hermes-agent
license: MIT
metadata:
  <AGENT_KEY>:
    tags: [wiki, concept-pages, editorial, gates, translation]
    related_skills: [concept-page-split-audit, concept-page-splitting, concept-page-practitioner-pass, wiki-concept-page-closeout]
---

# Turning an oversized concept page into an umbrella

A page that has swallowed the whole field reads as a literature review under a definition. The fix is
not compression — it is an umbrella page that owns the definition, the dimensions, the measurement
question and the consequences, plus a detail page that owns the evidence about practice.

`concept-page-splitting` is the sibling skill for the mechanics (registry, aliases, retargeting, the
mechanical gate findings). Use this one when the question is *shape*: is this page an umbrella or a
review, and what belongs where.

## When to Use

- A concept page is several times the corpus median and the user asks whether it should be an umbrella.
- A page has grown by accretion from repeated weaves and no longer reads as one argument.
- A practitioner-facing page covers research exhaustively but says little about what to do.

## Diagnose with counts, never with "it feels long"

Per page, report: body words, connected articles, distinct body link targets, and **words per section**.
The section table is the decision: when one section is over a third of the page and its subject has
specialist pages already, that section is the detail page. Reference numbers from the corpus: median
concept page ~2,300 words; a healthy umbrella for a large construct lands ~3,500-5,500; anything above
~8,000 with one 4,000-word section is a review.

Say what stays and why: definition, dimensions, measurement, consequences and critique stay; the
evidence about how the thing is built, taught, funded and adopted moves.

## Procedure

1. **Move paragraphs, do not retype them.** Extract each block by line number with an
   expected-prefix assertion, reassemble the new page from an ordered list under new headings, then write
   only the framing. Retyping loses coefficients and citations and cannot be diffed against the original.
2. **Give the host a summary that earns the pointer.** Three or four paragraphs: the headline effect
   sizes, what the progression evidence does and does not show, the two findings that bound what
   instruction can claim, then the link. A pointer that still argues leaves the page as long as before.
3. **Add the sections the page was missing before it can be an umbrella.** For a big construct these are
   usually: what it buys and what it costs (benefits, consequences of not having it, the strongest and
   least causal associations), the criticisms (structural, named as such), and a "where the detail lives"
   map of the specialist pages with one clause each.
4. **State the division of labor between the umbrella and its specialist pages.** A section that says
   "that strand has its own page" and then argues the strand duplicates it; replace it with one sentence
   of boundary and no second argument.
5. **Rewrite the practice section for beliefs, not only behavior.** Role-by-role bullets carry the
   practice; one further paragraph names the beliefs that block it, each with the evidence against it.
6. **Sync connected lists from the body.** Compare the new page's body links with its
   `connected_articles`/`connected_concepts` lists and reconcile by hand (no sync helper is bundled);
   a long page grown by accretion is missing many, and no gate reports them until you check.
7. **Register the new page, regenerate, run the full suite.** Registry block plus its group in
   `sections:`, `gen-concept-artifacts.py`, `check_concepts.py`. Then the whole gate suite: a new concept
   changes the sidebar, the facet vocabulary and the generated views.
8. **Report the translation debt explicitly.** Every locale carrying the host is now stale, and the new
   page has no twins at all. Give both numbers; do not leave it implied.

## Retiring unsourced figures

A number repeated on a concept page is not evidence that a source supports it. When a figure looks
load-bearing ("teachers overestimate their skills by 40 percent"), grep the cited article for it. If the
article does not contain it, the claim is false attribution and must leave **every** occurrence in one
pass — questions list, dimension paragraphs, design guidelines, implications, misconceptions — or the
page contradicts its own measurement section. Replace it with the figure the source does state, with the
study design attached.

## Pitfalls

- **A new page makes every moved sentence "added prose".** The prose gate has no memory of the host, so
  sentences that passed there at 70 words fail the 55-word cap here. Split them at a clause boundary;
  never drop a coefficient to fit.
- **Practice bullets duplicate the body they summarise.** A bullet restating a moved paragraph reports as
  an 80-100% duplicate sentence. Paraphrase the decision and leave the number in the body.
- **"This page …" fails the self-reference gate.** Write the division of labor as a fact about the
  topics, not about the documents.
- **Bump `source_updated` with `updated`.** Twins are judged current against `source_updated`; moving only
  `updated` leaves every translation reading as current while it carries the old prose.
- **Registry aliases collide.** A phrase the host already claims makes `check_concepts.py` fail with
  "alias claimed by both"; give the new page narrower phrases.
- **Do not split for length alone.** If the section's sub-clusters already live on specialist pages and
  the page merely summarises them, the fix is trimming, not a new page.

## Related

- `concept-page-split-audit` — the four numbers and the split-or-enrich decision.
- `concept-page-splitting` — registry, aliases, retargeting and the mechanical gates.
- `concept-page-practitioner-pass` — making the practice section act on a decision.
- `corpus-claim-verification` — checking a figure against the source before repeating it.
