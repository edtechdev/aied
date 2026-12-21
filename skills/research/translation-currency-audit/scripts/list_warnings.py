#!/usr/bin/env python3
"""Print every translation-parity warning for one locale (not capped at ten)."""
import argparse
import importlib.util
import sys
from pathlib import Path


def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument('locale')
    ap.add_argument('collections', nargs='*', default=['concepts', 'faqs', 'resources'])
    ap.add_argument('--repo', default='.', help='wiki repository root (default: cwd)')
    args = ap.parse_args()
    repo = Path(args.repo).resolve()
    checker = repo / 'tooling' / 'scripts' / 'check-translation-parity.py'
    if not checker.exists():
        ap.error(f'checker not found: {checker}')
    sys.path.insert(0, str(checker.parent))
    spec = importlib.util.spec_from_file_location('check_translation_parity', checker)
    ctp = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(ctp)
    count = 0
    for coll in args.collections:
        for page in sorted((repo / 'content' / args.locale / coll).glob('*.md')):
            en = repo / 'content' / 'en' / coll / page.name
            if not en.exists():
                continue
            _errs, warns = ctp.check_pair(en, args.locale, coll, page.stem, body_changed=True)
            for warning in warns:
                print(warning)
                count += 1
    print(f'{count} warning line(s)', file=sys.stderr)


if __name__ == '__main__':
    main()
