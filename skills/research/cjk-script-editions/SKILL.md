---
name: cjk-script-editions
description: "Use when a CJK-script locale ships EPUB/PDF or a cover."
version: 1.0.0
category: research
metadata:
  <AGENT_KEY>:
    tags: [localization, epub, pdf, cjk, fonts]
    related_skills: [offline-book-localization, new-locale-offline-edition, wiki-epub-export]
---

# CJK-script locale editions

Narrow companion to `offline-book-localization`: that skill covers every script and the RTL/cover traps.
This one is the Chinese / Japanese / Korean case, where a book can render every character and still be
typographically wrong for the locale.

## One code point, four glyphs

Noto CJK bundles JP / KR / SC / TC (and HK) faces in one `.ttc`. They share most code points and disagree
on glyph shape, so **Simplified, Traditional, Japanese and Korean all render without tofu in any of the
faces** — a coverage check cannot see the defect. Traditional Chinese in an SC face reads as mainland
typography; Japanese in an SC face reads as Chinese forms. Route the locale explicitly.

| locale | face | `.ttc` index |
| --- | --- | --- |
| `zh` | SC | 2 |
| `zh-hant` | TC | 3 |
| `ja` | JP | 0 |
| `ko` | KR | 1 |

## Simplified and Traditional are separate twin sets

`zh` and `zh-hant` are independently maintained translations, not one converted from the other: their
wording, titles and notice strings differ. Updating parity for one leaves the other stale, so feed the
same English delta to separate child batches and never OpenCC a finished Simplified page over a
Traditional twin. Keep each locale's own notice and terminology.

## Wire the face in four places, not one

In `tooling/build-epub.py` a CJK locale needs all four; fixing three ships a book that is half right:

1. **Notice page style** — `NOTICE_FONT`, chosen next to the RTL branch. Otherwise the notice page falls
   back to the SC stack.
2. **Body CSS stack** — the `script_rule` font-family list. It must name the locale's own face; a stack of
   only SC/JP/KR resolves Traditional text through SC because SC is present and first.
3. **Cover rasterizer** — `CJK_FACE_INDEX` in the Pillow cover path. A locale missing from that dict gets
   `index=0` (Japanese) and its cover is drawn in the wrong regional forms.
4. **PDF print stylesheet** — `tooling/pdf-style.cjk.css` is a separate WeasyPrint sheet whose font stacks
   hardcode SC first. The loader must include `zh-hant` as well as `zh`, `ja`, and `ko`; otherwise the
   `zh-hant` PDF falls through to JP or SC even when the EPUB looks right. Pass a locale-specific copy with
   the SC family names replaced by `CJK_FACE_CODE` (or add an explicit TC-first sheet).

Define one `CJK_FACE_CODE` / `CJK_FACE_INDEX` pair near the locale setup and read it in both CSS sites and
the print sheet, so a new CJK locale is one dict entry rather than four edits.

## Interpolate CSS with `.replace`, never an f-string

These CSS blocks are plain triple-quoted strings. An f-string breaks the moment the block grows a brace
(`@media`, a class rule, `nav#toc * { … }`) — and a language server may mis-report CSS inside an f-string as
Python names, which reads as a false positive but hides a real trap. Use a sentinel:

```python
css = """… 'Noto Serif CJK __CJK__', 'Noto Serif CJK SC', 'Noto Serif CJK TC' …""".replace('__CJK__', CJK_FACE_CODE)
```

## Verify the artifact, not the branch

Render a body page and read a character whose regional forms differ (Traditional 說/骨/直 against Simplified
说), and open the generated cover PNG. Font presence, a clean compile, and a fontTools coverage count are all
compatible with the wrong face. For a PDF, confirm the embedded font names too — `pdffonts` must show
`NotoSerifCJK-TC` for `zh-hant` (and `SC` for `zh`), not `JP` or `SC` inherited through a fallback stack.

The generated-date line is another locale branch to verify. A `zh-hant` branch falls through to the English
`Month D, YYYY` template when only `zh` is listed in `_LOCALIZED_MONTHS` or in the date-format condition;
add `zh-hant` to both and check the notice page text for English month names.

## Before the edition can build

The locale also needs its i18n block (`offlineTitle`, `offlineNotice`, nav landmarks) and complete content;
this skill fixes what the book looks like, not whether it has pages. Check the locale's concept coverage
first — an edition built from a quarter-full locale builds fine and is simply wrong.
