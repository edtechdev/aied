---
name: bulk-translation-execution
description: "Use when running a large bulk translation job."
version: 1.0.0
author: hermes-agent
license: MIT
metadata:
  <AGENT_KEY>:
    tags: [translations, subagents, providers, concurrency]
    related_skills: [locale-coverage-catchup, translation-batch-fanout, delegated-batch-drafting, unattended-wave-pipeline]
---

# Executing a bulk translation job

The content contract for a locale catch-up lives in `locale-coverage-catchup`; the per-locale brief and
audit live in `translation-batch-fanout`. This skill governs the execution layer: how many workers, which
model, and what to check before blaming the translation.

## Choose the documented fan-out

- Load `translation-batch-fanout`, `delegated-batch-drafting`, and `locale-coverage-catchup` **before**
  writing any translation code. They carry the staging contract, the validator and the concurrency cap.
- Do not replace them with a direct API loop because it looks faster. A hand-rolled loop has no staging
  ledger, no central validator, and no fair-share limit; its failures look like translation defects and
  send you debugging the prompt instead of the execution path.
- Before dispatching, report pages, source bytes or words, and expected wall-clock. Hundreds of pages at
  two concurrent children is dozens of waves: set up `unattended-wave-pipeline` and report per wave
  instead of promising the job in one turn.

## Concurrency and provider mechanics

- **Ten children per wave on the paid Nous tier** — the configuration used for the Thai and Polish
  catch-up. Run ten children, each with one or two pages, in a single `delegate_task` call. On the free
  tier (no longer the default here) the cap is two; a wider wave there fails progressively on HTTP 429.
  On the paid tier the failure mode to watch is not concurrency but an unassigned child: every task must
  name its exact source and output path, because a child given only a brief picks its own slug and can
  overwrite a sibling's page.
- **Use `deepseek/deepseek-v4.1-flash-1017`** for translation. It is the model recorded in the `ai_assist`
  block of the Thai, Polish and Persian pages and in the briefs under `draft_work/`. Do not substitute a
  reasoning model for full-page work: when reasoning tokens consume `max_tokens`, `content` is null and
  the page looks like a translation failure.
- **Reload the credential per request in a long batch.** Portal keys rotate hourly; a process that
  caches the token at start gets 401s mid-run and records them as page failures.
- **Diagnose an empty translation before changing the prompt.** If `content` is null or the page is
  missing, read `finish_reason` and `usage.completion_tokens_details.reasoning_tokens`. When reasoning
  tokens equal `max_tokens`, the model spent the whole budget planning and never wrote the translation;
  use a non-reasoning model or section-level calls at that budget.
- **Never trust a model to preserve `[[slug]]`.** Mask links or not, validate the target multiset against
  the English source and re-dispatch pages whose links were dropped or renumbered. A structurally green
  page with missing links is still a broken twin.

## Proven workflow: the Thai/Polish catch-up

`draft_work/ta-brief.md` is the template. It carries the locale constants, the house glossary, the
frontmatter contract (including `translation_of`, `source_updated`, `translation_note`, `contributors`
and the `ai_assist` model) and the exact parity command. Commits `3c11d387e`, `e302b13cd` and
`f74f8592c` show the shape: ten children per wave, roughly nineteen pages per wave, each commit carrying
`AI-Model: deepseek/deepseek-v4.1-flash-1017`. Copy that brief, replace the locale constants and
glossary, and give every child its explicit slugs.

## Stop conditions

- A batch is done when the locale parity gate reports zero failing pages — not when the queue is empty or
  when every child reports success.
- Count installed, staged and remaining pages from the filesystem, not from dispatch status.
