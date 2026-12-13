---
name: newsletter-draft-revision
description: "Use when revising an existing newsletter draft issue."
version: 1.0.0
author: AI agent
license: MIT
category: research
metadata:
  <AGENT_KEY>:
    tags: [newsletter, editing, curation, links, markdown]
    related_skills: [newsletter-issue-drafting, newsletter-highlight-selection, newsletter-editorial-quality, markdown-authoring]
---

# Revising a newsletter draft

Drafting and revising are different jobs. Drafting decides the window and the threads; revision takes an
existing issue and reshapes it on request: a section added here, an item removed there, the order changed,
links swept. Each revision request is usually one paragraph from the maintainer and touches several parts
of the file at once, so the risk is structural damage (a dropped section, a glued heading) rather than bad
prose.

Read the drafting, highlight-selection and editorial-quality skills first: they carry the section order,
the three-items-per-audience rule, the `See related` convention and the humanizer tells. This skill covers
what they do not: surgical edits to a finished draft, and the checks that catch what a script breaks.

## Work the draft, never the published issue

- The live issue is `content/en/newsletters/<date>.md` with `status: draft` until the maintainer publishes.
  Revision never flips status, commits, pushes, or replaces the standing preview.
- Render with `skills/research/newsletter-issue-drafting/scripts/render-newsletter-preview.py` into a scratch
  directory, then copy the render into the preview service directory under an issue-specific filename
  (`AIEd-Weekly-08-preview.html`). Leave `index.html` alone; the maintainer may be watching it.
- Give the IP-form URL when reporting, and re-copy the file after every edit round so the link stays current.

## Removing articles by publication age

When the maintainer says to drop anything older than a year:

1. Extract every `/articles/<slug>/` link from the issue, deduplicated.
2. Read `published:` from each page. Do not use `created:`; that is the ingest date, and a week's ingest
   routinely carries studies two or three years old.
3. Remove the ones whose full date predates the cutoff.
4. Keep items whose `published:` is only a year (`published: "2025"`) and say why in the report: a year
   cannot establish that the study is more than a year old, and guessing a month deletes a current pick.
5. Backfill every emptied audience section from the current ingest window so each still has three items,
   with `See related` targets distinct inside that section. Weaker same-topic substitutes are worse than a
   change of subject.

Filter the whole issue, including the tail list; the tail is where the oldest material usually hides.

## Ordering by impact

Within every audience section and the highlights block, order by potential effect on what a practitioner
does or believes, not by ingest date. A measured failure mode outranks a framework; a framework that
reframes a decision outranks a tool detail. State the order you used in the report so the maintainer can
challenge one placement instead of re-reading the whole issue.

## Adding a media section

Audio and video are news, not site notes. When new episodes and explainer videos ship:

- Insert `## New audio and video` after `## New concepts` and add its contents entry in the same edit.
- Two short intro paragraphs: what the pair is (a two-voice episode plus a single-narrator explainer),
  where both were generated, and one sentence per pair naming the question it follows. Link the audio
  index, the podcast feed and the explainer playlist.
- Table columns: `Podcast episode | Video explainer | Concepts and FAQs`. Episode cell links the
  `/audio/<slug>/` page with its number and title; video cell links the YouTube watch URL; third cell
  lists concept links comma-separated, then `; ` and the FAQ links.
- Pull the pairing from the data, not from memory: `episode`, `concepts`, `faqs` in the audio page's
  frontmatter, and the matching `youtubeId` in `src/data/videos.ts`.
- Delete the same material from Site notes; an episode should not be announced twice in one issue.

## Surgical edits when the request spans sections

Text replacement is safe. Reordering or removing whole blocks is not, unless done carefully:

- Parse blocks, map them by article slug, rebuild the section body, then restore a blank line before
  every `##` and `###` (`re.sub(r'(?<!\n)\n(?=## )', '\n\n', s)` and the `###` form), collapse 3+ newlines,
  and re-render.
- Never rebuild the whole document from a section map. A section omitted from the map (Contents is the
  easy miss) disappears silently, and re-adding the heading you split on yields `## ## Contents`, which
  the renderer treats as a new heading and reports as a broken anchor.
- After any structural edit, assert: TOC entry count, `broken anchors: none`, one `h1`, and the expected
  `##`/`###` counts. If the renderer reports zero TOC entries, your rebuild broke the Contents section,
  not the renderer.

## Links in a newsletter are Markdown, not wikilinks

The issue is rendered as plain Markdown. `[[slug|text]]` arrives at the reader as literal brackets, and
none of the site gates catch it. Use `[Socratic questioning](https://<site>/concepts/socratic-method/)`.
Require `grep -c '\[\[' <issue>` to be 0 after every link pass.

Rules for a link pass:

- One link per target inside a single `###` summary or highlight bullet. The heading link plus its body
  twin on an article is the intended double link; compare concept targets only inside the body.
- Match on meaning, not on the scanner's word list: role labels (`instructors`, `faculty`), ordinary senses
  (`writing` in "the writing process" is fine, `research` as a verb is not) and sample descriptors stay
  plain.
- Prefer the concept page for a construct, and an FAQ only when the sentence is the question that FAQ
  answers.
- Sweep mechanically by stripping existing links and matching concept titles/aliases against what remains,
  then read the contexts before applying.

Audit the result with all three checks in `references/link-audit.md`: internal pages exist in `dist/`,
`#fragment` ids exist in the built page, and external URLs answer 2xx. The preview renderer checks only
in-issue anchors, so it passes while a slug or a fragment is dead.

## Verify and report

Before reporting: re-render, then state the TOC count, heading counts, table row count when one was added,
the gate result (`run-gates.py --changed`), and the preview URL. Report what was removed and what
backfilled it, the ordering rationale, and anything left deliberately (year-only publication dates,
unrefreshed offline editions).

## Pitfalls

- **Rebuilding sections in one pass and trusting the diff.** The diff looks additive while headings have
  glued themselves to the lines above and the TOC has gone empty. Re-render and read the renderer's
  anchor line every time.
- **Linking a concept with wikilink syntax because the corpus uses it everywhere else.** The newsletter is
  the one file family where that syntax does not render; the site's own pages are not evidence for it.
- **Treating `created:` as the publication date.** Ingest recency is not study recency, and the maintainer
  is asking about the study.
- **Announcing media in both a new section and Site notes.** Move the paragraph; do not copy it.
- **Editing the shared `index.html` preview.** Use a per-issue filename so the maintainer's standing
  preview keeps working.
- **Leaving the merge/site-work narration in Site notes when the maintainer only wanted reader-visible
  changes.** Remove the sentence they named, keep the surrounding paragraph's closing link to the commit
  history, and check the paragraph still ends as a paragraph.
