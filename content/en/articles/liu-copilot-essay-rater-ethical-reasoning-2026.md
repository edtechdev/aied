---
title: "Evaluating Copilot as an Essay Rater: Interrater Agreement and Rasch Analysis of Ethical Reasoning Scores"
created: "2026-12-07T03:33:51-05:00"
updated: "2026-12-07T03:33:51-05:00"
type: article
authors: ["Liu, K.", "Hathcoat, J. D.", "Bao, Y.", "Castleton, H. R."]
published: "2026"
venue: "Research & Practice in Assessment, 21(3)"
foundations: [human-ai-collaboration, academic-integrity]
technology: [generative-ai, llm, human-in-the-loop-ai]
assessment: [automated-essay-scoring, rubrics, assessment-validity, item-response-theory, educational-measurement]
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
---

> **Synthesis:** Can a general-purpose [[generative-ai|generative AI]] LLM serve as a second rater for a complex performance assessment? This measurement study had Microsoft Copilot (GPT-4) and ten trained human raters score 100 undergraduate ethical-reasoning essays on a five-criterion, 0–4 rubric. Copilot's severity was inside the human range and its use of the rating scale was orderly, but its agreement with humans was **criterion-dependent**: it preserved rank ordering and improved reliability on three analytic criteria while rarely assigning the same score category, and it was unreliable on the two interpretive criteria. A Many-Facet Rasch model fitted well and located Copilot as a measurable rater facet, not a separate validation problem. The qualitative follow-up found Copilot over-rewarding emotionally vivid moral narratives. The authors conclude that generative AI is best used as a **supplemental rater inside a hybrid human–AI system**, with human judgment reserved for interpretive scoring.

## Key Findings

1. **Copilot differed from humans by criterion.** Its mean score was higher only on Criterion A, identifying an ethical situation: 2.96 (SD = 0.28) versus 2.56 (SD = 0.89) for averaged human pairs (N = 100). It scored lower on B–E: B 0.80 versus 1.85; C 0.53 versus 1.62; D 0.82 versus 1.58; E 1.17 versus 1.53.
2. **Reliability moved in opposite directions.** Adding Copilot as a third rater reduced coefficient alpha on A (0.64 to 0.56) and E (0.65 to 0.59), but increased it on B (0.85 to 0.90), C (0.83 to 0.87) and D (0.71 to 0.78). Copilot reinforced rank ordering on the structured analytic criteria but not on identification and weighing.
3. **Exact agreement was low where alpha rose.** Copilot matched the human-pair average more often than humans matched each other on A (0.50 versus 0.44) and E (0.54 versus 0.44), but far less often on B (0.15 versus 0.54), C (0.19 versus 0.52) and D (0.28 versus 0.51). A single reliability coefficient would hide this criterion-level pattern.
4. **The Rasch model treated Copilot as an ordinary rater.** The RS-MFRM fitted the data well, chi-square(1481) = 1510.13, p = .29, explaining 64.3% of raw-score variance. Human severity ranged from −1.41 to +1.04 logits; Copilot's severity was +0.73 logits, more severe than the average human but inside the observed range. Its MSinfit was 0.92 and its correlation with overall ability was .80.
5. **Bias was criterion-specific, with a vivid-narrative failure.** Copilot was relatively lenient on Criterion A and slightly lenient on E, more severe on B and C, and close to expectation on D. One extreme essay had Bias = +2.23 logits, t(4) = 3.32, p = .03: Copilot assigned 3 on A where the model expected 0.6 and 1 on E where 0.1 was expected. In discrepant essays it elevated Criterion A when a story was emotionally salient even though explicit ethical-reasoning engagement was thin.
6. **The scale itself worked.** Category probability curves showed a distinct peak for each 0–4 category with ordered thresholds (−2.31, −1.02, 0.62 and 2.70 logits), so Copilot differentiated adjacent levels of ethical reasoning consistently even where its criterion interpretation diverged.

## What an AI rater can and cannot do

The paper separates two questions that are often collapsed: whether an [[automated-essay-scoring|automated rater]] produces statistically usable scores, and whether it is interpreting the construct the way humans do. Copilot passed the first test well enough to be modeled alongside humans. It failed the second in patterned ways: it could rank essays on analytic criteria while missing the score category, and it treated emotional salience as evidence of ethical identification. That is a [[assessment-validity|construct-validity]] problem, not merely a reliability problem.

The practical implication is criterion-level deployment. Structured criteria such as referencing, explaining and analyzing the framework's concepts are plausible candidates for AI assistance; interpretive criteria that require weighing context and recognizing what an essay has not said remain human work. The study's qualitative review gives a concrete screening rule: require explicit rubric evidence before accepting an elevated score on situation identification. It also connects to [[human-in-the-loop-ai|human-in-the-loop AI]]: oversight should be allocated by criterion type, not applied as a uniform check after the fact.

## What this means for practice

- **Assessment professionals.** Use an LLM as a supplemental rater, not a replacement, and report agreement by criterion. Overall alpha or a single weighted kappa can conceal the pattern found here, where agreement on B–D was low despite improved reliability.
- **Assessment designers.** Reserve human judgment for interpretive criteria and use the model for consistency checks, discrepancy flags and structured justification drafts. Those justifications can become rater-training material.
- **Instructors and program leads.** Screen for narrative and emotional-salience bias before accepting an AI-elevated score. A vivid story is not the same as explicit [[rubrics|rubric]] evidence of ethical reasoning.
- **Researchers.** Treat an LLM as an estimable rater facet when the design supports it, but test more than one model, prompting strategy and RAG condition before generalizing. This study used one approved platform and could not control temperature.

## Limitations

- The sample was 100 essays from one low-stakes institutional assessment at a single university; generalization to other constructs, rubrics and stakes is untested.
- Only Copilot on GPT-4 was evaluated, because it was the institution's only approved tool; temperature and deployment settings were not controlled.
- Retrieval augmentation relied on Copilot's built-in handling of uploaded rater materials rather than a customized retrieval condition, which may have limited its incorporation of domain knowledge.
- The authors call for multiple LLMs, alternative prompting, systematized RAG and fine-tuning before broader claims about institutional AI scoring are supported.

## Citation

Liu, K., Hathcoat, J. D., Bao, Y., & Castleton, H. R. (2026). *[Evaluating Copilot as an Essay Rater: Interrater Agreement and Rasch Analysis of Ethical Reasoning Scores](https://www.rpajournal.com/rpa-archives/)*. Research & Practice in Assessment, 21(3).
