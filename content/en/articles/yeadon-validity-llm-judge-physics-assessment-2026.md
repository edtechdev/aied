---
title: "Validity of LLM-as-a-judge is strongly task-dependent across physics assessment formats"
created: "2026-12-30T05:10:00-05:00"
updated: "2026-12-30T09:46:00-05:00"
published: "2026-12-29"
type: article
authors: ["Will Yeadon", "Tom Hardy", "Paul Mackay", "Elise Agra"]
venue: "Physical Review Physics Education Research, 22, 020171"
doi: "10.1103/b5dd-p8v3"
source_url: "https://doi.org/10.1103/b5dd-p8v3"
sources: ["raw/papers/yeadon-validity-llm-judge-physics-assessment-2026.md"]
evidence_context: educational
page_kind: [evaluation]
research_method: [experiment]
methods: [quantitative-research]
discipline: [physics education]
level: [secondary, higher ed]
audience: [instructors, assessment designers, researchers]
foundations: []
pedagogy: []
technology: [llm]
assessment: [automated-assessment, assessment-validity, feedback]
institutions: []
ethics: []
confidence: high
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-30"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Yeadon et al. (2026) evaluate [[llm|large language model]] marking as an [[automated-assessment|automated assessment]] tool across university examination questions, secondary and university structured questions, short essays, and scientific plots. Six contemporary models and committee aggregations were compared with human markers under blind, solution-provided, false-solution, and anchored conditions. Structured questions and code-based plots showed strong rank-order agreement with humans, while essay marking behaved differently: blind AI marking was harsher, more variable, and did not improve with marking guidance. Anchored exemplars brought the AI mean close to the human mean but left rank-order agreement near zero. The results support [[assessment-validity|assessment validity]] arguments that task format, reference information, and the reliability of the human benchmark constrain what automated marking can claim; they also caution against using LLM [[feedback|feedback]] as a substitute for judgment in essay assessment.

## Key Findings

1. **Validity depended on the assessment format.** Structured questions and scientific plots produced strong rank-order agreement; essays did not, for any model tested.
2. **Official solutions helped structured marking.** Blind university exam marking reached Spearman correlations above 0.6; providing reference solutions reduced error and strengthened rank agreement.
3. **False solutions exposed anchoring.** When given an incorrect reference answer, models shifted absolute marks toward it even though rank ordering survived.
4. **Essays were the weak point.** Across 275 essays from 55 scripts, blind AI marking was harsher and more variable than humans, and marking guidance did not improve rank-order agreement.
5. **Anchored exemplars compressed variance but not rank.** Exemplars moved the AI mean near the human mean and tightened the spread below human variation, yet rank correlation stayed close to zero.
6. **The human benchmark limits the claim.** Human marker reliability was itself modest, so high AI-human agreement cannot be interpreted as proof of valid marking.

## Four formats, four marking conditions

The study of [[automated-assessment|automated marking]] compared GPT-5.2, Grok 4.1, Claude Opus 4.5, DeepSeek-V3.2, and Gemini 3 Pro, together with committee aggregations, against human markers. The datasets covered [[higher-ed|university]] physics examination questions (n = 771), secondary and university structured curriculum questions (n = 1,151), short essays (55 scripts of five essays each, 275 essays total), and individual scientific plot elements (n = 1,400). Data were collected from real student responses and assessed under blind, solution-provided, false-solution, and anchored conditions.

The authors distinguish absolute accuracy from rank-order agreement. A marker can reproduce the human mean and distribution while ordering scripts incorrectly, which matters when marks decide progression or [[feedback|feedback]]. They also report qualitative disagreement analysis and use Fisher transformations for Spearman confidence intervals.

## Structured questions and plots

For university examination questions, models achieved robust rank-order agreement with human markers when blind. Supplying the official solution generally reduced absolute error and strengthened agreement. A false solution pulled the marks toward the false reference, demonstrating that models defer to the reference supplied to them. Despite this anchoring, rank ordering was often preserved, so absolute accuracy and ordering must be reported separately.

For the 1,400 plot elements, models reached Spearman correlations above 0.83 with near-linear calibration. The authors note that this is a relatively constrained visual task with code-based features, which may explain the stronger performance. Across structured tasks, newer and older models behaved similarly enough that the task format was the dominant source of variation.

## Essays

Essays behaved fundamentally differently. Blind AI marking was harsher and more variable than human marking. Adding marking guidance did not improve rank-order agreement, and anchored exemplars shifted the AI mean close to the human mean while compressing variance below the human standard deviation. Rank-order correlation nevertheless remained near zero. The authors conclude that distribution matching is not [[assessment-validity|validity]]: a model can produce plausible-looking marks without identifying which essay is better.

The paper also reports that human marker agreement in the essay set was limited. This does not excuse AI error, but it bounds the claims that can be made about agreement: when the benchmark is noisy, high correlations are difficult to interpret and low correlations are not solely an AI failure. The authors argue for reporting human reliability alongside any AI-human comparison.

## What this means for practice

- **Instructors.** Use LLM marking for structured items or plots only after local validation against human marks; do not treat essay marks as equivalent to human judgment.
- **Assessment designers.** Report rank-order agreement and absolute error separately; a model that matches the mean can still order students wrongly.
- **Departments.** Provide official solutions to structured marking tasks, but test false-solution robustness because models may anchor to incorrect references.
- **Researchers.** Include human-marker reliability and test task-specific validation rather than generalizing from one physics format to another.

## Limitations

- The study is confined to physics assessment and to the datasets assembled at one institution; transfer to other disciplines needs validation.
- Human marker reliability is a binding limitation: AI-human agreement cannot exceed the quality of the benchmark.
- The tested models are contemporary snapshots and will change; the task-format conclusion is more durable than the model ranking.
- Essay analysis uses a small number of scripts (55) and a specific short-essay format; longer or disciplinary essays may behave differently.

## Citation

Yeadon, W., Hardy, T., Mackay, P., & Agra, E. (2026). [*Validity of LLM-as-a-judge is strongly task-dependent across physics assessment formats*](https://doi.org/10.1103/b5dd-p8v3). *Physical Review Physics Education Research, 22*, 020171. https://doi.org/10.1103/b5dd-p8v3
