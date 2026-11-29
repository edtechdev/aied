---
name: multi-product-resource-page
description: "Use when one resource page must cover several sibling tools."
version: 1.0.0
author: hermes-agent
license: MIT
category: research
metadata:
  <AGENT_KEY>:
    tags: [wiki, resources, titles, locales, parity]
    related_skills: [wiki-resource-pages, resource-page-identity, resource-page-refresh, locale-delta-porting]
---

# One page, several sibling tools

Use when a publisher ships two or more tools that belong together: a library plus the app that consumes
it, a tutor plus its teaching-assistant twin, one author's gallery of course tools. The question this
skill answers is whether to split into separate pages and what to call the combined one. Creating the
page is `wiki-resource-pages`; editing an existing one is `resource-page-refresh`; naming rules for a
single-product page are `resource-page-identity`.

## Decide: one page or two

One page when the products share an author, a purpose and a reader — a prompt library and the studio
that renders its output, two apps from the same not-for-profit, a gallery of one designer's course
tools. Two pages when they are separate products with separate adopters and separate caveats; then each
gets its own slug and the two list each other in `connected_resources`.

A gallery or an index page is one resource, not one per item: a page that documents twenty linked tools
covers the teaching subset in prose and gives the reader the index URL, rather than becoming twenty
pages.

## Title a combined page as a compound of product names

- **`Title One and Title Two`, product names verbatim, no parenthetical, no person's name.** The corpus
  precedent is `AI Tutor Pro and AI Teaching Assistant Pro`. Order by prominence or by the anchor of the
  existing page, not alphabetically.
- **A compound title is a locale-wide sweep, and every locale needs its own conjunction.** Product names
  stay in Latin script; the joining word is translated: `et`, `und`, `と`, `및`, `和`, `و`, `ו`, `और`,
  `și`, `ta`, `ve`, `và`, `і`, `i`, `и`, `og`, `och`, `en`, `e`, `y`, `ja`, `dan`, `na`, `a`, `a`, `a`,
  `και`, `এবং`, `અને`-style equivalents. Chinese takes no space around the conjunction. Grep the corpus
  for an existing compound-title page and copy its per-locale pattern rather than inventing one.
- **Do not invent a family name** for someone else's work (`X Toolkit`) when the products have their own
  names; a name the publisher never used is a claim about their catalogue.
- **The site's own `<h1>` is not always usable as a card label.** A gallery called "AI work, selected"
  says nothing in a sixty-item sidebar; a descriptive title naming the institution and the subject is the
  defensible deviation, and it should be flagged to the user rather than slipped in.

## Wire it once, at the level of the combined page

- `author:` keeps the person; the title drops the name.
- `summary:` must describe every product on the page, not only the first — it renders on the index card
  and in the meta description.
- `resource_type:` lists every type present (`[application, prompt or gem library]`), because a reader
  filtering the index for one of them should find the page.
- `access:` and `license:` describe the page's claims honestly when the products differ: `MIT (the
  library; the studio states none)` beats a single value that is true of one and false of the other, and
  when nothing states a license, omit the field.
- Caveats are per product inside one list: name which tool a limit belongs to instead of letting a
  license or adoption note read as covering both.

## Pitfalls

- **A retitle without a body port leaves the card advertising what the page does not say.** The
  translated twins keep their old body while the compound title arrives, so the page promises the second
  product and never mentions it. Either port the body in the same pass or say plainly in the reply that
  the twins describe only the first product.
- **Adding a facet value to the English page fails every twin's parity check.** `resource_type` and
  `access` are compared verbatim; sync them across all twins in the same pass as the English edit, before
  the push, or the deploy stops on gate 31 while the prose look fine.
- **A gallery page invites padding.** Twenty tools do not get twenty paragraphs: the leading four or five
  get a paragraph each, the rest one sentence listing them, and the personal or non-educational items get
  one sentence saying they are out of scope.
