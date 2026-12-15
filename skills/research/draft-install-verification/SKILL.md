---
name: draft-install-verification
description: "Use when a supplied markdown draft becomes a repo page."
version: 1.0.0
author: AI agent
license: MIT
category: research
metadata:
  <AGENT_KEY>:
    tags: [markdown, verification, links, counts, newsletters, drafts]
    related_skills: [newsletter-issue-drafting, wiki-inline-links, yaml-record-maintenance]
---

# Verifying a supplied draft before it becomes a page

The user hands over a finished draft (an FAQ, a newsletter issue, an article) and expects it installed,
not rewritten. The draft arrives looking complete, and the defects that reach the live site are the ones
nobody checks: a link whose slug ends in the wrong year, a total copied from the draft's own earlier
version, a dateline that disagrees with every sibling page. Verify those mechanically before installing,
then edit for prose.

## Procedure

1. **Read a sibling page first and copy its contract.** Same collection, nearest date or nearest kind:
   frontmatter keys and order, quoted timestamps, `status`, `type`. The issue time-of-day is part of
   that contract, not a detail: if every published issue is stamped `T01:00:00-05:00`, a handoff that
   proposes 8 a.m. is wrong and the sibling wins. Report the divergence rather than silently following
   either.
2. **Resolve every internal URL against the content tree before touching prose.** GitHub Pages routes
   map to collections by segment (`/articles/`, `/concepts/`, `/faqs/`, `/resources/`, `/news/` →
   `content/en/newsletters/`), and a wrong slug is invisible to the eye. Run a short one-off Python
   probe over the markdown file to resolve every internal URL against the content collections and
   print missing targets plus the anchor inventory (no checker is bundled). Route-level
   links (`/search/`, `/ai/`, `/journal/`, `/news/rss.xml`) are generated and are expected to have no
   file.
3. **Check anchors against headings, not against hope.** A fragment like `#if-you-are-an-instructor-or-teacher`
   must match an `id` produced from a heading; confirm the heading text exists in the source page, and after
   the build confirm the anchor resolves in the rendered HTML.
4. **Verify the draft's numbers against the pages they describe.** Pull each featured study's summary and
   compare: sample size, direction, the qualifier that makes the claim true (relative vs absolute gain,
   practice vs exam). Fix the sentence, not the study, and never round up a figure the page states
   precisely.
5. **Recount totals from timestamps after any corpus change.** When the draft's counts were computed
   before a page was merged, deleted or added, do not subtract one by hand: re-derive the window count
   and the running total from `created` frontmatter with the same date and collection filters the site
   uses, then update both numbers and change the tense ("As of Friday evening, we had" → "As of this
   update, we have"). A merge that retires a duplicate changes the weekly entry count and the total in
   the same paragraph.
6. **Install with the intended status and prove the draft is not public.** `status: draft` must keep the
   page out of the route, archive, feed and sitemap; build and assert the absence (`ls dist/news/<date>`
   empty, no date in `dist/news/index.html` or `rss.xml`) instead of assuming the filter works.
7. **Preview outside the content tree.** Render with the collection's own preview script into a scratch
   or `draft_work/` directory and report that path. Do not swap a standing preview the user may be
   watching, and do not leave the render inside `content/` where it becomes a second page.

## Adding inline links to a supplied draft

- Link the concept terms the prose actually uses, one per target per section, and check each in its
  sentence; the draft's author linked the studies, not the constructs.
- **Never insert a wikilink or a Markdown link inside another link's label.** A contents list or role
  chooser is `[label](#anchor)`, and an automated first-occurrence pass will produce
  `[label with [[concept]]](#anchor)`. Bracket counts stay balanced and the build succeeds, so this
  ships as literal markup. Detect with
  `re.search(r'\[[^\]\n]*\[\[|\[\[[^\]\n]*\]\][^\]\n]*\]\(', text)` and revert with a plain
  `str.replace` of the exact inserted token.
- Count the link styles in the rendered preview (headings linked, article links, concept links) so a
  regression in one class is visible.

## Pitfalls

- **A supplied draft is not automatically right about its own counts.** The first version of an issue is
  written before the last merge; recompute totals at install time.
- **The handoff's proposed date can contradict the site's convention.** Check the sibling issues, not
  just the instruction document; the date controls archive ordering and the journal.
- **A draft page can pass every content gate and still leak into the build.** Verify the route, archive,
  feed and sitemap in the built output; a filter bug is silent.
- **Do not rewrite the author's voice while fixing links.** Edit sentences that are factually wrong or
  ambiguous; leave the register, the first-person asides and the section order alone.

## Support

- No internal-URL checker is bundled; the one-off probe described in step 2 resolves a markdown file's internal URLs against the content collections and prints missing targets plus the anchors it used.
