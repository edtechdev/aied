---
name: wiki-ingest-verification
description: "Verify a wiki ingest before commit."
category: research
version: 1.0.0
author: hermes-agent
license: MIT
metadata:
  <AGENT_KEY>:
    tags: [wiki, ingest, gates, links, frontmatter]
    related_skills: [paper-batch-ingestion, wiki-inline-links, wiki-concept-narrative, concept-screen-record-authoring]
---

# Verifying a wiki ingest before commit

The article prose and the concept weaves can both look right while four mechanical checks still
fail or, worse, pass without checking anything. Run these in order after the page and weaves exist
and before the commit; each one has a silent-skip or wrong-invocation failure mode.

## 1. First-mention links need a human read, not just two green gates

`inline_link_scan.py` proposes a concept only when the page has **no** link to it anywhere. If the
opening synthesis names a central construct plainly and a later section links it, report mode says
nothing. `check-concept-first-mentions.py` also passes in that case when the first mention is a
single-word alias or the concept is not in the page's facets.

After the scan, read the `> **Synthesis:**` paragraph and link the first occurrence of every
concept, even when a later occurrence is already linked. This is the class the user notices first:
a page about usability with "usability" plain in the opening paragraph while a later sentence has
`[[usability-research|usability]]`.

**Run the first-mention gate with explicit article slugs after a parallel draft.** A child's
`--changed` report is not page-scoped when sibling drafts sit in the same tree; it can print a clean
result while the child's own synthesis names a declared concept before its link. Pass every new
article slug to `check-concept-first-mentions.py`. Typical misses are ordinary synonyms mapped to a
facet: "equity" for `equity-in-ai-education`, "scoping review" for
`meta-analysis-systematic-review`, or a plain "benchmark" before the first link.

**Link repairs belong to the body, never the YAML block.** Replace phrases only after the closing `---`; a whole-file first-occurrence replacement can put `[[slug|...]]` in `title:` and fail `audit_recent_articles.py` as `title differs from raw record`. Run `grep '^title:.*\[\['` over every new and repaired page before committing. If the title was hit, restore the verbatim title and move the link to the first body occurrence.

## 2. `verify-number-grounding.py` takes a SLUG, not a file path

The script resolves `raw/papers/<slug>.md` itself. Passing
`content/en/articles/<slug>.md` makes it print `[no raw source found - cannot verify]` and exit 0,
which reads like a clean result and verifies nothing.

```bash
python3 tooling/scripts/verify-number-grounding.py <slug>
```

**A slug argument is still not enough when `source_url` sits above `sources` and contains `.md`.**
The script finds the raw path with `re.search(r'([\w\-./]+\.md)', frontmatter)`, so an MDPI URL
like `https://www.mdpi.com/...` matches `//www.md` first and it reports the same
`[no raw source found - cannot verify]` skip even though `raw/papers/<slug>.md` exists. Put the
`sources:` line before `source_url:` (or any URL with `.md` in the host) in the frontmatter, then
re-run; a clean result must come after a real comparison, not from that skip line.

For `--changed`, `git add` the new page first: the gate derives its file set from git and skips an
untracked page. A suspiciously clean `0 with numbers to review` on a fresh page is a skip signal,
not a pass.

If this check reports numbers "not found", inspect `raw/papers/<slug>.md` for `[... middle omitted — see footer ...]` before changing prose. `web_extract` truncates long articles' middle at its default window; re-fetch with a high `char_limit`, replace the raw file, and rerun. The numbers are absent from the truncated raw, not unsupported.

## 3. Screen-record integrations need per-slug "was missing" evidence

`check-concept-screen.py` parses the `reason` string, not the `integrated:` list alone. Every slug
in `integrated` needs its own phrase:

```text
<concept-slug> (<what the page covers>): was missing <the gap>
```

A generic narrative reason such as "integrated the policy finding into higher-ed" fails with
"integration into higher-ed does not say what the page was missing". Use the optional parenthetical
to name the section or claim, and repeat the phrase for each integrated slug.

**Run `apply_screen.py` once per wave after the dry run, then stop.** Re-running the same screen directory appends a second copy of every weave narrative and triggers `check-concept-prose.py` duplicate-sentence failures. Repair duplicates in the body only: remove the repeated paragraph inserted after the anchor, or delete the extra screen record and reapply one clean screen. Never dedupe with a whole-file pass that keeps the first line containing the article slug: the `connected_articles:` frontmatter line contains every slug, so that rule retains the list entry and deletes the narrative, leaving `check-concept-integration.py` reporting the article as listed only.

The gate wants a decision for **every concept named in the page's facets**, not only the ones you
weighed: a page whose facets include ai-education, formative-assessment and problem-solving fails with
`N concept candidate(s) with no recorded decision` until each appears under `integrated` or
`no_change`. List them with page-side counts in the reason (`scaffolding ('scaffold' 157)`) so the
dismissal is evidence rather than an omission.

When appending an entry, pass the reason through a script and check the YAML parses. The file's
existing entries are single-quoted scalars, so one apostrophe in your prose (`a tutor's hints`) ends
the scalar early and the whole record fails to load with `expected <block end>, but found '<scalar>'`
— the error points at a column deep inside a line, not at the apostrophe. Use double quotes for the
new entry, or write the reason without apostrophes.

## 4. Append `ai_assist` inside the existing list

`ai_assist:` can sit before or after `type:` in different concept pages. Anchor the insertion at
the list's **last existing entry** or the key that follows the list; a blind replace of `type:`
lands the new item at top level and produces unparseable frontmatter (the YAML loader then reports a
sequence where a mapping key was expected, or the next gate ignores the page).

After editing, parse every touched page with a duplicate-key-rejecting YAML loader before running
the suite.

## 5. New pages need evidence context, disclosure and a real timestamp

A new article created after 2026-11-08 must carry `evidence_context` (`educational`,
`non_educational` or `mixed`). A new page must also carry `contributors` and an `ai_assist`
record. These are not optional metadata: the corpus gates fail without them, and the article
template does not infer them from the topic.

Run `validate-facets.py` right after install and repair both the installed page and the scratch metadata JSON/spec when it rejects a placement. A slug valid in another registry section is still rejected in the wrong field (`community-of-inquiry` is `pedagogy:`, not `foundations:`; `human-ai-collaboration` and `agentic-ai` are `foundations:`). `discipline` and `level` values are spaced enum strings (`language learning`, `secondary education`), not concept slugs. After a concept edit, `check-translation-parity.py --changed` can expose pre-existing drift in `connected_concepts`, `connected_faqs`, or `pedagogy`; copy each named English facet line across twins with `facet_copy.py --replace` until it reports 0 failing.

`created` must be the time drafting actually began, not a rounded-forward estimate. Run
`date -Iseconds` before writing the first page and copy that value; a page stamped after its
own commit fails `check-created-dates.py` even when the clock was close.

`> **Synthesis:**` and Key Findings state findings in words. Coefficients, beta values and
`p` notation belong in the body; `check-summary-plain-language.py` rejects them in the reader-
facing summary.

**Do not call an LLM-compiled study corpus "the wiki" in weave prose.** `check-self-reference.py`
reserves `the wiki` for this site, so a bullet label such as "the wiki advantage" fails even when
the wiki is the paper's object. Write `the compiled wiki`, `a compiled wiki`, or the paper's own
term; the gate only runs after the weave exists.

## 6. Commit with AI-use trailers

Use the wrapper, not bare `git commit`:

```bash
tooling/ai-commit.sh -m "Ingest three studies" --role drafting
```

Bare commits from the daily cron job lack `AI-Model`/`AI-Role`/`AI-Agent` trailers and fail
`check-push-safety.py` when the batch is later pushed. The wrapper reads the model from the
pages or `AI_MODEL` and refuses rather than inventing one.

## Check order

```bash
python3 skills/research/wiki-recent-article-audit/scripts/audit_recent_articles.py --since <date>
python3 tooling/scripts/check-concept-prose.py --changed
python3 tooling/scripts/check-self-reference.py --changed
python3 tooling/scripts/check-concept-first-mentions.py <new-article-slugs>
python3 tooling/scripts/check-concept-screen.py --changed
python3 tooling/scripts/check-evidence-context.py
python3 tooling/scripts/check-created-dates.py <new article paths>
python3 tooling/scripts/check-ai-disclosure.py
python3 tooling/scripts/audit-article-sections.py --slugs-file <slugs-file>
python3 tooling/scripts/check-summary-plain-language.py <slugs>
python3 tooling/scripts/check-citation-attribution.py <slugs>
python3 tooling/scripts/check-us-english.py <article and woven concept pages>
python3 tooling/scripts/verify-number-grounding.py <slug>
python3 tooling/scripts/run-gates.py --changed
```

`run-gates.py --changed` reruns the whole scoped suite; run the targeted checks first so a failure
names the page instead of a gate number.

The recent-article audit's thresholds differ by one: fewer than two inline links outside the synthesis
is a DEFECT, and two still reports `target 3+`. A page that exits defect-free without the report wants
one more body link, which is cheap to add now and awkward to find later when a later edit re-runs the
audit against a page nobody is looking at. The audit prints only pages that have findings or defects,
so your slug's absence from its output is a clean pass, not a skipped page; `--json` lists every
audited page when you need to see yours explicitly.

## Related

Batch procedure and significance screen: `paper-batch-ingestion`. Inline-link pass and scanner:
`wiki-inline-links`. Weave rules and screen recording: `wiki-concept-narrative`.
