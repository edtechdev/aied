---
title: "NarrativeBench: Benchmarking Multi-trait Automated Scoring and Feedback Efficacy of Large Language Models for Chinese Narrative Essays"
created: "2026-12-16T16:18:00-05:00"
updated: "2026-12-18T04:12:50-05:00"
type: article
authors: ["Jin Wu"]
venue: "NeurIPS 2026"
published: "2026-12-07"
source_url: "https://github.com/AwakenPurity/NarrativeBench"
sources: ["raw/papers/wu-narrativebench-chinese-essays-2026.md"]
confidence: high
evidence_context: educational
foundations: [ai-education]
technology: [llm, generative-ai]
assessment: [automated-assessment, assessment-validity, feedback, educational-measurement]
methods: [benchmark, quantitative-research]
discipline: [writing education, language learning]
level: [k 12, primary education]
audience: [researchers, instructors, assessment designers, curriculum designers]
page_kind: [evaluation]
research_method: [instrument development]
contributors: [editor]
source_depth: full text
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-16"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-18"
    agent: hermes-agent
verified: [citation, numbers]
---

> **Synthesis:** Wu (2026) introduces NarrativeBench, a [[benchmark|benchmark]] of 4,500 Chinese narrative essays from grades 3–5 across 14 prompts, annotated by teachers on relevance, content, expression, and total quality. It evaluates LLMs on multi-trait [[automated-assessment|automated scoring]], [[feedback|feedback]] quality, and generalization across prompts. The central result is sobering: the best zero-shot LLM reached an average quadratic weighted kappa of 0.315, far below a LoRA-tuned baseline. LLM feedback was stronger on content and expression than on relevance, suggesting that current models can polish language and comment on narrative detail without reliably judging whether an essay answers the prompt.

## Key Findings

1. **A new benchmark for Chinese primary-school narrative [[writing-education|writing]].** NarrativeBench contains 4,500 student essays from grades 3–5 across 14 closed- and open-ended prompts, with expert scores on relevance, content, expression, and total quality.
2. **LLM scoring lags supervised models.** The best zero-shot LLM, Claude-4.6-Sonnet, reached an average QWK of 0.315; a LoRA-fine-tuned Qwen3.5-9B reached 0.680, and even the best few-shot LLM remained at 0.317.
3. **Relevance is the hardest dimension.** Relevance QWK stayed below 0.15 across all LLM configurations; the authors attribute this to weak prompt adherence and distributional mismatch with elementary writing.
4. **Chinese and English models have complementary strengths.** Chinese LLMs were relatively stronger on relevance, while English LLMs such as Claude-4.6-Sonnet were stronger on content and total score.
5. **Feedback helps with language but not topic alignment.** In pairwise comparisons against expert-written feedback, high-performing models won on content and expression but consistently lost on relevance; only a few models had marginally positive relevance scores.
6. **Prompting alone does not close the gap.** Few-shot examples produced small gains, and cross-prompt demonstrations did not yield meaningful improvement; the authors conclude that task-specific supervised adaptation remains necessary for reliable scoring.

## What the benchmark measures

NarrativeBench treats Chinese narrative essay evaluation as three progressive competencies: a foundational ability to score essays consistently, a feedback ability to give useful criterion-aligned comments, and a cross-prompt ability to apply the same standards to different writing tasks. This structure gives the benchmark an advantage over a single leaderboard: it separates a model's ability to assign a score from its ability to explain that score and from its ability to generalize to a new prompt.

The dataset contains 4,500 essays from grades 3–5 across 14 writing prompts. Each essay was independently scored by two Chinese-language teachers on a 0–8 scale for relevance, content, expression, and total score. When the two raters differed by more than one point, a senior teacher adjudicated the final label; otherwise, the two scores were averaged. This consensus procedure improves label stability, but it also means the ground truth is a constructed expert consensus rather than a single rater's score. The three dimensions follow the paper's view of narrative quality: relevance concerns whether the essay responds to the prompt and maintains focus; content concerns storyline, detail, and emotional expression; expression concerns fluency, lexical accuracy, coherence, and grammatical control.

The evaluation compares ten LLMs, including English-centric and Chinese-centric systems, with two supervised baselines: RoBERTa and a LoRA-tuned Qwen3.5-9B. It reports accuracy, Pearson correlation, and quadratic weighted kappa for scoring, pairwise win–tie–loss comparisons against expert feedback, and cross-prompt performance under a leave-one-prompt-out protocol. This combination makes NarrativeBench a useful example of [[assessment-validity|assessment validity]] in practice: a model can correlate with a total score while still failing on the rubric dimension that teachers care most about.

## What the results show

The headline scoring result is a clear gap between general-purpose LLMs and task-specific supervised models. In the zero-shot setting, Claude-4.6-Sonnet had the highest average QWK at 0.315, followed by Gemini-3.1-pro at 0.303 and DeepSeek-V4-pro at 0.288. Few-shot prompting raised these numbers only slightly: Claude-4.6-Sonnet reached 0.317, DeepSeek-V4-pro 0.303, and Qwen3.5-27B 0.297. The supervised models performed much better, with RoBERTa at 0.584 and the LoRA-tuned Qwen3.5-9B at 0.680. No LLM crossed the QWK 0.6 threshold often treated as acceptable for automated scoring, and the authors describe the best LLM as still far below expert-level reliability.

The dimension-level pattern is more instructive than the aggregate ranking. Relevance was the bottleneck: even the strongest model reached a QWK of only 0.127, and few-shot or cross-prompt examples did not resolve it. Content was comparatively easier, with Claude-4.6-Sonnet reaching 0.485, while expression fell in between. In feedback generation, models were judged by pairwise comparison against expert-written feedback. Claude-4.6-Sonnet achieved strong content (+2386) and expression (+1464) scores, but most models had negative relevance scores; only DeepSeek-V4-pro (+221) and Doubao-seed-2.0-pro (+109) were marginally positive. The authors' error analysis links this to insensitivity to linguistic nuance, misunderstanding of prompt intent, and a mismatch between the formal register of pretraining data and children's writing.

For [[feedback|feedback]] practice, the result is not that LLM feedback is useless. It is that the feedback's strongest dimensions may be the least instructionally important. A model that gives fluent comments on word choice but misses that a story never addresses the assigned prompt is not yet a reliable replacement for a teacher's judgment. The paper's case studies show over-penalization of a local textual anomaly and under-recognition of a completely off-topic essay, both plausible failure modes for a system that has learned surface features of good writing.

## Scope and open questions

The benchmark is restricted to grades 3–5 Chinese narrative essays, so its findings should not be generalized to other genres, grade levels, languages, or essay types without new validation. The relevance difficulty is partly a distributional story: LLMs are trained on formal text, while primary-school essays are informal and developmentally different. The feedback evaluation uses pairwise judgments from LLMs, which the authors acknowledge may introduce stylistic bias toward judge-model outputs, even though they include a bias analysis in the appendix. The study evaluates ten LLMs, and the supervised baseline is a single LoRA-tuned Qwen model; the gap could narrow with stronger fine-tuning, better prompts, or model families not tested here. Finally, the scoring labels are expert consensus judgments, not student learning outcomes, so a high QWK would not by itself show that automated scores improve instruction.

## What this means for practice

- **Assessment designers.** Report dimension-level reliability, not just total-score agreement; a model can rank essays reasonably while failing to detect off-topic writing.
- **Instructors.** Use LLM feedback as a draft for language-level comments, but check relevance and prompt adherence before returning it to students.
- **Researchers.** Treat prompt adherence as a separate construct from narrative quality; the persistent relevance gap suggests it needs targeted data and evaluation.
- **School leaders.** Do not adopt an LLM essay scorer on the basis of an overall correlation; ask for evidence on the rubric dimensions your teachers actually grade.

## Limitations

- The benchmark covers only grades 3–5 Chinese narrative essays, so findings may not generalize to other genres, grade levels, or languages.
- Feedback evaluation relies on LLM-based pairwise judges, which may introduce stylistic bias toward judge-model outputs despite the appendix bias analysis.
- The study evaluates ten LLMs and a single LoRA-tuned baseline; stronger adaptation or other model families could reduce the gap.
- Expert consensus labels measure agreement with teacher judgments, not student learning outcomes.

## Citation

Wu, J. (2026). [*NarrativeBench: Benchmarking Multi-trait Automated Scoring and Feedback Efficacy of Large Language Models for Chinese Narrative Essays*](https://neurips.cc/virtual/2026/loc/sydney/poster/138898). Advances in Neural Information Processing Systems (NeurIPS 2026).
