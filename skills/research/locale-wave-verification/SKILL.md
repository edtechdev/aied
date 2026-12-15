---
name: locale-wave-verification
description: "Use when verifying a locale wave before push."
version: 1.0.0
author: hermes-agent
license: MIT
category: research
metadata:
  <AGENT_KEY>:
    tags: [localization, parity, gates, push, subagents]
    related_skills: [locale-delta-porting, translated-body-swap, translated-twin-repair, wiki-gate-suite-triage]
---

# Verifying a locale wave before it ships

Use after a wave of translated twins lands (or a page family gains a paragraph in every locale) and
before reporting it done or pushing. `locale-delta-porting` covers producing the deltas and
`translated-body-swap` covers installing bodies; this skill is the proof step, because three separate
things in this workflow report success while the build is red.

## The stale stamp turns real failures into warnings

`check-translation-parity.py` compares a twin to English only when the twin's `source_updated` is at
least the English page's `updated`. A twin with an older stamp is reported as a WARNING, so a page
family can read `0 failing, 44 warnings` while its twins are missing whole paragraphs.

- Install the body, then set `source_updated` to the English `updated` AND `updated` to now, then
  re-run the gate. The `FAIL`s that appear are the drift the stale stamp was hiding, and they are the
  work.
- Never set `source_updated` on a twin whose content did not actually change — that is how a real gap
  becomes invisible.
- A non-zero warning count is a reading task, not a pass: pull one warning's detail before deciding the
  wave is clean.

## `--changed` cannot see what the wave did not touch

`run-gates.py --changed` evaluates the files in the diff. A wave that ports one paragraph leaves the
rest of each page family untouched, so the gate that would catch a stale sibling never runs — and CI
evaluates everything, which is why the local run passes and the pushed run fails with the deploy
skipped.

```bash
cd <WIKI>
PYTHONPATH=tooling/scripts python3 tooling/scripts/check-translation-parity.py --page <slug> --strict
PYTHONPATH=tooling/scripts python3 tooling/scripts/check-translation-parity.py --page <other-slug> --strict   # every page family the wave touched
python3 tooling/scripts/run-gates.py --changed   # inner loop
python3 tooling/scripts/run-gates.py             # the proof, before any push
```

Run strict parity for **every** page family in the wave, FAQ pages included: a concept-shaped wave
usually carries FAQ twins too, and those are the ones that get skipped.

## A cached suite run is not a verification

The runner caches each successful gate in `.astro/gates-cache.json` against a fingerprint, and a
locale-only wave can leave that fingerprint unchanged: after installing a translated page family the
suite printed `OK — all 0 gate(s) passed, 30 cached` — a green-looking line that executed nothing, on a
tree whose locale files had all just changed. Read the COUNT, not the word OK: `all 0 gate(s) passed`
means the cache answered every gate, and `N cached` is the only work the run did.

```bash
python3 tooling/scripts/run-gates.py --cold      # ignore the cache; this is the proof run
```

Use `--cold` for the verification run after any wave that touched only `content/<locale>/`, and expect
the usual gate total (`all 30 gate(s) passed` here). A translated-only change is exactly the case where
a cache keyed on the English corpus looks current, so treat the uncached run as the only evidence — the
same reasoning that makes `--changed` insufficient one section above.

## Children verify their own diff, not their own placement

A child returning "insert-only diff, +2/-0, every other byte identical" can still have put the paragraph
in the wrong section or glued it to the previous block. Both are invisible to a line diff and both fail
parity.

- **Place paragraphs as their own block.** A single `\n` between the new paragraph and the previous one
  makes them one markdown block: the section's block tuple stays one short (`(3, 0)` against English
  `(4, 0)`) while all the text is present. Require a blank line on both sides.
- **Anchor on the FOLLOWING heading, not the preceding block.** The brief form that works is "the last
  block of `## <section>`, immediately before the next `## `". Briefs that say "after the block that
  translates <previous sentence>" produce paragraphs in the neighbouring section.
- **Read the block tuples per section, not the link count.** A twin can pass the wikilink multiset and
  still be one block short in the right section and one block long in the next.
- **Treat a child's "one judgement call to flag" as unfinished work.** A child reporting that it placed
the bullet where the brief said rather than where English has it is telling you the file is wrong.

## Repair order when the gate names a subset

When most children report clean and the gate disagrees, fix in this order: wrong section or glued block
(move the block, do not re-translate), then missing link wraps, then blocks ported from earlier English
rounds. Re-run the gate after each pass — it prints only its first differences per page.

## Fallbacks worth taking

- **A single remaining locale is cheaper by hand than by dispatch.** One locale missing one bullet is a
  short scripted insert; a delegated round trip costs minutes of latency plus a fresh verification pass.
  Say plainly in the report which locale you wrote yourself, since that text has had no second reader.
- **Report per page, not in aggregate.** "32/32, 18/18, 18/18, 32/32, all 0 failing and 0 warnings, full
  suite green" tells the user the wave is finished; "all pages clean" does not.
- **List which gates you actually ran.** Saying `run-gates --changed` passed when the full suite was
  never run is the specific overclaim that produced a red build here.

## After the push

Watch the run rather than assuming green:

```bash
gh run list --branch main --limit 3 --json databaseId,headSha,status,conclusion -q '.[] | [.databaseId,.status,.conclusion,.headSha[0:9]] | @tsv'
gh run view <id> --log-failed 2>/dev/null | grep -E "FAIL|error" | head -20
```

A failed build skips the deploy, so the live site still serves the previous content: say that explicitly
instead of reporting the push as published.

## Absorbed skills

These were separate skills; their full procedures are preserved here so the catalog stays one entry per job.

- `translation-wave-gate-coverage` — Use when a translated wave needs coverage proof; full procedure: `references/absorbed-translation-wave-gate-coverage.md`.
