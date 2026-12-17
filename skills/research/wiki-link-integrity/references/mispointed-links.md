# Mispointed wikilinks: audit, retarget, and gate cleanup

A mispointed link is `[[target|display]]` where the visible `display` names a different concept page (or contains a concept phrase owned by another slug). The link looks plausible on the page but routes the reader to the wrong node. The registry — `concepts.registry.yaml` titles and aliases — is the ownership authority.

## When to use

Use this reference when someone questions why a phrase links to a particular concept page, when an audit reports display/target mismatches, or when concept pages have newly claimed aliases that older links still route to an umbrella page. Do not use it to rewrite deliberate product names, ambiguous acronyms or narrow targets that the surrounding sentence actually supports.

## Inventory before editing

1. Start with the repo audit:

   ```bash
   python3 tooling/scripts/find-mispointed-links.py --locales en --pairs
   python3 tooling/scripts/find-mispointed-links.py --locales en
   ```

   It compares the **exact** display text with every concept title/alias, groups by `target -> owner`, and reports counts. It does not catch compound labels such as `[[learner-identity|lifelong learning record]]`, where the owning phrase is only part of the display.

2. Audit compound labels separately. For every piped link whose target is a concept, check the display against the registry:
   - exact title/alias match; then
   - contained multiword concept phrases, matched with word boundaries (`(?<![a-z0-9])phrase(?![a-z0-9])`).

   Load only unique display strings, not every link occurrence; this keeps the scan to seconds rather than minutes.

3. Review by pattern with a context window. A link is likely correct when the target concept's own title/alias appears around the link (for example `human-in-the-loop [[human-ai-collaboration|collaboration]]`). A link is likely wrong when the display names another page while the surrounding text says nothing that supports the old target. Keep deliberate aliases: product names (`ChatGPT` on `conversational-ai`), ambiguous acronyms (`PBL`), generic fragments (`agents`, `trust`, `simulation`, `regulation`), and cases where the target is the narrower concept the sentence is actually discussing.

4. Prioritize links stranded by newly promoted concept pages. When a new concept page claims an alias that older pages used for an umbrella target, every existing link with that display becomes mispointed. Find recent owner pages:

   ```bash
   git log --format='%ad' --date=short -- content/en/concepts/<slug>.md | tail -1
   ```

   Compare the owner's first commit date with the previous sweep. Retargeting the patterns whose owner was created after that sweep usually clears the bulk (categories, languages, disciplines, assessment constructs) and leaves the old deliberate patterns for a separate judgment.

5. Decide per pattern, then apply per occurrence. Keep the display text unchanged unless the sentence needs a split; apply `[[old|display]] -> [[new|display]]` with an assertion that the old string was present. A text-level replace that ignores context is how narrow senses get moved. If a display is a compound that genuinely needs two concepts, split it into two adjacent links rather than nesting.

## What changes after a bulk retarget

Run the gates while the edits are uncommitted (`run-gates.py --changed --cold`); the short list below is the normal fallout, not a sign the retarget was wrong.

- **Concept-screen candidates.** Every new target link becomes a candidate on changed articles created since the screening cutoff. Append the candidate to the existing `concept-screen.yaml` entry's `no_change` list — never add a second entry for the article. If a candidate is a declared discipline/level page, the reason must carry page-specific grep evidence in the form `slug ('keyword' N)` within 220 chars after the slug. Parse `check-concept-screen.py --changed` output to batch these additions.
- **First-mention gate.** Retargeting the only synthesis link to a declared concept can leave that concept named but unlinked. Add a `[[concept|display]]` link at its first genuine mention in the synthesis, or keep that occurrence on the declared concept when the sentence really is about it.
- **Concept integration.** If a concept page's `connected_articles` lists an article whose screen record marks that pair `no_change`, `check-concept-integration.py --changed` reports a bare list entry. Remove the article slug from the concept page's `connected_articles` and sync the facet line to twins with `facet_copy.py <host> 'connected_articles: [...]' --replace`; do not invent a narrative weave for a dismissed pair.
- **Concept prose.** `check-concept-prose.py --changed` canonicalises wikilinks before comparing lines, so a line whose link target changed counts as newly added; pre-existing duplicate sentences on that line can fire. Edit the sentence to remove the duplication, then re-run.
- **Stamping.** Bulk edits need one `updated` timestamp and an `ai_assist` revision entry on changed English pages. Preserve the opening `---` newline when rebuilding frontmatter (`'---\n' + '\n'.join(lines)`), then run `check_concepts.py`: a delimiter fused to `title:` makes frontmatter read as `None` and produces a wall of registry errors. Verify dates with `check-created-dates.py` after the commit.

English body retargets leave translation parity warnings for twin link multisets; if the scope includes translated pages, align the same target occurrence by index and keep the translated display. Facet changes such as `connected_articles` must always be copied to every twin with `facet_copy.py` — the parity gate compares those byte for byte.

## Reporting the sweep

Report the number of links/pages changed and the gate result. Remaining audit hits are not automatically defects: list the deliberate keep classes (product names, ambiguous acronyms, fragments, narrower-target contexts) instead of forcing the report to zero. A reported single link is evidence of a class; check other pages, collections and locales before closing.
