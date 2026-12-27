# Wave helper hygiene and one-item replacements

## Hard-coded scratch bases

Copied wave scripts (`select_top10.py`, `fetch_meta.py`, `make_slugs.py`, `prepare10.py`,
`install_wave.py`, `screen_wave.py`, `update_weaves_wave.py`) usually open with an absolute
`base = Path('<AGENT>/cache/scratch/ingest_10')`. Copying the directory does not repoint
it. Running those scripts from `ingest_1` or another sibling therefore rewrites `selected.json`,
`batch_meta.json`, `slug_map.json`, and `specs/` in the ACTIVE wave directory, while the sibling
stays empty. Staging is unaffected because content pages are already installed, but the active
manifest no longer describes the installed wave.

Before running a copied helper, either edit every `base = ...` line to the new directory or confirm
`Path(__file__).resolve().parent` is used. After running, `ls` the new directory and check the
manifest there; an empty `slugs.txt`/`batch_meta.json` means the script wrote somewhere else.

## Blocked DOI skip sets expire

A `blocked_dois` skip set is per-run evidence, not a permanent verdict. When the user explicitly asks
to ingest the remaining backlog, re-test skipped DOIs in bulk before replacing them: query OpenAlex
`https://api.openalex.org/works/https://doi.org/<DOI>` for every `locations[].pdf_url`, try each
candidate for `%PDF-`, and use the browser page-context route for SAGE/Springer/Taylor & Francis
before keeping an item blocked. A publisher's direct PDF route can 403 or captcha while an
institutional-repository copy (SAGE hybrid, Wiley, Elsevier, Taylor & Francis green) or arXiv mirror
downloads directly; a ScienceDirect article with no OpenAlex repository `pdf_url` remains blocked.
Record only DOIs with no working location as truly inaccessible, leave those queued, and report the
split of already-ingested, accessible new, and blocked/off-topic items rather than presenting the
skip-set count as the candidate total.

## Ranked backlog parsing

`AIED-BACKLOG.md` can carry several dated `## Ranked for a later run` sections at once. A selector that
splits on the first section, or requires the `— DOI:` suffix, drops older sections, arXiv bullets, and
any bullet whose title wrapped across indented continuation lines; it prints a plausible count and then
selects almost nothing. Parse every ranked section, join indented continuation lines until a blank
line, next bullet, or heading, and derive the DOI from the DOI suffix, a `doi.org` URL, or an arXiv URL
(`10.48550/arXiv.<id>`). Print both the raw bullet count and the parsed count and reconcile them with
the header before trusting `selected.json`.

Run the parsed rows through the corpus duplicate check first. The backlog can retain entries already
ingested under another slug and bullets handled by an earlier run, so remove those stale ranked
entries and recompute the header count and section prose instead of treating all N as new candidates.
Report the split of duplicates, accessible new papers, and genuinely blocked or off-topic items.

After `remove_backlog_wave.py` runs, verify removal with a per-entry DOI, arXiv-id, or URL check
rather than trusting its removed count: the remover can match only single-line
`- [title](url) — DOI:` bullets and leave wrapped bullets or arXiv bullets with no DOI suffix behind.
Remove the whole bullet block including indented continuation lines, recompute the ranked count from
parsed blocks, and amend the header in the same wave; otherwise a later wave inherits a backlog count
that still includes ingested papers.

## arXiv metadata

`10.48550/arXiv.<id>` returns 404 from both `api.crossref.org` and
`api.openalex.org/works/https://doi.org/...`. Query
`http://export.arxiv.org/api/query?id_list=<id1>,<id2>` for title, author names, and submission date;
set `venue: "arXiv preprint"`, take `published` from the API date, and use the citation tail
`arXiv preprint arXiv:<id>.`. Split author names into given/family before slug and citation generation;
a flat-name manifest builder cannot recover the family boundary for compound names.

## No-DOI manifest entries and citation links

A reading-list or open-access-journal batch will contain items with no registered DOI, or with a DOI printed on the PDF that `https://doi.org/<doi>` answers with 404. Give each manifest entry a `url` field in addition to `doi`, and make the installer build both the `## Citation` link and `source_url:` from `url` when `doi` is empty. Do not put the printed unregistered DOI in `doi:` or the citation: omit it, cite the working article page or direct PDF URL, and still archive the real PDF when one is downloadable. Confirm the URL returns a document or page, not a 404 or HTML error page.

## Crossref metadata guards

Do not write `d.get('container-title', [''])[0]`: the key can be present with an empty list for OSF or other preprint records, which raises `IndexError` in `prepare10.py` before `batch_meta.json` is written. Use a truthy fallback such as `(d.get('container-title') or ['OSF Preprints'])[0]`, rerun `prepare10.py`, and confirm the venue line prints for every slug. The same shape applies to other list-valued Crossref fields: fall back on the value being non-empty, not merely on the key existing. When a crash happens before `batch_meta.json` exists, rerun the selector/fetch only if the manifest is incomplete; otherwise fix `prepare10.py` and regenerate meta/specs from the existing `crossref.json` and `slug_map.json` rather than refetching all DOIs.

## Wave weave input and execution order

`screen_wave.py` reads `weave_w<wave>.json` as an OBJECT keyed by article slug. Each value is a
list of objects with keys `slug` (the CONCEPT slug), `anchor`, `missing`, `text`. A top-level list,
or `concept` instead of `slug`, fails with `KeyError: 'slug'` before any candidate file is written;
the article's candidate set is `candidates_full_w<wave>.json`, which that same failing run was
supposed to create.

Chain the post-weave helpers with `&&`, never `;`:

```bash
python3 screen_wave.py 1 && python3 <path>/apply_screen.py <screen_dir> <candidates> \
  && python3 update_weaves_wave.py 1 && python3 remove_backlog_wave.py 1
```

`remove_backlog_wave.py` edits `AIED-BACKLOG.md` immediately and does not consult the screen.
After a failed `screen_wave.py`, a semicolon-chained command still removes the wave's bullets
while no concept page was woven, and the missing `candidates_full_w1.json` makes
`apply_screen.py` fail too. Verify `screen_wave.py` reports `screens 10 weaves 10` (or the
expected count) before invoking the rest. If removal already happened, do not run it again: fix
the JSON, rerun screen/apply/update, and leave the backlog removal as done.

`screen_wave.py` builds each `no_change` reason from the concept page's first heading. Gate 4's
evidence regex only accepts a quoted keyword of 2-40 characters, so a declared discipline or level
page with a longer heading is reported as dismissed without page-specific evidence even though the
count is right. Patch only the flagged entry's reason to a short body keyword (`('learning' 12)`)
and rerun `check-concept-screen.py`. When editing by hand, locate the exact `- article: <slug>` block
up to the next `\n- article: ` boundary and assert the slug is inside that slice before replacing;
a global replacement of a bare `no_change` line or a reason phrase can edit another article's record
and duplicate a `reason:` key, making the YAML unparseable. Keep the flagged slug as a bare
`no_change` list item and put the parenthetical evidence in `reason:`, not in the list item, or the
gate reports that candidate as undecided.

## Scripted body-link repairs

A first-occurrence replacement for a common phrase can hit `title:` because frontmatter sits above
the body. Never call `t.replace(old, new, 1)` on the whole article file. Split the text after the
closing `---`, assert `[[` is absent from the frontmatter slice, replace only inside the body, and
reassemble. Then scan every touched article's top lines:

```bash
for s in $(cat slugs.txt); do awk 'NR<=30 && /\[\[/' content/en/articles/$s.md; done
```

Any hit is a corrupt title: it renders literal brackets in the heading and escapes the page gates.
Restore the verbatim title and relink only the synthesis or body; rerun the first-mention check and
the recent-article audit after the repair.

## Staging and ignored screen records

`concept-screen.yaml` is gitignored. A command such as `git add content concept-screen.yaml AIED-BACKLOG.md` exits non-zero with "paths are ignored" and stages nothing, so the next `run-gates.py` checks the old index. Stage only the tracked paths (`git add content AIED-BACKLOG.md`), then verify `git diff --cached --name-only | wc -l` is non-zero. The screen record remains local evidence and is never committed.

`concept-screen.yaml` is gitignored. A command such as `git add content concept-screen.yaml AIED-BACKLOG.md` exits non-zero with "paths are ignored" and stages nothing, so the next `run-gates.py` checks the old index. Stage only the tracked paths (`git add content AIED-BACKLOG.md`), then verify `git diff --cached --name-only | wc -l` is non-zero. The screen record remains local evidence and is never committed.

**Pre-existing twin drift can surface on a page you only wove.** `check-translation-parity.py --page <concept>` may report `facet assessment differs` or `facet connected_concepts differs` for every twin even though the English change only added one weave. Run `sync_concept_facet_lines.py <concept>` for the two connected lines; read the failing facet with `--locales <loc>` and copy that exact English `field:` line to every twin for any non-connected field (`assessment`, `pedagogy`, etc.). Stage the twins and rerun `--page` to `0 failing`; clear this drift in the same commit rather than dropping the weave.

## One-item replacements

When one selected paper is a duplicate or inaccessible after a wave is installed:

1. Delete the stale new article and unwind its weave/screen contribution (see `incoming-batch-dedupe`).
2. Work in the ACTIVE base directory. Select the next candidate with the normal selector but keep
   only the replacement item in the manifest, or write a one-item `batch_meta.json` copy.
3. Use `extract_one.py` and `install_one.py` (copies of `extract10.py`/`install_wave.py` with an
   explicit `order = ['<slug>']`) so the other old drafts in `drafts/` cannot be reinstalled.
   Never rerun `install_wave.py` after deleting a duplicate: its old draft is still on disk and it
   will recreate the deleted page.
4. Screen and weave the replacement with a one-item screen directory and `apply_screen.py`; update
   `connected_articles` and twins with `facet_copy.py`; remove the replacement bullet from the
   backlog and recompute the ranked count.

## Pre-install metadata validation

Delegated drafters report `status: ok` while their metadata JSON carries plausible labels that are
not enums: `computing education`, `cybersecurity education`, `marketing education`,
`educational research`, `institutional leaders`. Do not wait for `validate-facets.py` after install.
Write one small checker per batch that:

- loads the allowed-value sets from the batch's `install.py` (`VALID_KIND`, `VALID_RM`,
  `VALID_METHODS`, `VALID_DISC`, `VALID_LEVEL`, `VALID_AUDIENCE`), and
- parses the facet sections from `src/data/facetVocab.ts` (regex over its `  <section>: [ ... ]`
  blocks) to check `found`/`ped`/`tech`/`assessment`/`ethics`/`institutions` slugs plus duplicate
  placement across fields.

Run it over `meta/*.meta.json` after each wave, repair both the metadata JSON and the draft before
installing, then install. Map the usual near-misses to real values before validating: marketing →
`business education`, cybersecurity/computing → `cs education`, educational research →
`learning sciences`, `institutional leaders` → `administrators`. Keep invalid values out of both the
draft's metadata and the installed page, or a rerun reintroduces them.

## Shared brief lines that remove gate repairs

- **First-mention rule.** Add to the shared `BRIEF.md`: every concept slug declared in the metadata
  JSON must be linked at its first mention in the draft — in the synthesis if named there, otherwise
  in the first body sentence — and a facet the drafter cannot link naturally should be dropped.
  With this line in the brief, wave-level first-mention failures drop from many per wave to zero or
  one; without it the parent repairs them one by one after installation.
- **No rounding.** Tell drafters to quote printed counts rather than approximating: `around 300
  students` fails grounding when the paper prints per-group n's 301, 324, 351, 314 and 330. Replace
  with the printed range (`301 to 351`) or the exact n; a number that is not a literal token in
  `raw/papers/<slug>.md` fails `verify-number-grounding.py`.
- **Proper names still obey the US-English gate.** `check-us-english.py` flags `Programme` inside
  an event title such as `Erasmus+ Blended Intensive Programme`; respell it in body prose (or use
  the organization's US spelling) rather than leaving it because it is a proper name.
- **Children share a working tree, so their global validators see siblings' half-written pages.**
  `validate-facets.py` scans every page and can name another child's in-progress file; tell each
  drafter to act only on errors naming its own slug and let the parent run the final corpus pass.
  `audit-article-sections.py` does not take a positional slug; put
  `python3 tooling/scripts/audit-article-sections.py --slugs-file <(echo <slug>)` in the brief.

## Never rerun a manifest-wide installer mid-wave

An installer that loops the manifest overwrites every slug whose draft exists. While another wave
is still drafting, that means installing half-written bodies and then reverting them. For a
one-page repair between waves, either patch the installed page and its draft directly or teach the
installer to accept explicit slugs; only run the full loop when no child is writing. After an
install, assert the installed count equals the number of completed drafts and re-run the failed gate
on the affected slug, not on the whole wave.
