---
title: "Evaluating Copilot as an Essay Rater: Interrater Agreement and Rasch Analysis of Ethical Reasoning Scores"
created: "2026-12-07T03:33:51-05:00"
updated: "2026-12-15T05:55:00-05:00"
type: article
authors: ["Liu, K.", "Hathcoat, J. D.", "Bao, Y.", "Castleton, H. R."]
published: "2026"
venue: "Research & Practice in Assessment, 21(3)"
foundations: [human-ai-collaboration]
technology: [generative-ai, llm, human-in-the-loop-ai]
assessment: [automated-essay-scoring, rubrics, assessment-validity, item-response-theory, educational-measurement, academic-integrity]
ethics: [ethics]
methods: [quantitative-research]
research_method: [instrument development]
discipline: [writing education]
level: [higher ed, undergraduate]
audience: [assessment professionals, assessment designers, researchers]
page_kind: [evaluation]
sources: ['raw/papers/liu-copilot-essay-rater-ethical-reasoning-2026.md']
confidence: high
evidence_context: educational
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-07"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
---

> **Synthesis:** Liu et al. (2026) ask whether a general-purpose [[generative-ai|generative AI]] [[llm|LLM]] can serve as a second rater for a complex performance [[assessment|assessment]]. This [[educational-measurement|measurement]] study had Microsoft Copilot and trained human raters score [[undergraduate-education|undergraduate]] [[ethics|ethical-reasoning]] essays on a five-criterion [[rubrics|rubric]]. Copilot's severity was inside the human range and its use of the rating scale was orderly, but its agreement with humans was **criterion-dependent**: it preserved rank ordering and improved reliability on three analytic criteria while rarely assigning the same score category, and it was unreliable on the two interpretive criteria. A [[item-response-theory|Many-Facet Rasch]] model fitted well and located Copilot as a measurable rater facet, not a separate validation problem. The [[qualitative-research|qualitative]] follow-up found Copilot over-rewarding emotionally vivid moral narratives. The authors conclude that generative AI is best used as a **supplemental rater inside a [[human-ai-collaboration|hybrid human–AI system]]**, with human judgment reserved for interpretive scoring. The qualitative follow-up is what identifies the vivid-narrative bias.

## Key Findings

1. **Copilot differed from humans by criterion.** It scored above the human-pair average only on identifying an ethical situation and well below it on the four analytic criteria, most sharply on explaining, where humans scored far higher.
2. **Reliability moved in opposite directions.** Adding Copilot as a third rater lowered internal consistency on identification and on the final criterion but raised it on the three middle analytic criteria. Copilot reinforced rank ordering on the structured analytic criteria but not on identification and weighing.
3. **Exact agreement was low where alpha rose.** Copilot matched the human-pair average more often than humans matched each other on A and E, but far less often on B, C and D. A single reliability coefficient would hide this criterion-level pattern.
4. **The Rasch model treated Copilot as an ordinary rater.** The model fitted the data well and explained 64.3% of raw-score variance; Copilot's severity fell inside the range spanned by the human raters — more severe than average but no outlier.
5. **Bias was criterion-specific, with a vivid-narrative failure.** Copilot was lenient on Criterion A and E, severe on B and C, and close to expectation on D; on one extreme essay it rewarded an emotionally salient story where the model expected almost no explicit ethical reasoning.
6. **The scale itself worked.** Category probability curves showed a distinct peak for each of the five response categories with ordered thresholds, so Copilot differentiated adjacent levels of ethical reasoning consistently even where its criterion interpretation diverged.

## What an AI rater can and cannot do

The paper separates two questions that are often collapsed: whether an [[automated-essay-scoring|automated rater]] produces statistically usable scores, and whether it is interpreting the construct the way humans do. Copilot passed the first test well enough to be modeled alongside humans. It failed the second in patterned ways: it could rank essays on analytic criteria while missing the score category, and it treated emotional salience as evidence of ethical identification. That is a [[assessment-validity|construct-validity]] problem, not merely a reliability problem.

The practical implication is criterion-level deployment. Structured criteria such as referencing, explaining and analyzing the framework's concepts are plausible candidates for AI assistance; interpretive criteria that require weighing context and recognizing what an essay has not said remain human work. The study's qualitative review gives a concrete screening rule: require explicit rubric evidence before accepting an elevated score on situation identification. It also connects to [[human-in-the-loop-ai|human-in-the-loop AI]]: oversight should be allocated by criterion type, not applied as a uniform check after the fact.

## What this means for practice

- **Assessment professionals.** Use an LLM as a supplemental rater, not a replacement, and report agreement by criterion. Overall alpha or a single weighted kappa can conceal the pattern found here, where agreement on B–D was low despite improved reliability.
- **Assessment designers.** Reserve human judgment for interpretive criteria and use the model for consistency checks, discrepancy flags and structured justification drafts. Those justifications can become rater-training material.
- **Instructors and program leads.** Screen for narrative and emotional-salience bias before accepting an AI-elevated score. A vivid story is not the same as explicit [[rubrics|rubric]] evidence of ethical reasoning.
- **Researchers.** Treat an LLM as an estimable rater facet when the design supports it, but test more than one model, [[prompt-engineering|prompting strategy]] and [[rag|RAG]] condition before generalizing. This study used one approved [[edtech-platform|platform]] and could not control temperature.

## Limitations

- The sample was 100 essays from one low-stakes institutional assessment at a single [[higher-ed|university]]; generalization to other constructs, rubrics and stakes is untested.
- Only Copilot on GPT-4 was evaluated, because it was the institution's only approved tool; temperature and deployment settings were not controlled.
- Retrieval augmentation relied on Copilot's built-in handling of uploaded rater materials rather than a customized retrieval condition, which may have limited its incorporation of domain knowledge.
- The authors call for multiple LLMs, alternative prompting, systematized RAG and [[llm-training-and-fine-tuning|fine-tuning]] before broader claims about institutional AI scoring are supported.

## Citation

Liu, K., Hathcoat, J. D., Bao, Y., & Castleton, H. R. (2026). *[Evaluating Copilot as an Essay Rater: Interrater Agreement and Rasch Analysis of Ethical Reasoning Scores](https://www.rpajournal.com/rpa-archives/)*. Research & Practice in Assessment, 21(3).
