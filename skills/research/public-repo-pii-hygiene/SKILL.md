---
name: public-repo-pii-hygiene
description: "Use when committing to a public repo; scrub personal data."
category: research
---

# Public Repo PII Hygiene

Use when committing to a public GitHub repository, when mirroring agent skills or tooling into
one, or when auditing such a repo for personal information. It applies to every file
`git ls-files` returns **and to commit messages**, not just to documents: a clean working tree
is not a clean commit.

## The surfaces people miss

1. **Absolute local paths** (`/home/<user>/project/...`, `/Users/<user>/...`) inside scripts,
   skill files, config, and prose. Also machine hostnames and cron/job IDs.
2. **Personal names and handles** in docstrings, comments, and prose — including build scripts
   whose string ends up in published artifact metadata, and phrases like "<name> asked for X".
3. **Commit messages.** A message naming the maintainer, their username, or a home path leaks
   exactly what a leaked file would.
4. **Git history**, if the user wants it addressed. History rewriting means a force-push over
   published commits: report what history contains, then wait for explicit approval. Users
   sometimes decline deliberately ("skip cleaning the git history") — a clean tip plus an
   explicit, documented history decision is a legitimate end state.

## Scan before every commit

```bash
git ls-files -z | xargs -0 grep -nIE "<user>|<Name>|<username>|@<domain>|home/<user>" \
  | grep -vE "^public/|\.(pdf|epub)$"
```

Expect one sanctioned match when the project's config file is allowed to hold the published
attribution: the file carrying the project's identity (author/editor, contact URL) is normally
the ONE exception, together with build outputs that embed that credit. Say which exception
applies instead of silently excluding it.

## When the leak is already in a commit

Run the repo's own pre-push gate over the range rather than trusting a working-tree grep:
`python3 tooling/scripts/check-push-safety.py --base origin/main` names the file and the matched
string for every commit about to be pushed, and exits non-zero on a finding.

- **A finding in an unpushed commit is fixed by editing that commit, not by a follow-up.** A
  "remove the path" commit on top leaves the path in history for every clone and every future
  `git log -p`, and the fix reads as done.
- Rebase to the introducing commit, fix it there, amend, continue:

  ```bash
  GIT_SEQUENCE_EDITOR="sed -i 's/^pick <sha>/edit <sha>/'" GIT_EDITOR=true git rebase -i <sha>~1
  # edit the offending files
  git add <paths> && git commit --amend --no-edit
  GIT_EDITOR=true git rebase --continue
  ```

  `--no-edit` keeps the commit message and its trailers. A neighbour commit that touched the same
  file either rebases cleanly (its hunk is elsewhere) or conflicts in the hunk you just changed —
  resolve to the fix plus the neighbour's change, never to one side.
- **A finding that is only in an unpushed commit message needs a message reword, not a file edit.** Rebuild the message without the identifying phrase, amend that commit, and rebase later commits onto it (`git checkout -b reword <sha>; git commit --amend -F <new-msg>; git rebase --onto reword <sha> main`). Record `git rev-parse HEAD^{tree}` before and after and require the identical hash, then re-run the gate and quote the new SHAs. Do not use the published-attribution exception for a name that exists only in a commit message.
- **Quote the new SHAs afterwards.** Every commit above the edited one is rewritten; a report or
  push line naming the pre-rebase SHAs points at commits that no longer exist.
- Re-run the gate after the rebase and expect `OK - no personal information or local-only material
  in the range about to be pushed`. Matches that pre-date the range are pre-existing and belong in
  the summary as such, not scrubbed out of published history.

## Fix patterns

- **Prose**: attribute a standing preference to "the maintainer", or state the preference with
  no attribution at all. Drop credit parentheses like "(<name> 2026-09-08)" and provenance like
  "(<name> request)".
- **Paths in scripts**: derive the root from the script's own location
  (`os.path.dirname(os.path.dirname(os.path.abspath(__file__)))`) or accept it as an argument.
- **A toolchain `PATH` in a shell script** is the same leak in a one-line form: never
  `export PATH="/home/<user>/.local/node/bin:$PATH"`. Build it from `$HOME` and guard the test, so the
  script also survives a different install location:
  `NODE_BIN="${NODE_BIN:-$HOME/.hermes/tools/node-<ver>/bin}"; [ -d "$NODE_BIN" ] && PATH="$NODE_BIN:$PATH" && export PATH`.
  New scripts are where this reappears, because the local build shell already had the path exported.
- **Paths in prose/skills**: use a placeholder token for the project root that the reader
  substitutes, never an absolute path.
- **Attribution the build output needs**: move the string into the project's config file and
  load it at build time. The generated PDF/EPUB keeps the credit; the source stays clean.
- **Commit message**: describe the change, never the requester.
- **A commit message that quotes the leaked string as evidence is itself a leak.** Explaining a
  defect as "the page said 'Edited by <name>'" puts the name into history for every clone, and the
  pre-push gate scans messages as well as files, so the range fails on the very commit that fixes
  it. Describe it structurally — "an English editor-credit line" — and quote the locale prose, never
  the person.

## Mirroring agent skills into a repo

When skills are both installed locally and mirrored into the repo, the two copies differ only in
path literals, and the direction of the sync matters:

- **Repo copy** uses the placeholder (`<PROJECT>`-style token) for the project root.
- **Installed copy** substitutes the real absolute path.
- **installed → repo**: strip the absolute path, insert the placeholder.
- **repo → installed**: substitute the real path back in. Copying a repo file straight over the
  installed copy leaves the installed skill holding a literal placeholder token and silently
  breaks it, with no error at copy time.

Document the convention in a short `skills/README.md` in the repo so the next session does not
re-derive it, and re-scan the repo after any bulk sync.

## Consequence to expect

Grep-based scanners are blunt: paper text, cited authors, and third-party names legitimately
match name patterns. Restrict the scan to tracked files, justify each match instead of "fixing"
it, and never strip a cited researcher's name from a source excerpt or citation.
