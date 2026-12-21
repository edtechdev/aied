# FAQ list styling — the maintainer's preference

Both FAQ lists on the AI Ed wiki should render each question as a **button-like item**, not a plain row or bullet list:

- **Left sidebar "FAQs" tab** — `src/components/FaqSidebarList.astro`, class `.faq-sidebar-link`
- **Main index page** — `src/components/pages/FaqPage.astro`: each question sits in a `.faq-card` button-like card. The question title is the `.faq-item` anchor inside it, with category tag chips in `.faq-tags` / `.faq-tag`. Sections use `.faq-section` and `.faq-list`; Essentials stays in its own pinned section above the remaining questions.

## Shared shape (keep the two lists visually consistent)
- Rounded: `border-radius: 6px` (sidebar) / `8px` (main card)
- Bordered: `border: 1px solid var(--card-border-color)`
- Subtle primary tint: `background: color-mix(in srgb, var(--primary) 4%, transparent)`
- Gap separation instead of divider lines: the container is `display:flex; flex-direction:column; gap: 0.35rem` (sidebar) / `0.6rem` (main) — do NOT use `border-bottom` divider rows
- Hover on a main card: raise tint to ~12% and set `border-color: var(--primary)`; the title anchor underlines
- Sizes: sidebar `font-size: 0.85rem; padding: 0.45rem 0.65rem`; main card `padding: 0.75rem 1rem`, title `font-size: 1.05rem`
- Category tags: small rounded chips, `0.75rem`, `padding: 0.15rem 0.5rem`, bordered with the same primary tint; clickable as filters once the page is enhanced.
- Colors come from existing theme vars (`--card-border-color`, `--primary`, `--muted-color`) so light/dark both work.

Do NOT regress to `border-bottom` divider rows or `<ul>/<li>` bullet styling for these two FAQ lists. The searchable toolbar and wrapping category pills around the main list are specified in `references/searchable-index-controls.md`.
