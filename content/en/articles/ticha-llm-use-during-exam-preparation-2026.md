---
title: "LLM use during exam preparation and student performance in university mathematics: a quantitative observational study"
created: "2026-12-20T17:45:45-05:00"
updated: "2026-12-20T17:45:45-05:00"
published: "2026-07-07"
type: article
authors: ["Michaela Tichá", "Jiří Přibyl"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1875391"
source_url: "https://doi.org/10.3389/feduc.2026.1875391"
evidence_context: educational
page_kind: [evaluation]
research_method: [longitudinal study]
methods: [quantitative-research, longitudinal-research]
discipline: [math education]
level: [higher ed, undergraduate]
audience: [instructors, researchers, assessment designers]
pedagogy: [self-regulated-learning, metacognition]
technology: [generative-ai]
assessment: [self-report-measures, academic-integrity]
sources: ["raw/papers/ticha-llm-use-during-exam-preparation-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [academic-integrity, assessment, generative-ai, higher-ed, learning-gains, longitudinal-research, math-education, metacognition, quantitative-research, scaffolding, self-regulated-learning, self-report-measures]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Tichá and Přibyl (2026) ask whether students who use large language models while preparing for [[higher-ed|university]] mathematics tests score higher, and whether that pattern holds across two separate assessments. The study is a [[quantitative-research|quantitative observational study]] with a [[longitudinal-research|repeated-measurement]] design: students in a proof-oriented discrete mathematics and mathematical logic course reported after each of two midterm tests whether they had prepared with [[generative-ai]], and a linear mixed-effects model estimated the association while accounting for students who sat only one test. Students reporting LLM use scored roughly 11 points higher, and the association was essentially identical in both midterms. The authors read this through [[self-regulated-learning]] and [[metacognition]]: voluntary adoption may support study, or may simply mark students who already regulate their learning well. Because use was a single [[self-report-measures|self-report]] item with no controls for prior achievement, and because [[academic-integrity]] concerns frame the motivation rather than the outcome, the design supports description rather than causal claims.

## Key Findings
1. Reported LLM use during preparation was associated with higher scores on both midterm tests.
2. The association was consistent across two tests that covered different course content.
3. Students who sat the second test had scored far higher on the first test than students who did not.
4. LLM users were more likely than non-users to attempt the second test, but that gap was largely explained by their better first-test scores.
5. First-test performance was the dominant predictor of continued participation in the course.
6. The observational design cannot separate a scaffolding benefit from a selection effect in which stronger self-regulating learners adopt LLMs.

## What the statistical model shows

Descriptively, students reporting LLM use averaged 35.59 points on the first test against 23.70 for non-users, and 34.91 against 27.19 on the second. In the linear mixed-effects model, reported use corresponded to a gain of 11.47 points (95% CI [3.82, 19.12], p = .003) on a test scaled to 100 points. The test indicator was small and imprecise, and the interaction between use and test was near zero (0.66, 95% CI [-11.62, 10.31], p = .907), so the implied effect in the second test (10.81, 95% CI [0.56, 21.07]) tracked the first. Between-student variation was large (random-intercept variance 400.26). The authors add that the overall mean fell below the 50-point passing threshold in both groups, so an 11-point [[learning-gains|gain]] is practically meaningful though most students did not reach it. Residuals showed a floor effect (Shapiro-Wilk 0.97).

## Prior performance, attrition and continuation

The study is as much about who stayed as who used an LLM. Of 351 students enrolled at the start of the semester, 197 sat the first midterm and the remaining 154 had likely withdrawn. Of the analytical sample, 112 (57.1%) also sat the second test approximately two months later and 85 (43.1%) did not. Continuers had scored higher on the first test than those who stopped, with a large standardized difference (d = 0.97). Among continuers, 72.3% had reported LLM use before the first test, against 50.6% of those who did not continue. Once first-test score entered a logistic regression, that link weakened: each additional point carried odds of 1.04 (95% CI [1.02, 1.06]) of continuing, while LLM use carried odds of 1.92 (95% CI [0.99, 3.70], p = .052). The authors read this as selection into [[assessment]] rather than a retention benefit: stronger students both adopted LLMs and stayed enrolled, and the odds ratio is fragile. Remedial examination data were not collected, so persistence in [[math-education|university mathematics]] beyond the two midterms is invisible here.

## Two readings of the same association

The discussion sets a [[scaffolding]] account against a selection account. On the first, an LLM serves as an on-demand tutor that explains definitions, walks through proof strategies and checks informal reasoning, which should matter in a proof-based course where students must understand why an answer is right. On the second, voluntary adoption marks [[self-regulated-learning|self-regulated learners]] who plan, monitor and seek help, a disposition that raises scores with or without a chatbot. Stability across content areas leans toward the second reading, since a topic-specific shortcut would plausibly vary with the material. The authors tie this to prior experimental work in which ChatGPT-generated hints matched human tutor hints while 32% initially failed quality checks. Their conclusion is modest: blanket restrictions are hard to justify on this evidence, and unrestricted use is hard to justify either, so assessment design that still demands independent reasoning remains the lever.

## What this means for practice

- **Instructors.** Treat voluntary LLM use as one signal of how a student studies, and keep asking for the reasoning behind an answer, since the data cannot show whether the tool drove the score.
- **Assessment designers.** Keep proof-construction and conceptual justification tasks on the paper, because that is where independent reasoning is visible.
- **Researchers.** Collect test scores alongside a richer measure of LLM engagement than a yes/no item, and model who continues rather than dropping non-participants silently.
- **Administrators.** Resist both a blanket ban and an unqualified endorsement; the evidence fits a selection effect as well as a learning benefit.
- **Learners.** Use LLMs to request explanations and checks on your own reasoning, and keep track of which parts you still cannot reconstruct alone.

## Limitations

- The design is observational, so the association fits a learning benefit, pre-existing differences between users and non-users, or both.
- LLM use was one binary self-report item asked after each test, with no information on frequency, duration or type of use, and subject to recall and social desirability bias.
- The model included no controls for prior mathematical achievement, study time, attendance or demographic characteristics.
- Participation in the second test was selective, and the mixed-effects model handles this only under a missing-at-random assumption the data cannot verify.
- The study covers one course at one institution, so generalization to other disciplines, contexts or populations is unknown.
- A floor effect produced non-normal residuals, and remedial examination data were excluded, so point estimates deserve caution.

## Citation

Tichá, M., & Přibyl, J. (2026). [LLM use during exam preparation and student performance in university mathematics: a quantitative observational study](https://doi.org/10.3389/feduc.2026.1875391). Frontiers in Education, 11, 1875391.
