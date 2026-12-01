#!/usr/bin/env python3
"""Write the whole translation map to .translation-map.json at the repo root.

Why this exists: `translationMapFrom()` in src/i18n/config.ts is built from the
`translations` content collection, which only contains the locales present in
`content/` at build time. A sharded build moves every other locale out of
`content/` before it runs, so each shard's map knew only its own half and the
language switcher, the hreflang alternates and the internal-link localizer told
readers that half the translations did not exist. build-site-sharded.sh calls
this before it holds anything, while the tree is whole, and BaseLayout unions
the result into whatever the collection gave it.

The routes are the ones src/layouts/BaseLayout.astro builds: `/type/slug` from a
page's `translation_of`, and `/news/<issue>` for newsletter translations.

Usage: write-translation-map.py [--out PATH] [--check PATH]
  --check exits 1 when PATH differs from what would be written, so a stale map
  cannot be committed.
"""
from __future__ import annotations

import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
CONTENT = ROOT / "content"
OUT = ROOT / ".translation-map.json"
TITLES_OUT = ROOT / ".titles-map.json"
NEWSLETTERS_OUT = ROOT / ".newsletters-map.json"

# Collections that carry translations, matching content.config.ts: every collection
# except `articles`, which is English-only (one page per paper).
TRANSLATED_COLLECTIONS = ("concepts", "faqs", "resources")
NEWSLETTERS = "newsletters"

TRANS_OF = re.compile(r"^translation_of:\s*(.+?)\s*$", re.M)
TITLE = re.compile(r"^title:\s*(.+?)\s*$", re.M)


def fm_value(raw: str) -> str:
    raw = raw.strip()
    if len(raw) >= 2 and raw[0] == raw[-1] and raw[0] in "\"'":
        raw = raw[1:-1]
    return raw.strip()


def frontmatter(path: Path) -> str:
    text = path.read_text(encoding="utf-8", errors="replace")
    if not text.startswith("---"):
        return ""
    end = text.find("\n---", 3)
    return text[3:end] if end != -1 else ""


def collect() -> dict[str, list[str]]:
    routes: dict[str, set[str]] = {}
    for locale_dir in sorted(p for p in CONTENT.iterdir() if p.is_dir()):
        locale = locale_dir.name
        if locale == "en":
            continue
        for coll in TRANSLATED_COLLECTIONS:
            d = locale_dir / coll
            if not d.is_dir():
                continue
            for page in d.glob("*.md"):
                m = TRANS_OF.search(frontmatter(page))
                route = "/" + (fm_value(m.group(1)) if m else f"{coll}/{page.stem}")
                routes.setdefault(locale, set()).add(route)
        news = locale_dir / NEWSLETTERS
        if news.is_dir():
            for page in news.glob("*.md"):
                routes.setdefault(locale, set()).add(f"/news/{page.stem}")
    return {loc: sorted(v) for loc, v in sorted(routes.items())}


def collect_titles() -> dict[str, dict[str, str]]:
    """locale -> {'<collection>/<slug>': translated title}.

    `localizedTitles()` reads the same information from the `translations`
    collection, which a shard cannot see in full either: the sidebar, the FAQ
    index and /titles/<locale>.json all key off it, so on a shard that does not
    hold Spanish every Spanish title fell back to English.
    """
    titles: dict[str, dict[str, str]] = {}
    for locale_dir in sorted(p for p in CONTENT.iterdir() if p.is_dir()):
        locale = locale_dir.name
        if locale == "en":
            continue
        for coll in TRANSLATED_COLLECTIONS + (NEWSLETTERS,):
            coll_dir = locale_dir / coll
            if not coll_dir.is_dir():
                continue
            for page in sorted(coll_dir.glob("*.md")):
                fm = frontmatter(page)
                m = TITLE.search(fm)
                if not m:
                    continue
                titles.setdefault(locale, {})[f"{coll}/{page.stem}"] = fm_value(m.group(1))
    return {loc: dict(sorted(v.items())) for loc, v in sorted(titles.items())}


def collect_newsletters() -> dict[str, dict[str, dict[str, str]]]:
    """locale -> {issue slug: {title, summary, status}} for translated issues.

    The archive page (`/news/`) is generated for every locale in every shard, so the
    pass that writes a locale's copy may be one that held that locale out of
    `content/`: its `newsletterTranslations` collection was empty and every issue
    linked to the English page with the English title. The whole-tree map fixes the
    listing the same way it fixes the sidebar.
    """
    issues: dict[str, dict[str, dict[str, str]]] = {}
    for locale_dir in sorted(p for p in CONTENT.iterdir() if p.is_dir()):
        locale = locale_dir.name
        if locale == "en":
            continue
        news = locale_dir / NEWSLETTERS
        if not news.is_dir():
            continue
        for page in sorted(news.glob("*.md")):
            fm_text = frontmatter(page)
            data: dict[str, object] = {}
            try:  # PyYAML is installed in CI; fall back to line scraping locally.
                import yaml

                loaded = yaml.safe_load(fm_text)
                if isinstance(loaded, dict):
                    data = loaded
            except Exception:
                data = {}
            def field(name: str) -> str:
                if name in data and data[name] is not None:
                    return str(data[name]).strip()
                m = re.search(rf"^{name}:\s*(.+?)\s*$", fm_text, re.M)
                return fm_value(m.group(1)) if m else ""
            status = field("status") or "published"
            if status == "draft":
                continue
            issues.setdefault(locale, {})[page.stem] = {
                "title": field("title"),
                "summary": field("summary"),
                "status": status,
                "created": field("created"),
            }
    return dict(sorted(issues.items()))


def rendered(map_: dict[str, list[str]]) -> str:
    return json.dumps(map_, ensure_ascii=False, indent=0, sort_keys=True) + "\n"


def main() -> int:
    args = sys.argv[1:]
    target = OUT
    check = False
    if args and args[0] == "--out":
        target = Path(args[1])
    elif args and args[0] == "--check":
        target = Path(args[1]) if len(args) > 1 else OUT
        check = True
    body = rendered(collect())
    titles_body = json.dumps(collect_titles(), ensure_ascii=False, indent=0, sort_keys=True) + "\n"
    titles_target = TITLES_OUT if target == OUT else target.with_name(".titles-map.json")
    news_body = json.dumps(collect_newsletters(), ensure_ascii=False, indent=0, sort_keys=True) + "\n"
    news_target = NEWSLETTERS_OUT if target == OUT else target.with_name(".newsletters-map.json")
    if check:
        if not target.exists():
            print(f"FAIL - {target.relative_to(ROOT)} is missing; run tooling/scripts/write-translation-map.py")
            return 1
        if target.read_text(encoding="utf-8") != body:
            print(f"FAIL - {target.relative_to(ROOT)} is stale; run tooling/scripts/write-translation-map.py")
            return 1
        if titles_target.read_text(encoding="utf-8") != titles_body:
            print(f"FAIL - {titles_target.name} is stale; run tooling/scripts/write-translation-map.py")
            return 1
        if news_target.read_text(encoding="utf-8") != news_body:
            print(f"FAIL - {news_target.name} is stale; run tooling/scripts/write-translation-map.py")
            return 1
        print(f"OK - {target.relative_to(ROOT)}, {titles_target.name} and {news_target.name} match the content tree")
        return 0
    target.write_text(body, encoding="utf-8")
    titles_target.write_text(titles_body, encoding="utf-8")
    news_target.write_text(news_body, encoding="utf-8")
    total = sum(len(v) for v in json.loads(body).values())
    titled = sum(len(v) for v in json.loads(titles_body).values())
    print(f"wrote {target.relative_to(ROOT)}: {len(json.loads(body))} locale(s), {total} route(s)")
    print(f"wrote {titles_target.name}: {len(json.loads(titles_body))} locale(s), {titled} title(s)")
    print(f"wrote {news_target.name}: {sum(len(v) for v in json.loads(news_body).values())} translated issue(s)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
