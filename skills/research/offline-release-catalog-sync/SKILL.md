---
name: offline-release-catalog-sync
description: "Use when publishing rebuilt EPUB/PDF assets; sync catalog."
version: 1.0.0
author: hermes-agent
license: MIT
category: research
metadata:
  <AGENT_KEY>:
    tags: [offline-editions, releases, ci-gates, build]
    related_skills: [offline-edition-release-publication, offline-edition-locale-rebuild, artifact-release-verification, ci-build-artifact-reuse]
---

# After a release is published, the tracked bookkeeping still has to catch up

Use when a locale's offline edition (EPUB/PDF/llms files) has been rebuilt and promoted, and the change
has to go out with the content commit. The upload is the visible half; this is the half that decides
whether CI goes green.

## Procedure

1. **Build with an interpreter that can import `pikepdf`.** `tooling/build-epub.py` hard-exits 1 before
   rendering anything when `pikepdf` is missing (it sets the PDF `/Lang`, and a missing module used to
   ship a PDF with no language tag). Check with `<python> -c "import pikepdf"` first; the system
   `<PYTHON>` usually has it while a project venv may have no `pip` at all. Confirm both halves
   exist: `which pandoc weasyprint`.
2. **Never pipe a build through `tail`.** `python3 build.py | tail -20 && next-step` returns *tail's*
   status, so a failed build looks successful and the chain continues — the tell is a log whose last
   line is llms output while `public/<asset>` still carries yesterday's mtime. Run
   `{ cmd > /tmp/build.log 2>&1; echo "EXIT=$?" >> /tmp/build.log; }` and read the exit line.
3. **Publish with the metadata refresh flag.** `publish-offline-editions.py --locales <loc> --refresh-metadata
   --publish`. Without `--refresh-metadata` it aborts on `bytes/sha256 do not match catalog` as soon as the
   binary changed. It updates the tracked catalog (`tooling/offline-editions.json`) with new sizes and
   checksums, and is the single writer for the managed release tag.
4. **Regenerate the generated manifest, or CI fails and local passes.** The catalog update alone leaves
   `src/data/offlineArtifacts.ts` on the old sizes; `check-offline-manifest.py` compares the two and CI
   reports `FAIL - 4 offline artifact entries are stale or wrong` plus the size deltas. Run
   `python3 tooling/scripts/gen-offline-manifest.py`, then `check-offline-manifest.py` until it says
   `OK - offline artifact manifest matches the catalog`.
5. **Commit catalog and manifest together with the content.** Two files, one commit: a catalog without
   its manifest is exactly the red build above.
6. **Verify the assets where a reader will fetch them.**
   `gh release view offline-latest --json assets -q '.assets[] | select(.name|test("<loc>")) | "\(.name) \(.size)"'`
   and compare against `ls -l public/aied.<loc>.*`; a `curl -sIL` returning 200 confirms the URL, not the bytes.

## Pitfalls

- **The local manifest check can pass while CI fails.** The artifacts under `public/` are gitignored, so a
  machine that just built them satisfies a check that reads bytes from disk, while the CI runner has no
  binaries and validates the committed manifest instead. Treat `check-offline-manifest.py` as advisory and
  the CI gate as authoritative; when the two disagree, the committed `.ts` is the one that is wrong.
- **Compressed PDFs change size after the metadata step.** The build log prints the pre-`pikepdf` byte
  count (`Built …pdf (10929048 bytes)`) and the file on disk is smaller after `pdf.save()`. Take the size
  and hash from the file, never from the log line, or `--refresh-metadata` and the catalog disagree.
- **The release publisher is single-writer.** Do not run two locale publishes concurrently, and do not
  re-run one that is still staging; it verifies, renames canonically, and deletes its own backup, so a
  second writer races the first.
- **A publish that succeeds is not a release that shipped.** Publishing changes tracked metadata, so the
  push is a content change like any other and needs its own authorization; say plainly what went out
  (`<range>`, which locale, which formats, sizes) instead of "release updated".
