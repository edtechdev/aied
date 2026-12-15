---
name: concept-page-practitioner-pass
description: "Use when a concept page must guide practice."
category: research
version: 1.0.0
author: hermes-agent
license: MIT
metadata:
  <AGENT_KEY>:
    tags: [wiki, concept-pages, editorial, practitioners]
    related_skills: [concept-page-structure-normalization, wiki-concept-narrative, practitioner-summary-writing, humanizer]
---

# Turning a concept page into guidance a practitioner can use

A concept page is read by an instructor, a faculty developer or an administrator who wants to know what
the evidence means for what they do next week. Pages written from inside the corpus drift into commentary
about the corpus instead: they report what "the knowledge base" holds, describe their own structure, and
end without telling anyone what to do. Structure gates do not see any of that.

Run this pass after the content is settled and before the commit. It changes framing, not evidence: every
number and citation stays as it is.

## Procedure

0. **Census the whole corpus first.** Count `##` headings per page before editing: practice-heading
   names and their placement, pages with no practice-type heading, long sentences, and declared-but-
   never-linked concepts. The scan is cheap (`headings = [l[3:].strip() for l in body.splitlines() if
   l.startswith('## ')]`; `check-concept-prose.py` exports `sentences(narrative)` for the `>55`-word list;
   the facet-vs-link audit is `wiki-inline-links` Step 6c). Realistic starting state for this corpus:
   only ~28% of pages carried the canonical `## Implications for Practice`; ~34% had no practice heading
   at all; ~50% of practice bullets opened with a bold mode label rather than an actor; ~62% had at least
   one sentence over 55 words (about two per page); and ~76% declared at least one facet concept the
   prose never linked. Those numbers decide scope and whether to split the work into separate passes
   (structure rename, practice section, clarity+links) with its own editor group.
1. **Find the sentences written for the author.** Grep each page for `the corpus`, `this page`, `the page`
   and `knowledge base`. Nearly every hit is a sentence to rewrite, and each rewrite is mechanical:
   - "the knowledge base's literature examines" → "the research examines"
   - "one of the corpus's firmest results" → "one of the firmest results in this literature"
   - "The knowledge base documents that institutional policies lag" → "Most written rules arrive after the
     practice they were meant to govern"
   - "The rest of this page sets out ..." → delete; the reader can see the sections
   - "That is the argument this page now makes" → "The argument is ..."
   - "and the page says so" (about a source) → "and the authors say so"
   A page whose references to itself are gone reads as writing about the subject rather than about the wiki.
2. **Check for `## Implications for Practice`.** A page that prescribes anything needs one. If it is
   missing, write it from evidence already on the page; a practice section that introduces a new claim is
   a research pass wearing an editorial label. Place it before `## Where the evidence is thin` and
   `## Common Misconceptions`, never after them.
3. **Open every item with the actor.** "Instructors can ...", "Faculty developers can ...",
   "Curriculum designers can ...", "Administrators can ...". Five or six items, each naming a decision the
   reader owns. An item anyone could have written for anyone ("consider the implications") is filler.
4. **Rewrite body lists that carry bold labels and colons** into the same actor-led sentences. A label such
   as `**Teach one procedure, two objects.**` decorates a bullet without saying whose job it is;
   `Instructors can teach one procedure against two objects.` does both.
5. **Run the gates and the reading pass**, then build.

## Corpus-scale fan-out

For a whole-corpus pass, run three separate waves and never let one child mix their decisions: (1) reader
clarity plus inline links — split every narrative sentence over 55 words, add reviewed first-mention links
from a candidate manifest of facet-vs-link gaps and scanner suggestions, 12–14 pages per editor; (2)
practice sections on the pages that still lack one (census first; thematic headings that merely contain
the word "practice" do not count); (3) opening glosses only on pages whose first blockquote is
`> **Synthesis:**`. Give each editor a per-page candidate file, not just a slug list, and require
`check-concept-prose.py <slugs>`, `check-us-english.py <paths>` and `check-self-reference.py` before the
child reports back. The parent then bumps `updated` and adds an `ai_assist` entry on every changed page,
appends new article slugs to `connected_articles` and copies that line to locale twins with
`tooling/scripts/facet_copy.py <slug> "<line>" --replace`, then runs `run-gates.py --changed --cold`
before one commit.

## Pitfalls

- **The prose gate compares your new section against the whole page, including lines you did not touch.**
  A practice bullet that restates a body finding at 80-100% overlap fails as `DUPLICATE SENTENCE` even
  though the duplication predates the edit. Restate the action, not the finding: "Programs that built
  pedagogical content knowledge reported large pre-post gains" rather than repeating the study result.
- **Any edit makes the whole line "added" for `check-concept-prose.py`** — the gate canonicalises each
  wikilink to `[[target]]` before diffing, so touching a line to add a link or reword one sentence charges
  every sentence on that line as new. Cap every sentence on an edited line at 55 words and split the
  long ones as part of the pass; otherwise the page fails even though the old sentence was there before.
  Run the gate per page with `check-concept-prose.py <slug>` — the helper is also what to hand an editor
  as the list of sentences to split.
- **US-English applies to the section you add, and the misses are the ordinary ones:** `centres`, `centre`,
  `organisation`, `summarise`, `behaviour`, `randomised`. The checker skips frontmatter, so a verbatim title
  may keep the source's spelling while the body is respelled.
- **Em dashes belong to the connected lists and nowhere else.** `- [[slug]] — gloss` is the corpus
  convention and survives; a dash in body prose should become a colon, comma or full stop. Count them by
  line, not by file.
- **Do not add a practice section for symmetry.** For a page nobody acts on (a construct page that exists to
  be linked from articles), skip it. The test is whether a reader could change a decision after reading,
  not whether sibling pages have one.
- **A concept page is longer than an article on purpose.** Do not trim a thematic section to make room for
  the practice section; it runs 200-260 words and replaces nothing.

## Verification

```bash
cd <WIKI>
python3 tooling/scripts/check-self-reference.py --changed
python3 tooling/scripts/check-concept-prose.py --changed
python3 tooling/scripts/check-us-english.py <every page edited>
python3 tooling/scripts/check_concepts.py | grep -i error
NODE_OPTIONS="--max-old-space-size=8192" systemd-run --user --scope -p MemoryMax=12G npm run build
```

`check-self-reference.py` is the mechanical version of step 1: it fails on "this page", "the page",
"the corpus", "the knowledge base" and "this site" in concept, FAQ, article and resource bodies, and it
allows a study's own "text corpus". Run it without arguments before a push; the corpus should report
zero. One page at a time it is a two-minute pass; across a whole corpus it is a fan-out job, and the
subagent brief has to name the gate and require the zero before the child reports back.

Confirm the rendered section rather than the source line: each edited page's `dist/concepts/<slug>/index.html`
should contain `Implications for Practice`, and the heading order in the HTML should match the canonical
order in `concept-page-structure-normalization`.
