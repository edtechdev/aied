---
name: wiki-change-closeout
description: "Use when committing wiki content changes."
category: research
---

# Closing out a wiki change

The last mile of every content change in the AI-ed wiki is the same: stage exactly what you
changed, prove the change set is what you think it is, and commit. The gate suite proves the
pages are valid; it says nothing about what enters the commit. This skill covers the commit
step and the cross-link check that the gates cannot see.

## Stage explicit paths, never the tree

**Never run `git add -A`, `git add .`, or `git add content/en` on this repo.** The commit wrapper
(`commit-if-green.sh`) does exactly that on your behalf: it stages the whole tree, runs its gates and
commits, so passing it a path list does not produce a partial commit. An unrelated untracked page
written earlier in the session lands in the commit, and `git show --stat` is the only place it shows.
When one session produced two changes, run the wrapper for the larger one and then commit the rest
with `git commit -F msg.txt -- <explicit paths>` after the same gates have passed; to repair a commit
that already swept both, `git reset --mixed HEAD~1` and re-commit with path pathspecs
(`'content/*/newsletters/2026-11-14.md'`), not directory names. The repo
`.gitignore` deliberately excludes the pipeline's own bookkeeping — `log.md`,
`concept-screen.yaml`, `AIED-REJECTED.md` — because it is a cumulative work log, not part of
the knowledge base. Directory-wide adds silently force-add those files anyway: `git add -A`
staged a 4,979-line `concept-screen.yaml` into a content commit, and only a `git show --stat`
revealed it.

**When one dirty tree holds several logical jobs, stage and commit them one job at a time.** Running `git add <translation paths> <ui paths> <catalog paths>` and then committing with the first job's message puts every job into that commit even though `ai-commit.sh` itself stages nothing. Stage only the paths for job 1, commit, then stage job 2's paths, commit, and so on; check `git show --stat` for each. If an unpushed commit already swept several jobs, `git reset --mixed origin/main` keeps the worktree and unstages everything, so you can rebuild the separate commits from the same edits. If unrelated batch pages are already staged when a small follow-up lands, commit only the follow-up paths by passing the pathspec through the wrapper: `ai-commit.sh -F msg --role revision --model <id> -- -- <paths>`; the staged batch stays staged. Confirm with `git show --name-only --format="" HEAD`.

Stage the files you wrote, by path:

```bash
git add content/en/articles/<slug>.md content/en/concepts/<slug>.md content/en/resources/<slug>.md resource-wiring.yaml
git status --short          # every line must be a file you intended to touch
git diff --cached --stat    # counts must match the batch you described
```

`concept-screen.yaml` stays on disk and out of git; the next scan reads it. If it is already in
the index, `git rm --cached concept-screen.yaml` then `git commit --amend --no-edit` while the
commit is local and unpushed.

## Verify the change set before you describe it

- `git show --name-only --format="" HEAD | wc -l` — compare against the count you are about to
  report (N articles + M concepts + K resources + the wiring record).
- Check no sibling page was touched: a weave batch should show only the concept pages you
  deliberately edited.
- Run the targeted gates before committing — facets, sections, number grounding, first
  mentions, citations, US English, concept prose, concept screen, list formatting, link
  resolution, evidence context, resource wiring — rather than the 15-minute full suite, then
  report which ones passed.

## Cross-links the schema allows in one direction only

`connected_resources` validates against `content/en/resources/` in **every** collection. An
article can point at the tool its study evaluates, but a resource page cannot point back at an
article through that field — the build rejects an article slug there. For the reverse direction
put a plain markdown link in the resource body:

```markdown
[the journal article](/articles/<article-slug>/)
```

`[[article-slug]]` inside a resource body resolves through the concept route and 404s, so use
the path form. When the user asks for links "both ways", say which direction is frontmatter and
which is a body link rather than implying symmetry the schema does not have.

## Source identity before the commit

A delivered PDF's filename and `pdfinfo` `Title:` can both belong to a different article than
the pages contain. Reconcile filename, metadata and the title printed on page 1, trust page 1,
ingest the article the pages actually contain with its own landing-page URL, and tell the user
which title the filename promised so they can send the missing file. A page titled from the
filename while the abstract describes another study is worse than a missing page.

## Prove the commit landed

`tooling/ai-commit.sh` takes a closed `--role` enum: `drafting`, `revision`, `link classification`,
`summarization`, `translation`, `none`. A role outside that list (`ingest`, `content`, `fix` — the
word a caller naturally reaches for on a paper batch) aborts before writing anything and leaves the
index fully staged, and a caller that tested the wrapper's output for a `[main …]` line reads the
silence as a quiet success. Assert both halves after every wrapper run:

```bash
tooling/ai-commit.sh -F msg.txt --role drafting --model <id>
git rev-parse HEAD                  # must differ from the SHA recorded before the call
git log -1 --format=%B | tail -4    # AI-Model / AI-Role / AI-Agent present
```

A rejected role can also be caught by its own line — `error: role 'X' is not one of: …` — so read the
wrapper's stderr rather than its exit status alone. Choose the role for what the AI did to the text,
not for the pipeline step that produced it.

## After the commit

Leave the commit local unless the user authorized a push or a build. Report the SHA, the file
count, and the gates that ran; a green gate run is not evidence that a frontmatter connection
rendered — that needs the build and a check of `dist/`.
