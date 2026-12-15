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
3. **Insert into a list-of-mappings key at the END OF ITS ITEMS, never at the end of the block.**
   `ai_assist` (also `reviewed_by`, and any `- model:`/`- name:` list) occupies a range, and the
   frontmatter continues afterwards with scalar keys such as `confidence`, `reviewed_by` or
   `connected_*`. Appending the new items just before the closing `---` puts a `  - model:` line at
   mapping level, which parses as a stray sequence and breaks every file the pass touches. Locate the
   key line and walk forward while the line starts with a dash or with deeper indentation than the
   key — **stop at the first line that begins a new key at column 0**, blank line or not, because
   frontmatter keys are frequently written with no blank line between them and a walk that stops
   only at an empty line runs through `connected_articles:` and inserts after it. Handle the key
   being absent altogether — a concept page can carry no `ai_assist` at all — by writing the key
   and its items at a position that keeps English key order, and always parse the result afterwards.
   `scripts/insert_list_item.py <page> <key> --item '  - model: …'` performs this insertion, the
   absent-key case and the re-parse before writing; run it rather than re-deriving the walk, and give
   it one `--item` per line of the entry so a mis-indented line raises instead of landing.
4. **Parse every changed file immediately.** Run `yaml.safe_load` on the text between the first two
   `---` delimiters for all changed files. Do this before any content gate, because those gates may
   skip or report pages they cannot parse.
5. **Check the repo's frontmatter gate.** Run the date/frontmatter validator (for the wiki,
   `check-frontmatter-dates.py`) after the direct YAML check. A parser pass proves syntax; the gate
   proves the project's date and key invariants.
6. **Verify semantics, not just syntax.** For translated pages, `source_updated` is the English
   revision being translated; `updated` is when the translation was edited. Set `source_updated`
   from the English `updated` and `updated` to the translation edit time only after body parity is
   clean. For ordinary pages, preserve the project's timestamp field convention.
7. **Run the content gates last, then the frontmatter gate again.** Re-run parity, link checks, or
   other scoped gates over the same file set; report the actual `Compared`/pass line, not a count
   inferred from a capped printer. A frontmatter stamp that lands *after* the date gate has already
   run is unstamped as far as the gate knows — make `check-frontmatter-dates.py` the last command
   before the commit, after every insertion, so an unparseable head cannot ship inside an
   otherwise green batch.

## Pitfalls

- **A new list item appended at the end of the frontmatter assumes that list is the last key.** It
  usually is not: an appended `  - model:` block lands above `connected_*` and every later parse
  fails with "expected a mapping but found a sequence start". Insert after the block's own last item,
  and re-parse each file in the same pass so the breakage surfaces before the batch moves on.
- **Walking to the next blank line is not walking to the end of the list.** Where keys run together
  with no blank separator, the walk crosses into the next key and the entry lands between keys,
  which YAML rejects only at that point in the file — a validator that reports "expected <block
  end>, but found '<scalar>'" with a column deep inside one line is usually this, not a quoting bug.
- **Duplicate identical items are as bad as malformed ones.** Re-running an append without checking
  for an existing entry with the same model, role and date leaves two identical blocks; dedupe by
  comparing the item's own lines, not by counting items.
- **A stamp script that throws halfway has stamped halfway.** Handle the absent-key case explicitly
  (a page can carry no `ai_assist:` at all) instead of asserting a shape, and have the script report
  per file (`repaired`, `created`, `skipped`): a crash on the second file leaves the first rewritten,
  and the obvious retry rewrites it a second time.
- **A timestamp regex that stops before the closing quote leaves `...""`.** Every affected page then
  fails YAML parsing. Match the whole line or use a YAML parser; after a batch stamp, parse every
  changed frontmatter and run the project's date gate before committing.
- **Do not hand-roll the list-block match with `(?ms)` and `.*`.** Under DOTALL `.*` is greedy
  across newlines, so `^ai_assist:\n((?:[ \t]+.*\n?)*)` swallows every following top-level key and
  the new entry lands at the foot of the frontmatter — the exact break the step-3 walk exists to
  prevent. A page whose frontmatter gained scalar keys after the list (a later repair of
  `page_kind`, `audience`, `source_depth`) is the one that reveals it. Use
  `scripts/insert_list_item.py`, or load/serialize the frontmatter with a YAML parser and
  `safe_load` the result again before writing.
- **A green content gate does not prove the frontmatter is valid.** Parity and link checkers may
  operate on a parsed subset or skip unparseable pages. YAML validation is a separate, mandatory
  check.
- **Do not conflate source version with local edit time.** Bumping `updated` can make a page look
  current while the translated body still trails the source; inspect `source_updated` for currency
  and stamp only after body verification.
- **A mechanical BODY edit still counts as a narrative change.** Escaping a `$`, re-wrapping a paragraph or
  de-listing a bullet rewrites bytes the updated-bump gate hashes, so a concept page edited that way fails
  `check-concept-updated-bump.py --changed` while its prose reads unchanged and the frontmatter pass touched
  nothing. Bump `updated` in the same pass for every page whose body bytes moved, and re-run the bump gate
  after the body fix rather than before it.
- **A writer that always stamps `created` destroys provenance on pages that already exist.** A script
  that builds frontmatter and then writes the destination sets `created` to its own run clock whether
  or not the file was there before, so a re-install or a re-generate over a two-week-old page moves
  its birth date to today. No gate catches it: the date validator only requires `created` to precede
  the commit, and today's value does. Read the destination first when it exists and carry its
  `created` through unchanged, bumping only `updated`; then confirm with `git diff` that a batch which
  was supposed to touch a timestamp line did not also rewrite `created`. Same rule for any
  overwrite-in-place script: what the file already said about its own history outranks what the
  script knows.
- **A capped failure printer hides work.** If the checker prints `... and N more failing page(s)`,
  re-run with a larger `--limit` and enumerate the unique page list before planning or claiming
  completion.
- **A hand-rolled list insert can leave a blank line before the closing `---`.** Stopping the
  block walk at the last indented item and re-slicing the tail reproduces the newline that sat
  between the list and the delimiter, so the file ends `agent: ...\n\n---\n`. YAML still parses,
  but every page in the batch gains a spurious blank line in its diff and a later script that keys
  on `\n---` is one edit from mis-slicing. Strip it once over the batch with
  `re.sub(r'(    agent: hermes-agent\n)\n---\n', r'\1---\n', t)`-style cleanup (or use
  `scripts/insert_list_item.py`), and inspect one page's `git diff` before stamping the rest.
- **Line-wise rewrites can lose delimiter newlines.** Rebuild as `'---\n' + frontmatter + '\n---' +
  body` and assert the two delimiters are present.
