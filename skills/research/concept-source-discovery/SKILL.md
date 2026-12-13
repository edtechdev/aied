---
name: concept-source-discovery
description: "Use when hunting new sources to ingest for a concept page."
category: research
version: 1.0.0
author: hermes-agent
license: MIT
metadata:
  <AGENT_KEY>:
    tags: [openalex, discovery, corpus, dedupe, open-access]
    related_skills: [scholarly-discovery-recall, incoming-batch-dedupe, open-access-verification]
---

# Finding sources to ingest for a concept that already has a page

`scholarly-discovery-recall` fixes a scheduled scan's recall. This is the one-off request: "find more
research on X to ingest", usually with "including adjacent work outside education". The deliverable is a
short verified list the curator can approve, not a candidate dump — the corpus is already thousands of
pages deep on the obvious literature.

## Diagnose the gap before searching

1. Count what the corpus already holds on the concept's own vocabulary: `grep -h "^title:"
   content/en/articles/*.md | grep -iE "<term1>|<term2>|<term3>"`. Then count the adjacent vocabulary
   separately (e.g. `automation bias`, `deskilling`).
2. If the concept's own term already has dozens of titles, the gap is not "more of the same" — it is the
   neighbouring discipline that supplies the mechanism. Say so before proposing anything, and aim the
   search there. For over-reliance that meant human–AI decision science and clinical deskilling, not
   further student-dependency surveys.
3. Name the page each candidate would change. A candidate with no home is not a candidate.

## Sweep

- OpenAlex `works?search=<one term>&filter=from_publication_date:<year>-01-01`, one term per request,
  unioned. Never an OR-list and never a discipline filter: education-technology work is filed under
  information systems, computer science applications and linguistics as often as under education.
- Two sorts per term — `cited_by_count:desc` for the canonical set, `publication_date:desc` for what is
  new — because sorting by one hides the other.
- Keep the raw JSON and re-triage offline; a scoring script over the saved file costs nothing to re-run
  while the API does not.
- Cursor paging and rapid multi-term bursts both hit 429/401 on OpenAlex. Prefer `page=1..2` with
  `per-page=100`, a 1-2s pause, and a single wave at a time; if you get 429, stop, keep what you have, and
  come back — do not retry in a loop.

## Triage before you show anyone

- Require the reliance/dependence term in the **title**, or at least three hits in the abstract. A paper
  that merely mentions AI scores high on a naive AI-plus-topic score and buries the real finds.
- Drop aggregator-only venues by name (Zenodo, OSF, SSRN, Research Square, Preprints.org, medRxiv,
  bioRxiv) unless the specific item is what was asked for.
- Split the survivors by domain (education / clinical / hci-decision / other) and read the top of each.
  Recent-only sorts are dominated by low-quality open-access journals; the good 2026 work shows up in the
  venue-restricted pass, not the date-sorted one.

## Verify every item before listing it

- **Dedupe against the corpus by DOI and by normalized title.** Only ~60% of article pages carry `doi:`,
  so DOI alone lets duplicates through; normalize [(\W+) -> space] and compare. A few thousand records
  collapse to roughly a dozen real candidates once this runs.
- Resolve each DOI at `api.crossref.org/works/<doi>` for year, venue and license. A DOI that 404s there is
  not ingestible, whatever OpenAlex says.
- Check OA at `api.unpaywall.org/v2/<doi>?email=...`. `is_oa: true` with `url_for_pdf: null` is common
  (Elsevier, some JMIR, Lancet): say "OA, no direct PDF" rather than "paywalled", and ask for the PDF only
  after trying the landing page.

## Report

Group by what the candidate adds, not by citation count: direct education, adjacent mechanism, outside
education. One line per item: title in bold, venue, year, citation count labeled as OpenAlex, DOI on its
own line, and the page it would change. Close with what was rejected and why (unindexed journals,
non-resolving DOIs, future-dated), the split between "I can fetch" and "I need the PDF from you", and one
question: ingest now, or wait for the rest so the batch passes the gates once.
