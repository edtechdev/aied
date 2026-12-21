#!/usr/bin/env python3
"""Find duplicate top-level YAML frontmatter keys in one locale's content.

Usage: python3 check_frontmatter_duplicates.py <wiki-root> [locale ...]

The parity gate and check-frontmatter-dates.py accept duplicate top-level keys
(PyYAML keeps the last one), but Astro's YAML parser rejects the file and fails
the site build. Run this after a multi-writer translation wave, before building.
"""
import re
import sys
from pathlib import Path

import yaml


def main() -> int:
    if len(sys.argv) < 2:
        print(__doc__)
        return 2
    root = Path(sys.argv[1])
    content = root / 'content'
    locales = sys.argv[2:] or sorted(
        p.name for p in content.iterdir() if p.is_dir() and p.name != 'en'
    )
    checked = 0
    bad = 0
    for locale in locales:
        for collection in ('concepts', 'faqs', 'resources', 'newsletters'):
            directory = content / locale / collection
            if not directory.is_dir():
                continue
            for page in sorted(directory.glob('*.md')):
                checked += 1
                text = page.read_text(encoding='utf-8')
                match = re.match(r'^---\n(.*?)\n---\n', text, re.S)
                if not match:
                    print(f'{page}: missing frontmatter block')
                    bad += 1
                    continue
                try:
                    node = yaml.compose(match.group(1))
                    keys = [pair[0].value for pair in node.value]
                except Exception as exc:  # noqa: BLE001
                    print(f'{page}: YAML error: {exc}')
                    bad += 1
                    continue
                duplicates = sorted({key for key in keys if keys.count(key) > 1})
                if duplicates:
                    print(f'{page}: duplicate keys: {", ".join(duplicates)}')
                    bad += 1
    print(f'checked {checked} file(s); {bad} defect(s)')
    return 1 if bad else 0


if __name__ == '__main__':
    raise SystemExit(main())
