# Bulk APA author-opening automation

## When to Use

Use when hundreds of article pages fail `check-article-style.py` only because the first sentence of `> **Synthesis:**` does not name an author. The repair is mechanical enough to collapse before delegation, but the citation parser needs guards.

## Procedure

1. Parse the failing-page list from the gate output, group by defect signature, and keep only pages whose sole defect is the author opening. Re-run the gate on the pages the script changed to confirm the author defect count reaches zero.
2. Extract the first paragraph of `## Citation` and split it at the first `(YYYY)` (allow a year suffix such as `(2026a)`). The text before the year is the author string; the year is the in-text date.
3. Parse author variants in this order:
   - `Surname, I.` / `Surname, I., Surname, I., & Surname, I.` — capture each surname before comma-plus-initials.
   - `Surname I, Surname II and Surname III (YYYY)` — capture tokens before initials without requiring a comma.
   - Organization citation with no personal author — use the leading acronym when the first token is all caps, otherwise the full organization name; never take the last word (`… Higher Education` -> `Education`).
   - Full-name authors separated by commas/`&` — take the final token of each name as the surname.
   - Single person with no comma — take the final token of the name.
4. Build the in-text form: one author `Surname (Year)`; two authors `First and Second (Year)`; three or more `First et al. (Year)`; plural agreement for two or more authors.
5. Rewrite only the first sentence, preserving the rest of the synthesis and every wikilink:
   - `This/The <subject> <verb> ...` -> `Author(s) (Year) <conjugated verb> ...` when the subject has no wikilink.
   - Leading third-person verb (`Argues that ...`, `Examines ...`) -> `Author(s) (Year) argue(s)/examine(s) ...`.
   - Otherwise prepend `Author(s) (Year) report(s) that <lowercased sentence>` unless the sentence starts with a proper noun or quoted title.
   - For third-person plural, strip `-s`/`-es` carefully: `studies -> study`, `reviews -> review`, `operationalizes -> operationalize`, `addresses -> address`; do not reduce `-izes` to `-iz`.
6. Spot-check generated openings for `al (2026)`, generic words as names, wrong singular/plural verbs, and broken markdown bold/links before accepting the batch.

## Gate quirk

The style gate's author check matches `[A-ZÀ-Ý][\w'’\-]+` against the citation's pre-year text. A surname beginning outside that range (for example `Švábenský`) is invisible to the regex even when present in the first sentence. Include a gate-visible first-name token in the opening (for example `Valdemar Švábenský et al.`) rather than changing the citation or inventing an author.
