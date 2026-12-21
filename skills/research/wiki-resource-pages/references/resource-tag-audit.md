# Resource tag audit

Use when a resource page has been refreshed or the user asks to check resource tags across the corpus.

## Decision table

| Evidence in the page's own title, summary, or body | Add to `resource_type` |
| --- | --- |
| Ships Agent Skills, a `SKILL.md` package, or installable Claude/Codex skills | `agent skill` |
| Is an MCP server/connector, API, plugin, gateway, CLI, or SDK that must be installed or wired up | `developer tool` |
| A teacher or learner uses it directly as an app | `application` |
| A builder for making apps or lessons | `custom app builder` |
| A set of distinct utilities or classroom activities | `collection of tools` or `collection of activities` |
| A prompt/Gem lesson collection, not an Agent Skills package | `prompt or gem library` |
| A benchmark, corpus, model release, or leaderboard | `dataset or benchmark` |

A page can carry several types. Preserve the existing first type because it determines the index group; append missing types at the end.

## What not to tag

Do **not** add `agent skill` because a guide or prompt library mentions Gemini Skills, Claude Code skills, or a linked skill collection. Add it only when the resource itself ships Agent Skills or a `SKILL.md` package.

## Procedure

1. Scan English pages for candidates:
   `grep -RniE 'agent skill|SKILL\.md|skills add|MCP server|MCP connector|gateway|SDK|CLI' content/en/resources`
2. Compare each hit with its `resource_type:` line and read the page's own summary/body before adding a type. Do not classify from a bare keyword.
3. Sync every changed `resource_type:` line across all `content/<locale>/resources/<slug>.md` twins. `facet_copy.py` accepts concept pages only and refuses resource pages, so loop over the resource twins directly; keep the existing first type in the same order.
4. Run `python3 tooling/scripts/validate-facets.py`, then `python3 tooling/scripts/check-translation-parity.py --page <slug>` for each changed slug. `0 failing` is the pass condition even when stale translations leave warnings.
5. If the page's `url`, `source_code`, or `last_verified` changed too, sync those fields across all twins even though they are not in `FACET_KEYS`; they still render on the translated pages.

A resource page that links an article should use `connected_articles`; the article links back through `connected_resources`. Do not put `[[resource-slug]]` in an article body, because article pages resolve only concept links and the section auditor reports the resource as a missing wikilink target.
