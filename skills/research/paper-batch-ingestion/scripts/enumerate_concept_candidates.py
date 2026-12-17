#!/usr/bin/env python3
"""Enumerate the concept candidates a wiki article declares.

Matches check-concept-screen.py's candidate set: every typed facet slug, every
article discipline/level label slugified, and every inline body wikilink.
Only slugs that name an existing concept page are returned as candidates;
wikilinks that do not resolve to a concept are reported separately.

Usage: python3 enumerate_concept_candidates.py <article-slug> [<slug> ...]
       [--repo <WIKI>] [--json]
"""
from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path

import yaml

FACETS = (
    "foundations",
    "pedagogy",
    "technology",
    "assessment",
    "methods",
    "institutions",
    "ethics",
)
LABELS = ("discipline", "level")
WIKILINK = re.compile(r"\[\[([^\]|#]+)(?:#[^\]|]*)?(?:\|[^\]]*)?\]\]")


def split_frontmatter(text: str) -> tuple[dict, str]:
    if not text.startswith("---"):
        raise ValueError("missing opening frontmatter delimiter")
    parts = text.split("---", 2)
    if len(parts) != 3:
        raise ValueError("missing closing frontmatter delimiter")
    data = yaml.safe_load(parts[1]) or {}
    return data, parts[2]


def as_list(value) -> list[str]:
    if value is None:
        return []
    if isinstance(value, (list, tuple)):
        return [str(v).strip() for v in value if str(v).strip()]
    return [str(value).strip()] if str(value).strip() else []


def slugify_label(value: str) -> str:
    return re.sub(r"\s+", "-", value.strip().lower())


def candidates_for(repo: Path, article_slug: str, concepts: set[str]) -> dict:
    article = repo / "content" / "en" / "articles" / f"{article_slug}.md"
    if not article.exists():
        raise FileNotFoundError(article)
    meta, body = split_frontmatter(article.read_text(encoding="utf-8"))
    declared: set[str] = set()
    for facet in FACETS:
        declared.update(as_list(meta.get(facet)))
    for label in LABELS:
        declared.update(slugify_label(v) for v in as_list(meta.get(label)))

    body_links = [m.strip() for m in WIKILINK.findall(body)]
    all_links = sorted(set(body_links))
    candidate_links = [s for s in all_links if s in concepts]
    bad_links = [s for s in all_links if s not in concepts]
    declared_concepts = sorted(s for s in declared if s in concepts)
    candidates = sorted(set(declared_concepts) | set(candidate_links))
    return {
        "article": article_slug,
        "candidates": candidates,
        "from_facets_and_labels": declared_concepts,
        "from_wikilinks": candidate_links,
        "dangling_wikilinks": bad_links,
    }


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("slugs", nargs="+", help="article slug(s), without .md")
    parser.add_argument(
        "--repo",
        default=None,
        help="wiki repo root (default: cwd if it has content/en, else <WIKI>)",
    )
    parser.add_argument("--json", action="store_true", help="machine-readable output")
    args = parser.parse_args()

    repo = Path(args.repo) if args.repo else Path.cwd()
    if not (repo / "content" / "en" / "concepts").is_dir():
        repo = Path("<WIKI>")
    concepts_dir = repo / "content" / "en" / "concepts"
    if not concepts_dir.is_dir():
        print(f"concept directory not found under {repo}", file=sys.stderr)
        return 2
    concepts = {p.stem for p in concepts_dir.glob("*.md")}

    results = []
    failed = False
    for slug in args.slugs:
        try:
            result = candidates_for(repo, slug, concepts)
        except (FileNotFoundError, ValueError, yaml.YAMLError) as exc:
            print(f"ERROR {slug}: {exc}", file=sys.stderr)
            failed = True
            continue
        results.append(result)
        if not args.json:
            print(f"\n== {slug} ==")
            print(f"candidates ({len(result['candidates'])}): ", ", ".join(result["candidates"]))
            if result["dangling_wikilinks"]:
                print("dangling wikilinks: ", ", ".join(result["dangling_wikilinks"]))

    if args.json:
        print(json.dumps(results, indent=2, ensure_ascii=False))
    return 1 if failed else 0


if __name__ == "__main__":
    raise SystemExit(main())
