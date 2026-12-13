---
name: astro-progressive-enhancement
description: "Use when adding interactive tools to a static Astro page."
version: 1.0.0
author: hermes-agent
license: MIT
category: research
metadata:
  <AGENT_KEY>:
    tags: [astro, frontend, accessibility, print, widgets]
    related_skills: [wiki-astro-frontend, multi-audience-faq-page]
---

# Interactive tools on a static Astro page

Use when a built page needs behavior the Markdown cannot express: per-section copy/print/download
actions, a reveal-on-answer widget, a generated handout. The rule set below keeps the page readable
and complete when the script does not run, which is the acceptance test these features are judged by.

## Hard rules

- **The static page is the product; the script is an enhancement.** Never let JavaScript be the only
  source of content. Build the widget from nodes that already exist in the HTML, hide only after the
  enhancement has installed itself, and check the page with scripting disabled before shipping.
- **Ship the script from the component template, scoped to the page that needs it.** A frontmatter
  `import '../lib/x'` runs at build time on Node and silently does nothing in the browser; the client
  bundle comes from `<script>import '../lib/x';</script>` in the template. Mount the component only on
  the matching route (`{slug === 'x' && <Tools />}`) so the bytes land on one page, not thousands.
- **Pico styles a bare `<button>` as a full-width block with its own colors.** Override `width: auto`,
  `display: inline-block`, `margin: 0`, and color it with Pico's theme variables
  (`--card-background-color`, `--muted-border-color`, `--primary`, `--color`). Invented variables such
  as `--color-surface` do not exist; their light fallbacks render white-on-light-text in dark mode.
- **Print isolation is a class toggle, not a print stylesheet for the whole site.** Add a root class,
  hide everything with `visibility: hidden`, then re-show the target section and its descendants; add
  the attribution/URL header inside the section so it prints with it, and remove both on `afterprint`
  plus a timeout so a canceled dialog cannot leave the page in print state.
- **Re-anchor after the DOM moves.** Wrapping headings and their siblings into sections changes layout
  after the browser has already jumped to `#fragment`, so a shared deep link lands mid-page. Scroll
  again on a double `requestAnimationFrame`, on `load`, and once more on a short timer; give headings
  `scroll-margin-top` so they clear the fixed header.
- **Order operations by where the nodes are.** Inserting a control before a node that a later step moves
  into a hidden wrapper traps the control inside the wrapper, and the feature appears broken while the
  console stays clean. Insert controls relative to their final container, after the wrapper is placed.
- **Clipboard access can be denied (insecure context, headless, permission).** Fall back to a read-only
  input holding the URL, focused and selected, with the button relabelled; do not report a failure and
  stop.
- **Generated downloads stay self-contained.** Clone the rendered section, strip toolbars and scripts,
  absolute-ise every link against the live base, inline a small stylesheet, and include attribution, the
  canonical URL and a link back to the full section. Select an excerpt by structure (summary paragraph,
  a diagnostic block, a practice block, three links), never by word count.

## Verify in a real browser

```python
# one page, JS on
new_tab(url); wait_for_load()
js("document.querySelectorAll('.section').length")      # sections wrapped
js("document.querySelector('.widget').hidden")          # initial state
# interactions, then the fallback
cdp("Emulation.setScriptExecutionDisabled", value=True); goto_url(url)
js("document.querySelectorAll('table').length")         # content still present
cdp("Emulation.setScriptExecutionDisabled", value=False)
# downloads
cdp("Page.setDownloadBehavior", behavior="allow", downloadPath=dir)
```

- **`Emulation.setScriptExecutionDisabled` persists across navigations.** A page that then shows no
  enhancement looks like a broken script; re-set it to false and load a fresh URL before concluding.
- **Read the generated file, not just its existence.** Open the downloaded HTML and check the word
  count, that no relative `href` survived, that the excerpt is not duplicated, and that no `<script>`
  was carried over.
- **Check the no-JS page by counting what must survive**, not by eyeballing: tables, headings, fragments.
- **Do not open `window.print()` to test print CSS.** Emulate print media with the classes applied and
  screenshot; the dialog blocks and proves nothing.

## Pitfalls

- **The enhancement can hide the controls it adds.** If a reveal widget hides a wrapper, everything
  inserted into that wrapper disappears with it; verify the control's parent after the DOM settles.
- **A one-time `DOMContentLoaded` anchor fix is not enough.** The browser's own fragment scroll can run
  after it; re-anchor on `load` as well.
- **Native mobile emulation hides clipboard and download permission differences.** Clipboard writes
  fail on plain HTTP or headless without a gesture; test the fallback path on purpose.
- **Section-level tools need section-level semantics.** Wrap each heading with its following siblings in
  a `<section>` labeled by the heading, keep the ID on the heading only, and keep toolbar markup out of
  the search index with `data-pagefind-ignore`.
