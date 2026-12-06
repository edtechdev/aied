#!/usr/bin/env python3
"""Find concept pages a batch of articles never absorbed.

Indexes content/en/concepts/*.md with BM25 (pure stdlib), queries it once per article
(title x3, synthesis x2, key findings x2, body x1), and keeps pairs where the page ranks
in the top N but shares almost none of the article's distinctive vocabulary.

A page that ranks high yet shares no rare term is topically relevant and has never taken
the paper in - the silent miss that a facet-driven screen cannot see.

Usage:
  rescreen-candidates.py --repo <WIKI> --since 2026-11-01 [--until 2026-11-30]
                         [--top 5] [--min-words 900] [--json out.json]

Output: one line per pair, ranked by score, then a per-page summary.
"""

import argparse
import glob
import json
import math
import os
import re
import statistics
import sys
from collections import Counter, defaultdict

STOP = set("""a an and are as at be been being but by can could did do does for from has have had
how if in into is it its may might more most much no not of on or our over such than that the their
them then there these they this those to up was we were what when where which while who why will with
would you your also between within across about after before under during both each other some any all
only very less study studies research paper article data results using used use based however therefore
thus although because since toward towards among per via""".split())

# manuscript and statistics vocabulary: distinctive in an article, meaningless as a weave signal
NOISE = set("""cross-section cross-sectional covariance common-method antecedent antecedents subsample
subsamples prolific disclosure disclosures interested wanting handover participants questionnaire likert
sem cfa pls reliability validity alpha interviewed interviews surveyed respondents sample samples findings
results analysis analyses table figure model models measure measures items scales variable variables
regression correlation significant effect effects hypothesis hypotheses coding codes coded coder coders
interview interviews themes theme qualitative quantitative mixed-methods respondents dataset datasets
pretest posttest scores score test tests testing students student teachers teacher educators educator
university universities course courses classroom classrooms""".split())


def tokens(text):
    out = []
    for w in re.findall(r"[a-z][a-z0-9'-]{2,}", text.lower()):
        w = w.strip("'-")
        if len(w) > 2 and w not in STOP:
            out.append(w)
    return out


def strip_md(text):
    text = re.sub(r"^---$.*?^---$", "", text, count=1, flags=re.M | re.S)
    text = re.sub(r"\[\[([^\]|]+)\|([^\]]+)\]\]", r"\2", text)
    text = re.sub(r"\[\[([^\]]+)\]\]", r"\1", text)
    text = re.sub(r"!\[[^\]]*\]\([^)]*\)", " ", text)
    text = re.sub(r"\[([^\]]+)\]\([^)]*\)", r"\1", text)
    text = re.sub(r"[*_`#>]", " ", text)
    return re.sub(r"\s+", " ", text)


def load_concepts(repo):
    docs = {}
    for path in glob.glob(os.path.join(repo, "content/en/concepts/*.md")):
        slug = os.path.basename(path)[:-3]
        raw = open(path, encoding="utf-8").read()
        docs[slug] = strip_md(raw)
    return docs


def load_articles(repo, since, until):
    out = []
    for path in glob.glob(os.path.join(repo, "content/en/articles/*.md")):
        raw = open(path, encoding="utf-8").read()
        m = re.search(r'^created: "(\d{4}-\d{2}-\d{2})', raw, re.M)
        if not m:
            continue
        day = m.group(1)
        if day < since or (until and day > until):
            continue
        parts = re.split(r"^---$", raw, maxsplit=2, flags=re.M)
        if len(parts) != 3:
            continue
        out.append((os.path.basename(path)[:-3], parts[1], parts[2]))
    return sorted(out)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--repo", required=True)
    ap.add_argument("--since", required=True)
    ap.add_argument("--until", default=None)
    ap.add_argument("--top", type=int, default=5)
    ap.add_argument("--min-words", type=int, default=900)
    ap.add_argument("--max-coverage", type=float, default=0.2)
    ap.add_argument("--json", default=None)
    args = ap.parse_args()

    concepts = load_concepts(args.repo)
    if not concepts:
        sys.exit("no concept pages found under %s/content/en/concepts" % args.repo)

    N = len(concepts)
    df = Counter()
    for text in concepts.values():
        for w in set(tokens(text)):
            df[w] += 1
    avgdl = statistics.mean(len(tokens(t)) for t in concepts.values()) or 1.0

    def bm25(query):
        scores = {}
        for slug, text in concepts.items():
            toks = tokens(text)
            tf = Counter(toks)
            dl = len(toks) or 1
            score = 0.0
            for w in query:
                f = tf.get(w)
                if not f:
                    continue
                idf = math.log(1 + (N - df[w] + 0.5) / (df[w] + 0.5))
                score += idf * f * 2.4 / (f + 1.4 * (1 - 0.75 + 0.75 * dl / avgdl))
            scores[slug] = score
        return scores

    articles = load_articles(args.repo, args.since, args.until)
    pairs = []
    for slug, fm, body in articles:
        if len(body.split()) < args.min_words:
            continue
        title = re.search(r'^title: "([^"]+)"', fm, re.M)
        title = title.group(1) if title else ""
        syn = " ".join(l for l in body.splitlines() if l.startswith("> **Synthesis"))
        kf = body.split("## Key Findings", 1)[1].split("\n## ", 1)[0] if "## Key Findings" in body else ""
        query = tokens(title) * 3 + tokens(strip_md(syn)) * 2 + tokens(strip_md(kf)) * 2 + tokens(strip_md(body))
        scores = bm25(query)

        atf = Counter(tokens(strip_md(body)))
        rare = [w for w, c in atf.items() if c >= 4 and df.get(w, 999) <= 8 and len(w) >= 5 and w not in NOISE]
        if len(rare) < 2:
            continue

        top = sorted(scores.items(), key=lambda kv: -kv[1])[: args.top]
        for page, score in top:
            if score <= 0:
                continue
            ptoks = set(tokens(concepts[page]))
            hits = [w for w in rare if w in ptoks]
            coverage = len(hits) / len(rare)
            if coverage > args.max_coverage:
                continue
            pairs.append(
                {
                    "score": round(score, 1),
                    "coverage": round(coverage, 2),
                    "missing": len(rare) - len(hits),
                    "article": slug,
                    "title": title,
                    "page": page,
                    "rare_terms": rare[:8],
                }
            )

    pairs.sort(key=lambda p: (-p["missing"], -p["score"]))
    for p in pairs:
        print(f"{p['missing']:2d} miss  cov={p['coverage']:.2f}  {p['score']:7.1f}  "
              f"{p['article'][:44]:44s} -> {p['page']:32s} {p['rare_terms'][:5]}")

    print()
    by_page = defaultdict(list)
    for p in pairs:
        by_page[p["page"]].append(p)
    print(f"{len(articles)} articles, {len(pairs)} pairs, {len(by_page)} pages")
    for page, items in sorted(by_page.items(), key=lambda kv: -len(kv[1]))[:25]:
        print(f"  {page:34s} {len(items):3d} candidates  "
              + ", ".join(i["article"][:28] for i in items[:3]))

    if args.json:
        with open(args.json, "w", encoding="utf-8") as fh:
            json.dump(pairs, fh, indent=1)


if __name__ == "__main__":
    main()
