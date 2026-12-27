---
name: wiki-page-deepening
description: "Use when a page must genuinely deepen, not just grow."
category: research
---

# Wiki Page Deepening / Enrichment

"How to make a page *better*, not just bigger." When the user says **"can you update and enhance and enrich this [concept/article/FAQ] page"**, they want genuine depth — specific findings, numbers, mechanisms, and practical takeaways — woven into the page's narrative, not a wall of padding or a stray section tacked onto the end.

This skill is the end-to-end playbook. It draws on the sibling skills (`research-wiki`, `wiki-inline-links`, `wiki-site-quality`, `wiki-concept-narrative`) — load those alongside it when they apply.

## When to use

- User asks to enrich/enhance/deepen/update a specific concept, article, or FAQ page (often with a URL).
- User says they want to "explore and apply the concept further" and asks for tips, examples, implications.
- User wants a page's narrative deepened as part of ingesting an article that contributes to it.

## Screen for significance before you edit (2026-09-15)

Decide *whether* to edit before deciding *what* to write, whenever the trigger is a new article rather than a page the user named. Enumerate the candidate (article, concept) pairs and answer the delete test for each: if the sentences you are about to add were deleted, would the page lose something it does not already have? Enrich only the pairs that pass, and treat leaving a page alone as a normal result.

Why this is a process rule and not a nicety: enriching broadly and auditing afterwards pays twice. On 2026-09-15 an automated batch enriched 35 concept pages; the follow-up audit took 10 reviewers and found 17 of 56 insertions marginal, 13 of them no more than a Connected Articles entry with none of the article's findings conveyed in prose. The screen itself is cheap — read the article's findings, read the target section, ask whether the page already says this.

When the user names a specific page ("enrich this concept page"), the page choice is already made; the delete test then governs each individual sentence you add.

## The core principle: depth over volume

A genuinely enriched page contains **information the reader could not get by skimming** — exact effect sizes, interaction percentages, study-design detail, the mechanism that explains a surprising result, the specific prompt that made a system work, the concrete implication for an instructor or developer. It does **not** contain generic exhortations ("AI is transforming education…") or restated summaries.

**Before editing, mine the raw source.** Every wiki article has a full-text source at `raw/papers/<slug>.md` (the `sources:` frontmatter field names it). Read it in full. Extract:

- **Numbers that matter**: effect sizes (η², Cohen's d), percentages, counts (participants, items, weeks), correlation/regression coefficients, significance.
- **Design detail**: sample, task, intervention, comparison conditions, duration.
- **Mechanisms**: *why* the result happened (e.g. "the tutee's fluent correct answers gave students no error-correction practice").
- **The "so what"**: what it means for instructors, developers, researchers, students.

**Never fabricate.** Do not invent a number, DOI, URL, or research finding the source does not contain. If you cannot find a concrete value, say so qualitatively rather than inventing precision. Do not invent cross-links to pages that do not exist (verify against `content/en/concepts/`, `content/en/articles/`, `content/en/faqs/` dirs).

## Step 1 — Read before you touch anything

1. Load the relevant skills: `research-wiki`, `wiki-inline-links` (HARD GATE + link rules), and any targeted one (`wiki-concept-narrative`, `wiki-article-quality`). These encode the canonical page structures and the hard rules below.
2. Read the target page in full (`content/en/concepts/<slug>.md`, `content/en/articles/<slug>.md`, or `content/en/faqs/<slug>.md`).
3. Read the raw source in full (`raw/papers/<slug>.md` for articles).
4. **Assess**: is the page a stub, or already well-formed and well-linked? If well-formed, the task is *genuine deepening*, not format/link repair — don't waste edits rearranging what's already correct.

## Step 2 — Enrich per page type

### Article pages

Canonical structure: frontmatter → synthesis blockquote (`> …`) → narrative body → `## Citation` (**LAST**). Article pages carry NO `## Connected …` section (rule change 2026-09-27); related concepts and articles are linked as inline `[[wikilinks]]` in the body.

Deepen the *body* sections — typically Study Design, Key Findings, and Implications. Add the numbers and mechanisms mined in Step 1. Keep every existing section; add new `##` body sections only if they represent a genuinely distinct aspect (e.g. a dedicated "Interaction Patterns" section). Never insert content after `## Citation`.

**Put detailed statistics in themed body sections, not in `## Key Findings`.** `check-article-style.py` caps Key Findings at an average of 4 numeric tokens per item, and `check-summary-plain-language.py` rejects statistical notation (`η²`, `p < .10`, `n = …`) in Key Findings and in the synthesis blockquote. When enriching an article, keep Key Findings as plain-language findings and move the counts, coefficients and notation into a themed H2 section such as "What the audit found in detail" or "How the study was built". The synthesis may carry a few key figures but warns above four and fails above eight, so state findings in words there and leave the exact numbers to the body. Adding an `ai_assist` revision entry and bumping `updated` is required whenever an older page is touched for a substantive rewrite.

**Enriching an older article can surface a missing concept link.** Removing a linked phrase from Key Findings while rewriting can leave a declared concept unlinked at its first mention; re-run `check-concept-first-mentions.py --changed` after the rewrite and restore the link in the first occurrence, not only at the old location.

**Current product details on an article stay non-numeric.** When an article's linked product has
changed since the paper, `verify-number-grounding.py --changed` still requires every numeric token
in the body to appear verbatim in `raw/papers/<slug>.md`; a release-version number fails even when
the current website documents it. Put release versions and dates on the resource page and describe
the article's product evolution qualitatively.

**Deepen a framework by making its machinery usable.** When a conceptual or Framework article
summarizes its own model but stops at naming it, the missing depth is usually operational rather
than empirical. Add the components in their real order (the linked inferences, stages, or layers),
the fields of any template or condition statement the paper provides, the kinds of evidence the
framework asks for, and one worked example showing how the same artifact yields different answers
under different intended claims. Keep the author's caveats intact; do not turn a design framework
into an effectiveness claim.

**When you enhance an article, audit its weaves too.** Grep the article slug across
`content/en/concepts/` and `content/en/faqs/`. Separate pages that only list it in
`connected_articles` (or mention it in one clause) from pages with a real narrative paragraph.
Enhance a thin weave when the article now carries specifics the page did not have; add a missing
weave only where the article makes a distinct argument that passes the delete test. In practice a
validity or assessment framework often belongs on its assessment concept, an integrity or
authenticity concept where it reframes that construct, and the direct redesign FAQ where it changes
the recommendation. Leave accurate existing weaves alone, and report which pages you reviewed but
did not change.

### Concept pages

Canonical structure: synthesis → `## Questions to Consider` → `## Introduction` → narrative body → `## Connected Concepts` → `## Connected Articles`.

The user's most-requested enrichment is a **practical "Putting X into Practice" section** woven into the body (this is the "tips, examples, implications" ask). Include:

- **Design patterns + example prompts** (for LLM/teachable-agent concepts, give the exact prompt constraints that worked).
- **Tips for instructors** and **tips for developers** (separate bullet groups).
- **Implications and open questions**.

This section must be **integrated into the narrative**, not a standalone block floating between the body and `## Connected Concepts`.

### FAQ pages

Route any FAQ enrichment through the revision procedure in `kb-faq-page-editorial`; use
`wiki-faq-pages` for page wiring and checks. A better example, a shorter explanation, or a clearer
decision rule may be the most useful change. Deepening does not require adding a paragraph. Add
concrete specifics from the underlying sources only where they change the recommendation, keep the
evidence beside the advice it supports, and link related FAQs where they carry the topic forward.

## Step 3 — The HARD RULES (violating these fails the build or the review)

1. **Narrative integration, never append-only.** Weave new content into the thematically-appropriate EXISTING section. Do **not** add a standalone `##`/`###` enrichment section between the body and `## Connected Concepts`. Exception: a *deliberate full rewrite* of the whole page (rare, and only when the user asks for a rewrite or the contribution is major).
2. **No standalone source/PDF/DOI links in the body.** The source is hyperlinked ONLY via the bottom `## Citation` title→source link. No `📄 [PDF](…)`, `📄 arXiv · [PDF](…)`, `📄 [Full article](…)`, `📄 DOI: …` lines in narrative bodies. (`check_list_formatting.py` enforces this.)
3. **`## Citation` at BOTTOM, title-only hyperlink.** Never top/mid-page. Only the title is linked. Never fabricate a DOI/URL — if no public source link, leave the title unlinked. **Format: APA, title italicized + hyperlinked** — see `wiki-citation-format` for the exact canonical form.
4. **Cross-linking is bidirectional and precise.** Link the **most precise** matching concept (not the umbrella). Link SPECIFIC concepts, not umbrella pages. Both directions (article↔concept/article) must agree. Article pages link inline `[[wikilinks]]` in body prose (they carry no Connected list — rule change 2026-09-27); the curated Connected lists live on concept/resource/FAQ pages. An article cannot body-link a resource page: `audit-article-sections.py` only accepts article/concept/FAQ slugs and reports `wikilink target does not exist`. Use `connected_resources: [resource-slug]` on the article and `connected_articles: [article-slug]` on the resource; keep body links to concepts, articles and FAQs.
5. **Concept pages REQUIRED sections**: `## Questions to Consider` (single contiguous bulleted list, 2-7 open pre-reading questions) then `## Introduction`. If enriching a concept, refresh Questions if content changed substantially.
6. **Bump `updated`** (full ISO timestamp) in frontmatter on any significant edit — the maintainer flags stale `updated` dates.
7. **Public-repo privacy**: the repo is public. No personal names, `/home/` paths, `<AGENT>`, or third-party site branding in tracked files or commit messages. Use neutral "the maintainer". (See `public-repo-pii-hygiene` for the full list.)

## Step 4 — HARD GATE before build

Run BOTH, **scoped to the pages you touched** — the standing rule is that gate runs only
check pages created or edited since the last run, and a full-corpus sweep is explicit opt-in:

```bash
python3 <AGENT>/research/wiki-inline-links/scripts/inline_link_scan.py . <slug>       # 0 broken/self/heading links, balanced brackets
python3 <AGENT>/research/wiki-inline-links/scripts/check_list_formatting.py . <slug> # 0 defects; ordered lists ONE block; no body source links
```

The scanner's denylist suggestions are report-only, not defects. Apply only high-confidence links (use `--apply` per-page, then re-scan to confirm). After `--apply`, re-run list-formatting (it edits bodies).

**Neither script validates that a link target exists.** `inline_link_scan.py` reports `Defects: 0` for `[[veracode-ai-code-security]]` even though no such page exists — it checks bracket balance, self-links and heading links only. Whenever you hand-write a wikilink from memory, verify the target resolves:

```python
import re, os
W = "content/en/"; valid = set()
for d in ["concepts", "articles", "faqs", "resources"]:
    valid |= {f[:-3] for f in os.listdir(W + d) if f.endswith(".md")}
for slug in edited:
    t = open(f"{W}concepts/{slug}.md", encoding="utf-8").read()
    miss = {l.strip() for l in re.findall(r'\[\[([^\]|#]+)', t) if l.strip() not in valid}
    if miss: print(slug, sorted(miss))
```

This matters most for empirical claims attached to a link: a fabricated slug silently renders as dead text while carrying a real statistic. If the target does not exist, drop the link and keep the claim attributed in prose instead of inventing a page to point at.

**Source spelling is not house spelling.** A UK or Commonwealth source uses forms such as
`generalisation` and `utilisation`; copying its terminology into the body fails `check-us-english.py`.
Convert the body prose to US forms (`generalization`, `utilization`) and leave the raw source and the
`## Citation` untouched. Run `check-us-english.py` on every touched Markdown file after the rewrite,
before the full gate suite, so imported spellings do not surface late as a batch failure.

**Run `check-concept-prose.py <slug>` after adding a section to an existing concept page.** The gate compares every added sentence with the existing page and with the other added sentences, not only within the new section. A short summary, pros/cons block or technique catalog that restates a statistic already in the evidence paragraph fails as an 80% duplicate even when the wording differs. Reword the later summary or drop the repeated claim; keep each bold-led paragraph under 150 words and each sentence under 55 words.

## Step 5 — Ship and verify

1. **Do NOT regenerate the llms dumps as part of a content edit.** `AGENTS.md` makes
   `public/llms.txt`, `llms-concepts.txt` and `llms-full.txt` explicit-request-only
   artifacts, exactly like the EPUB and PDF: never automatically after a content change,
   never by CI, never by a subagent. They are ~20 MB of regenerated output, so an
   automatic rebuild on every edit burns review bandwidth for no gain. Rebuild them with
   `python3 tooling/scripts/generate-llms-files.py` only when the maintainer asks.
