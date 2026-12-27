---
name: facet-change-locale-propagation
description: "Use when an English facet list changes and twins must match."
category: research
---

# Facet changes propagate to every translated twin

Every facet key in `FACET_KEYS` — `connected_*` lists, `resource_type`, `technology`, `audience`,
`foundations` and the other typed facets — is compared **byte for byte** by
`tooling/scripts/check-translation-parity.py`, for every locale that has a twin. So one added slug on
`content/en/concepts/<host>.md`, or one added value such as `agent skill` on a resource's
`resource_type`, turns the English edit into a whole-family failure: 42 twins for a long-established
page, all failing, none of them wrong. Sync the exact line into every twin in the same edit, even
when the prose translations are not being refreshed.

The failure mode is what makes this worth a skill: the gate names the twins, never the English line
that caused it. A session that sees "24 failing" reads it as translation debt and defers it, when the
fix is a one-line copy in 24 files.

## Procedure

1. **Read the twins' count before editing English.**

   ```bash
   ls content/*/concepts/<host>.md | wc -l     # en + one twin per locale
   ```

   If the number is large, decide up front whether the English edit is worth a 42-file commit or
   whether the flux belongs elsewhere (a body sentence, a `references/` note) until the next
   translation batch.

2. **Edit English, then copy the identical line into each twin.** `tooling/scripts/facet_copy.py` does
   this across every locale and refuses to invent a line the English page does not carry:

   ```bash
   LINE=$(grep -m1 '^connected_articles:' content/en/concepts/<host>.md)
   python3 tooling/scripts/facet_copy.py <host> "$LINE" --dry-run --replace   # then without --dry-run
   ```

   Use the same call for a non-`connected_*` facet such as `discipline:` when an overview page gains a discipline value; the parity gate compares those lines byte for byte too. Pass the exact English line (`grep -m1 '^discipline:' ...`) and `--replace`.

   **The key existing is not the same as the value matching.** Without `--replace` the tool skips every
   twin that already has the key, which is the common shape once a concept has been ingested into before:
   the list is present but one slug short, the parity gate still fails on equality, and the run reports
   `added: 0` as if the family were clean.   Use `--replace` whenever English gained a value rather than a
   key. Hand-writing the copy is only for the case the script reports as `failed` (a twin with no
   `connected_*` anchor to place the line after): insert there after the last existing `connected_*` line
   rather than at the top, because key order is part of the comparison in some gates.

   **A touched English page can surface an older `connected_concepts` mismatch that your weave did not write.** Installing a weave updates `connected_articles` across the twins, but if the English page already carried a stale addition in `connected_concepts` (or any other `connected_*` facet), changing that page now makes the parity gate compare the whole family and fail every twin. Sync the exact English line for that key as well, not only the key your script touched:

   ```bash
   python3 tooling/scripts/facet_copy.py <host> "$(grep -m1 '^connected_concepts:' content/en/concepts/<host>.md)" --replace
   ```

   Then rerun parity for the page and stage the twins. The gate names the twins, so read one failure's full line (`facet connected_concepts differs from English`) before assuming the prose is stale.

   **On a locale-scoped task, the script is not scoped.** `--replace` rewrites every twin that exists,
   including locales outside the task. Run `git status` right after it: either keep and verify the whole
   propagation in the commit, or revert the out-of-scope twins with `git checkout -- <paths>`. Leaving
   them modified but unstaged mixes a translation wave's diff with an unrelated facet sync.

3. **Verify per page, not per corpus.**

   ```bash
   python3 tooling/scripts/check-translation-parity.py --page <host> --locales <all but en>
   ```

   Read the last line: `0 failing` is the target. Warnings that pre-date the edit (`source_updated`
   older than English `updated`) are not yours, and you must not stamp them — the prose still
   differs, and a stamp converts real debt into a lie the next audit believes.

4. **Commit the facet copy with the English edit.** Splitting them leaves one commit where 42 twins
   fail, which blocks a clean gate run and invites a well-meaning later session to "fix" the wrong
   thing.

## Why a green gate can still hide it

`run-gates.py` scopes translation parity to pages changed against HEAD. Once the English edit and the
stale twins are both committed, nothing is changed, the gate passes, and the debt is invisible until
the next English edit to that page surfaces it again. Check parity for the page after committing, not
only before.

## Relationship to the repair skills

`parity-mechanical-repair` owns the repair half — facet drift, dropped links, delimiter gluing. This
skill is the same defect seen from the English side, before a wave is briefed: it exists so a facet
addition is propagated at the moment it is made rather than discovered as "failing twins" later.
