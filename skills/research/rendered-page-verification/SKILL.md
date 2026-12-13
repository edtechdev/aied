---
name: rendered-page-verification
description: "Use when proving a built page renders and its widgets work."
category: research
version: 1.0.0
author: hermes-agent
license: MIT
metadata:
  <AGENT_KEY>:
    tags: [verification, astro, dom, export, static-site]
    related_skills: [astro-progressive-enhancement, derived-artifact-fidelity, offline-edition-release-publication]
---

# Proving a page renders, in the site and in the export

"Check that it renders correctly" is a DOM-level and artifact-level claim. A passing build, a 200, and a
grep of `dist/` prove only that the HTML was written; they say nothing about a widget that never wired
up or a block whose spacing lived in CSS that the exporter drops.

## 1. Serve the build under its real base path

A build with `base: '/<site>/'` emits absolute links; serving `dist/` at `/` makes every link 404 and
the page look broken when it is not. Mirror the base with a symlink and serve the parent:

```bash
mkdir -p /tmp/site && ln -sfn <WIKI>/dist /tmp/site/aied
python3 -m http.server 4323 --bind 127.0.0.1 --directory /tmp/site   # background
```

Then drive `http://127.0.0.1:4323/aied/...` in the browser tool. Kill a stale server with
`fuser -k 4323/tcp`; **never** `pkill -f "http.server 4323"` — the pattern matches the invoking shell's
own command line and kills the command you are running (exit `-15`, no output).

## 2. Probe behavior, not text

Read the page's live state with `js(...)` rather than grepping the built file:

- Radios/selects: `el.disabled`, then `.click()` one and re-read `checked`.
- A reveal/submit control: record its label and `disabled` before the choice, click after it, then read
the results container — `hidden`, its text, and whether the inputs locked afterwards.
- Buttons that build a file: wrap `URL.createObjectURL` first and record `[blob.type, blob.size]` after
the click; that proves a real handout was generated without touching the download shelf.
- Layout: `document.documentElement.scrollWidth > innerWidth` catches an overflow the screenshot misses.
- Listen for errors: set `window.__errs = []` plus an `error` listener before clicking.

A first click that submits an empty form can leave the widget permanently revealed; reload the page
between probe runs so each state starts clean.

## 3. The export is a second rendering

The PDF/EPUB is produced by converting the built HTML to markdown, and that step drops CSS. Two classes
of defect appear only there:

- **Spacing that came from margins.** Link rows separated by `<span>·</span>` with `margin: 0 .4rem`
export as `a·b·c`. Put literal spaces in the separator text (` · `) and keep the CSS margin; then rebuild
and read the line back out of the artifact.
- **Runtime-built widgets.** Interactive toolbars (reveal, copy, print, handout) never reach the export,
which is correct; the table and prose under them must. Grep the artifact for the toolbar labels as a
negative check and for the table's figures as a positive one.

Read the artifact with `pdftotext -layout` (without `-layout`, table cells interleave and a good table
looks broken) and by unzipping the EPUB and grepping `EPUB/text/*.xhtml` for the phrase, then reading its
chapter — chapter numbers move with every page added.

## 4. Never conclude from one surface

State which surface proved what: site DOM, built HTML, PDF text, EPUB XHTML. "Renders correctly" with no
named surface is the claim that later turns out to be false.
