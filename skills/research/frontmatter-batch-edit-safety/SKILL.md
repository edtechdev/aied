---
name: frontmatter-batch-edit-safety
description: "Use when a script batch-edits YAML frontmatter."
version: 1.0.0
author: hermes-agent
license: MIT
category: research
metadata:
  <AGENT_KEY>:
    tags: [frontmatter, yaml, batch-editing, verification]
    related_skills: [markdown-frontmatter-editing, corpus-frontmatter-batch-edits, locale-translation-closeout]
---

# Safe scripted frontmatter edits

Use when a regex, migration, translation stamp, or bulk metadata fix rewrites YAML frontmatter
across many markdown files. Frontmatter is parsed before the page body, so one malformed line can
make a whole batch invisible even when the prose is correct.

## Procedure

1. **Snapshot the changed set.** Build the file list from `git diff --name-only` (or the explicit
   write list), not from a directory glob; translated pages, redirects, and generated files often
   share the same shape but are not all in scope.
2. **Replace whole lines.** For a scalar key, match the complete line (`^updated:.*$`) or parse the
   frontmatter with a YAML parser, change the value, and serialize it. Never match only the value
   prefix and substitute a new quoted string; the old closing quote remains.
3. **Parse every changed file immediately.** Run `yaml.safe_load` on the text between the first two
   `---` delimiters for all changed files. Do this before any content gate, because those gates may
   skip or report pages they cannot parse.
4. **Check the repo's frontmatter gate.** Run the date/frontmatter validator (for the wiki,
   `check-frontmatter-dates.py`) after the direct YAML check. A parser pass proves syntax; the gate
   proves the project's date and key invariants.
5. **Verify semantics, not just syntax.** For translated pages, `source_updated` is the English
   revision being translated; `updated` is when the translation was edited. Set `source_updated`
   from the English `updated` and `updated` to the translation edit time only after body parity is
   clean. For ordinary pages, preserve the project's timestamp field convention.
6. **Run the content gates last.** Re-run parity, link checks, or other scoped gates over the same
   file set; report the actual `Compared`/pass line, not a count inferred from a capped printer.

## Pitfalls

- **A timestamp regex that stops before the closing quote leaves `...""`.** Every affected page then
  fails YAML parsing. Match the whole line or use a YAML parser; after a batch stamp, parse every
  changed frontmatter and run the project's date gate before committing.
- **A green content gate does not prove the frontmatter is valid.** Parity and link checkers may
  operate on a parsed subset or skip unparseable pages. YAML validation is a separate, mandatory
  check.
- **Do not conflate source version with local edit time.** Bumping `updated` can make a page look
  current while the translated body still trails the source; inspect `source_updated` for currency
  and stamp only after body verification.
- **A capped failure printer hides work.** If the checker prints `... and N more failing page(s)`,
  re-run with a larger `--limit` and enumerate the unique page list before planning or claiming
  completion.
- **Line-wise rewrites can lose delimiter newlines.** Rebuild as `'---\n' + frontmatter + '\n---' +
  body` and assert the two delimiters are present.
