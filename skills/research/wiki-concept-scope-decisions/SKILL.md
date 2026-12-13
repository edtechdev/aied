---
name: wiki-concept-scope-decisions
description: "Use when deciding concept page split or context scope."
category: research
version: 1.0.0
author: hermes-agent
license: MIT
metadata:
  <AGENT_KEY>:
    tags: [wiki, concepts, taxonomy, split, audience]
    related_skills: [concept-page-split-audit, concept-page-splitting, discipline-evidence-audit]
---

# Concept page scope decisions

Use when the user asks whether a concept page is too large, whether a sub-theme deserves its own page,
or whether a page should split by audience. The decision is about the evidence boundary, not the page's
word count. A long umbrella can be healthy; a small page can still be hiding a missing context.

## Compute the four numbers first

For each candidate page, compute:

1. Body word count, excluding frontmatter and headings.
2. Length of the `connected_articles:` frontmatter list. The list is frontmatter, not a body
   `## Connected Articles` section; a heading search returns zero on current pages.
3. Number of articles whose typed facets name the page (`foundations`, `pedagogy`, `technology`,
   `assessment`, `methods`, `institutions`, `ethics`, plus slugified `discipline` / `level`).
4. Overlap between its connected-article set and the nearest sibling page's set.

Compare the page with the current corpus median rather than a remembered threshold. A page at roughly
2× the median is worth inspecting; 4–6× is a candidate, not an automatic split. A page below the median
cannot be split for size — it is more likely under-covered.

## Test the seam, not the title

### Audience seam

Count the connected articles that are genuinely specific to each audience. If most are neither
student-specific nor instructor-specific, the page is a construct, not two audience pages. An audience
split then duplicates the host's dimensions, development, and measurement sections and leaves most
studies unpartitioned. Check whether the instructor audience already has a competency or role page
before proposing another; low overlap means it is a sibling, not a missing half.

A large title cluster is not enough. Twenty student-titled articles can be the population the construct
serves, not a new construct. Require a distinct definition, vocabulary, and research lineage, not just
a different sample.

### Context seam

A cross-region context can deserve its own page even when the host is about a related geography. Test
whether the candidate appears across multiple regions and has roughly eight or more dedicated studies.
When the host is below the median, call the result a new context page and add a pointer from the host;
do not call it a split. The distinction matters because the host should not shrink and the new page
should cross-link equity, access, and discipline pages.

### Construct seam

Read the section distribution, not only total words. Fourteen moderate sections may be a coherent
umbrella; one 6,000-word section may be a construct buried inside a host. A section earns a page when
its boundary matches a distinct definition, vocabulary, and research lineage with enough dedicated
articles to stand alone. If the section restates the host's argument, trim the prose instead.

### Sibling overlap

Intersect the connected lists. Low overlap means the pages are complementary; high overlap means one
page must give way. Name which page owns the shared studies and why its framing fits them.

## Recommendation shape

For each candidate, give the four numbers and one verdict:

- **Split** — the seam is a construct or context with its own cluster; the host shrinks to a pointer.
- **New context page** — the host is not oversized; coverage is missing outside it.
- **Keep whole** — the page is a long umbrella, or the proposed audience boundary does not partition
  the evidence. Say which sibling already covers the apparent gap.

Do not propose a page merely because a section is long. Do not reject a page merely because the host is
large; the host being large is what makes extraction plausible, not sufficient.

## Pitfalls

- **A body Connected heading is a stale assumption.** Current concept pages keep the list in
  `connected_articles:` frontmatter. Searching for `## Connected Articles` reports every page as zero.
- **Audience labels are not constructs.** A page can serve students without becoming "student X"; the
  construct's dimensions and measurement remain shared.
- **A small host is not a split candidate.** Below-median words and connected articles point to a missing
  context page or an alias-routing problem, not sprawl.
- **Do not treat the registry as the page body.** Registry membership decides which pages exist; word
  counts and connected lists come from the page files. Audit both.
- **A new page needs an alias and a reciprocal link.** A page reachable only from the sidebar is half-wired;
  execution belongs in `concept-page-splitting`.
