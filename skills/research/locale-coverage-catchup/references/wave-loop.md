# Running the catch-up as repeated waves of ten

The per-wave loop below is what a 232-page catch-up across two locales looks like in practice:
twenty-three waves of ten children, one commit per wave, no page shipped that failed a check.

## Sizing before the first dispatch

```bash
# missing pages per collection, per locale, with bytes
python3 - <<'PY'
import glob, os
for col in ['concepts', 'faqs', 'newsletters', 'resources']:
    en = {os.path.basename(p)[:-3]: os.path.getsize(p) for p in glob.glob(f'content/en/{col}/*.md')}
    for loc in ['ms', 'tl']:
        have = {os.path.basename(p)[:-3] for p in glob.glob(f'content/{loc}/{col}/*.md')}
        miss = {s: b for s, b in en.items() if s not in have}
        print(f'{loc} {col}: missing {len(miss)}, {sum(miss.values())/1024:.0f} KB')
PY
```

State the campaign size in pages and in waves before starting. A wave of ten children covers about
2% of a 230-page-per-locale backlog, so "we will finish this afternoon" is a claim the arithmetic
refutes; give the wave count and say it spans several sessions.

## The loop

1. **Pack the backlog once**, into `ms-tl-catchup-plan.json`: greedy by English bytes at ~45-50 KB per
task, at most three pages, every oversized page alone. Sort descending so the giant pages — usually
`assessment-validity`, `intelligent-tutoring`, `self-regulated-learning` — go in wave one, where a
failure costs one wave instead of twenty.
1b. **Re-pack when the tail shrinks.** The first waves take 47-73 KB pages one per child; by the time
the largest remaining page is ~26 KB, the same 48 KB cap leaves a child carrying one page when two
fit. Re-run the packing over the still-missing slugs at that point and again whenever the remaining
median halves — ten children then cover 16-20 pages per wave instead of 10. Check the plan's own task
sizes rather than assuming: a plan built from the initial distribution keeps single-page tasks to the
end and silently halves throughput.
2. **Dispatch ten children** (five per locale for a two-locale campaign, so both advance evenly).
   Each task names its page or pages, the staging path, the working directory `work/<locale>/<slug>/`,
   and points at the shared brief rather than restating it.
3. **Dry-run the installer, then install:**

   ```bash
   python3 .../install_staged_translations.py ms --note "$MS_NOTE" \
       --staging .../staging/ms --ledger .../installed.txt --dry-run $SLUGS
   ```

   `--dry-run` first is what separates a rejected page from an installed one: the rejects name the
defect (`title is still English`, `first body line is not the notice`) and each is a one-line fix
to the staged file, not a re-dispatch. A slug whose destination already exists is an `overwrite`:
read it before accepting, keep its `created` (not today's stamp), and check whether the existing
prose was already current against this English revision — if it was, the child's work is a rewrite,
not a catch-up.
4. **Run the real parity gate per slug** — the installer's checks are its own approximation of it:

   ```bash
   for s in $SLUGS; do printf '%-40s ' "$s";
     python3 tooling/scripts/check-translation-parity.py --page "$s" --locales ms tl | grep Compared;
   done
   ```

   Anything but `0 failing` goes back to the staged file; the gate prints the section vector that
   differs, and `skills/research/locale-coverage-catchup/scripts/regroup_to_source.py` fixes grouping drift in place.
5. **Run the cheap whole-corpus gates** that a new page can break: `validate-facets.py`,
   `check-frontmatter-dates.py`, `check-translated-headings.py`.
6. **Commit the wave** with a message file through the repo's wrapper, staging only what the
   installer wrote (`content/<locale>/concepts/`), never the plan, ledger or staging tree.

## What the commit message should carry

Wave size and reject count, the word-ratio band each locale landed in, the English source defects the
twins were made to mirror, and any term or display-text drift deferred to the post-campaign sweep.
That last list is the one a future session cannot reconstruct from the diff.

Write the message AFTER the gates, never before: every count in it — pages installed, remaining
backlog, facet and date totals — is copied from output printed in the same step. The backlog figure
comes from `ls content/<locale>/concepts/*.md | wc -l` against English's count, not from subtracting
wave sizes in your head, because a slug that already had a twin or a plan task holding two pages
moves that number in a way the arithmetic misses; one body claimed 133 pages remaining when the tree
said 167, and the body is what the next session trusts.

## When a wave goes wrong

- One rejected page: fix the staged file (notice line, title, grouping) and re-run the installer. Do
  not re-dispatch; the body is otherwise finished.
- Every page of one locale rejected on `translation_note`: the notice string is wrong in your
  invocation, not in the children's output. Re-extract it from an installed twin.
- A page that fails parity on section counts but whose non-blank lines map one-for-one to English:
  grouping only — regroup, do not re-translate.
