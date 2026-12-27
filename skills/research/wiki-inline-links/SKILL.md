---
name: wiki-inline-links
description: "Add/fix inline wikilinks in new wiki pages before build."
category: research
version: 1.2.1
author: AI agent
license: MIT
metadata:
  <AGENT_KEY>:
    tags: [wiki, wikilinks, research-wiki, editorial, linking]
    related_skills: [research-wiki]
---

# Wiki Inline-Link Pass

> **Pitfall — a slug-derived generic plural must be DENYLISTED when its page is created (2026-09-18).** The scanner derives a bare match phrase from the slug, so a concept page named `learners` matches every occurrence of "learners" in the corpus, and a wiki-wide `--apply` would auto-link that word generically on hundreds of pages. When you create a page whose slug is a common word, add it to `AUTO_APPLY_DENYLIST` (report-only, so a human judges it in context) in the same change.

> **Related — a facet value that "should" link but does not usually means a missing concept page.** The page metadata table resolves `audience` / `level` / `discipline` / `research_method` phrases to concept pages through the GENERATED `src/data/metadataLinks.ts`: a value links when its slug (value with spaces→hyphens) is a registered concept or matches a registered alias, and `LINK_EXCLUDE` lists values deliberately left unlinked (`audience`: 'researchers', 'instructional designers', 'policymakers'). So `audience: learners` rendered as dead text until a `learners` concept page existed; creating the page, registering it, and re-running `tooling/scripts/gen-concept-artifacts.py` made the link appear with no other edit.

***

> **Pitfall — an "is this mention already inside a link?" check must use BODY-LOCAL offsets (2026-09-20).** When hand-rolling a first-mention insert on a body slice, the natural guard is `body.rfind('[[', 0, i) > body.rfind(']]', 0, i)`. Calling it with the frontmatter offset still in scope (`raw.rfind('[[', start, i)`) compares raw-file positions against slice positions, so the guard always evaluates false and links get inserted **inside existing links**: `[[article-slug|label containing [[new-concept]]]]`, and worse, a label split mid-slug (`[[shaw-nave-cognitive-[[cognitive-surrender|surrender]]-2026]]`), which broke four pages in one pass. Rules: (a) slice the body once and compute every index against the slice; (b) assert per file afterwards that `raw.count('[[') == raw.count(']]')` and `not re.search(r'\[\[[^\]]*\[\[', raw)`; (c) if a file was already committed clean, recover it with `git checkout -- <file>` and redo the insert rather than trying to unwrap nested brackets — an unwrap loop that strips `[[slug|` prefixes leaves mangled text such as `surrender-2026]]`.

> **Pitfall — never run `inline_link_scan.py --apply` against a wiki root that is a
> symlink farm.** The scanner writes to `<wiki>/<collection>/<slug>.md`; if
> `<wiki>/concepts` is a symlink to the real content directory, `--apply` rewrites
> the real pages (that is how a "dry run" in a temp dir once modified 176 concept
> files, caught only by `git status`). For a safe trial, COPY the pages into a scratch dir, or just run report mode (no
> `--apply`) and review the suggestions.
> After any `--apply`, always diff: `git status --short content/en/concepts/ content/en/articles/`.
> **Pitfall — never re-run `--apply` over pages you have already hand-corrected
> (2026-09-16).** `--apply` is deterministic: it re-inserts every link it proposed the
> first time, including the ones you deliberately reverted. Re-running a batch pass over
> already-corrected pages silently restored wrong links such as
> `[[writing-education|composition]]`, `[[stakeholders|policymakers]]`, and
> `[[quantitative-research|quantitative]]` (from "quantitative propositions"), undoing a
> hand-review. If you must re-run for a new page, pass only the NEW slugs — never the
> whole batch — and diff the previously corrected pages afterwards.
>
> **Supplementary check for mis-applied links.** Grep the narrative for a list of the
> display texts you previously rejected and confirm none came back, e.g.:
> `grep -nE '\[\[(writing-education|stakeholders|quantitative-research|higher-ed|self-efficacy|metacognition)\|' content/en/articles/*.md`
> then read each hit's sentence.


> **Pitfall — never insert inline links above the closing `---` of the frontmatter
> (2026-09-16, maintainer-caught).** A hand-rolled "link the first mention" helper that
> searches the whole page up to `## Citation` (or `## Connected Concepts` on a concept page) will happily rewrite the YAML
> `title:` field, producing titles like
> `"Why we believe chatbots: [[trust]] calibration as a design problem"`, which then
> render as broken text at the top of the page. Four pages were corrupted this way in one
> pass. When linking by hand: compute the frontmatter end (`raw.split('---', 2)`), restrict
> the search to the **body only**, and re-check afterwards that
> `'[[' not in raw.split('---', 2)[1]` for every page you touched. A wiki-wide sweep is
> cheap: loop `content/en/articles/`, `content/en/concepts/`, `content/en/faqs/` and assert no `[[` appears in the
> frontmatter of any page.

> **Pitfall — review the `--apply` DIFF for generic-alias links before building (2026-10-07).**
> `--apply` is only as good as the alias table, and the registry maps some single generic words
> to a concept whose sense they often do not carry: `composition` -> `writing-education`,
> `platforms` -> `edtech-platform`, `procedural fairness` -> `legal-issues-and-risks`,
> `engagement` -> `student-engagement`, `cognitive load` -> `cognitive-offloading`. On one
> four-article batch, six auto-applied links were semantically wrong and had to be hand-reverted:
> "per-assessment *composition*" (the makeup of a table, not writing), "non-English *platforms*"
> (social platforms, not edtech), "procedural *fairness*" (policy uncertainty, not legal risk),
> "community *engagement*" (comments per post, not student engagement), "lower *cognitive load*"
> (the CLT construct, not offloading), and a bare "*cognitive* dependency". None of these belongs
> in `REJECT_PAIRS`: each word is right in its own concept's sense, so rejecting it globally would
> break real links elsewhere. **Rule: after `--apply`, grep the page's links and read every inserted
> link inside its sentence, reverting any whose surrounding phrase does not use the concept's sense.**
> Report mode will not surface them afterwards, because they are already links. One recurring false
> positive of this class: bare "presentation" matched to `speaking-and-presentation` in "presentation
> of results", "self-presentation" and "presentation order" — read every `presentation` hit in context
> before keeping it.

> **Pitfall — `--apply` alone is an INCOMPLETE pass (2026-09-16, maintainer-caught).**
> `AUTO_APPLY_DENYLIST` (in the script) deliberately keeps ambiguous generic words —
> `trust`, `motivation`, `feedback`, `assessment`, `policy`, `agency`, `privacy`,
> `bias`, `platform`, `validity`, `engineering`, `reasoning`, `achievement`, `school`, ...
> **report-only**: they appear in report mode but are NEVER auto-applied. So a run that
> ends at `--apply` leaves genuinely missing links behind and still looks "clean".
> The maintainer noticed exactly this: a Hypothesis & Theory article *about* trust
> calibration (`trust-calibration-chatbots-design-problem-2026`) had no inline
> `[[trust-calibration]]` or `[[trust]]` link in its narrative, despite ~12 occurrences
> of "calibrat*" and 15 of "trust". Two compounding causes: (a) bare `calibration` /
> `miscalibration` are not aliases of `trust-calibration` in the alias table, and
> (b) `trust` is denylisted, so `--apply` silently skipped it.
>
> **Mandatory closing step of EVERY inline-link pass**: after `--apply`, re-run the
> scanner in default **report mode** over the same slugs and hand-apply the denylisted
> suggestions that are right *in context*. For each reported candidate, inspect the
> actual sentence; a term is only linkable when it is used in the concept's sense.
> Worked judgments from that pass: `trust` in a study where "perceived trust" is the
> model mediator -> link; `motivation to verify` (a typology dimension) -> do NOT link
> to `[[motivation]]`; "AI teaching assistants" -> do NOT link to `[[teacher-role]]`;
> "ethi**cs education**" -> false positive for `[[cs-education]]`; `platform` / `bias` /
> `validity` / `measurement` -> leave unlinked.
>
> Also check the two systematic gaps that report mode surfaces as a class:
> (1) an article whose slug shares a word with the concept it is about (self-reference)
> is never auto-linked — verify that concept IS linked inline;
> (2) `[[higher-ed]]` from "undergraduates"/"college students"/"university" —
> `[[higher-ed|...]]` is the dominant corpus convention (~47% of articles link it),
> so add it once to any higher-education study that lacks it.


> **Concept vocabulary: one source (2026-09-13).** Every concept slug, title and
> synonym phrase now lives in **`concepts.registry.yaml`** at the repo root, together
> with the sidebar `sections`, the `redirects` merge map and the `never_link` list.
> `tooling/concept-index.md`, `src/data/conceptIndex.ts` and
> `src/data/conceptRedirects.ts` are **generated** from it — never hand-edit them.
> The inline-link scanner reads the registry directly (its embedded alias table is
> a standalone fallback only), so **new phrases go in the registry, not in a
> script.** Commands: `python3 tooling/scripts/gen-concept-artifacts.py`
> (regenerate), `python3 tooling/scripts/check_concepts.py` (validate: missing
> pages, title drift, alias claimed twice, stale views), `python3
> tooling/scripts/run-gates.py` (all HARD GATES — permission-gated: propose the run and wait for a yes). Pipeline settings (paths, scan
> sources, journal feeds, agent tool mapping) live in **`wiki.config.yaml`** —
> load it via `tooling/scripts/wiki_config.py` rather than hardcoding a path,
> journal or tool name. Historical notes below that reference
> `tooling/concept-index.md` as hand-maintained, or `config.example.yaml` /
> `arxiv-scan-config.yaml` (both deleted), are superseded by this.


Adds and fixes inline `[[wikilinks]]` in the **body narratives** of wiki article and concept pages. Load this skill **after every article/concept page is created or enriched** — whether ingested manually or by a cron job — and **BEFORE any build/commit/push/deploy**. It is a **HARD GATE**: the wiki maintainer expects aggressive linking (not just obvious concept names, but **conceptually-similar terms and phrases** that map to existing concept pages), and a green `npm run build` does NOT substitute for running this pass.

> Pair with `research-wiki` (Phase 1 ingestion + Phase 2 Astro export). This skill is the editorial linking pass that runs on top of every newly created/enriched page.

## When to Use
- A new `content/en/articles/<slug>.md` or `content/en/concepts/<slug>.md` page has been created (manual or cron)
- An existing page's narrative has been edited and needs its links re-scanned
- The user reports missing inline links, self-links, or links in headings on any page
- **Cron**: every article/concept ingestion must include this linking pass before build/deploy

## Core Rules (what the maintainer expects)

1. **Link every concept mention in body prose** — not just in Connected Concepts/Articles lists.
2. **Narrative-only ADDING.** The inline links you insert go ONLY in the body narrative (between the frontmatter and the `## Connected` sections). **NEVER add or modify links in the `## Connected Concepts` or `## Connected Articles` lists** — those lists are maintained by the back-link/enrichment process (see `research-wiki`), not by this pass. This pass reads the connected lists only to (a) avoid duplicating a link already present and (b) verify them for defects (below), never to edit them.
   - **NEVER touch the `## Citation` section** (2026-09-01 hard rule): an article's citation is APA text whose **title is a single hyperlink to the source** (`Author (Year). [Title](https://doi.org/…). *Journal*…`). The citation must contain **exactly one link** (the title→source) and **zero `[[wikilinks]]`**. An earlier bug corrupted 16 citation titles by turning words inside the title into `[[wikilink|word]]` (e.g. `AI [[problem-solving]]`, `[[k-12|secondary school]]`). The scanner's `get_narrative()` now stops at `## Citation` (whether it sits before or after `## Connected`) so citation text is never scanned or linked. If you ever edit a citation by hand, keep ONLY the title hyperlinked and the rest as plain prose/italics — never add inline wikilinks to the authors, title words, journal, or volume.
   - **The source link lives ONLY in `## Citation` — never a standalone body link (2026-09-01):** the narrative body (frontmatter → `## Connected`/`## Citation`) must contain **no** standalone source/PDF/DOI link line. Do NOT add a `📄 [PDF](https://…)`, `📄 arXiv · [PDF](…)`, `📄 [Full article](…)`, or `📄 DOI: …` line right after the frontmatter or anywhere in the body — that is redundant (the `## Citation` title→source link already carries the source) and the maintainer flags it. If an article's raw source or an open-access PDF is worth surfacing, it belongs only as the `## Citation` title link. `scripts/check_list_formatting.py` now flags any such stray source-link line (excluding the `## Citation` section), so the HARD GATE catches this class automatically.
3. **Link conceptually-similar phrases**, not only exact concept names. Examples:
   - "critical thinking" / "critical analysis" / "critical-thinking skills" → `[[critical-thinking]]`
   - "biological (sciences)" / "biology" → `[[biology-education]]`
   - "human oversight" / "human mentorship" / "human in the loop" → `[[human-in-the-loop-ai]]`
   - "ethical" / "ethical considerations" → `[[ethics]]`
   - "active-learning (methods)" → `[[active-learning]]`
   - "role of educators" / "educators" / "teachers" → `[[teacher-role]]`
4. **Use the most specific slug** matching the mention's meaning; use the umbrella page for generic terms.
4a. **Do not promote a broad field phrase to an alias of a narrower AI concept.** `critical literacy` names a Freirean and sociocultural tradition that also underlies critical AI literacy. Linking every occurrence to `critical-ai-literacy` misclassifies the generic sense; add the alias only if the AI-specific sense is what every occurrence carries. Link `critical literacy` only where the sentence actually concerns critiquing AI, and leave Freirean or general-literacy uses plain. Apply the same test to other umbrella terms: when the phrase names a long-standing field that exists without AI, keep it out of the AI page's alias list and link the AI-specific phrase instead.
5. **Consult `tooling/concept-index.md`** (the canonical manifest) for the absorbed→canonical merge map (e.g. "over-reliance"→`[[cognitive-offloading]]`, "feedback-loop"→`[[feedback]]`, "ai-tutoring"→`[[intelligent-tutoring]]`, "gamification"→`[[game-based-learning]]`). Removed concepts are mentioned as **plain text, never linked**.
6. **Do NOT** create self-links (a page linking to itself) or links inside `##` headings. **A `[[slug|slug]]` pipe is NOT automatically a defect:** a bare `[[slug]]` renders the target page's TITLE via `label || titles[page] || smartTitle(slug)`, so `[[open-source]]` prints "Open Source". Mid-sentence the lowercase form is usually correct prose and the pipe is the only way to get it — keep `[[open-source|open-source]]`. Collapse to bare only when the label already equals the target's title (then the render is identical), and never bulk-remove identity pipes. Never add links to headers.

If a declared-unlinked audit's only lexical hit for a concept is a bold practice-bullet audience label, keep the label plain and link a natural noun later in the same bullet when the concept deserves a link (`- **Educational technology developers.** ... [[educational-technology-developers|designers]] of child-facing agents ...`); skip the concept only when no honest phrase exists. The plain-audience-label gate rejects the label itself, not a link in the sentence after it.
7. **Write ordered lists as ONE contiguous block.** Consecutive numbered items MUST NOT be separated by blank lines — `1.` then a blank line then `2.` renders each item as `1.` (CommonMark splits them into separate lists). Keep all items adjacent (no blank lines between them). This applies to Key Findings and any numbered list. Run `scripts/check_list_formatting.py <WIKI> --all` before build to catch violations.
8. **Count body links, not total links.** Strip the `> **Synthesis:**` blockquote and count `[[…]]` in the remaining prose. Zero is a hard defect; one or two is a cleanup signal. The scanner's total includes the synthesis, so a page whose only links sit there looks linked and still reads as unlinked to the maintainer. Add at least three prose links where the page supports them; never force a link that is semantically wrong just to hit the count.

## Step-by-Step Procedure

### Step 0 — ROOT CAUSE of recurring gaps: delegated/subagent pages skip this pass
**The single most common reason inline links are missing is that article pages created by `delegate_task` subagents omit the linking pass entirely** — the subagent's goal is to "create the article," and linking is an editorial step the orchestrator must run afterward. Do NOT assume a subagent-created page has links. **After ANY delegation wave, the orchestrator MUST run this full linking pass on every page the subagents produced** (and re-verify), before build/deploy. Similarly, when *you* create a page by hand, run the pass before moving on — do not defer it.

**Rewrite waves drop links too.** A delegation told to "keep existing valid wikilinks" still returned a dozen fully rewritten pages with zero inline links, because the new prose contained none. Run the pass on every page a rewrite wave touched, not only on new pages; `check-concept-first-mentions.py` names the pages whose declared concepts lost their synthesis link.

When you delegate the link pass itself, put the hard failures in the brief: no wikilinks inside a practice bullet's bold audience label (`- **Instructors.**` stays plain), never touch frontmatter or `## Citation`, preserve existing links where the sentence survives, and every child runs `check-summary-plain-language.py`, `check-concept-first-mentions.py` and `check-article-style.py` on its slugs before reporting. Children reliably link the audience label because it is an ordinary concept mention; the orchestrator then unwraps them across dozens of files.

To make the pass mechanical (not memory-dependent), use a **dictionary-driven scanner script** rather than eyeballing prose. A ready template lives at `scripts/inline_link_scan.py` (this skill). Run it on the batch of new pages, then apply the fixes it surfaces.

**Run `--apply` for automatic linking (the HARD-GATE default).** The scanner ships an `--apply` mode that **auto-inserts** every safe link it finds (first-occurrence, narrative-only, no self/heading links, case-preserving piped links), removing the need to manually apply each suggestion. This closes the recurring gap where links get skipped because an agent failed to manually apply the reporter's output. Use:

```bash
# Auto-link every new/enriched page in the batch (recommended default after any creation/enrichment):
python3 scripts/inline_link_scan.py <WIKI> --all --apply
# ...or limit to specific slugs:
python3 scripts/inline_link_scan.py <WIKI> slug1 slug2 --apply
```

`--apply` only links **high-confidence** terms. A curated `AUTO_APPLY_DENYLIST` in the script keeps genuinely ambiguous generic words (e.g. "reasoning", "transfer", "English", "games", "bias", "assessment", "policy") as **report-only** — they are still shown in default (report) mode for the agent to judge in context, but never auto-linked to avoid wrong targets. After `--apply`, run the default (report) mode once to see any remaining denylisted suggestions and decide manually. The default mode (no `--apply`) still prints all suggestions for review.

> **Pitfall — `--apply` is not free on a screen-gated corpus.** Every inline link adds its target to the article's concept candidates, and `check-concept-screen.py --changed` fails any candidate with no decision in `concept-screen.yaml`. A blanket `--apply` over a week of articles added hundreds of links and produced 155 screen failures — and `--changed` then audited pre-existing style debt on every page the links touched. Before applying at scale, restrict targets to what the article's screen record already decides (`integrated` ∪ `no_change`) or plan to write the new `no_change` entries; see `screened-link-sweep`. A reviewed report-mode pass (judge each candidate in its sentence) is safer than blanket `--apply` when the batch is large.

**`REJECT_PAIRS` is the semantic reject list (2026-09-12).** Lexical matching cannot tell that "a public **research** university" is not `[[research-methods-aied]]`, that "a sense of **achievement**" is not `[[learning-gains]]`, or that "prompting was **bilingual**" is not `[[multilingual-learning]]`. `REJECT_PAIRS` holds `(matched phrase, target slug)` pairs that are **never** linked, in either mode, and each entry is an actual false positive found on a real page. Report mode prints them as `(suppressed by REJECT_PAIRS: ...)` so the suppression stays visible rather than silently dropping evidence. **Rule: whenever you hand-revert an auto-applied link as semantically wrong, add that `(phrase, slug)` pair to `REJECT_PAIRS`.**

**Reject the narrowest phrase that is actually wrong (2026-09-12).** Before rejecting a word outright, check whether it is ambiguous between two senses: if only one sense is wrong, reject that *phrase* and add qualified phrase aliases for the legitimate sense, so the word is still linkable where it is right. The worked example is `achievement`: the outcome sense (student achievement, academic achievement, learning achievement, prior achievement, achievement gaps) belongs to `[[learning-gains]]` and those phrases are aliases in it, while the *felt* sense ("**sense of achievement**", "feeling of achievement") is `[[motivation]]`/`[[self-efficacy]]` territory and is what `REJECT_PAIRS` blocks. Bare ambiguous `achievement` stays in `AUTO_APPLY_DENYLIST` — report-only, so a human judges it in context but nothing auto-links it. Achievement-goal theory ("achievement goals", "goal orientations") is a motivation construct, aliased to `[[motivation]]`. Other current entries cover `research`/`researchers`→`research-methods-aied`, `teaching`→`teacher-role` (verb sense), `evaluation`/`ai evaluation`→`ai-ed-evaluation`, `bilingual`→`multilingual-learning`, `transparency`→`explainable-ai` (institutional transparency, not XAI), `engagement`/`active engagement`→`student-engagement` (ambiguous bare usage), `situated`→`situated-learning` (adjectival), and `framing ai`→`framing-ai-use-for-students`.

**SECOND most common gap (maintainer-flagged): being too conservative.** The maintainer repeatedly catches *unlinked* concept mentions that a conservative pass skipped. When in doubt, **link it**. Specifically:
- **The very first synthesis paragraph is NOT exempt.** Link concept mentions there first (the maintainer checks it directly). E.g. "problem-based learning", "self-regulation", "lifelong learning", "engagement" in a synthesis must all be linked on first mention.
- **Named framework/construct components that map to concepts ARE linkable.** If a paper's framework names a component like "Lifelong Learning", "Engagement", "Reflection", "Active Processing", "Neuro-based Design", and a matching concept page exists (`lifelong-learning`, `student-engagement`, `metacognition`, `active-learning`), link the component name. Do NOT leave it plain just because it's a proper noun.
- **Common terms with dedicated pages** that a conservative pass wrongly skips: "engagement"→`[[student-engagement]]`, "assessment"→`[[assessment]]`, "pedagogy"/"pedagogical"→`[[pedagogy]]`, "feedback"→`[[feedback]]`, "AI in education"→`[[ai-education]]` (but never in a heading), "self-regulation"→`[[self-regulated-learning]]`, "self-directed"→`[[self-directed-learning]]`, "constructivism"→`[[constructivist]]`, "scaffolding"→`[[scaffolding]]`, "agency"→`[[agency]]`, "motivation"→`[[motivation]]`, "metacognitive"→`[[metacognition]]`.
- **Bias toward linking over not linking** within the narrative body. Only skip when (a) the term is in a `##` heading, (b) no matching concept page exists, (c) the word is a false-positive (e.g. human "tutors" meaning faculty, not `intelligent-tutoring`), or (d) it would create a self-link. First-occurrence linking still applies to avoid spam, but make sure the FIRST occurrence of every concept is linked.

### Step 1 — Determine the scope of pages to scan
- Manual single page: scan just that page.
- Cron/batch: scan every newly created article + concept page from this batch, PLUS any concept pages those articles link to (they may need narrative links too).
- **Delegated batch**: scan EVERY page the subagents created, even if they reported "links verified." Verify independently.
- **User-flagged page**: a single page the maintainer names is the example, not the scope — the same missing-link class repeats across the cohort. Sweep every page created in the same window (e.g. the past week), not only the named page.
- **Reverse backfill for a newly landed page**: an older article may already name the study in prose because it was online-first or discussed before its page existed (e.g. "Balcerzak and colleagues" on another page). After creating the page, grep `content/en/articles/` for the first author's surname and distinctive title words, read every hit in its sentence, and wrap the first mention there as `[[new-slug|Author et al.]]` (parenthesized if the house sentence already cites it) — the new page's link graph is not complete until existing mentions point at it. For a newly landed concept page, also sweep the article corpus for its aliases and stems and judge each hit in context: "handwritten" as an exam format, note-taking medium, or embodied activity is not handwriting recognition. Link only where the phrase names the concept's mechanism. Every newly linked candidate needs a `concept-screen.yaml` decision: add `no_change` with page evidence, or `integrated` if the concept page already discusses the article, and append `target ('keyword' N): was missing <gap>` to that record's `reason` when the gate requires it.

### Step 2 — Build the concept-term dictionary
Assemble a regex→slug dictionary covering **all existing concepts**. Include:
- Exact concept names and their inflections/plurals
- Conceptually-similar phrases (critical analysis→critical-thinking, AI tutors→intelligent-tutoring, over-reliance→cognitive-offloading, human oversight→human-in-the-loop-ai, self-directed learning→self-regulated-learning, etc.)
- Only include entries whose slug actually exists: `slug in concepts_set`

Load the concept set fresh: `concepts = {c[:-3] for c in os.listdir('<WIKI>/concepts') if c.endswith('.md')}`.

**Cross-check the dictionary against `tooling/concept-index.md`** before linking. The manifest lists canonical slugs, absorbed→canonical merges, and notes which domain terms have NO dedicated page (e.g. there is no `science-education` page — link "science education" to the specific subfield like `biology-education`/`chemistry-education` instead; `robots`/`social-robots`/`human-robot-interaction` → `educational-robotics`; `systematic review`/`PRISMA`/`meta-analysis` → `meta-analysis-systematic-review`; `plagiarism` → `academic-integrity`; `writing` → `writing-education`). Only include dictionary entries whose resolved slug exists (after applying redirects).

### Step 3 — Scan for unlinked mentions (narrative ONLY)
For each target page:
1. Split off the frontmatter (before `---`) and the trailing `## Citation` section (or the `## Connected` sections on a concept/resource/FAQ page) — **only the body narrative** between them is linkable. Article pages have no `## Connected` section (rule change 2026-09-27). Do NOT scan or modify the `## Connected Concepts` / `## Connected Articles` lists.
2. Remove `#`-heading lines from consideration (never link in headings).
3. Skip any mention already inside a `[[...]]` link (check `before.rfind('[[') > before.rfind(']]')`).
4. Skip mentions already linked elsewhere on the page (track linked slugs).
5. Skip self-references (the page's own slug).

### Step 4 — Insert links (prefer automatic via `--apply`)
- **Recommended:** run `python3 scripts/inline_link_scan.py <WIKI> <slug> --apply` (or `--all --apply`) to auto-insert all safe first-occurrence links. Then run the default report mode once and manually add any remaining denylisted-but-appropriate suggestions.
- **Manual fallback:** link the first clean occurrence of each term in the body, not every repetition (avoid spam).
- Use piped links `[[slug|display]]` when the display text differs from the slug (e.g. `[[critical-thinking|critical analysis]]`). Use plain `[[slug]]` when display == slug.
- Preserve original capitalization in the display text.
- **Critical integrity guard**: after writing, verify the frontmatter closing `---` is still on its own line (a multi-line body write can merge `---` with the first body line). If it merged, restore the newline.

### Step 5 — Clean existing problems (fix pass)
0. **Frontmatter/body merge check (repo-wide, cheap):** parse every page with `re.match(r'^---\n(.*?)\n---\n', raw, re.DOTALL)`. Any page where that fails has its closing `---` fused to the first body line (`confidence: high\n---## Core Contribution`). Astro then treats the whole file as body: the page loses its title/date/tags and silently drops out of index/journal regeneration. Repair by inserting `\n\n` after the delimiter. Nine such pages were found this way (2026-09-14) only because an index rebuild dropped their entries — so always reconcile the parsed-page count against `ls <collection>/*.md | wc -l` before trusting a regenerated index or journal.
Scan all touched pages for:
1. **Self-links** — `[[<own-slug>]]` anywhere. Remove them. Common source: `^[[own-slug]]` footnote-style self-citations at the end of synthesis blockquotes → delete the `^[[...]]`.
2. **Links in headings** — `## [[slug|display]]`. Unlink: keep only the plain display text.
3. **Same-text links** — do NOT blanket-collapse `[[slug|slug]]`. A bare link renders the page title (`titles[page]`), so an identity pipe is what keeps a mid-sentence word lowercase. Collapse only when the label equals the target's title (bare then renders the same string). `tooling/scripts/check-same-text-pipes.py` reports that case only, and is report-only. Case-only pipes such as `[[k-12|K-12]]` or `[[generative-ai|Generative AI]]` are this redundant case when the page title already has that capitalization; use the bare link (`[[k-12]]`, `[[generative-ai]]`) or pipe to a genuinely lowercase display mid-sentence.
4. **Broken links** — any `[[target]]` where target not in concepts ∪ articles (and not a redirect). Fix or remove.
5. **Nested brackets** — `[[...[[]]` → fix.
6. **Unbalanced brackets** — `[[` count != `]]` count.
7. **Frontmatter integrity** — file starts with `---`, closing `---` on its own line.

### Step 6 — Verify (mandatory)
Run a script that checks ALL touched files for: no self-links, no heading links, balanced brackets, no nested brackets, and 0 broken links (all link targets resolve to concepts ∪ articles ∪ redirects). **Verify the connected lists too** (without editing them): confirm the `## Connected Concepts` / `## Connected Articles` sections contain no self-links, no broken-link targets, and no duplicate entries of the same slug. Only proceed to build once all checks pass.

**ALSO run the list-formatting check (recurring maintainer-flagged bug):** numbered/bulleted lists whose consecutive items are separated by a blank line render broken — each item restarts at `1.` (CommonMark splits them into separate lists). Run `python3 scripts/check_list_formatting.py <WIKI> --all` and fix every reported page by removing the blank line between consecutive list items so each list is ONE contiguous block. This is a **HARD GATE before build**: a green build does NOT catch it, and the maintainer flags it repeatedly. Every newly created/enriched page must be list-formatting-clean before deploy.

### Step 6b — Link the concepts the page DECLARES, at first mention (mandatory, 2026-11-02)

The scanner cannot close this class on its own. `motivation`, `trust`, `feedback`, `assessment`,
`agency` and the other ambiguous generic words are deliberately kept **report-only** in
`AUTO_APPLY_DENYLIST`, so a pass that ends at `--apply`, or a report whose output is skimmed,
ships the page with its own subject unlinked. Two pages did exactly that: an SDT review of AI and
student motivation with no `[[motivation]]` anywhere, and a page on trust and AI literacy that
linked both only in the body, leaving the opening synthesis — the paragraph the maintainer reads
first — as dead text.

Run the purpose-built gate on every page you created or edited, after the scanner and BEFORE the
commit:

```bash
python3 tooling/scripts/check-concept-first-mentions.py --changed
```

It asks a narrower question than the scanner: for each concept the page **declares in its facet
metadata**, is it linked the first time it is named inside the `> **Synthesis:**` blockquote?
Precision rules keep the output short enough to act on — candidates are only the page's own
declared concepts, and a concept counts as mentioned only via its registry title or a multiword
alias. Link every first mention it reports, judging each in its sentence. Pairs that are lexically
right and semantically wrong (`autonomy` → `agency`, `cognitive load` → `cognitive-offloading`,
`instructional design` → `learning-design`, `authorship` → `academic-integrity`) belong in
`EXCLUDE_PAIRS` in the script, so the judgment is recorded once instead of re-litigated per run.
Never pass `--apply`; use `--changed` rather than a corpus-wide scan.

### Step 6c — Declared-concept coverage audit (the first-mention gate's blind spot)

Passing Step 6b does NOT mean the page links its own subjects. The gate reads only `FACET_FIELDS`
(foundations, pedagogy, technology, ethics, assessment, methods, institutions) — never `discipline`,
`level` or `audience` — matches only a registry title, the slug-as-prose phrase or a MULTIWORD alias,
and only inside the `> **Synthesis:**` blockquote. A study with `discipline: [math education]` can say
"mathematics" throughout the prose with zero `[[math-education]]` link anywhere and still pass green;
the same holds for `higher-ed` from "university", `language-learning` from "EFL",
`oral-assessment` from "oral defense" or "viva", `llm` from "LLMs", `quantitative-research` from
"quantitative", `mixed-methods-research` from "mixed methods".

After the scanner and the gate, run a **coverage audit over ALL facet fields**:

```bash
python3 scripts/declared_unlinked_audit.py <WIKI> --since <window-start>
```

For a specific wave, pass the wiki root first and then the slugs: `python3 scripts/declared_unlinked_audit.py <WIKI> <slug> ...`. Omitting the root makes the first slug the path and fails with `FileNotFoundError: .../<slug>/concepts.registry.yaml`.

After reading the report, apply the genuine hits with `scripts/apply_declared_links.py --wiki <WIKI> --audit <report>` (dry run first, then `--apply`) and review its JSON log before committing; the script skips headings, existing links and bold practice labels, rejects known lexical false positives, and updates `connected_concepts`.

**Review the applier log for bold practice labels and semantic rejects.** The bold-label guard is
line-based: a practice bullet that packs several `- **Label.**` segments or a generic label such as
`Learners.` can slip through, and `English` naming the language is not a link to
`language-learning`. Reject those pairs in the applier or skip list (`learners` → `learners`,
`language-learning` → `english`) and confirm no `[[` appears inside a practice bullet's bold label
before committing.

**Treat this audit as a hard pre-commit step of every ingest wave, not an optional extra.** A green
`check-concept-first-mentions.py` and a green `run-gates.py` do not catch discipline, level or
`audience` links, because the gate's `FACET_FIELDS` omit those categories. Run the audit on the
wave's slugs before committing and link every genuine mention; otherwise an article can ship with
its own discipline unlinked while every gate is green.

Linking a level label's resolved concept (`undergraduate` → `undergraduate-education`, `graduate` →
`graduate-education`, `secondary` → `secondary-education`) can create a new candidate the original
`concept-screen.yaml` entry never decided. Add a `no_change` decision with page evidence and rerun
`check-concept-screen.py --changed`; the screen gate reports these by name.

This skill script resolves each facet value to a concept (value in registry, else spaces→hyphens; level labels use the metadataLinks mapping, e.g. `middle school` and `secondary` -> `secondary-education`, `graduate` -> `graduate-education`), diffs it against the wikilink targets anywhere in the body before `## Citation`, and prints a context snippet for every never-linked concept whose registry title/alias/slug phrase actually occurs in the prose — that annotated list is the candidate set to hand to an editor (a facet value the prose never names is not a defect).

Expect most pages in a fresh batch to have at least one never-linked declared concept — a week of 183
articles had 171 such pages (top misses: `quantitative-research` 73 pages, `higher-ed` 36,
`qualitative-research` 31, `llm` 30). Link each at its first GENUINE mention in the body prose,
judged in its sentence (single-word aliases are legitimate here, generic filler uses are not). Do not
turn the list into a checklist: a facet value with no matching mention in the prose (e.g.
`level: [adult learning]` on a page that only says "teachers") stays unlinked.

When delegating a reviewed link pass, build each editor's per-page brief from TWO candidate sources —
(1) **declared-but-never-linked** concepts with the matched alias phrase and a short context snippet,
and (2) the scanner's **report-mode** suggestions with their source phrases. The scanner report alone
is noisy: practice-bullet bold labels yield `teacher-role`/`administrator` hits on nearly every page,
and bare "writing" / "bias" / "validation" / "policy" yield `writing-education` /
`bias-mitigation` / `assessment-validity` / `educational-policy-ai` false positives. Editors apply
links in context, keep the bold labels plain, never touch frontmatter or `## Citation`, and report
per page what they linked and skipped; the parent alone updates `concept-screen.yaml` afterwards
(see `screened-link-sweep`).

**Verify what actually landed, and read the residual correctly.** After a delegated pass, recount
from git rather than trusting the children's per-page counts: a failed `patch` can still be reported
as an applied link, and a child may touch a file it did not list. Compare each changed page with
`git show HEAD:<path>` — net wikilink delta, frontmatter and `## Citation` byte-identical, balanced
`[[`/`]]`, no nested/self/heading links, no link inside a bold practice label. Then note that the raw
never-linked-declared count barely moves after a good pass (declared-but-unlinked pages still
numbered ~160 of 183 after 365 links were added): most surviving entries are facet metadata the prose
never names (`methods: survey` implies `quantitative-research`; `level: [adult learning]` on a page
that says only "teachers"). That residue is not a failure. Judge the pass by the links added and by
whether every never-linked concept whose alias actually occurs in the prose was linked in context.

### Step 6d — Synthesis-only audit (owner request / after ingest batches)

`check-concept-first-mentions.py` checks only declared facet concepts. A synthesis can name several
other concepts with no link there, and the page can still pass. When the owner asks for synthesis
links (or after a batch of ingestions), scan the `> **Synthesis:**` blockquotes directly:

```bash
python3 scripts/synthesis_link_scan.py <WIKI> --since YYYY-MM-DD
```

The script reports `slug`, `recorded`/`unrecorded`, target, matched phrase and context; it uses the
same registry aliases and rejections as the inline scanner. Add the first valid link per target
inside the synthesis, preserving its text with `[[target|display]]`.

- **Move an existing later link; do not duplicate it.** If the target is already linked later in
the article body, replace that later wikilink with its display label and put the link at the first
synthesis mention.
- **Update `connected_concepts`.** A new target belongs in the article's frontmatter
`connected_concepts` list (keep it sorted). That is metadata updating, not inserting wikilinks into
frontmatter; never put `[[...]]` in frontmatter.
- **Check for zero-link syntheses before and after the pass.** Count recent pages whose `> **Synthesis:**` has no `[[`; zero-link syntheses are a cheap completeness signal even when the body gates pass. After the sweep, rerun the scan: all zero-link syntheses should be gone while generic and false-positive mentions remain.
- **Keep an applied-link log.** Record `(slug, target, term)` for every link the insertion script adds, including moved body links. A re-scan only reports still-unlinked targets, so this log is the only reliable list for appending `no_change` screen records to every newly linked unrecorded pair. Batch-update `concept-screen.yaml` from the log and rerun `check-concept-screen.py --changed`, which otherwise fails once for each affected page.
- **`unrecorded` targets are gated candidates.** Link a `recorded` target without new bookkeeping.
For an `unrecorded` target either leave it plain, or add a reviewed `no_change` entry (with the
`target ('phrase' N)` reason) to that article's `concept-screen.yaml` entry. If applying a broad
batch, update the record for every newly linked pair and re-run `check-concept-screen.py --changed`.
When a retrofit link makes an article part of a concept page's existing discussion, adding it to `integrated` is not enough: append `target ('keyword' N): was missing <gap>` to that record's `reason` too, because the gate validates the reason text and rejects an integrated entry with no explicit gap.
- **Do not force generic matches.** Leave `school` (faculty), `English` (language), `reasoning`,
`validation`, `attention`, `dashboards`, `transfer` and similar false positives plain, and report
the residual count separately rather than claiming the list is zero.
- **Report the input and residual.** State pages scanned, links added and candidates deferred with
the rule that blocked them; a bare links-added count hides the semantic decisions.

### Step 7 — Build & deploy
After the linking pass, regenerate llms files + `npm run build`, commit, push, and verify the deploy workflow (see `research-wiki` Phase 2). Bump `updated` on every changed page to one timestamp in a single pass before the timestamp gate; a page whose body did not change keeps its old stamp.

## Pitfalls
- **Unavailable-source markers go inside every wikilink label, across all locales.** When the owner asks for an asterisk next to every mention of a withdrawn or under-review article, rewrite `[[slug|label]]` to `[[slug|label*]]` in every `content/**/*.md` file, not just English. Append inside the label so the marker remains clickable and cannot be parsed as stray Markdown emphasis; leave `connected_articles:` frontmatter alone because those entries are not wikilinks. Verify that the number of asterisked links equals the number of wikilinks to the slug before committing. The source article's availability section defines the asterisk — see `wiki-article-quality` §13b.
- **Never put a wikilink inside a practice bullet's bold audience label.** `check-summary-plain-language.py` requires the house form `- **Instructors.** ...` with plain text inside the bold; `- **[[teacher-role|Instructors]]**. ...` is reported as "practice bullet has no audience label". A scanner `--apply` or delegated pass links the label because it is an ordinary concept mention. Unwrap it to plain text (leave other links in the bullet alone) and put the period inside the bold: `- **Instructors.** `, not `- **Instructors**. `. Run `check-summary-plain-language.py` after any body link edit. **Scope the unwrap to the `## What this means for practice` section** — a file-wide `- **` regex also strips legitimate concept links from the bold labels of body bullet lists (e.g. `- **[[generative-ai|Generative AI]]** ...`), which no gate asks for and which silently loses links; rewrite only the practice section's lines.
- **A link pass over older pages surfaces their pre-existing article-style debt.** `check-article-style.py --changed` audits every changed page, so a page created before the style gate rules (author opening, number caps) fails the moment a link touches it. Before starting, run `check-article-style.py <all window slugs>` to count the overlap; either fix those summaries in a separate source-based style pass and keep the links, or revert their link edits (`git checkout -- <path>`) — never commit a link edit that leaves the gate red. The same applies to `check-concept-screen.py --changed`: new link targets become undecided candidates, see `screened-link-sweep`.
  **After repairing the deferred pages, re-run the link sweep on exactly those slugs.** Verify the style rewrites preserved frontmatter and every pre-existing wikilink target against `git show HEAD:<path>` (subagent prose rewrites lose links), run US-English and number grounding, then apply the queued level/declared-concept links and update their screen decisions. A style sweep that fixes the gate but forgets the queued links leaves the documented gap open.
  Build the style-failure batch list with a colon-bearing `FAIL <slug>:` match (`grep '^FAIL ' | sed 's/^FAIL \([^:]*\):.*/\1/'`), never a bare `^FAIL` filter: the gate's closing summary line starts `FAIL - ...` and splits into spurious slugs.
- **Touching a previously skipped article can fail `check-concept-integration.py --changed` on a bare connected-articles entry.** A concept page may list the article in `connected_articles` even though the article's screen record says `no_change` for that pair; the gate rejects the bare list entry the moment the article is edited. Read the screen entry: if the pair is `no_change`, remove the article slug from that concept page's `connected_articles` (sync the line to locale twins with `facet_copy.py`) rather than forcing a weave; if the screen records it as integrated, add the missing narrative sentence instead.
- **On concept pages a link insert makes its whole line "added" for `check-concept-prose.py`.** The gate canonicalises wikilinks before diffing, so wrapping a plain word turns the line new and every sentence over 55 words on it is charged as an over-long addition. Run `check-concept-prose.py <slug>` per edited concept page; either avoid the link in that line or split the long sentence in the same pass. When a concept-page link pass is also a clarity pass, hand each editor both candidate lists AND the page's `>55`-word sentence list and make splitting part of the edit — most concept pages carry at least one such sentence, so a link-only pass fails broadly. See `concept-page-practitioner-pass` and `screened-link-sweep`.
- **A `]` inside a wikilink LABEL defeats the standard regex (2026-09-17).** A label pattern of `[^\]]+` stops at the first `]`, so a legitimately bracketed label such as `[[paper-slug|"Young Scholar[s] on the Beat": multimodal composition]]` never matches and the raw `[[slug|label]]` is printed instead. It surfaces in three places at once: the visible page, `llms.txt`, and the offline EPUB/PDF. **Rule:** match the label non-greedily up to the closing `]]` — `\[\[([^\]|]+)(?:\|([\s\S]+?))?\]\]` — never `[^\]]+` for the label. The pattern now lives once in `tooling/scripts/wikilink_text.py` (shared by `build-epub.py` and `generate-llms-files.py`) and is mirrored in `src/lib/markdown.ts`; after touching any of them, rebuild and grep the outputs for a stray `[[`.
- **Loose blank lines inside the CONNECTED lists are NOT caught by the list checker, and they lift each item's type icon onto its own line (2026-09-21).** `check_list_formatting.py` flags ordered-list splits and stray source-link lines only, so a BULLET list whose items are separated by blank lines passes the gate as `Defects: 0` while the renderer treats the whole list as loose: every item gets wrapped in a `<p>`, and the page-type icon (an inline-block `<svg>` the pipeline injects as the link's first child) then renders ABOVE the title instead of beside it. Built HTML is the tell: loose reads `<li><svg ...></svg><p><a ...>Title</a></p></li>`, tight reads `<li><a ...><svg ...></svg>Title</a></li>`. Fix by collapsing ONLY the blank lines that sit between two bullet lines, and only inside `## Connected ...` sections (one pass removed 416 such lines across 202 pages; four pages needed a second pass because a section boundary confused the slice, but a `^- ` / blank / `^- ` search still matched). Verify from the BUILD output rather than the source: scan every built page's `.connected-list` block for `<p>` and require zero (3,380 lists checked).
- **A connected list far above the corpus norm is a maintainer complaint waiting to happen.** Median list length is about 15 concepts and 17 articles per concept page; beyond roughly the 90th percentile (25 / 47) they stop being wayfinding pages and become dumps. The AI Literacy page had reached 58 concepts and 75 articles when it was flagged. Trim to the load-bearing set (for a hub concept: the constructs that define it, the levels it applies at, plus the frameworks, scales and reviews that carry its evidence), keep the existing description text on the items you keep, and drop the rest rather than rewording them.
- **NEVER hand-write a wikilink regex by string-formatting literal brackets (2026-09-14 near-miss).** `pat = '[[%s|%s]]' % (re.escape(slug), re.escape(disp))` looks safe but the literal `[[`, `|` and `]]` are unescaped regex metacharacters — the pattern degrades into a character class that matches bare `]]`, and `re.sub(pat, disp, s)` then replaces EVERY `]]` in the file with the display text, silently destroying every link on the page. Six freshly written article pages were wrecked this way and had to be regenerated. **Rule:** escape the delimiters too (`r'\[\[%s\|%s\]\]'`) or, better, revert/undo links with plain `str.replace('[[slug|display]]', 'display')`, which needs no regex at all. After any scripted link edit, assert `raw.count('[[') == raw.count(']]')` for every file touched before moving on.
- **Self-citation footnotes**: many ingested article pages end their synthesis blockquote with `^[[own-slug]]` (a self-referencing footnote). These are NOT valid cross-links — remove them.
- **Caret citation markers (`^[[slug]]`) are deprecated (2026-08-30)**: pages previously used `^[[article-slug]]` footnote-style markers for in-narrative citations. On the site they render as a stray `^` plus link, and in the EPUB/PDF they render as footnotes. **The maintainer prefers minimizing footnote-style citations when authoring pages.** The repo-wide convention is now **parenthesized hyperlinks**: `^[[slug]]` → `([[slug]])` (and `^[[slug|label]]` → `([[slug|label]])`). When you see a caret-citation marker, wrap the whole `[[...]]` in parentheses and drop the `^`. Self-references (`^[[own-slug]]`) are removed entirely.
- **NEVER edit the Connected lists**: the `## Connected Concepts` / `## Connected Articles` sections are the back-link process's territory (see `research-wiki`). This pass adds links only to the narrative. If you find a defect there (self-link, broken link, duplicate slug entry), fix it as a separate cleanup — don't treat it as part of the inline-link insertion.
- **Frontmatter delimiter merge, either end**: joining frontmatter lines without a trailing newline produces `agent: hermes-agent---`, while rewriting the body can merge the delimiter with the first body line (`---\n> Synthesis` → `---> Synthesis`). Either way the file loses a standalone closing delimiter and YAML/Astro stops parsing metadata. After any script that rewrites frontmatter or body, require `grep -c '^---$'` to return 2 and parse the frontmatter with YAML; re-split with `content.split('---', 2)` and rejoin as `'---' + fm.rstrip('\n') + '\n---' + body` (keep newlines on both sides).
- **Headings**: the automated regex pass WILL match words inside `##` headings. Exclude heading lines explicitly or unlink them afterward.
- **Same-text pipes are usually intentional (maintainer correction, 2026-11-05).** A naive `re.subn(pat, '[[slug|disp]]')` with `disp == word` produces `[[slug|slug]]`, and that is often exactly right: the renderer falls back to `titles[page]`, so a bare link prints the capitalised page title. In prose you usually want `[[open-source|open-source]]`, `[[assessment|assessment]]`, `[[governance|governance]]`. **Never bulk-collapse identity pipes** — 599 exist corpus-wide and most are correct. The pipe is redundant only when the label equals the target's Title Case title.
- **Over-linking**: don't link every occurrence of a common term (e.g. "pedagogy" 29× on the pedagogy page). Link the first meaningful occurrence; skip the rest. Never link a page's own slug. A supplied patch can repeat the same new-concept link several times on one page; keep the first meaningful body link per target and unwrap later duplicates.
- **Whole-word matching**: for short terms like `LLM`, always use `\b...\b` word boundaries — otherwise `re.IGNORECASE` can match inside other words.
- **List bug is EASILY re-introduced by edits, not just creation**: rewriting a numbered-list section via `patch`/`write_file` frequently inserts blank lines between the numbered items again (observed 2026-08-22 — a `patch` of the Zuo article's Key Findings re-split `1.`/`2.`/`3.`/`4.` with blank lines minutes after the wiki-wide fix). This is the most common re-trigger. **Discipline: after ANY body edit to a page containing a numbered/bulleted list, re-run `python3 scripts/check_list_formatting.py <WIKI> --all` and confirm 0 defects before build — do NOT assume the edit preserved list contiguity.** Write multi-item replacement blocks with items adjacent (no blank lines between them).
- **execute_code vs file tools**: use Python `open()`/`os` for all file I/O inside `execute_code` (not `<TOOLS>.read_file`, which returns an incompatible dict). Use `write_file`/`terminal` carefully — the run-the-script-from-/tmp pattern (`write_file` a script then `terminal('python3 /tmp/s.py', workdir='<WIKI>')`) is the most reliable in cron.

## Reference: proven term→slug dictionary (extend as concepts grow)
`critical-thinking`(critical thinking, critical analysis, higher-order thinking, independent thinking, decision-making) · `ai-literacy`(AI literacy, digital literacy, use AI effectively, conscious AI use) · `active-learning` · `collaborative-learning` · `project-based-learning` · `problem-based-learning`(problem-based learning, PBL, problem based learning) · `self-directed-learning`(self-directed, self-directed learning) · `experiential-learning` · `game-based-learning`(games, games and simulations) · `vibe-coding`(vibe coding, natural-language programming, end-user development) · `learning-by-teaching` · `self-regulated-learning`(self-directed learning, self-regulation, strategic regulation) · `scaffolding` · `socratic-method`(Socratic questioning) · `higher-ed`(higher education) · `k-12`(secondary, junior high) · `intelligent-tutoring`(AI tutors, intelligent tutoring systems, tutors, Tutor) · `agentic-ai`(agentic AI, AI agents) · `human-in-the-loop-ai`(human oversight, human in the loop, human mentorship) · `adaptive-learning` · `personalized-learning` · `formative-assessment` · `summative-assessment` · `authentic-assessment` · `automated-assessment`(automated scoring/grading, AI-based evaluation tools) · `peer-review`(peer feedback) · `feedback-literacy` · `feedback`(feedback) · `academic-integrity`(scientific integrity, plagiarism, academic dishonesty) · `ai-detection`(plagiarism detection, AI text detection) · `cognitive-offloading`(over-reliance, overreliance, cognitive offloading) · `distributed-cognition`(distributed cognition, extended mind, extended-mind, extended cognition) · `reducing-ai-misuse`(reducing AI misuse) · `ai-misuse-learning-harm`(AI misuse) · `generative-ai`(generative AI, AI-generated outputs, GenAI) · `llm`(large language models, LLMs) · `rag`(retrieval-augmented, RAG) · `prompt-engineering` · `multimodal` · `reinforcement-learning`(machine learning, reinforcement learning) · `knowledge-graph` · `simulation`(simulations, virtual laboratories, virtual labs, virtual patient) · `hallucination-risk`(hallucination(s)) · `ethics`(ethical, ethical risks, ethics) · `trust-calibration` · `self-efficacy`(self-confidence) · `motivation` · `self-determination-theory` · `metacognition`(metacognitive) · `transfer-of-learning`(knowledge transfer) · `situated-learning` · `embodied-learning` · `constructivist`(constructivism) · `behaviorism` · `sociocultural-learning`(sociocultural, ZPD) · `desirable-difficulties` · `digital-divide`(digital divide, infrastructure and language gaps) · `equity-in-ai-education`(equity, bias, gender/racial bias) · `ai-education`(AIED, AI in education) · `student-engagement`(engagement) · `student-experience` · `agency`(student agency, learner agency) · `teacher-role`(teachers, educators, role of educators, instructors, teacher) · `teacher-education`(teacher training, teacher-training, teacher education) · `instructional-design` · `curriculum-design`(curriculum) · `pedagogy`(pedagogy, pedagogical, pedagogies) · `governance` · `regulation` · `privacy` · `learning-analytics` · `pedagogical-agent`(pedagogical agents, learning partner, genAI avatar) · `conversational-ai`(chatbots, chatbot, conversational agent, dialogue system) · `meta-analysis-systematic-review`(systematic review, meta-analysis, PRISMA, literature review, scoping review, systematically review) · `stem-education`(STEM, STEM education) · `physics-education` · `math-education` · `chemistry-education` · `biology-education`(biological, biology) · `cs-education`(computer science education, programming education) · `writing-education`(writing, writing instruction, composition, academic writing) · `language-learning`(English, EFL, second language) · `medical-education`(medical school, health professions) · `business-education`(business education, business schools, economics, management) · `eportfolio`(e-portfolio, eportfolio, portfolio assessment) · `educational-robotics`(robots, conversational robots, robotics in education, social-robots→redirect) · `well-being` · `creativity` · `universal-design-for-learning` · `global-south` · `multilingual-learning`(multilingual) · `neurodiversity`

## Support Files
- `scripts/inline_link_scan.py` — Dictionary-driven scanner + auto-applier: given a wiki path and page slug(s) (or `--all`), reports every concept mention in the narrative body that is NOT yet `[[linked]]`, and with `--apply` automatically inserts them as case-preserving first-occurrence piped links. `--apply` skips a curated denylist of ambiguous generic terms (report-only). Use the default mode to review, `--apply` to execute the linking pass mechanically. Requires Python 3 (stdlib only).
- `scripts/declared_unlinked_audit.py` — Coverage audit for Step 6c: lists articles whose declared facet concepts (all fields, including discipline/level/audience) are never linked in the body, with the matching phrase and a context snippet where the prose does name the concept. Usage: `python3 scripts/declared_unlinked_audit.py <WIKI> --since 2026-12-07` or pass slugs. PyYAML (already present in the wiki's python).
- `scripts/apply_declared_links.py` — First-mention applier for Step 6c: takes an audit report, inserts one link per genuine prose mention, skips headings, existing links, bold practice labels and semantic false positives, updates `connected_concepts`, and writes a JSON log. Dry run by default; pass `--apply`. Review the log before committing.
- `scripts/synthesis_link_scan.py` — Step 6d synthesis-block scanner: reports unlinked concept mentions inside `> **Synthesis:**` blockquotes for articles created since a date (or explicit slugs), with `recorded`/`unrecorded` screen status and sentence context. Usage: `python3 scripts/synthesis_link_scan.py <WIKI> --since YYYY-MM-DD` or pass slugs.
- `tooling/scripts/check-concept-first-mentions.py` (repo) — first-mention gate: every concept a page declares in its facets must be linked where the synthesis names it first. `--changed`, or explicit slugs. Exit 1 on defects.
- `scripts/check_list_formatting.py` — List-formatting checker: reports every page whose ordered-list items are separated by a blank line (renders as repeated `1.`). Run `--all` before build; fix 0 defects.

## Repository mirror
This skill is mirrored in the AI Ed Wiki repo at `skills/research/wiki-inline-links/` (source of truth: the repo copy, which stays in sync with this installed copy). **After editing any file here, copy it to `skills/research/wiki-inline-links/` in the repo (and vice versa) so the two stay identical.** The repo is where `research-wiki` (ingestion) and `wiki-inline-links` (linking + list-formatting) are shipped for reproducibility.

## Cron integration
Every ingestion cron prompt (daily scan, weekly RSS) must end with the instruction: **"After creating/enriching all article and concept pages, load `wiki-inline-links` and run the full linking pass (aggressive concept-similarity matching + self-link/heading/same-text cleanup + verification) before building and deploying."** Use the scanner script `scripts/inline_link_scan.py` in this skill to surface unlinked concept mentions mechanically rather than eyeballing prose — run `python3 scripts/inline_link_scan.py <WIKI> --all --apply` to **auto-insert** all safe links, then run the default report mode once to review any denylisted-but-appropriate suggestions, and apply those manually. This makes the pass deterministic and complete so no new page ships with missing inline links. See `cron/daily-scan-prompt.md` and `cron/weekly-rss-scan-prompt.md` in the `research-wiki` skill.
