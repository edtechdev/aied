---
name: localized-build-verification
description: "Use when verifying built localized pages before commit."
version: 1.0.0
author: AI agent
license: MIT
category: research
metadata:
  <AGENT_KEY>:
    tags: [translation, i18n, build, verification, astro]
    related_skills: [translation-batch-fanout, locale-parity-audit, newsletter-localization]
---

# Localized build verification

Use after a multi-locale translation batch has been written and before committing. A source-level
parity audit proves the files match the source; this pass proves the site renders and routes them.
The commands below assume an Astro site with a base path, but the checks generalize to any static
site that emits one directory per locale.

## Build the CI path

Content-only translation batches do not need `astro check`. Build the path CI uses:

```
NODE_OPTIONS=--max-old-space-size=8192 npm run build:ci > /tmp/build.log 2>&1; echo "EXIT=$?"
```

- Read the `EXIT=` line; a wrapper can return 0 while the build died. `EXIT=143` is a SIGTERM.
- A full corpus build runs several minutes; give the call a 600-second timeout.
- Confirm the log's `page(s) built` count and that the search index and service worker ran after the
  content build.

## Verify each locale route

For every `<content>/<locale>/<collection>/<slug>.md`, open
`dist/<locale>/<collection>/<slug>/index.html`:

- exists and is well over 8 KB — a much smaller file is usually a redirect stub;
- no `http-equiv="refresh"` and no `window.location` in the head;
- exactly one `<h1>`, containing the translated title.

HTML-unescape both sides before comparing the title: apostrophes are emitted as `&#39;`, so a literal
comparison reports a missing title on French, Italian, and similar locales.

## Verify the surrounding chrome

- **Archive:** `dist/<locale>/<collection>/index.html` links
  `/<base>/<locale>/<collection>/<slug>/` and shows the translated title. A correct detail page with an
  archive still pointing at the default URL is unreachable.
- **Switcher and hreflang:** the canonical page carries one `hreflang` alternate per translated locale
  plus the default locale. Count against the locale list, never a remembered number.
- **Sitemap:** each localized route appears in `dist/sitemap*.xml`.
- **Default-language isolation:** the default archive and feed contain the canonical URL and no
  localized URL.

## Check anchors and links in rendered HTML

- Percent-decode `href="#..."` with `urllib.parse.unquote` before comparing with `id="..."`. Browsers
  resolve encoded anchors; a raw comparison reports false breaks on every accented or non-Latin
  heading.
- Skip the site-wide `top` anchor when no element carries that id.
- Resolve each internal `href="/<base>/..."` to a file under `dist/` (`/` becomes `index.html`) and
  report the missing paths — but only for locales this build actually emitted. A sharded build
  (`build-editions-sharded.sh --group N`) refreshes its own locales and merges with the `dist/` left
  on disk, so another locale's directory is whatever an older run wrote; a route translated since
  then looks absent. For anything outside the built set, read `.translation-map.json` (generated from
  `content/`, one route list per locale) instead of the stale directory.

## Gates and closeout

Run the repo gate suite after the build:

```
python3 tooling/scripts/run-gates.py
```

- A translated-collection parity gate that prints "Nothing to compare" is out of scope, not a failure;
  the batch's own source audit is the evidence for those files.
- Commit locally and report the hash. Never push without a push request in the current message.
- Name the exact translation model id in the commit message when the user asks; it must match the
  `ai_assist` entries in the files.

## Report

Report locales completed, files on disk, source-audit parity (URLs, headings, TOC, See-related), the
build page count, and `errors=0` from this pass. Do not replay per-locale child summaries.

## Pitfalls

- **Redirect stub counted as a page.** A 200 response is not a rendered page; check size, meta refresh,
  and the `<h1>`.
- **Percent-encoded anchor judged broken.** Decode before comparing.
- **Translated title "missing" because of HTML escaping.** Unescape before comparing.
- **Archive or feed still canonical.** The detail route can be perfect while readers can only reach
  the default-language page.
- **`astro check` run for a content-only batch.** It adds a long typecheck with no signal; the build
  and gates cover schema and routes.
- **A stale shard reported as a broken locale link.** `dist/<locale>/<route>/` missing for a locale
  outside the shard's group proves nothing: the map lists the route, `content/<locale>/` holds the
  file, and CI's full build emits it. Confirm against `.translation-map.json` before editing any
  link-logic, or rebuild that locale and re-run the check.
