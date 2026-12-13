#!/usr/bin/env python3
"""Copy one connected_* facet line from an English concept page onto every twin.

    python3 facet_copy.py <host-slug> 'connected_resources: [<slug>]' [--dry-run] [--replace]

check-translation-parity.py compares connected_* lists byte for byte, so one added
slug on the English page fails every twin at once. This does the copy idempotently:
twins that already carry the key are skipped, never doubled, so a re-run after a
timeout is safe.

`--replace` is for the other failure mode: the key exists on the twins but its value
is a stale list, because English gained a slug after the last copy. Without it the
tool skips those twins as "already has the key" and the parity gate keeps failing.
With it, any twin whose line differs from the English line has the line rewritten to
the English value, in English order.

Guards: refuses unless the English page already carries the exact line (the script
must not invent a facet), and reports twins with no connected_faqs / connected_concepts
anchor instead of guessing a position. Override the repo with WIKI_REPO.
"""
import glob
import os
import re
import sys

REPO = os.environ.get(
    "WIKI_REPO",
    os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))),
)


def main() -> int:
    if len(sys.argv) < 3:
        print(__doc__)
        return 2
    slug, line = sys.argv[1], sys.argv[2].strip()
    flags = sys.argv[3:]
    dry = "--dry-run" in flags
    replace = "--replace" in flags
    key = line.split(":", 1)[0].strip()

    en = os.path.join(REPO, "content/en/concepts", slug + ".md")
    if not os.path.exists(en):
        print(f"refusing: no English page at {en}")
        return 2
    if line not in open(en, encoding="utf-8").read():
        print(f"refusing: the English page does not carry this exact line:\n  {line}")
        return 2

    twins = [p for p in glob.glob(os.path.join(REPO, "content/*/concepts", slug + ".md"))
             if "/content/en/" not in p]
    added, updated, skipped, failed = [], [], [], []

    for path in twins:
        text = open(path, encoding="utf-8").read()
        locale = path.split("/content/")[1].split("/")[0]
        present = re.search(rf"^{re.escape(key)}:.*$", text, flags=re.M)
        if present:
            if replace and present.group(0).strip() != line:
                if not dry:
                    text = text[:present.start()] + line + text[present.end():]
                    open(path, "w", encoding="utf-8").write(text)
                updated.append(locale)
            else:
                skipped.append(locale)
            continue
        anchor = (re.search(r"^connected_faqs:.*$", text, flags=re.M)
                  or re.search(r"^connected_concepts:.*$", text, flags=re.M))
        if not anchor:
            failed.append(locale)
            continue
        if not dry:
            text = text[:anchor.end()] + "\n" + line + text[anchor.end():]
            open(path, "w", encoding="utf-8").write(text)
        added.append(locale)

    print(f"twins: {len(twins)}  added: {len(added)}  replaced: {len(updated)}  "
          f"skipped: {len(skipped)}  failed: {len(failed)}")
    if failed:
        print("no anchor, add by hand:", " ".join(failed))
    if dry:
        print("(dry run, nothing written)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
