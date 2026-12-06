#!/usr/bin/env python3
"""Deterministic shape/link audit for article pages created in a date window.

Usage:
    python3 audit_recent_articles.py --since 2026-12-06
    python3 audit_recent_articles.py --since 2026-12-06 --json

Checks that the section auditor does not:
  - leading H1
  - links inside headings
  - redundant identity pipes (label equals target title); lowercase-preserving pipes are fine
  - broken wikilink targets (concept/article/FAQ/resource + redirects)
  - unbalanced brackets
  - Key Findings count and numbered-list style
  - body links OUTSIDE the synthesis blockquote
  - body word budget from wiki.config.yaml (report only)
  - title vs raw record (when the raw record carries a title)

Exit 1 on a hard defect, 0 when only reported items remain.
"""
from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path

try:
    import yaml
except Exception:  # pragma: no cover - the wiki environment has PyYAML
    yaml = None


def frontmatter(text: str) -> tuple[dict, str]:
    if not text.startswith("---\n"):
        return {}, text
    parts = text.split("---", 2)
    if len(parts) < 3:
        return {}, text
    try:
        data = yaml.safe_load(parts[1]) if yaml else {}
    except Exception:
        data = {}
    return (data or {}), parts[2]


def body_links(body: str) -> tuple[int, int]:
    prose = re.sub(
        r"\A\s*>\s*\*\*Synthesis:\*\*.*?(?:\n\n|\Z)", "", body, flags=re.S
    ).split("## Citation")[0]
    return len(re.findall(r"\[\[", prose)), len(re.findall(r"\[\[", body))


def raw_title(raw: Path) -> str | None:
    if not raw.exists():
        return None
    for line in raw.read_text(errors="replace").splitlines():
        if line.startswith("# "):
            value = line[2:].strip()
            if value and not value.startswith("raw/") and value != raw.stem:
                return value
        if line.startswith("Title:"):
            return line.split(":", 1)[1].strip()
    return None


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--since", required=True, help="YYYY-MM-DD; pages created on/after")
    ap.add_argument("--until", help="YYYY-MM-DD; pages created on/before")
    ap.add_argument("--wiki", default=".", help="wiki root (default: cwd)")
    ap.add_argument("--json", action="store_true")
    args = ap.parse_args()

    root = Path(args.wiki).resolve()
    articles = root / "content" / "en" / "articles"
    if not articles.is_dir():
        print(f"not a wiki root: {root}", file=sys.stderr)
        return 2

    targets: set[str] = set()
    titles: dict[str, str] = {}
    for sub in ("concepts", "articles", "faqs", "resources"):
        base = root / "content" / "en" / sub
        if base.is_dir():
            for path in base.glob("*.md"):
                targets.add(path.stem)
                fm, _ = frontmatter(path.read_text(errors="replace"))
                if fm.get("title"):
                    titles[path.stem] = str(fm["title"]).strip()
    redirects = root / "src" / "data" / "conceptRedirects.ts"
    if redirects.exists():
        targets.update(re.findall(r"^\s*'([^']+)':", redirects.read_text(), re.M))

    budget_min, budget_max = 750, 2000
    cfg = root / "wiki.config.yaml"
    if cfg.exists() and yaml:
        try:
            conf = yaml.safe_load(cfg.read_text()) or {}
            art = conf.get("article") or {}
            budget_min = int(art.get("min_words", budget_min))
            budget_max = int(art.get("max_words", budget_max))
        except Exception:
            pass

    findings = []
    for page in sorted(articles.glob("*.md")):
        text = page.read_text(errors="replace")
        fm, body = frontmatter(text)
        created = str(fm.get("created", ""))[:10]
        if created < args.since or (args.until and created > args.until):
            continue
        defects, reports = [], []
        if re.search(r"^#\s", body, re.M):
            defects.append("leading H1")
        if re.search(r"^#+ .*\[\[", body, re.M):
            defects.append("wikilink in heading")
        pipes = re.findall(r"\[\[([a-z0-9-]+)\|([^\]]+)\]\]", body)
        redundant = [f"{s}|{label}" for s, label in pipes if titles.get(s, "") == label]
        if redundant:
            reports.append(f"redundant identity pipe(s): {', '.join(redundant[:3])}")
        links = re.findall(r"\[\[([^\]|]+)", body)
        broken = sorted({x for x in links if x not in targets})
        if broken:
            defects.append("broken: " + ", ".join(broken))
        if text.count("[[") != text.count("]]"):
            defects.append("unbalanced brackets")

        kf = body.split("## Key Findings", 1)
        if len(kf) < 2:
            defects.append("missing Key Findings")
        else:
            section = kf[1].split("\n## ", 1)[0]
            numbered = [l for l in section.splitlines() if re.match(r"^\d+\. ", l)]
            bullets = [l for l in section.splitlines() if l.startswith("- ")]
            if bullets:
                defects.append(f"Key Findings uses bullets ({len(bullets)})")
            if not 5 <= len(numbered) <= 7:
                defects.append(f"Key Findings count {len(numbered)} (want 5-7)")
            if numbered and not re.search(r"(?s)^1\. .*^2\. ", section, re.M):
                defects.append("Key Findings not one contiguous numbered block")

        prose_links, all_links = body_links(body)
        if prose_links < 2:
            defects.append(f"body links {prose_links} (need at least 2 outside synthesis)")
        elif prose_links < 3:
            reports.append(f"body links {prose_links} (target 3+ outside synthesis)")
        words = len(re.findall(r"\b[\w'’-]+\b", body.split("## Citation")[0]))
        if words > budget_max:
            reports.append(f"body {words} words (budget {budget_min}-{budget_max})")
        rtitle = raw_title(root / "raw" / "papers" / f"{page.stem}.md")
        if rtitle and str(fm.get("title", "")).strip() != rtitle:
            reports.append("title differs from raw record")

        if defects or reports:
            findings.append(
                {
                    "slug": page.stem,
                    "defects": defects,
                    "reports": reports,
                    "words": words,
                    "links": all_links,
                    "prose_links": prose_links,
                }
            )

    if args.json:
        print(json.dumps(findings, indent=2))
    else:
        for f in findings:
            print(f"{f['slug']}: {len(f['defects'])} defect(s), {len(f['reports'])} report(s)")
            for d in f["defects"]:
                print(f"  DEFECT {d}")
            for r in f["reports"]:
                print(f"  REPORT {r}")
        print(f"\nAudited {len(findings)} page(s) with findings.")
    return 1 if any(f["defects"] for f in findings) else 0


if __name__ == "__main__":
    raise SystemExit(main())
