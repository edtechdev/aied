#!/usr/bin/env python3
"""Audit article pages for the required practice/limitations sections.

Deterministic, no model calls. Checks, for every selected page:

  HARD (exit 1)
    - `## What this means for practice` missing, or present more than once
    - `## Limitations` missing, or present more than once
    - practice not immediately before limitations, or Citation not last
    - practice outside 3-5 bullets, limitations outside the configured range (2-6)
    - a figure in those sections that does not appear in the page's own full text
    - a [[wikilink]] whose target slug does not exist
    - frontmatter for a Connected section (connected_concepts / connected_articles /
      connected_faqs / connected_resources); article pages carry no such sections
      (rule change 2026-09-27)

  REPORTED (exit 0, listed for a cleanup pass)
    - an older heading covering the same ground still present
      (`## Implications`, `## Limits and Open Questions`, ...)
    - a limitations section written as prose rather than bullets

Selection:
  --all                     every article page
  --since YYYY-MM-DD        pages with `created` on or after that date
  --until YYYY-MM-DD        pages with `created` on or before that date
  --slugs-file PATH         one slug per line (blank lines and # comments skipped)
  --changed                 pages modified in the working tree (git status)
  --json                    machine-readable summary on stdout

Usage:
  python3 tooling/scripts/audit-article-sections.py --since 2026-09-01
  python3 tooling/scripts/audit-article-sections.py --slugs-file /tmp/batch.txt
"""

from __future__ import annotations

import argparse
import json
import os
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
import content_paths
import wiki_config

# Body-word budget for a new article page, from the page contract (AGENTS.md and the
# scan prompt), counted from the end of the frontmatter through the Citation section
# (or the first Connected section on an older page). Reported rather than failed --
# see the note in audit(). The ceiling has been raised twice (1000 -> 1100 on
# 2026-09-27, 1100 -> 1500 on 2026-09-30) because pages landing within a few percent
# of it were being sent through a whole trim-and-review pass for no reader benefit:
# the budget is a target, and only a page WELL past it is worth a trim.
# The budget lives in wiki.config.yaml (`article.min_words` / `article.max_words`)
# so this auditor, the scan prompts and the briefs all read one source. The
# fallbacks below cover a config that cannot be read at all; if you are changing
# the number, change it in the config, not here.
_wiki_cfg = wiki_config.load_config()
WORD_BUDGET_MIN = int(wiki_config.get(_wiki_cfg, 'article.min_words', 750) or 750)
WORD_BUDGET_MAX = int(wiki_config.get(_wiki_cfg, 'article.max_words', 2000) or 2000)

# Bullet-count range for `## Limitations`, read from the same config block so the
# auditor, the briefs and the scan prompts stay in step. The ceiling was raised
# 4 -> 6 on 2026-10-04: a source with several distinct, evidence-bound caveats
# (a funder-supported report with its own survey, say) was being forced to fold
# real limitations together purely to fit the count, which costs evidence rather
# than words.
LIMITS_BUDGET_MIN = int(wiki_config.get(_wiki_cfg, 'article.limitations_min', 2) or 2)
LIMITS_BUDGET_MAX = int(wiki_config.get(_wiki_cfg, 'article.limitations_max', 6) or 6)

ARTICLES = content_paths.collection("articles")
RAW = ROOT / "raw" / "papers"

PRACTICE = "What this means for practice"
LIMITATIONS = "Limitations"
CANON = {PRACTICE, LIMITATIONS}

LEGACY_PRACTICE = re.compile(
    r"(?i)^(implications?( for .*)?|practical implications.*|what this means.*|"
    r"lessons for .*|recommendations for .*)$"
)
LEGACY_LIMITS = re.compile(
    r"(?i)^(limits?|limits? and .*|limitations (and|of|to) .*|caveats?.*|constraints?.*)$"
)
HEADING = re.compile(r"(?m)^##\s+(.+?)\s*$")
SOURCES = re.compile(r"(?m)^sources:\s*(.+)$")
RAW_PATH = re.compile(r"raw/papers/([^\]\)\s]+?\.md)")
WIKILINK = re.compile(r"\[\[([^\]|]+)")
NUMBER = re.compile(r"\d[\d,\.]*")


def norm_number(text: str) -> str:
    """Normalize a figure for comparison: drop commas/space, drop a leading zero."""
    t = re.sub(r"[,\s]", "", text)
    t = t.strip(".")
    if t.startswith("0.") and len(t) > 2:
        t = t[1:]
    return t


def _figure_patterns(token: str) -> list[str]:
    """Candidate regexes for one figure, tolerant of how a source may print it.

    Sources print the same value as `0.39`, `.039`, `0·39`, `0,39`, `39%`, `039`. Build a pattern from the
    digits, allowing up to two non-digit characters between digits - PDF extraction splits thousands
    separators into `6, 000` - an optional leading zero, and an optional leading decimal point.
    """
    digits = re.sub(r"\D", "", token)
    if len(digits) < 2:
        return []
    stripped = digits.lstrip("0") or "0"
    variants = {digits, stripped, "0" + stripped}
    if "." in token:
        trimmed = token.rstrip("0").rstrip(".")
        trimmed_digits = re.sub(r"\D", "", trimmed)
        if trimmed_digits:
            variants.add(trimmed_digits)
            variants.add(trimmed_digits.lstrip("0") or "0")
    patterns = []
    for variant in variants:
        body = r"[^\d]{0,2}".join(re.escape(ch) for ch in variant)
        # trailing zeros may be present in the source (78.6 there, 78.60 here) but no other digit may follow
        patterns.append(r"(?<!\d)\.?" + body + r"(?![0-9]*[1-9])")
    return patterns


DECIMAL = re.compile(r"\d+\.\d+")


def _rounds_to(token: str, raw: str) -> bool:
    """True when the source reports a more precise number that rounds to this one.

    A page may round a table value - 0.7931 printed in the source becomes 0.79 on the page. That is fidelity,
    not invention, so accept it. Only rounding counts: the source value must land on the token at the token's
    own precision, so 0.79 matches 0.7931 and never matches 0.86.
    """
    if "." not in token or not re.fullmatch(r"\d+\.\d+", token):
        return False
    places = len(token.split(".")[1])
    try:
        want = float(token)
    except ValueError:
        return False
    for candidate in DECIMAL.findall(raw):
        try:
            value = float(candidate)
        except ValueError:
            continue
        if abs(round(value, places) - want) < 10 ** (-(places + 3)):
            return True
    return False


def figure_in_text(token: str, raw: str) -> bool:
    for pattern in _figure_patterns(token):
        if re.search(pattern, raw):
            return True
    return _rounds_to(token, raw)


def normalize_blob(text: str) -> str:
    return re.sub(r"[,\s]", "", text)


def section(text: str, name: str) -> str | None:
    m = re.search(r"(?m)^##\s+" + re.escape(name) + r"\s*$", text)
    if not m:
        return None
    rest = text[m.end():]
    nxt = re.search(r"(?m)^##\s", rest)
    return rest[: nxt.start()] if nxt else rest


def headings(text: str) -> list[str]:
    return [m.group(1).strip() for m in HEADING.finditer(text)]


DF_NOTATION = re.compile(r"\b[A-Za-z]\s*\(\s*\d+\s*,\s*\d+\s*\)|\(\s*\d+\s*,\s*\d+\s*\)")


def strip_degrees_of_freedom(body: str) -> str:
    """Remove F(1,41)-style degrees-of-freedom notation: not a figure to verify."""
    return DF_NOTATION.sub(" ", body)


def bullets(body: str) -> list[str]:
    """Return list items, including wrapped lines and numbered findings.

    Key Findings is authored as one contiguous numbered list. Treating only
    ``- `` lines as items made the whole list one block, so the statistics
    heuristic counted every coefficient as one unreadable item.
    """
    items: list[str] = []
    current: str | None = None
    item_re = re.compile(r"^\s*(?:- |\d+\.\s+)(.*)$")
    for line in body.splitlines():
        m = item_re.match(line)
        if m:
            if current is not None:
                items.append(current.strip())
            current = m.group(1)
        elif current is not None and line.strip():
            current += " " + line.strip()
    if current is not None:
        items.append(current.strip())
    return [item for item in items if item]


def full_text(page_text: str) -> str:
    m = SOURCES.search(page_text)
    named = RAW_PATH.findall(m.group(1)) if m else []
    out = []
    for name in named:
        path = RAW / name
        if path.exists():
            out.append(path.read_text(encoding="utf-8", errors="replace"))
    return "".join(out)


def all_slugs() -> set[str]:
    slugs: set[str] = set()
    for folder in ("articles", "concepts", "faqs"):
        for path in content_paths.collection(folder).glob("*.md"):
            slugs.add(path.stem)
    return slugs


def _slug_from_line(line: str) -> str | None:
    """Accept a bare slug, or any line naming an article page (batch list files)."""
    m = re.search(r"articles/([A-Za-z0-9._-]+)\.md", line)
    if m:
        return m.group(1)
    token = line.strip()
    if not token or token.startswith("#"):
        return None
    return token


def select(args) -> list[str]:
    if args.slugs_file:
        out = []
        for line in Path(args.slugs_file).read_text().splitlines():
            slug = _slug_from_line(line)
            if slug:
                out.append(slug)
        return out
    slugs = []
    for path in sorted(ARTICLES.glob("*.md")):
        text = path.read_text(encoding="utf-8", errors="replace")
        created = re.search(r'(?m)^created: "?(\d{4}-\d{2}-\d{2})', text)
        created = created.group(1) if created else ""
        if args.since and created < args.since:
            continue
        if args.until and created > args.until:
            continue
        slugs.append(path.stem)
    if args.changed:
        out = subprocess.run(
            ["git", "status", "--porcelain", "--", content_paths.rel(content_paths.collection("articles"))],
            cwd=ROOT, capture_output=True, text=True,
        ).stdout
        changed = {ln.split()[-1].split("/")[-1][:-3] for ln in out.splitlines() if ln.strip()}
        slugs = [s for s in slugs if s in changed]
    return slugs


def body_for_budget(text: str) -> str:
    """The body the word budget applies to: from the end of the frontmatter to the
    first Connected section (the same region the page contract names).

    Pages written from 2026-09-27 carry no Connected sections, so `## Citation` is
    the other boundary; whichever comes first ends the region. Without the Citation
    cut, a new-style page's budget would count the citation line as body."""
    t = text
    if t.startswith("---"):
        parts = t.split("---", 2)
        if len(parts) == 3:
            t = parts[2]
    cut = re.search(r"^##\s+(?:Connected\s+(?:Concepts|Articles)|Citation)\b", t, re.M)
    return t[: cut.start()] if cut else t


def body_words(text: str) -> int:
    return len(re.findall(r"\b[\w'’-]+\b", body_for_budget(text)))


def audit(slug: str, known: set[str]) -> dict:
    path = ARTICLES / f"{slug}.md"
    result = {"slug": slug, "hard": [], "report": []}
    if not path.exists():
        result["hard"].append("page does not exist")
        return result
    text = path.read_text(encoding="utf-8", errors="replace")
    heads = headings(text)
    fm_block = text.split('\n---\n', 1)[0]
    stray = [k for k in ('connected_concepts', 'connected_articles', 'connected_faqs', 'connected_resources')
             if re.search(rf'^{k}:', fm_block, re.M)]
    if stray:
        result["hard"].append("article carries Connected frontmatter fields: "
                              + ", ".join(stray)
                              + " (article pages carry no Connected Concepts/Articles/FAQs/Resources sections, rule 2026-09-27)")

    for name in CANON:
        count = heads.count(name)
        if count == 0:
            result["hard"].append(f"missing section: {name}")
        elif count > 1:
            result["hard"].append(f"section repeated {count}x: {name}")
    if result["hard"]:
        return result

    if heads.index(PRACTICE) > heads.index(LIMITATIONS):
        result["hard"].append("practice section sits after limitations")
    if heads[-1] != "Citation":
        result["hard"].append(f"citation is not the last section (found {heads[-1]!r})")

    # The findings list is what a reader scans for, so it sits first. Legacy pages buried it
    # under the body sections; pages written from 2026-11-13 on are held to the order.
    created = re.search(r'^created:\s*"([^"]+)"', text, re.M)
    is_new = bool(created) and created.group(1) >= "2026-11-13"
    if heads[0] != "Key Findings":
        msg = f"Key Findings is not the first section (found {heads[0]!r})"
        (result["hard"] if is_new else result["report"]).append(msg)

    # Key Findings states claims. A list where most items carry coefficients is a results table
    # that lost its header, and it is unreadable to the instructor the page is for.
    kf_body = section(text, "Key Findings") or ""
    kf_items = [b for b in bullets(kf_body)] or [p for p in kf_body.split("\n\n") if p.strip()]
    STAT = re.compile(r"(β|η²|η2|R²|\bp\s*[<=]|\bd\s*=\s*|\bSE\s*=|\bz\s*=|\bCI\b|χ²)")
    statty = sum(1 for item in kf_items if STAT.search(item))
    if kf_items and statty > len(kf_items) // 2:
        msg = f"Key Findings reads as statistics ({statty}/{len(kf_items)} items carry coefficients)"
        (result["hard"] if is_new else result["report"]).append(msg)

    practice_body = section(text, PRACTICE) or ""
    limits_body = section(text, LIMITATIONS) or ""
    p_count = len(bullets(practice_body))
    l_count = len(bullets(limits_body))
    # A section written as prose (0 bullets) is legacy formatting, reported rather than failed;
    # a section with too many bullets is a real range violation.
    if p_count > 5 or 0 < p_count < 3:
        result["hard"].append(f"practice has {p_count} bullets (want 3-5)")
    if l_count > LIMITS_BUDGET_MAX or 0 < l_count < LIMITS_BUDGET_MIN:
        result["hard"].append(f"limitations has {l_count} bullets (want {LIMITS_BUDGET_MIN}-{LIMITS_BUDGET_MAX})")
    if p_count == 0:
        result["report"].append("practice section is prose, not bullets")
    if l_count == 0:
        result["report"].append("limitations is prose, not bullets")

    raw = full_text(text)
    if len(raw) < 3000:
        result["report"].append("no usable saved full text: figures unverifiable")
    else:
        for label, body in ((PRACTICE, practice_body), (LIMITATIONS, limits_body)):
            for hit in NUMBER.finditer(strip_degrees_of_freedom(body)):
                token = hit.group(0).strip(".,")
                if len(token) < 3 or re.fullmatch(r'(?:19|20)\d{2}', token):
                    continue
                if not figure_in_text(token, raw):
                    result["hard"].append(f"figure not in full text: {token} ({label})")

    for target in {t.strip() for t in WIKILINK.findall(text)}:
        if target and target not in known:
            result["hard"].append(f"wikilink target does not exist: {target}")

    legacy_practice = [
        h for h in heads
        if h not in CANON and LEGACY_PRACTICE.match(h) and "questions to consider" not in h.lower()
    ]
    legacy_limits = [h for h in heads if h not in CANON and LEGACY_LIMITS.match(h)]
    if legacy_practice:
        result["report"].append("older practice-type heading still present: " + "; ".join(legacy_practice))
    if legacy_limits:
        result["report"].append("older limits-type heading still present: " + "; ".join(legacy_limits))

    # Body-word budget (WORD_BUDGET_MIN-WORD_BUDGET_MAX, frontmatter end through the
    # first Connected section). REPORTED, never failed: most of the corpus predates
    # the budget, so a hard gate would fail pages that were accepted long ago instead
    # of catching a page written today. The count is always returned so a writer can
    # see where it stands, and the note names the number when it is over.
    words = body_words(text)
    result["words"] = words
    if words > WORD_BUDGET_MAX:
        result["report"].append(f"body is {words} words (budget {WORD_BUDGET_MIN}-{WORD_BUDGET_MAX})")
    return result


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--all", action="store_true")
    ap.add_argument("--since")
    ap.add_argument("--until")
    ap.add_argument("--slugs-file")
    ap.add_argument("--changed", action="store_true")
    ap.add_argument("--json", action="store_true")
    args = ap.parse_args()

    slugs = select(args)
    known = all_slugs()
    results = [audit(slug, known) for slug in slugs]

    hard = [r for r in results if r["hard"]]
    with_notes = [r for r in results if r["report"]]

    if args.json:
        print(json.dumps({
            "checked": len(results),
            "hard_defects": hard,
            "clean": len(results) - len(hard),
            "over_word_budget": [
                {"slug": r["slug"], "words": r.get("words")}
                for r in results
                if r.get("words") and r["words"] > WORD_BUDGET_MAX
            ],
            "word_budget": [WORD_BUDGET_MIN, WORD_BUDGET_MAX],
            "reported": with_notes,
        }, indent=2))
    else:
        for r in hard:
            print(f"FAIL {r['slug']}")
            for issue in r["hard"]:
                print(f"     - {issue}")
        over = [r for r in results if r.get("words") and r["words"] > WORD_BUDGET_MAX]
        print(
            f"{len(results) - len(hard)} of {len(results)} page(s) pass; "
            f"{len(hard)} with hard defects; "
            f"{len(with_notes)} with items for a cleanup pass; "
            f"{len(over)} over the {WORD_BUDGET_MIN}-{WORD_BUDGET_MAX} word budget."
        )
        for r in sorted(over, key=lambda x: -x["words"])[:10]:
            print(f"  over budget {r['slug']}: {r['words']} words")
        if len(over) > 10:
            print(f"  ... and {len(over) - 10} more over budget")
        if with_notes and not hard:
            for r in with_notes[:10]:
                print(f"  note {r['slug']}: " + "; ".join(r["report"]))
            if len(with_notes) > 10:
                print(f"  ... and {len(with_notes) - 10} more with notes")

    return 1 if hard else 0


if __name__ == "__main__":
    sys.exit(main())
