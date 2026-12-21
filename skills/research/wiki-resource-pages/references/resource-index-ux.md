# `/resources` index: grouping, tags, filters and offline compatibility

The resource index is generated from the `resources` collection, but its layout and
client-side behavior live in code. Keep the per-resource markdown pages as the source
of truth; do not replace the collection with one JSON index (a generated JSON export is
fine for reuse, but it would split the index from the localized pages, the content
schema, the disclosure records, and the EPUB/PDF exporter).

## Where the pieces live

- `src/components/pages/ResourcesPage.astro` — `GROUP_ORDER`, cards, toolbar, search,
sort, type/cost/openness filters, tag clicks, progressive enhancement and print CSS.
- `src/content.config.ts` — `RESOURCE_TYPES` closed enum. A new type must be added here.
- `tooling/build-epub.py` — `RESOURCE_GROUP_ORDER` controls the EPUB/PDF chapter order.
- `src/i18n/pages/resources.<locale>.ts` — `groupLabels` for every type and `listUi`
strings for controls, tags and status. There are 43 modules; `check-locale-modules.py`
enforces the same key order and placeholder tokens across all of them.
- Some locale modules define their own `ResourcesStrings` interface; many import the
  type from `resources.en.ts`. Add new interface fields to the files that define the
  interface and add the object fields to every module.

## Index defaults and layout

- **Default sort is date added, newest first.** Use each resource's `created` timestamp (not `updated`) as the added date: emit it on the server-rendered card as `data-created`, default the sort select to `added`, and sort descending with an `updated` then title tiebreaker. Keep the option label short — `Date added (newest)` fits the narrow toolbar where a longer label clips.
- **Keep the intro to one short sentence.** Render `introHtml.slice(0, 1)` and keep `introHtml` a one-item array in every locale; the full explanatory history belongs in tool pages and the reference, not above the grid.
- **Do not add a second left sidebar or a horizontally scrolling chip strip.** The resources page already sits inside the site's left concepts nav and right “Recently added pages” rail; its main column is narrow (about 550px at a 1280px viewport). A left category sidebar squeezed the card grid to one column and made the category list over 1,000px tall; a horizontally scrolling pill strip was rejected because side scrolling makes the options hard to use. Use a wrapping set of radio-style category pills in the toolbar instead of a `<select>`: a `<fieldset class="…category-field"><legend>{s.listUi.browseCategory}</legend>` holding visually hidden `<input type="radio" name="resource-category">` inputs paired with `<label class="resource-pill">` labels, so every category and its count are visible at once (`All (N)`, `Label (count)`). Let the row wrap at every width, including mobile; the category field spans the full toolbar width, search spans its own row, and card min-width around 14rem keeps two columns. Scope the generic field-label selector to `.field > label` so pill labels do not inherit `display:block`; style the checked state with `input:checked + .resource-pill` and focus-visible on the label.
- **Category selector is progressive enhancement.** Render the fieldset inside the hidden toolbar; keep the server-rendered grouped sections as the no-JS and EPUB fallback. The `All` radio has `value=""`; the script collects every `input[name="resource-category"]`, sets `input.checked` in `setCategory`, has `update()` read the selected value, and validates deep-linked category values against those inputs.

## Grouping and tags

- The **first** declared `resource_type` chooses the static group; the card shows **all**
declared `resource_type` labels as tags. Use the localized `groupLabels[type]` text,
not raw slugs.
- Static grouped sections use the first declared `resource_type` in `GROUP_ORDER`. The category selector instead lists every type present on any card — including secondary types — with counts of cards whose `types` include it, so a type tag on any card always has a matching option.
- **Cost** comes from `access`: `free` and `free with account` both count as the filter
value `free`; `freemium` is its own value. Cards still show the exact access label.
- **Openness** comes from `source_code` / `license`: `open-source` when `source_code` is
present, otherwise `open-licensed` when `license` is present, otherwise `not-open`.
The filter compares `open` (either open source or openly licensed) against `notOpen`
(the label says `Not open`). Card openness tags distinguish `Open source` and
`Openly licensed`.
- Clicking any tag toggles the matching category pill or cost/openness select; `Clear filters` resets search, the active category, cost and openness while leaving the chosen sort mode. `setCategory('')` restores the All pill and the filter state `update()` reads.

## Changing a type, a label, or a resource's grouping

- **Add a `resource_type` in all four code places before retagging pages.** Append the exact slug to `RESOURCE_TYPES` in `src/content.config.ts`, add it to `GROUP_ORDER` in `ResourcesPage.astro`, add it to `RESOURCE_GROUP_ORDER` in `tooling/build-epub.py`, and add `groupLabels[<slug>]` to every `src/i18n/pages/resources.<locale>.ts` module. The slug spelling must match everywhere; `built_group_headings()` matches the heading id (`anchor(slug)`) to the localized label.
- **Changing a group label is a locale-wide change.** Update `groupLabels` in all 43 modules and any `listUi` controls if the wording is new; `check-locale-modules.py` enforces key order and tokens but does not judge translation quality. Keep the slug stable rather than renaming it.
- **Retagging is not `facet_copy.py` territory.** It copies `connected_*` lines only. Rewrite the `resource_type:` line in the English page and every content twin, bump each page's `updated`, and append an `ai_assist` revision entry (`model`, `role: revision`, `date`, `agent`) inside the existing list — insert a new block when the page has none; never append an orphan list item at the end of frontmatter. Run `validate-facets.py` afterward.
- **An English-only `resources.en.ts` intro edit leaves every locale stale, and changing the array length or adding HTML fails `check-locale-modules.py`.** That checker compares value counts and anchor tokens/hrefs across every module as well as key order: shortening `introHtml` from three paragraphs to one requires trimming every locale's array to one item, and an `<a>` in the English intro needs the same anchor/href in every locale's first intro string (or omit the link). Translate or trim all 43 modules in the same pass; a prose difference alone is not caught by this gate.
- **Rebuild both the English and a translated index.** Run `build-site-lean.sh` and a locale-subset build such as `build-locales.sh es`; browser-check the translated page for translated labels, card count, no horizontal overflow, and parity in `check-translation-parity.py --changed` (pre-existing resource warnings are separate).

## Progressive enhancement and exporter safety

- Server-render grouped sections with the real heading markup:
`<h2 id="<anchor(type)>" class="group-heading">…</h2>` per group, and render the
resource cards inside them. This is the no-JavaScript page and the print fallback.
- The toolbar, status line and flat grid start with `hidden`; the script must query
every control first and return before changing anything if one is missing. On success it
moves the existing `.resource-card` nodes into the flat grid, hides `#resource-groups`,
unhides the toolbar, then sorts/filters only those existing nodes.
- Keep the group-heading markup in the static DOM. `tooling/build-epub.py`'s
`built_group_headings('resources')` parses those H2s to localize resource-group labels in
translated editions. Do not replace them with JS-built headings or omit them from the
built page. If the TOC prop is driven by those group anchors, pass no TOC for this page
rather than leaving links to sections the script hides.
- Print CSS hides the toolbar/status and turns cards into one readable column. The EPUB
and PDF builder renders its own grouped resource chapter from `content/en/resources` and
the group headings; the interactive toolbar never enters those artifacts.

## Verification

- `python3 tooling/scripts/check-locale-modules.py` after touching any `resources.<loc>.ts`.
- `bash tooling/scripts/build-site-lean.sh` for the English build; for a translated
index, use a locale-subset build (`build-locales.sh es`, one locale at a time) and
restore the normal build afterward.
- **Serve the lean build under the `/aied` path when previewing.** The generated HTML requests `/aied/_astro/...`; serving `dist/` at the server root returns the HTML with CSS 404s, which renders as an unstyled giant header SVG and looks like a layout bug. Put `dist` at a parent directory as `aied` (or equivalent) and open `/aied/resources/`.
- Browser-test the built page: default newest-first order from `data-created`, search, every filter control including the category pills, cost and openness selects, tag toggles, Clear, result count, name/date-added/updated sort, mobile width (pills wrap, no sideways scroll), no-JS (`Emulation.setScriptExecutionDisabled`), and print media (`cdp('Emulation.setEmulatedMedia', media='print')`). Selecting a category pill and dispatching `change` must reduce the result count and reveal Clear; a listener that only calls `update()` leaves the category state stale and returns all resources.
- Run `python3 tooling/scripts/run-gates.py --changed --cold` before committing.
