#!/usr/bin/env python3
"""Install every staged translation whose slug is not yet installed, then gate each new twin.

    python3 install_pending_wave.py --repo /path/to/wiki --locale es \
        --staging /scratch/ms-tl-catchup/staging/es \
        --installer /scratch/ms-tl-catchup/install.py

Idempotent by construction: the pending set is `staged - installed`, so a page the installer
rejected stays pending and is retried after the repair, a rerun after a partial wave installs only
what is missing, and a second run is a no-op. Run it after every wave and again after any repair.

Exit 0 means every pending page installed and gated clean; 1 means at least one page is still
rejected or carries a parity warning — read the PROBLEM rows, repair, and rerun.
"""
import argparse
import glob
import os
import subprocess
import sys


def slugs(directory):
    return {os.path.basename(p)[:-3] for p in glob.glob(os.path.join(directory, '*.md'))}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--repo', required=True)
    ap.add_argument('--locale', required=True)
    ap.add_argument('--collection', default='concepts')
    ap.add_argument('--staging', required=True)
    ap.add_argument('--installer', required=True,
                    help='the locale installer that validates and writes one page per slug')
    ap.add_argument('--gate', default='tooling/scripts/check-translation-parity.py')
    args = ap.parse_args()

    dest = os.path.join(args.repo, 'content', args.locale, args.collection)
    pending = sorted(slugs(args.staging) - slugs(dest))
    if not pending:
        print(f'{args.locale}/{args.collection}: nothing pending')
        return 0

    run = subprocess.run([sys.executable, args.installer, args.locale] + pending,
                         capture_output=True, text=True)
    out = (run.stdout or '').strip().splitlines()
    print(f'installer: {out[-1] if out else "no output"}')
    if run.returncode != 0:
        print((run.stdout or '')[-1500:], file=sys.stderr)
        print((run.stderr or '')[-800:], file=sys.stderr)

    problems = []
    for slug in pending:
        if not os.path.exists(os.path.join(dest, slug + '.md')):
            problems.append((slug, 'not installed: rejected, repair and rerun'))
            continue
        gate = subprocess.run([sys.executable, args.gate, '--page', slug,
                               '--locales', args.locale],
                              cwd=args.repo, capture_output=True, text=True)
        text = gate.stdout or ''
        if 'FAIL' in text or 'WARN' in text:
            tail = text.strip().splitlines()[-1] if text.strip() else 'no output'
            problems.append((slug, tail))
        else:
            print(f'  ok {slug}')

    print(f'pending={len(pending)} clean={len(pending) - len(problems)} problems={len(problems)}')
    for slug, why in problems:
        print(f'  PROBLEM {slug}: {why}')
    return 1 if problems else 0


if __name__ == '__main__':
    sys.exit(main())
