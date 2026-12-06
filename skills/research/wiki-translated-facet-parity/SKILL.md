---
name: wiki-translated-facet-parity
description: "Use when editing wiki frontmatter facets across locales."
category: research
version: 1.0.0
author: hermes-agent
license: MIT
metadata:
  <AGENT_KEY>:
    tags: [wiki, frontmatter, parity, locales, connected-lists]
    related_skills: [connected-list-facet-migration, locale-parity-audit, parity-mechanical-repair, wiki-ingest-verification]
---

# Syncing a frontmatter facet across translated twins

Parity compares frontmatter values across locales, and some fields are compared as ordered lists.
An English-only edit to one of those fields is a broken change even when every English gate is green.

## When to Use

- Adding or removing a `connected_articles` or `connected_concepts` slug on a translated page.
- Changing `resource_type`, `access`, `level`, or another enum/list facet on an English page that
  has translated twins.
- A push or CI run fails with `facet <name> differs from English` on many locale pages.

## Procedure

1. **Find the twins before editing the English page.** For a concept:

   ```bash
   ls content/*/concepts/<slug>.md | grep -v '/en/'
   ```

   The count varies by page age (23 and 42 both occur); read the gate's count rather than assuming.
2. **Read the English value once.** For an inline list:

   ```python
   import re
   m = re.search(r'^connected_articles: \[(.*)\]$', english_text, re.M)
   english_slugs = [s.strip() for s in m.group(1).split(',') if s.strip()]
   ```

3. **Apply the English value, not a local append, to every twin.**

   - If the twin's list equals the English list minus the new slug, appending the slug is safe.
   - If the twin has drifted (it is missing an earlier slug, or the order differs), replace the
     entire `connected_articles:` line with the exact English line. Appending to a drifted list
     leaves parity failing for the earlier difference.
   - Slugs are never translated. Do not reorder or localize them.

4. **Run the page-scoped parity gate for every edited concept:**

   ```bash
   PYTHONPATH=tooling/scripts python3 tooling/scripts/check-translation-parity.py --page <concept-slug>
   ```

   It takes the **slug**, not a file path. Require `0 failing`. `wikilink target multiset differs`
   and `paragraphs per section` warnings are stale-body debt and do not block; a `facet ... differs`
   line is a failure that must be repaired.
5. **Do not sync narrative fields.** `updated`, `ai_assist`, and translated prose are not parity
   facets; changing them across twins is a separate content operation. Only equalize the field the
   English edit actually changed.

## Pitfalls

- **A new `connected_articles` slug is a cross-locale edit.** It is easy to add the slug to the English
  page and stop when the English gates pass; every twin then fails at push time with `facet
  connected_articles differs`.
- **`--changed` can skip the parity gate.** The scoped suite may list translation parity as not run
  when no change of that page kind is detected. Run `--page <concept>` explicitly after any facet edit;
  do not read the absent gate as green.
- **Appending to every twin is not a general fix.** It works only when the twin already matched the
  English prefix. Copying the English list in full repairs both the new slug and pre-existing drift in
  one pass.
- **English pages are not twins of themselves.** Exclude `/en/` from the file list so the English line
  is not rewritten from a stale read.

## Related

Connected-list semantics and the frontmatter migration: `connected-list-facet-migration`.
Full locale-parity diagnosis: `locale-parity-audit` and `parity-mechanical-repair`.
Pre-commit ingest checks: `wiki-ingest-verification`.
