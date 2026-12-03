#!/usr/bin/env python3
"""Verify one or more parity task bundles: re-run the gate on every page a task lists and
exit non-zero if any still fails. Usage:
    parity_verify.py <repo> <tasks-dir> <task-id> [<task-id> ...]
A child's "0 failing" is a claim about the pages it chose to check; this checks the ones
the bundle listed."""
import importlib.util
import json
import sys
from pathlib import Path

REPO = Path(sys.argv[1]).resolve()
TASKS = Path(sys.argv[2])
sys.path.insert(0, str(REPO / 'tooling' / 'scripts'))

spec = importlib.util.spec_from_file_location('parity', str(REPO / 'tooling' / 'scripts' / 'check-translation-parity.py'))
parity = importlib.util.module_from_spec(spec)
spec.loader.exec_module(parity)

CONTENT = REPO / 'content'
bad = 0
for name in sys.argv[3:]:
    task = json.load(open(TASKS / f'{name}.json', encoding='utf-8'))
    loc = task['locale']
    for page in task['pages']:
        en = CONTENT / 'en' / page['collection'] / f'{page["slug"]}.md'
        errors, warnings = parity.check_pair(en, loc, page['collection'], page['slug'], body_changed=True)
        print(f'{"OK  " if not errors else "FAIL"} {loc}/{page["collection"]}/{page["slug"]}  '
              f'({len(errors)} err, {len(warnings)} warn)')
        for e in errors[:3]:
            print('      ', e)
        bad += bool(errors)
print(f'\n{bad} page(s) still failing')
sys.exit(1 if bad else 0)
