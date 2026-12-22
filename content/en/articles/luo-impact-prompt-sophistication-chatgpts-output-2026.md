---
title: "Impact of prompt sophistication on ChatGPT’s output for automated written corrective feedback"
created: "2026-12-21T20:31:44-05:00"
updated: "2026-12-21T20:31:44-05:00"
published: "2025-12-29"
type: article
authors: ["Na Luo", "Yifan Wang", "Zhe (Victor) Zhang", "Yile Zhou", "Rongfu Zhao"]
venue: "ReCALL"
doi: "10.1017/s095834402510044x"
source_url: "https://doi.org/10.1017/s095834402510044x"
evidence_context: educational
page_kind: [evaluation]
research_method: [experiment]
methods: [quantitative-research]
discipline: [language learning]
level: [higher ed]
audience: [instructors, researchers]
foundations: [ai-literacy]
technology: [generative-ai, prompt-engineering, llm]
assessment: [ai-feedback-quality]
sources: ["raw/papers/luo-impact-prompt-sophistication-chatgpts-output-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [ai-feedback-quality, ai-literacy, automated-essay-scoring, feedback-literacy, generative-ai, language-learning, llm, prompt-engineering, writing-education]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Luo et al. (2026) tested whether prompt design changes the quality of automated [[ai-feedback-quality|written corrective feedback]] that a [[generative-ai|generative AI]] model produces. Working with 30 argumentative essays by Chinese undergraduates, the authors compared a generic prompt with two domain-specific prompts that supplied error categories, definitions, and an example for each category, and benchmarked all three against Grammarly. Error flagging was coded by hand, with accuracy (precision) and coverage (recall) calculated separately. ChatGPT's error detection rose steadily as prompts became more specific: the generic prompt trailed Grammarly, the zero-shot domain-specific prompt matched it, and the one-shot prompt surpassed it, with gains concentrated in frequent, context-sensitive error types such as word choice or expression, direct translation, sentence structure, and pronoun. Precision stayed high across prompts, and recall accounted for most of the improvement. The authors read this as evidence for domain-specific [[ai-literacy]], the capacity to carry disciplinary knowledge into [[prompt-engineering|prompt structure]]. The qualification is that even the strongest prompt left the [[llm|large language model]] behind Grammarly in a third of the categories, with occasional inconsistency.

## Key Findings
1. Prompt sophistication was the main lever on how many language errors ChatGPT flagged.
2. Supplying error categories and their definitions moved detection from far below Grammarly to roughly its level.
3. Adding one example per error category pushed detection clearly past Grammarly.
4. The largest gains came in the most frequent and most context-sensitive error categories.
5. Precision stayed high across all three prompts, so the improvement came almost entirely from higher recall.
6. Grammarly kept three advantages: it needed no prompt design, it led in a third of the categories, and its output was consistent.

## How the prompts changed error detection
Prompt 1 was a generic zero-shot instruction; Prompt 2 added the corpus's 15 error categories and their definitions; Prompt 3 added one example for each category. The design resembles a graded dose of domain knowledge, so the results speak to [[writing-education|writing instruction]] as much as to model capability.

GPT-P1 flagged 35 errors across the corpus, against 137 for Grammarly. GPT-P2 flagged 112 and GPT-P3 flagged 196. Manual coding of the 30 essays identified 334 errors as the baseline. Precision stayed high throughout, at 94% for GPT-P1, 98% for GPT-P2 and 94% for GPT-P3 against 85% for Grammarly, while recall rose from 10% to 33% to 55% against Grammarly's 35%. Only the one-shot prompt cleared the authors' thresholds of 70% precision and 40% recall.

The gains were uneven. GPT-P3 surpassed Grammarly in the four categories that accounted for most errors (62%, 206/334): direct translation (37/54, 69% against 1/54, 2%), word choice or expression (37/76, 49% against 16/76, 21%), sentence structure (23/39, 59% against 13/39, 33%) and pronoun (15/36, 42% against 7/36, 19%).

## Where ChatGPT still trailed
Even the strongest prompt left gaps. ChatGPT lagged Grammarly in five of the 15 categories: article/determiner (25% recall against 55%), preposition (57% against 100%), spelling (93% against 100%), verb form (69% against 88%) and word form (33% against 50%). These are categories where targeted engineering has had a long run, a reminder that [[automated-essay-scoring|automated writing evaluation]] tools encode years of work on narrow error types.

Output inconsistency was a separate problem. In one case the less sophisticated prompt caught a pronoun error that the more sophisticated prompt missed. Such variation means one run cannot serve as a stable measurement of a writer's errors.

The comparison also reframes older disagreements. Wu et al. (2023), who found ChatGPT inferior to Grammarly, used simple prompts and an earlier model; the authors reproduce that result with Prompt 1 and overturn it with Prompts 2 and 3. Studies reporting ChatGPT as superior often measured only accuracy, which hides the coverage gap that recall exposes. Coding choices mattered: interrater reliability was 92.7%.

## Domain-specific AI literacy as the explanation
Knoth et al. (2024) separate generic AI literacy from domain-specific AI literacy, defined as the capacity to integrate knowledge of AI with the application requirements of a professional field. The authors treat their sophisticated prompts as an instance of that first dimension and argue that the ascending results show what generic prompting cannot reach.

For [[language-learning|second language learning]], expertise in corrective feedback has to enter the prompt through the error taxonomy, definitions and examples. A teacher who knows which errors matter but cannot express them will get generic output. The authors recommend online prompt libraries of expert-crafted prompts, while conceding that most teachers are more likely to gain awareness of the need for such expertise than to build it themselves.

Teachers and learners still need [[feedback-literacy|feedback literacy]] to judge whether a flagged error is genuine.

## What this means for practice
- **Instructors.** Treat a bare instruction to correct grammar as a baseline, not a workflow, and supply error categories, definitions and an example first.
- **Instructional designers.** Build templates that pair each error category with a definition and one example, and keep a conventional checker as a second pass where the model lagged.
- **Faculty developers.** Train for domain-specific AI literacy rather than generic prompt tricks, because the gains came from corrective feedback knowledge.
- **Educational technology developers.** Integrate LLM detection into existing writing evaluation platforms instead of replacing them, since coverage and consistency gaps remain.
- **Researchers.** Report precision and recall separately when evaluating feedback tools, and treat single-run comparisons as provisional.

## Limitations
- The corpus held 30 essays from non-English-major undergraduates at one Chinese [[higher-ed|university]], all at intermediate proficiency, so generalization to other levels, genres and backgrounds is untested.
- Only error detection was scored; categorization and correction were excluded, partly because Grammarly uses different categories.
- ChatGPT-4 was accessed through the paid web interface in January 2024 with default settings and no regeneration requests.
- The one-shot condition used one example per category, leaving the optimal number unresolved.
- Grammarly ran once over the pooled essays while ChatGPT ran per essay.

## Citation

Luo, N., Wang, Y., Zhang, Z. (., Zhou, Y., & Zhao, R. (2025). [Impact of prompt sophistication on ChatGPT’s output for automated written corrective feedback](https://doi.org/10.1017/s095834402510044x). ReCALL, 38(2), 240-254.
