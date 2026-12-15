---
name: derived-artifact-fidelity
description: "Use when a PDF/EPUB/export must match what the site shows."
category: research
---

# When a derived artifact must show what the site shows

A static site and its derived outputs (print PDF, EPUB, plain-text export, feed) are produced by
different renderers. The site renders HTML with a stylesheet and JavaScript; the derived artifact is
usually produced by converting that HTML to markdown and then to another format. Every property that
exists ONLY in CSS or JS is therefore absent from the artifact, silently and without an error.

Use this when a reader reports something wrong in a PDF or EPUB that looks right on the site, or when
you are about to change markup that the derived pipeline consumes.

## The rule that catches most of these

**Visual separation encoded in CSS does not survive the export, and neither does anything JS builds.**
Spacing, borders, chips and labels implemented with `gap`, `margin`, `border`, `::before` or a client-side
script are gone; the reader sees the elements run together or missing. Adjacent inline elements are the
worst case because nothing looks broken in the HTML — the browser spaced them, the converter did not.

- Two anchors in a flex row spaced by `gap: 0.22rem` export as `[PDF](…)[EPUB](…)[LLM](…)` and print as
  `PDFEPUBLLM`.
- A label anchor followed by a `<code>` URL with only a gap between them prints as
  `New articles and pageshttps://…`.

Fix it in the markup, never in the stylesheet: put a literal space between the elements (`{' '}` in
Astro/JSX, or a newline/space between tags). Flex and grid containers discard whitespace-only text
nodes, so the browser rendering stays byte-identical while the converter receives real spaces. This is
the one change that fixes both renderings at once.

## Procedure

1. **Get the artifact, not the source.** Download the published file and extract its text
   (`pdftotext -f <page> -l <page>`, or unzip the EPUB and read the chapter XHTML). Grep for the glue:
   `PDFEPUB`, `EPUBLLM`, a label immediately followed by `https://`. Source review cannot show this class
   of defect.
2. **Locate the markup that produces the run**, then decide whether the separation is CSS-only (fix the
   markup) or structural (fix the converter).
3. **Verify without rebuilding the artifact.** Rebuild the site only (cheap), confirm the space is in the
   emitted HTML, then run the converter's own link and list steps over the `export:page` region and read
   the resulting markdown. A full edition rebuild is minutes of pandoc and WeasyPrint, and the user may have
   asked you not to publish one yet.
4. **Check the sibling artifact too.** PDF and EPUB usually come from the same intermediate markdown, so a
   defect in one is in both unless the reader's stylesheet differs. Confirm in each, and say which one is
   actually affected rather than assuming.
5. **Report which artifacts are still wrong.** The fix lands in source; the published downloads keep the
   defect until the next build. Say so instead of implying the download link is fixed.

## Links: the book is a closed world

A link that works on the site can be wrong in the book in ways no gate sees, because the site resolves
paths and the book cannot. Sweep for all three shapes after any change to nav, FAQ or resource pages:

- **A site link whose target is a page of the book.** `/aied/faqs/takeaways/` renders as a working
  anchor on the site and sends an EPUB reader out to the web for a chapter a few pages away. Rewrite it
to an in-book anchor in the exporter, not in the source page.
- **A fragment written for the site's slugger.** Translated headings get ids from the page's own
  language, so `#if-you-are-a-student` is dead in every non-English edition while the German page's
  `#für-studierende` works. Keep a fragment only in the default edition, or resolve it per locale.
- **Root-relative and absolute-same-host links in page bodies.** `[x](/aied/resources/y/)` has no target
  inside a container, and `https://<host>/aied/…` is the same link written long. Normalize the host away
  first, then apply the same rules — an exporter that only handles root-relative paths leaves the
  absolute form pointing out of the book.

**Decide "is this page in the book" from the content tree, never from the artifact.** Guessing from the
EPUB does not work: pandoc nests parts above chapters so nav depth differs by edition, a resource chapter
can open with a section heading (a "RAG" section is not the RAG page), and a curated edition links the
pages it does not carry out to the site on purpose. Pass the locale and read the slugs of
`content/<loc>/{concepts,faqs,resources}`; anything else produces false leaks on curated editions and
false clean results on full ones.

Validate the checker against a known-bad artifact before trusting a green run: the previous build (which
carries the defect) must still report the count it was built to catch. A checker that reports 0 on both
the old and the new file has proved nothing. Run it on every format — EPUB anchor targets and PDF named
destinations are different mechanisms — and gate the release on its exit status.

## Pitfalls

- **A stale local artifact is not evidence.** A file in `public/` or a previous build can predate the
  section you are looking at; check the published release asset and its date before diagnosing from it.
- **Do not test a markup fix by reading the source component.** The conversion is a regex pass with its own
  quirks (tags stripped, list items rejoined, whitespace collapsed at boundaries); only its output is
  evidence.
- **Whitespace-only text nodes are invisible to browser testing.** A screenshot of the site proves nothing
  about the artifact — both look correct before the fix and after it. The HTML text node and the converted
  markdown are the two things worth checking.
- **Beware the same defect one block away.** If one row glues links together, the next row with a label and
  a value is usually built the same way; sweep the other adjacent-inline patterns in the same region before
  rebuilding.
- **The home page is the edition's first chapter.** `build-epub.py` reads its chapter titles and bodies
  from `dist/<loc>/index.html`, so an edit to home-page copy (a removed panel, a new lead sentence)
  reaches the book only after the site is rebuilt: building editions against the previous `dist/` ships
  the old page, and every link, page-count and nav check still passes. Order is site build → edition
  build → republish the changed assets, because the bytes and the catalog digest move together.

## Related

- `wiki-epub-export` — the AI Ed wiki's builder, its interpreter and release rules, and the pitfalls that
  live inside `build-epub.py` rather than in the site markup.
- `preview-and-push-gate` — confirming what the deployed site actually serves.
