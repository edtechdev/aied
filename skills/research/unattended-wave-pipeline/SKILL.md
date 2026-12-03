---
name: unattended-wave-pipeline
description: "Use when a long fan-out runs unattended across many ticks."
version: 1.0.0
author: hermes-agent
license: MIT
category: research
metadata:
  <AGENT_KEY>:
    tags: [subagents, cron, fanout, resumability]
    related_skills: [locale-coverage-catchup, fanout-staging-queues, dynamic-workflow]
---

# Unattended wave pipelines

Work too large for one turn — hundreds of pages translated or drafted — runs as repeated
waves on a schedule. The parent's job is to make every wave **resumable, self-limiting and
verifiable**, so a crashed tick, an overlapping tick or a stopped job costs one wave rather
than the run.

## The four files that make it resumable

Keep them in one scratch directory and let scripts, not the agent, decide what comes next:

- `plan.json` — the whole job, split into tasks by size (source bytes, not page count).
- `ledger.json` — what has been installed. The installer appends; a re-delivered task is
  skipped, never reinstalled.
- `status.py` — prints `IN PROGRESS` or `COMPLETE` plus remaining work. The scheduled job's
  first step is this script; on `COMPLETE` it replies one line and stops.
- `wavegen.py` — prints the next N tasks as JSON **and** skips tasks whose outputs already
  exist on disk or in staging, so an overlapping tick cannot duplicate a wave.

## One wave, in order

1. `status.py` — stop early if complete.
2. `wavegen.py` — take the next tasks; if the array is empty, stop.
3. One `delegate_task` call, one child per task, each context naming its exact inputs and
   outputs. In a cron session `delegate_task` blocks and returns the results in the same
   call; in an interactive session it goes background, so install from the results message
   instead of assuming.
4. Validate and install centrally (see the validator rules in `locale-coverage-catchup`),
   then run the gate suite over what changed.
5. Commit locally. Never push — push is its own authorization, and an unattended job has
   none.

## Pitfalls

- **A job that fires on a short interval must not depend on tick length.** If a wave takes
  longer than the interval, ticks overlap; the on-disk skip in `wavegen.py` is what keeps
  the queue honest, not the schedule.
- **Bookkeeping written before dispatch is a lie if the wave fails.** Mark tasks in flight
  only after their outputs exist, or regenerate the skipped set from the filesystem each tick.
- **A staged file the validator cannot trace to a source must be skipped with a note.** An
  installer that refuses the whole batch while any file fails deadlocks the run on one stray
  temp file.
- **Deliver one line per wave.** These jobs post into a chat every few minutes; a paragraph
  per tick trains the reader to ignore them. Report installed counts, the running total, and
  the next items.
