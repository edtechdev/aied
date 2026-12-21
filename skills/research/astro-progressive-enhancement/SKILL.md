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
- **Keep anchors another renderer consumes in the static HTML.** A server-rendered grouped index can
  also be source data for an exporter or another build pass; replacing its headings with a JS-built
  flat list silently drops those labels and anchors. Render the complete static structure with the
  expected heading IDs, move the existing nodes into the enhanced container on init, and hide the
  source sections only afterward. Drop TOC links to any sections the script hides.
- **Gate the enhancement on every node it needs.** Render toolbar/status controls with `hidden`, query
  every control first, and return before moving nodes or hiding the fallback if any is missing. Only
  then unhide the controls and install listeners; a markup drift should leave the static page intact,
  not hide it behind a half-initialized widget.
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

## Visible category filters replace a select without side-scrolling

When a native `<select>` hides the list of filter categories, replace it with a wrapping radio-pill group rather than a checkbox wall or a horizontally scrolling chip bar.

- **Multi-select facets use checkboxes, not radios.** Where several values may apply (audience, level), use `<input type="checkbox">` in the same pill group. Selections within one group join by OR; different groups and the search query join by AND. Test one value, two values (union), and a value combined with another filter (intersection); Clear must reset every group.
- **Keep form semantics.** Use `<fieldset>` with a `<legend>`, one `<input type="radio" name="...">` per option, a visually hidden input (1px clip, not `display:none`) and a `<label class="...pill">`. Style `:checked + label` and `:focus-visible + label`. This preserves arrow-key navigation and screen-reader group semantics; a row of bare buttons loses them.
- **Let the group wrap, never scroll.** Use `display:flex; flex-wrap:wrap; gap`. Give each pill `min-width:0; max-width:100%; white-space:normal; overflow-wrap:anywhere`, and make the fieldset span the toolbar grid (`grid-column:1 / -1`) on desktop and mobile. Verify the container's `scrollWidth <= clientWidth` at 390px; test the page at that width, not just desktop.
- **Make unselected pills visible in both themes.** Use `var(--muted-border-color)` and the card background or a small `color-mix()` tint. Do not use `var(--card-border-color)`: in the dark palette it equals the card background, so the pills silently render as plain text.
- **Watch selector specificity.** A generic `.resource-field label { display:block; ... }` (specificity 0,1,1) beats `.resource-pill` (0,1,0) and strips `inline-flex`, color, weight and font-size. Scope generic field-label rules to `.resource-field > label` or use `.resource-field .resource-pill`. Re-check computed `display` and `border` in the browser after styling.
- **Replace every select-dependent lookup.** Query the radio group as an array, set `.checked` in the shared setter, attach `change` to each radio with `if (input.checked)`, and test type-tag existence with `categoryInputs.some(input => input.value === value)`. Leaving `select.options` in the tag handler silently breaks tag-click filtering after the markup swap.
- **Test the actual filter result.** Click a pill, assert the visible card count and status text change, click another, then exercise Clear filters; confirm the initial checked count and that all categories plus All are present. A 200 response and a screenshot do not prove the event wiring works.

## High-cardinality facets belong in a popup checklist

Inline pills are only for a small fixed set that can wrap without taking over the toolbar (a handful of categories). When a multi-select facet has a dozen or more values, put the same checkbox/pill list in a `<details>` popup so the toolbar stays compact.

- **Keep the field label outside the trigger.** Render the label above the control like every other field, and let the trigger show only the current value (`All` or the selected label). A long label inside a narrow auto-fit column squeezes the summary until `All` truncates. Put the label and summary ids on the trigger's `aria-labelledby`.
- **Use the menu as the popup shell.** `<details class="..."><summary>…</summary><div class="...panel">…checkbox pills…</div></details>` gives keyboard open/close and correct disclosure semantics without a bespoke focus trap. Position the panel `absolute` inside the field with `inset-inline-start: 0`, a constrained `max-height` and `overflow: auto`; keep the checkbox inputs visually hidden and reuse the pill focus styles.
- **Keep the summary truthful and reversible.** Update the trigger text in the shared `update()` from the checked inputs: one label when one is selected, `First +N` when several are, and the original all-label when none are. The global Clear control must uncheck the inputs, restore the all-label and collapse the menu. Selecting a checkbox must not close the menu; a click outside or Escape should.
- **Test the popup at the real narrow width.** Check that the trigger shows the full current value, open it, select one audience and assert the summary and visible-card count change; select a second and assert the union count; use Clear and Escape/outside click and confirm the menu state and summary reset. A static screenshot of the closed control does not prove the wiring.

## Pitfalls

- **Confirm the preview is yours before inspecting it.** A built site with a `/aied/` base needs a preview root whose `aied/` symlink points to `dist`; serve that root on a fresh port and check the page `<title>` first. A stale watcher or another static server on the same port can return a 404 or an unrelated page while the screenshot still looks like a browser result.
- **A `change` listener must update the state your renderer reads, not just call it.** If `update()`
  reads a module-level variable while the control changes only its own `.value`, binding `change`
  directly to `update` renders the old state with no error. Assign the control's value through the
  same setter the other controls use, then test by setting `.value`, dispatching `change`, and
  asserting a filtered result count — not just that the listener was attached.
- **The enhancement can hide the controls it adds.** If a reveal widget hides a wrapper, everything
  inserted into that wrapper disappears with it; verify the control's parent after the DOM settles.
- **A one-time `DOMContentLoaded` anchor fix is not enough.** The browser's own fragment scroll can run
  after it; re-anchor on `load` as well.
- **Native mobile emulation hides clipboard and download permission differences.** Clipboard writes
  fail on plain HTTP or headless without a gesture; test the fallback path on purpose.
- **Section-level tools need section-level semantics.** Wrap each heading with its following siblings in
  a `<section>` labeled by the heading, keep the ID on the heading only, and keep toolbar markup out of
  the search index with `data-pagefind-ignore`.
