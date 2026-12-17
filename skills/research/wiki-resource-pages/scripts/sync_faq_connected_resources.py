#!/usr/bin/env python3
"""Mirror English FAQ connected_resources lines to every locale twin."""

from __future__ import annotations

import argparse
import re
from pathlib import Path


def split_frontmatter(text: str) -> tuple[str, str] | None:
    if not text.startswith("---"):
        return None
    parts = text.split("---", 2)
    if len(parts) < 3:
        return None
    return parts[1], parts[2]


def sync_slug(root: Path, slug: str) -> tuple[int, int, int]:
    en_path = root / "content" / "en" / "faqs" / f"{slug}.md"
    if not en_path.exists():
        print(f"MISSING English FAQ: {en_path}")
        return 0, 0, 1
    en_parts = split_frontmatter(en_path.read_text(encoding="utf-8"))
    if not en_parts:
        print(f"NO frontmatter: {en_path}")
        return 0, 0, 1
    match = re.search(r"^connected_resources:.*$", en_parts[0], re.M)
    if not match:
        print(f"NO connected_resources in {en_path}")
        return 0, 0, 1
    line = match.group(0)

    updated = unchanged = missing_anchor = 0
    for twin in sorted((root / "content").glob(f"*/faqs/{slug}.md")):
        if "/en/" in f"{twin}/":
            continue
        parts = split_frontmatter(twin.read_text(encoding="utf-8"))
        if not parts:
            missing_anchor += 1
            print(f"NO frontmatter: {twin}")
            continue
        fm, body = parts
        current = re.search(r"^connected_resources:.*$", fm, re.M)
        if current:
            if current.group(0) == line:
                unchanged += 1
                continue
            fm = fm[: current.start()] + line + fm[current.end() :]
        else:
            anchor = re.search(r"^connected_(?:faqs|concepts):.*$", fm, re.M)
            if not anchor:
                missing_anchor += 1
                print(f"NO connected_faqs/connected_concepts anchor: {twin}")
                continue
            fm = fm[: anchor.end()] + "\n" + line + fm[anchor.end() :]
        twin.write_text(f"---{fm}---{body}", encoding="utf-8")
        updated += 1
    return updated, unchanged, missing_anchor


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("slugs", nargs="+", help="FAQ slugs to sync")
    parser.add_argument("--root", type=Path, default=Path.cwd(), help="Wiki repository root")
    args = parser.parse_args()
    for slug in args.slugs:
        updated, unchanged, missing = sync_slug(args.root.resolve(), slug)
        print(f"{slug}: updated={updated} unchanged={unchanged} missing_anchor={missing}")


if __name__ == "__main__":
    main()
