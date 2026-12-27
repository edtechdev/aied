#!/usr/bin/env python3
"""Gate the lean Pages build against the published-size budget and a file-count target.

Reads the JSON report `report-build-size.py` already writes, so there is one
measurement pipeline and one set of numbers in the job summary.

Two different kinds of limit are involved, and the script keeps them apart:

- `published.blocking_bytes` from tooling/build-size-budget.json is policy. The
  Pages deployment stalls we hit on 2026-12-10 came from a 2,450 MB site, so the
  lean build must stay far under it; going over is a failure.
- The file-count target (10,000) is engineering judgment, not a GitHub rule.
  Pagefind writes one fragment per indexed page, so the count runs ahead of the
  HTML count by design. Exceeding the target prints a warning and the number,
  and fails only past a hard cap (16,000) raised when the December 2026 corpus
  crossed 15,000 files; the 750 MB published-byte budget stays the binding limit.

Usage:
  check-pages-budget.py --report reports/build-size/report.json \
      --config tooling/build-size-budget.json [--files-target 10000]
      [--files-hard-cap 16000]
"""
from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument('--report', default='reports/build-size/report.json')
    ap.add_argument('--config', default='tooling/build-size-budget.json')
    ap.add_argument('--files-target', type=int, default=10_000)
    ap.add_argument('--files-hard-cap', type=int, default=16_000)
    args = ap.parse_args()

    report = json.loads(Path(args.report).read_text(encoding='utf-8'))
    config = json.loads(Path(args.config).read_text(encoding='utf-8'))
    blocking = int(config['published']['blocking_bytes'])

    published = int(report['published_bytes'])
    files = int(report['file_count'])
    html = int(report['html_count'])

    print(f'published {published:,} bytes ({published / 1e6:.2f} MB) in {files:,} file(s), {html:,} HTML page(s)')
    print(f'blocking budget {blocking:,} bytes ({blocking / 1e6:.2f} MB); headroom {blocking - published:,} bytes')
    print(f'file target {args.files_target:,}; hard cap {args.files_hard_cap:,}')

    failed = False
    if published > blocking:
        print(f'FAIL - the build is {(published - blocking) / 1e6:.2f} MB over the blocking budget')
        failed = True
    if files > args.files_hard_cap:
        print(f'FAIL - {files:,} files is past the hard cap')
        failed = True
    elif files > args.files_target:
        print(f'WARN - {files - args.files_target:,} file(s) over the target; '
              f'Pagefind writes one fragment per page, so the target is a guide, not a limit')
    if not failed:
        print('OK - the lean build fits the published-size budget')
    return 1 if failed else 0


if __name__ == '__main__':
    raise SystemExit(main())
