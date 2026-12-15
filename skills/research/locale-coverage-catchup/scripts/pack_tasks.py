#!/usr/bin/env python3
"""Pack the pages a locale is missing into per-child translation tasks, worst-first.

    python3 pack_tasks.py <WIKI> ms concepts --out /tmp/wave-ms --cap 48 --max 3

Prints one line per task (bytes, page count, slugs) and writes <out>/tNN.txt, one slug
per line, for a brief that names the task file as authoritative. Pages are sorted by
English body size descending so the largest are not stranded in the last wave, then
greedily packed while the task stays under --cap KB of English and --max pages; any
page larger than the cap gets a task to itself.

Byte accounting uses the BODY only (frontmatter excluded), because that is what the
child actually writes; a 40 KB page is 40 KB of prose to translate.
"""
import argparse
import glob
import os


def body_bytes(path):
    text = open(path, encoding="utf-8").read()
    return len(text.split("\n---\n", 1)[1].encode())


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("repo")
    ap.add_argument("locale")
    ap.add_argument("collection")
    ap.add_argument("--out", required=True)
    ap.add_argument("--cap", type=int, default=48, help="KB of English body per task")
    ap.add_argument("--max", type=int, default=3, help="pages per task")
    args = ap.parse_args()

    en_dir = os.path.join(args.repo, "content", "en", args.collection)
    loc_dir = os.path.join(args.repo, "content", args.locale, args.collection)
    en = {os.path.basename(p)[:-3] for p in glob.glob(en_dir + "/*.md")}
    have = {os.path.basename(p)[:-3] for p in glob.glob(loc_dir + "/*.md")} if os.path.isdir(loc_dir) else set()
    missing = sorted(en - have)
    if not missing:
        print(f"{args.locale}/{args.collection}: nothing missing")
        return

    cap = args.cap * 1024
    items = sorted(((body_bytes(os.path.join(en_dir, s + ".md")), s) for s in missing), reverse=True)
    tasks, cur, size = [], [], 0
    for nbytes, slug in items:
        if cur and (size + nbytes > cap or len(cur) >= args.max):
            tasks.append(cur)
            cur, size = [], 0
        cur.append((nbytes, slug))
        size += nbytes
    if cur:
        tasks.append(cur)

    os.makedirs(args.out, exist_ok=True)
    for i, task in enumerate(tasks, 1):
        path = os.path.join(args.out, f"t{i:02d}.txt")
        with open(path, "w", encoding="utf-8") as fh:
            fh.write("\n".join(s for _, s in task) + "\n")
        slugs = " ".join(s for _, s in task)
        print(f"t{i:02d}  {sum(b for b, _ in task)//1024:>3} KB  {len(task)} page(s)  {slugs}")
    print(f"{args.locale}/{args.collection}: {len(missing)} missing page(s) -> {len(tasks)} task(s)")


if __name__ == "__main__":
    main()
