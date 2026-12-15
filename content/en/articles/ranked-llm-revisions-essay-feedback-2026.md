---
title: "Less Is More: Generating High-Impact Essay Feedback via Ranked LLM Revisions"
created: "2026-12-08T09:15:00-05:00"
updated: "2026-12-15T02:10:00-05:00"
type: article
authors: ["Stahl, M.", "Biermann, L.", "Wachsmuth, H."]
published: "2026"
venue: "arXiv preprint (EACL 2027)"
source_url: "https://arxiv.org/abs/2612.11256"
foundations: [ai-education]
technology: [llm, generative-ai]
assessment: [feedback, ai-feedback-quality]
methods: [quantitative-research]
discipline: [writing education]
level: [k 12, secondary]
audience: [instructors, software developers]
research_method: [experiment]
page_kind: [evaluation]
sources: ['raw/papers/ranked-llm-revisions-essay-feedback-2026.md']
confidence: medium
evidence_context: educational
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-08"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
source_depth: full text
---

> **Synthesis:** Stahl et al. (2026) treat essay [[feedback]] as a prioritization problem rather than a generation problem. Their pipeline analyzes an essay against fifteen quality criteria, generates candidate revisions that each target specific identified issues, ranks those candidates by how much predicted quality they add per unit of text changed, and writes feedback by comparing the original essay with the winning revision. Across two [[llm|language models]] and essays from fifth and ninth graders, feedback produced this way led [[simulating-students|simulated students]] to smaller, more targeted edits that raised essay scores more efficiently than feedback written directly from the essay, and human raters scored it higher on prioritization, manageability, and helpfulness. The approach needs no [[llm-training-and-fine-tuning|fine-tuning]] or ground-truth revision data, but costs six to seven times the generated tokens of direct prompting. In simulation the first round did most of the work, and the human ratings came from adults rather than from students revising their own essays.

## Key Findings

1. **Direct prompting produces feedback students cannot act on.** Feedback written straight from the essay triggered simulated rewrites that replaced most of the essay and produced the lowest edit efficiency of any condition.
2. **Ranking by edit efficiency beat ranking by score gain.** Selecting revisions by how much quality they added per unit of text changed reached the highest efficiency, while ranking by predicted score alone bought larger gains at far higher edit distances.
3. **Grouping issues by criterion helped one model, not the other.** Grouped revisions gave one model its best efficiency, but the other revised so aggressively that grouping added text without improving efficiency.
4. **Issue density tracked human quality judgments.** Extracted issues correlated negatively with human overall scores: the lowest-scoring essays carried far more issues per word than the highest-scoring ones.
5. **Human raters favored prioritization over specificity.** The best pipeline variant scored highest on prioritization and manageability, while direct feedback scored higher on specificity and actionability but lower overall.
6. **Simulated revisions confirmed the manageability claim.** Single and grouped revision-to-feedback variants were the only approaches significantly more edit-efficient than direct feedback for both models, and kept that advantage when the simulated student chose what to implement.
7. **Gains compounded across rounds but concentrated early.** Cumulative improvement grew substantially over five rounds while per-round gains collapsed, so the first round does most of the work and later rounds tidy up.

## From direct prompting to ranked revisions

The paper starts from an uncomfortable premise: students often read feedback superficially, apply it linearly, and revise only marginally — a [[feedback-literacy|feedback literacy]] problem — and the cognitive cost of a revision predicts whether they attempt it. Prompted directly, an [[llm|LLM]] tends to add advice rather than choose among it, so comments multiply while [[student-engagement|engagement]] shrinks. The authors invert the task. First, the model analyzes the essay jointly across fifteen quality criteria: the eleven argument-quality subdimensions of Wachsmuth et al. plus content, structure, relevance, and style. Second, it generates candidate revisions, either one per issue or one per criterion. Third, candidates are ranked by an edit-efficiency objective that multiplies predicted score gain by the proportion of the essay preserved, penalizing rewrites that improve quality by replacing the student's own text. Fourth, feedback is written from the difference between original and top-ranked revision, specific enough that a student could plausibly reconstruct the edit — a [[scaffolding|scaffold]] rather than a corrected product. This is [[educational-nlp|educational NLP]] in service of [[writing-education|writing instruction]], not [[automated-essay-scoring|automated scoring]].

## Asking for prioritization is not enough

The obvious objection is that a better instruction would do the same job, and the paper tests it. Adding an issues list to the feedback prompt without the revision and ranking steps made things slightly worse: edit efficiency fell to .101 against .112 for plain direct feedback under LLaMA, and to .094 against .107 under MiniMax. Two follow-up baselines that asked for the most important issue only, or for feedback implying a minimal revision, reached .128 and .130 (LLaMA) and .093 and .112 (MiniMax) — above the plain baseline, but significantly below the full pipeline at .186 and .170. [[prompt-engineering|Prompt wording]] can state a goal; the ranking step is what checks whether an edit meets it. The analysis step shows the same thing: issue density correlated with human [[assessment|assessment]] at rho = −0.59, while raw issue counts managed only −0.21.

## Where human raters and LLM judges diverged

Eighteen native German speakers in six groups rated 54 feedback texts on a seven-point scale for specificity, actionability, prioritization, manageability, and overall helpfulness. The best pipeline variant won prioritization, manageability, and helpfulness but lost specificity and actionability to direct feedback — a trade-off the authors explain rather than excuse, since manageability and prioritization were the strongest correlates of rated helpfulness (rho = .56 and .55). Feedback derived from a revision without the analysis step drew the lowest mean rating of all, which the authors read as evidence that the issue analysis, not merely the revision, carries the effect. Three LLM judges told a different story: they preferred that no-analysis variant over direct feedback under LLaMA, agreeing with humans only that the full pipeline was best. Agreement among human raters was modest for helpfulness (Krippendorff's alpha = 0.26) and strongest for prioritization and manageability (0.59 and 0.58), a caution about treating [[ai-feedback-quality|feedback quality]] as one measurable construct.

## Iteration, cost, and formative use

Applied for five consecutive rounds, with each simulated revision fed back as the next input, the approach kept improving essays: .573 cumulative gain under LLaMA and .540 under MiniMax, with per-round gain and edit distance both shrinking sharply as the high-impact fixes were spent. That pattern suits [[formative-assessment|formative assessment]] — the first round does most of the work, and later rounds tidy up. Readability held steady, with Spache scores from 4.25 to 4.51 for LLaMA and 3.83 to 4.44 for MiniMax against originals at 4.05 and 4.68, so repeated revision did not flatten the prose. Feedback was shorter than direct feedback under LLaMA (112 against 154 words) but not under MiniMax (178 against 191), so brevity does not explain the advantage. Costs are real: 8.2 LLM calls and 31 scorer passes per essay, 5,725 generated tokens against 811, and latency rising from 8.6 to 32.5 seconds.

## What this means for practice

- **Instructors.** Cap the number of issues you forward. One well-chosen comment that says what to change and why beats a complete inventory, because students act on what looks achievable, not on what is exhaustive.
- **Instructors.** Tell students which comment to work on first. Raters in this study treated prioritization and manageability as the strongest signals of helpfulness, ahead of how specific or actionable the wording was.
- **Developers.** Do not rely on prompt wording to produce prioritized feedback. If your system has a quality model, use it to score candidate revisions and select the one with the best gain-per-edit ratio before generating any feedback text.
- **Developers.** Budget for the scoring passes, not just the generation call: dozens of scorer passes per essay and roughly six to seven times the tokens of direct prompting change what a per-student cost model looks like.
- **Researchers.** Evaluate feedback by the revision it induces, not only by [[rubrics|rubric]] ratings of the feedback text. LLM judges and human raters here ranked the same baselines in opposite orders.

## Limitations

- The five essay-quality classifiers that rank revisions also measure improvement in every automatic result, so the headline metric is not independent of the objective; only the LLM judges and human raters sit outside that loop, a [[assessment-validity|validity]] problem the authors state plainly.
- Automatic evaluation rests on LLM-simulated students. A relaxed [[simulation|simulator]] preserved the findings, but real students may misread or partially apply feedback, and that gap is untested here.
- The human study is small: 54 feedback texts and 18 adult raters from a co-author's network, Krippendorff's alpha of 0.26 for helpfulness, and adults standing in for fifth and ninth graders rather than students revising their own essays.
- The corpus is 1,320 German [[k-12|school]] essays on three prompts at two grade levels, and the objective requires expert quality annotations, so transfer to other languages, genres, or levels needs a scorer that may not exist.
- Both generation models share one LLaMA-based analysis step, and MiniMax produced no candidate revisions for 9 of the 132 test essays, so the pipeline was never run end to end with a second model.

## Citation

Stahl, M., Biermann, L., & Wachsmuth, H. (2026). [Less Is More: Generating High-Impact Essay Feedback via Ranked LLM Revisions](https://arxiv.org/abs/2612.11256). arXiv preprint (EACL 2027).
