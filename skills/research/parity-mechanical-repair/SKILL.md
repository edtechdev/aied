---
name: parity-mechanical-repair
description: "Use when twins fail parity on facets or links."
version: 1.0.0
author: hermes-agent
license: MIT
category: research
metadata:
  <AGENT_KEY>:
    tags: [localization, parity, facets, wikilinks, gates]
    related_skills: [locale-wave-verification, translated-twin-repair, locale-delta-porting, corpus-edit-integrity]
---

# Repairing the parity defects that are not translation

Use when `check-translation-parity.py` reports failures and the prose is already there. Several of the
usual classes need no translator at all, and a wave briefed before they are cleared sends children to
re-translate things a script fixes in seconds. `locale-wave-verification` covers proving a wave,
`locale-delta-porting` covers producing prose deltas, and this skill is the mechanical middle.

## Clear the classes in this order

1. **Facet list drift.** `connected_articles` / `connected_resources` are compared as lists, so they
   break the moment a source is ingested without a sweep. In one 29-page family sweep, 235 failing
   twins were this and nothing else. Fix: copy the English facet lines into each twin verbatim.
   A weave that changes one page exposes any older mismatch on that page too: sync every facet the
   gate names (`connected_articles`, `connected_concepts`, `connected_faqs`, `pedagogy`) from the English
   line and rerun; fixing `connected_concepts` alone can expose an unrelated `connected_faqs` or
   `pedagogy` drift on the next pass.
2. **Stale stamp.** A twin whose `source_updated` is older than the English `updated` is reported as a
   WARNING, so `0 failing, 44 warnings` can still be missing whole paragraphs. Stamp only after the
   content matches, then re-run: the FAILs that appear are the real work.
3. **Dropped inline links.** `wikilink target multiset differs; missing={'x': 1}` while the per-section
   block tuple matches means the twin has the sentence and no link. Wrap the words already there.
4. **Everything else** is prose or structural ordering: block position, glued blocks, whole sections. Hand prose to the porting skill.
5. **Section-order and paragraph-shape drift.** A `paragraphs per section` warning is not prose drift until the `##` heading order matches English. Compare the heading sequences; a newly appended section, a swapped `Implications for Practice`/`Common Misconceptions` pair, or a section moved below `Citation` is a structural repair: restore the English section order, then run the regroup helper from `locale-coverage-catchup` (a line-count mismatch there means a section is still out of place). The vector is `(prose blocks, bullets)`, so `(1, 6)` against `(6, 0)` is a bullet list in the twin where English has six prose paragraphs — remove the bullet markers, not the words.

## Facet sync is a line rewrite, not a YAML round trip

```python
# per twin: replace each connected_* line with the English value; insert any key the twin lacks
def sync(fm, en):            # en = {key: value} parsed from the English facet lines
    out, seen = [], set()
    for line in fm.split('\n'):
        m = re.match(r'^(connected_[a-z]+): (.*)$', line)
        if m:
            k = m.group(1); seen.add(k)
            out.append(f'{k}: {en[k]}' if k in en else line)
        else:
            out.append(line)
    for k in [k for k in en if k not in seen]:
        i = max([i for i, l in enumerate(out) if l.startswith('connected_')], default=len(out) - 1)
        out.insert(i + 1, f'{k}: {en[k]}')
    return '\n'.join(out)
```

Rebuild the file as `'---\n' + fm + '\n---\n' + body` and assert
`re.match(r'(?s)^---\n(.*?)\n---\n', text)` plus `yaml.safe_load` on every file touched, in the same
script. Joining delimiters by concatenation fuses the closing `---` onto the last facet line (`...]---`),
and every consumer then reports `frontmatter block missing` for pages you never named.

**Keep the opening delimiter out of `fm`.** If you slice the frontmatter at the closing `\n---` with
`text[:text.index('\n---')]`, the slice still begins with the opening `---`; prepending `'---\n'` again
yields `---\n---` and every rewritten page loses its frontmatter. Let the regex group return the inner
frontmatter, and assert no line of `fm` is exactly `---` before writing.

**The parity gate does not compare every media key.** `FACET_KEYS` in `check-translation-parity.py`
covers `connected_articles`/`connected_concepts`/`connected_resources`/`connected_faqs`, but not
`connected_podcasts` or `connected_videos`. A page can pass parity with `0 failing, 0 warnings` while
still rendering the wrong podcast/video sections. Sync those two arrays from English in the same line
rewrite, and check the page diff shows only the `updated` swap plus those arrays.

## Restoring a dropped link is a one-word wrap, never a rewrite

Emit `{find, replace}` pairs where `find` occurs exactly once in the twin and `replace` differs only by
the added `[[slug|label]]`. The label is the twin's own existing wording, including inflected or compound
forms (`Empathie` inside `Empathie-Auslagerung`, `empátia` inside `empátiatehermentesítés`): wrapping a
prefix of a compound renders unchanged text and is safe; rewriting a sentence to fit a nicer label is not.

- Prove uniqueness before applying (`t.count(find) == 1`) and report the ones that fail rather than
  loosening the match.
- One link per target: check the twin does not already carry that slug, or the multiset gains a count
  and the page fails a different way.

## Build the work list per locale, not per page

The gate prints only its first differences per page, so an aggregate `26 warnings` is not a list of 26
locales. Loop locales one at a time and keep the ones with any output:

```bash
for loc in $(ls content | grep -v '^en$'); do
  PYTHONPATH=tooling/scripts python3 tooling/scripts/check-translation-parity.py --page <slug> --locales "$loc"
done
```

Filter out `words against English` lines when counting work: a translation 1.6x the English length is a
pre-existing property of some locales, not a defect, and trimming content to satisfy it damages the page.

## Close out

After the mechanical pass, stamp `source_updated` to the English `updated` and `updated` to now on twins
whose content now matches, then run strict parity per page family and the full gate suite. A family is
done at `0 failing, 0 warnings` for every locale, or when the only remainder is a word-count ratio you
can name.

## Absorbed skills

These were separate skills; their full procedures are preserved here so the catalog stays one entry per job.

- `wiki-translated-facet-parity` — Use when editing wiki frontmatter facets across locales; full procedure: `references/absorbed-wiki-translated-facet-parity.md`.
