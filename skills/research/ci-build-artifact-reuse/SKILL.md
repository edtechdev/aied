---
name: ci-build-artifact-reuse
description: "Use when you need built pages but not a local build."
category: research
metadata:
  <AGENT_KEY>:
    tags: [ci, github-actions, astro, dist, epub, offline]
    related_skills: [offline-edition-locale-rebuild, wiki-gate-suite-triage, wiki-epub-export]
---

# Reusing the CI build as `dist/`

Some work needs a completed site build rather than the source tree: `pagefind-index.mjs`,
`generate-sw.mjs`, `tooling/build-epub.py` (it reads built pages under `dist/<locale>/`), and any
link or rendering check made against `dist/`. When the commit is already pushed and CI has built it,
that build is the authoritative artifact — download it instead of spending the same ten minutes
locally. This is the path to take when CI built the exact commit you are about to publish.

## Procedure

1. **Find the run for the commit you will publish**, not the newest run:

   ```bash
   RID=$(gh run list --limit 10 --json databaseId,headSha \
     --jq '.[] | select(.headSha=="'"$(git rev-parse HEAD)"'" ) | .databaseId' | head -1)
   ```

2. **Wait for the BUILD job, not the run.** The Pages artifact is uploaded before deploy starts:

   ```bash
   gh run view "$RID" --json status,conclusion,jobs \
     --jq '"\(.status) \(.conclusion) " + ([.jobs[]|"\(.name):\(.conclusion)"]|join(" "))'
   ```

   `build:success` with `deploy:` queued is enough to download. A run still `in_progress` has no
   artifact yet and `gh run download` fails rather than waiting.

3. **Download into a fresh directory name.**

   ```bash
   gh run download "$RID" -n github-pages -D /tmp/gp-$RID
   ```

   The artifact is named `github-pages` because the deploy job uploads `dist` under it
   (`actions/upload-pages-artifact` in the workflow). The download is a single `artifact.tar` of
   roughly 1.5-2 GB for a 15k-page site.

4. **Extract over `dist/` in place.**

   ```bash
   tar -xf /tmp/gp-$RID/artifact.tar -C dist
   ```

   Extraction overwrites files and leaves stale extras, which is harmless: every consumer reads the
   files it names. Do not clear `dist/` first — a recursive delete on the build tree stalls on an
   approval prompt and leaves nothing usable behind.

5. **Verify the artifact is whole before building anything from it:**

   ```bash
   ls dist/index.html dist/<loc>/index.html
   find dist -name index.html | wc -l     # same order as the workflow's "page(s) built" line
   ```

   Then run `pagefind-index.mjs`, `generate-sw.mjs` or `build-epub.py` as usual.

## Pitfalls

- **English has no `dist/en/`.** It lives at `dist/index.html`; translated locales get `dist/<loc>/`. A
  check for `dist/en/index.html` reports a broken artifact that is in fact complete.
- **A killed local build has already emptied `dist/`.** `astro build` clears the output directory at the
  start, so an interrupted run leaves no site at all and `build-epub.py` fails with
  `no built <loc> pages under …`. Recognize that as a missing build and recover the artifact — do not
  hunt for a content bug in the locale's pages.
- **The artifact is evidence for the pushed commit only.** It proves the build of what CI checked out;
  uncommitted working-tree edits are not in it. Content gates read files and can verify those, but a
  rendering or layout claim about uncommitted work still needs its own build.
- **Record the run id you used** in the report. A later session comparing the live site against `dist/`
  needs to know which build that directory holds.
