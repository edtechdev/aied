# Repository skills

`INDEX.md` in this directory is the map: every skill grouped by stage of work, generated from the
skills' own frontmatter by `python3 tooling/scripts/gen-skills-index.py`. Read it before searching the
tree by hand, and regenerate it in the same commit as any skill you add, rename or retire.

These skills mirror the ones the agent actually runs. The installed skill root is
`agent.skills_dir` in `wiki.config.yaml` (currently `~/.hermes/skills`), while the
`research` category is configured separately by `agent.skills_research_dir` and
currently resolves to `~/.agents/skills/research` (a symlink into the store);
`python3 tooling/scripts/sync-skills.py --check` prints the resolved path it
compares against. The two copies differ **only** in the sanctioned ways:

- the **repo copy** (this directory) uses the placeholder `<WIKI>` for the repository root, `<SKILLS_DIR>` for the installed skill store, `<PYTHON>` for the interpreter that carries the offline-edition dependencies, and `<DOCUMENT_CACHE>` for the directory chat-delivered files land in
- the **installed copy** substitutes the real values, all of them read from `wiki.config.yaml` (`root`, `agent.skills_dir`, `agent.python`, `agent.document_cache`)
- the **repo copy** names no person and no agent product ("the maintainer", "the AI agent")

## Nothing machine-specific ships

A clone of this repository has to work on a different machine, with a different user, home
directory and Python environment. So a path, interpreter, hostname or port that exists only
on the machine the agent runs on is a defect in the mirror, not a helpful detail:

- write `<WIKI>`, `<SKILLS_DIR>`, `<PYTHON>`, `<DOCUMENT_CACHE>` instead of the literal value
- never write `/home/<user>/...`, `/Users/<user>/...`, `C:\Users\...`, a loopback host:port,
  or an absolute interpreter path (use `<PYTHON>`, or a bare `python3` when any interpreter will do)
- never write an email address, a username, a hostname, or the maintainer's name
- take environment-specific settings from `wiki.config.yaml` through `tooling/scripts/wiki_config.py`
  rather than restating them in prose; add a key there if a skill needs a new one

`python3 tooling/scripts/sync-skills.py --check` enforces this: it reports `NOT PORTABLE` for
a machine-specific string left in `skills/` or the prose under `tooling/`, and `NOT MIRRORED`
for an installed research skill that has no repo counterpart. Both fail the check, so the
daily mirror guard cannot go quiet about either one.

Everything else — every rule, example, command and pitfall — must be identical.
`python3 tooling/scripts/sync-skills.py --check` normalizes those sanctioned
differences and reports only real content drift; `--diff <skill>` prints it and
`--to-repo <skill>` refreshes the mirror with the redaction applied. The installed
copy is authoritative for behavior; the repo copy is the public-safe mirror, so
reconcile by hand rather than overwriting wholesale in either direction.

Syncing must follow that direction: when copying **installed → repo**, replace the
absolute path with `<WIKI>`; when copying **repo → installed**, substitute the real
path back in. Copying a repo file straight over the installed one leaves the
installed skill with a literal `<WIKI>` and silently breaks it.

The write modes select by **group label, not file path**. `--check` reports drift at
file level (`tooling/scripts/<file>.py`), but `--to-installed` matches the group it
belongs to — `--to-installed tooling/scripts`, not the filename — so a filename
argument writes nothing and reports `0 file(s) written`. The labels are
`tooling/SKILL.md`, `tooling/scripts`, `tooling/cron`, `tooling/references` and
`skills/research/<name>`; the wiki-management skill's installed name is **not** a
label for the `tooling/` mirror, so `--to-repo research-wiki` refreshes nothing there
and `--to-repo "tooling/SKILL.md"` is the form that works. Inspect one file with
`--diff <name>` before writing, and re-run `--check` after.

Which side wins depends on the file, so compare before copying rather than assuming.
The repo's `tooling/scripts/` are the working copies the pipeline actually runs, so a
fix made there (a pacer, a normalizer, a protected title) has to travel **out** to the
installed mirror with `--to-installed <group>`; a skill's `SKILL.md` travels the other
way, since the installed copy is authoritative for behavior. A group can hold drift in
both directions at once: reconcile the scripts first, then sync the mirror, so the
group-wide copy cannot drag a stale script over a newer one.

## Hard rule: no personally identifiable information

Nothing committed to this repository may contain a personal name, username, email
address, or absolute local path — with two deliberate exceptions:

1. `site.config.json` — the site's identity and editor credit live here, driven by
   config rather than hardcoded in source.
2. build outputs (`public/aied.pdf`, `public/aied.epub`) — these carry the editor
   credit as published metadata.

This applies to commit messages as well as file contents.

## How to write paths in a skill or script

- Write **`<WIKI>`** for the repository root. Never `/home/<user>/...`.
- Scripts should derive the root themselves rather than being told where it is:

  ```python
  WIKI = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
  ```

  or accept it as an argument (`python3 skills/research/<skill>/scripts/<tool>.py <WIKI> --all`).
- Site-wide metadata (name, editor, URL, base path, license) comes from
  `site.config.json` via `src/config/siteConfig.ts` in the Astro code and by
  loading that JSON in the Python tooling. Never restate it in a script.
- Pipeline settings (paths, gates, scan sources, journal feeds, the agent's name
  and tool mapping) come from `wiki.config.yaml` — load it with
  `tooling/scripts/wiki_config.py` instead of hardcoding a path, journal or tool
  name. The concept vocabulary comes from `concepts.registry.yaml`; never
  hand-maintain a second alias list in a script (the inline-link scanner reads
  the registry, and its embedded table is only a standalone fallback).
- `~/.hermes/...` and `~/.agents/skills/research/...` are acceptable for installed
  skill locations: they name the tool's own directories, not the person.
- Attribute a standing preference to "the maintainer" (or state it plainly with no
  attribution) rather than naming the individual.
