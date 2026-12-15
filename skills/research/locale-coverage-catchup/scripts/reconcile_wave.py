#!/usr/bin/env python3
"""Reconcile a dispatched catch-up wave against what actually exists on disk.

A wave that returns fewer pages than it was dispatched for leaves no record of the
shortfall: children that died stage nothing and their reports may not arrive at all.
This walks the plan (the same JSON the tasks were cut from), the staging tree and the
installed content tree, and prints one row per page so the parent can install what is
there and re-dispatch exactly what is not.

Usage:
  reconcile_wave.py PLAN.json --start 75 --end 84 \
      --staging <AGENT>/cache/scratch/ms-tl-catchup/staging \
      --repo <WIKI> --locales ms tl [--collection concepts] [--queue FILE]

PLAN.json maps a locale key to a list of tasks, each a list of slugs (a task index is
its position). --start/--end are inclusive task indexes; omit both to walk the whole
plan. --queue appends the missing rows in dispatchable form to FILE.
"""

import argparse
import json
import os
import sys


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('plan')
    ap.add_argument('--start', type=int)
    ap.add_argument('--end', type=int)
    ap.add_argument('--staging', required=True)
    ap.add_argument('--repo', required=True)
    ap.add_argument('--locales', nargs='+', required=True)
    ap.add_argument('--collection', default='concepts')
    ap.add_argument('--queue')
    args = ap.parse_args()

    plan = json.load(open(args.plan, encoding='utf-8'))
    staged_missing, installed = [], []
    rows = 0
    for loc in args.locales:
        tasks = plan.get(loc)
        if tasks is None:
            print(f'{loc}: plan has no key {loc!r}', file=sys.stderr)
            continue
        lo = 0 if args.start is None else args.start
        hi = len(tasks) - 1 if args.end is None else args.end
        for i in range(lo, min(hi + 1, len(tasks))):
            for slug in tasks[i]:
                rows += 1
                staged = os.path.join(args.staging, loc, slug + '.md')
                dest = os.path.join(args.repo, 'content', loc, args.collection, slug + '.md')
                has_stage = os.path.exists(staged)
                has_dest = os.path.exists(dest)
                kb = os.path.getsize(staged) // 1024 if has_stage else 0
                if has_stage and has_dest:
                    state = 'installed'
                elif has_stage:
                    state = 'staged'
                elif has_dest:
                    # Twin existed before the wave: nothing staged, nothing to do.
                    # Counting this as missing re-dispatches a page that is already there.
                    state = 'already'
                else:
                    state = 'MISSING'
                print(f'{loc}  task {i:<4} {slug:<44} {state:<9} {kb:>3}KB')
                if not has_stage and not has_dest:
                    staged_missing.append((loc, i, slug))
                elif has_dest:
                    installed.append((loc, slug))

    print(f'\n{rows} page-slot(s) walked; {len(installed)} installed; '
          f'{len(staged_missing)} never staged')
    if staged_missing:
        print('\nNever staged (re-dispatch these):')
        by_loc = {}
        for loc, i, slug in staged_missing:
            by_loc.setdefault(loc, []).append(f'{slug} (task {i})')
        for loc, items in by_loc.items():
            print(f'  {loc}: ' + ', '.join(items))
        if args.queue:
            with open(args.queue, 'a', encoding='utf-8') as f:
                f.write('\n## Never staged - re-dispatch\n')
                for loc, items in by_loc.items():
                    f.write(f'{loc}: ' + ', '.join(items) + '\n')
            print(f'appended to {args.queue}')
    return 0


if __name__ == '__main__':
    sys.exit(main())
