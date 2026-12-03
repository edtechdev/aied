#!/usr/bin/env python3
"""Census every translated page against its English source and dump a machine-readable
worklist: locale, collection, slug, error strings. One JSON file per locale under the output dir plus an index."""
import json
import sys
from pathlib import Path

REPO = Path(sys.argv[1] if len(sys.argv) > 1 else '.').resolve()
sys.path.insert(0, str(REPO / 'tooling' / 'scripts'))
import importlib.util

spec = importlib.util.spec_from_file_location('parity', str(REPO / 'tooling' / 'scripts' / 'check-translation-parity.py'))
parity = importlib.util.module_from_spec(spec)
spec.loader.exec_module(parity)

CONTENT = REPO / 'content'
OUT = Path(sys.argv[2] if len(sys.argv) > 2 else 'parity-work')
OUT.mkdir(parents=True, exist_ok=True)

locales = sorted(p.name for p in CONTENT.iterdir() if p.is_dir() and p.name != 'en')
index = []
for loc in locales:
    pages = []
    for collection in ('concepts', 'faqs', 'resources'):
        d = CONTENT / loc / collection
        if not d.is_dir():
            continue
        for p in sorted(d.glob('*.md')):
            slug = p.stem
            en = CONTENT / 'en' / collection / f'{slug}.md'
            if not en.exists():
                continue
            try:
                errors, warnings = parity.check_pair(en, loc, collection, slug, body_changed=True)
            except Exception as exc:  # noqa: BLE001
                errors, warnings = [f'{loc}/{collection}/{slug}: check crashed {type(exc).__name__}: {exc}'], []
            if errors:
                pages.append({'slug': slug, 'collection': collection, 'errors': errors})
    if pages:
        json.dump(pages, open(OUT / f'{loc}.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
        index.append({'locale': loc, 'pages': len(pages)})
    print(f'{loc}: {len(pages)} failing page(s)', flush=True)

json.dump(index, open(OUT / 'index.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('total failing pages:', sum(x['pages'] for x in index))
