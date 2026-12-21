# Searchable index controls (Resources and FAQ pages)

Use this when `/resources` or `/faq` needs search, category filtering and sorting. The two pages deliberately share one interaction pattern; copy it rather than inventing a second toolbar.

## Architecture

- Render every item server-side in the view that should work without JavaScript (and for the EPUB/PDF exporter). Keep the toolbar `hidden`; the enhancement unhides it only after it has all controls and cards. A missing control leaves the static list intact.
- Store filter/sort data on each card as attributes: `data-categories`, `data-weight`, `data-created`, `data-audience`, `data-title`, and `data-search`. The search string should include the localized title, category labels and audience labels; the client normalizes case and accents with `normalize('NFD')`.
- Have one status line with `role="status"`, `aria-live="polite"`, and `data-showing="Showing {shown} of {total}"` / `data-empty` text. Update it on every search/filter change. Show the clear button only when a filter is active.
- Make tags on cards usable as quick filters. Render them as plain spans for the static fallback, then add `role="button"`, `tabindex="0"`, and click/Enter/Space activation in the enhancement.

## Category pills

Use a `<fieldset>` with a `<legend>` and radio inputs styled as pills. This keeps single-select filter semantics, keyboard arrow navigation and label-click behavior without a custom select widget.

- Put the inputs and labels directly next to each other so `input:checked + label` and `input:focus-visible + label` work. `#...-all` is checked by default with `value=""`.
- Give the pill container `display:flex; flex-wrap:wrap; align-items:flex-start; gap:...`; never `overflow-x:auto`. Long translated labels must wrap inside their pill with `min-width:0; max-width:100%; white-space:normal; overflow-wrap:anywhere`.
- On narrow screens put the search field and category field on their own full-width rows, then the sort field and clear button in the two-column grid. Pills shrink slightly in the mobile media query. Confirm the pill container reports equal `scrollWidth` and `clientWidth` at 390px.
- Make the category field span the full toolbar row on desktop too: the pill set is too wide to share a column.

## Audience filter (single-select)

The FAQ index uses a **single-select Intended audience** native `<select>` in the first toolbar row, beside search and sort. Category stays single-select; audience is one optional choice, not a multi-value facet.

- **Prefer the native `<select>` for a single-choice facet.** An expanded checkbox fieldset made the toolbar too tall, and a custom `<details>` popup misaligned with the native inputs on mobile. A native select inherits `.faq-field select` sizing, matches the sort control, and has one platform disclosure arrow.
- Build `<option>` values server-side from the audience values actually present in the rendered items, with counts; never hard-code the value list. The first option is `All` with `value=""`; the rest use `audience.key` as the value and `{audience.label} ({audience.count})` as the text. Use `ui.chrome.metadataLabels.audience` for the `<label>`; audience values themselves are not translated, so do not invent locale keys for them.
- Markup: `<div class="faq-field"><label for="faq-audience">…</label><select id="faq-audience">…</select></div>`. Do not give it full-row `grid-column`; it should sit in the normal control grid and align with search and sort.
- Semantics: a card matches when `!selectedAudience || item.audience.includes(selectedAudience)`; AND with category and search. `Clear filters` resets the select to `""` along with search and category, and the clear button is visible whenever any filter is active. Leave the sort selection untouched.
- Verify with real clicks and DOM reads: one audience narrows the list, switching audience replaces rather than unions, category plus audience intersects, and clear restores the total and select value `""` at both desktop and 390px widths. Confirm there is one disclosure arrow, no horizontal overflow, and the select has the same height as the sort select.
- If multi-select is later required, do not reuse the old inline fieldset or drop a raw `<details>` popup into the toolbar: Pico adds a global `summary::after` chevron, so a hand-written caret produces two triangles and the trigger does not match native input height. Use a mobile-appropriate controlled popover, suppress `summary::after` (plus the native marker), and align its trigger box to the neighboring selects.

## CSS pitfalls

- **A broad `.field label` rule beats `.pill` on specificity.** If `.field label` sets `display:block`, muted color or font size, it overrides the pill's `display:inline-flex` and makes the pills look like plain text or disappear into the card background. Scope it as `.field > label` (the pill labels are nested inside the pill group) or give the pill selector matching specificity. Verify computed `display` and `border` after rebuilding.
- **`--card-border-color` can equal the card background in dark mode.** Unselected pills then have no visible outline. Use `var(--muted-border-color)` for the pill border and a subtle `color-mix` primary tint for the fill; selected pills get the primary border/tint.
- Build a real visually hidden input class (1px, clipped, opacity 0, pointer-events none). A generic `.field input { width:100%; min-height:2.75rem }` rule still applies to it; explicitly reset `width:1px; height:1px; min-height:0; margin:-1px` in the pill-input class.
- Do not hide `pointer-events` on the labels: only the inputs are hidden, so clicking a label still activates its radio.

## JavaScript pitfalls

- Replacing a `<select>` with radio inputs replaces the select API: collect `Array.from(app.querySelectorAll('input[name="…"]'))`, guard on `inputs.length === 0`, and validate tag filter values against the input values rather than `select.options`.
- When categories are tags, a card matches a selected category if `item.categories.includes(selectedCategory)`. Counts are per-tag and can sum to more than the item total; the `All` count stays the number of cards.
- For a page with pinned essentials, keep essentials in their own server-rendered section and sort only the remaining list. Sort comparators: importance = weight descending, tie by created then localized title; recent = created descending (newest first), tie by weight then localized title; audience = a documented audience order, then weight; title = localized collator. Always preserve pinned items regardless of the selected sort. Adding a sort option touches three places: the `<option>` and comparator, the `listUi.sortRecent` type/key plus English value, and the `FaqPage.astro` fallback object; locales without `listUi` inherit the fallback label.
- After filtering, hide any section whose cards are all hidden; otherwise an empty heading remains above the results.
- Clear filters resets search and category, then focuses search; sorting is not a filter and normally stays selected.

## Localization and verification

- Keep category keys stable when shortening a display label. For existing registries, put the legacy translation key in a separate field and fall back to an optional `listUi` object using shared localized chrome strings where available; do not churn all locale modules for a UI label change unless asked.
- Verify with a real browser: search, a category filter, sort order, clear, no-results state, computed pill styles, and desktop plus 390px layouts. `curl` the built page for the pencil/radio count and label text.
