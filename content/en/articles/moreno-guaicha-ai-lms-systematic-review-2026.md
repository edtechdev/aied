---
title: "Artificial Intelligence in LMS Integration: A Systematic Review of Its Impact on Learning Personalization, Academic Performance, and Motivation"
created: "2026-12-04T14:22:00-05:00"
updated: "2026-12-16T03:20:22-05:00"
type: article
sources: ['raw/papers/moreno-guaicha-ai-lms-systematic-review-2026.md']
source_url: "https://doi.org/10.19173/irrodl.v27i4.9406"
doi: "10.19173/irrodl.v27i4.9406"
published: "2026"
confidence: medium
evidence_context: educational
audience: [instructors, instructional designers, administrators, educational technology developers, researchers]
level: [k 12, higher ed]
page_kind: [synthesis]
research_method: [literature review, bibliometric]
technology: [edtech-platform, personalized-learning, adaptive-learning, learning-analytics, generative-ai, llm, intelligent-tutoring]
pedagogy: [motivation, student-engagement, online-teaching-and-learning]
assessment: [feedback, automated-assessment, self-report-measures]
methods: [meta-analysis-systematic-review]
institutions: [institutional-ai-infrastructure]
ethics: [privacy]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-04"
    agent: Hermes-Agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-16"
    agent: hermes-agent
---

> **Synthesis:** Moreno-Guaicha and colleagues screened 670 records down to 43 empirical studies of AI inside [[edtech-platform|learning management systems]] and catalogued what those systems actually do: predict who is at risk, personalize content and sequence, grade and give [[feedback]], and converse. The distribution is the finding worth keeping — Moodle hosted 44.4% of the implementations, because its APIs and LTI support let an external model read and write course data, while Canvas and Blackboard entered mostly through enterprise analytics APIs. Reported effects on grades and satisfaction are large, but they are 43 separate results with no pooled estimate, and the review's own [[governance|governance framework]] is a proposal rather than a tested design.

## Key Findings

1. **The integration surface decides what the field looks like.** Moodle carried 44.4% of the reviewed implementations, Canvas and Blackboard appeared through enterprise analytics APIs, and immersive or proprietary platforms served niche populations.
2. **Personalization inside an LMS reduces to three operations.** [[adaptive-learning|Adaptive learning paths]], [[generative-ai|AI-generated]] instructional content, and immediate performance-based feedback account for nearly every [[personalized-learning|personalization]] strategy the 43 studies report.
3. **Adaptation in practice runs on learner style.** Several Moodle implementations infer VARK preferences — one reports 95% to 97.56% style-detection accuracy — and adjust routes and materials from the inferred style rather than from demonstrated mastery.
4. **Performance gains are reported everywhere and pooled nowhere.** An 8.9% post-test gain for style-matched routes, a 169% efficiency gain, GPA moves of 0.4-0.5 standard deviations, and passing probability at 80% are each one study's result, not an effect estimate.
5. **[[motivation|Motivation]] evidence is mostly satisfaction evidence.** The most consistently reported outcome was satisfaction, frequently above 85%; interview reports of increased motivation and positive attitude carry the rest.
6. **Enjoyment does not protect accuracy.** A ChatGPT-3.5 conversational tutor in a VR course raised user experience while lowering task accuracy in the same study.
7. **The framework asks institutions for infrastructure before models.** It sequences teacher readiness, interoperable infrastructure (LTI/xAPI, auditable logs), deployment, then continuous evaluation of learning, [[equity-in-ai-education|equity]], workload and [[privacy]].

## How the sample was built

Searches ran in Scopus, Dimensions and Web of Science over 2020–2025, restricted to open access and to English and Spanish, and were split into three thematic subsets — personalization, performance, motivation — yielding 670 records. Screening in the CADIMA platform removed 206 duplicates, a pilot calibration required Cohen's kappa at or above 0.70 between reviewers, title and abstract review left 121 records, and 21 further duplicates were merged out.

Full-text extraction covered 100 records with a conversation protocol in ChatGPT's o3 reasoning model, prompted across seven categories from population to motivation effects, with two reviewers validating each report by consensus; screening remained human. Fifty-seven articles were then excluded as reviews, as lacking an empirical population, or as off-domain, leaving 43. That extraction design is the review's most contestable methodological choice — the model read and summarized the evidence, and the consensus check audited the summaries rather than re-extracting from the papers.

## What the four functions look like inside real platforms

The review sorts implementations into [[learning-analytics|predictive analytics]], content personalization, [[automated-assessment|automated assessment]], and [[conversational-ai|conversational AI]], and each has a platform signature. Moodle implementations carry the widest range: the [[open-source|open-source]] LAMB suite for source-attributed chatbots, a deep Q-network [[reinforcement-learning|reinforcement-learning]] deployment for VARK adaptation, and an ELAI plugin that replaced static narration with multilingual [[ai-avatars-and-synthetic-instructors|AI avatars]] in Moodle 4.3. Blackboard appears as early-warning dashboards built on ANN models and as Bayesian risk scoring piped into PowerBI; Canvas appears through LTI connections to GPT-4 for generated pathways and 24/7 tutoring. Immersive platforms such as Unity-based VR serve [[special-education|learners with disabilities]] in the reviewed studies.

The accuracy figures attached to these functions are prediction figures, not learning figures: random forest at 0.91 accuracy for recommending interventions, a CNN identifying at-risk students at an F-measure of 0.92, and BERT [[affective-computing|sentiment analysis]] at 93.4% for detecting learning difficulty. Those numbers say a model can sort students reliably; they say nothing about whether the intervention that follows helps.

## Reading the outcome numbers

The performance section aggregates the largest effects in the sample: post-test gains for style-matched routes, more than 80% of a computer-engineering cohort scoring above 80 with GPT-4 generated materials, 70% of grade variance explained by Blackboard models, and a 0.4-0.5 standard deviation GPA move at institutions using [[learning-analytics|predictive analytics]]. Knowledge retention rises 30% in one study, learning efficiency 25% in another, and time-to-competency falls 18% in a third.

The counterexample is in the same section: a ChatGPT-3.5 conversational tutor in a VR setting improved user experience while lowering task accuracy (p = 0.032), which the authors read as evidence that the application and the pedagogy around it mediate the effect.

None of it is pooled. The review computes no effect size, reports no heterogeneity statistic, and does not weight studies by design or sample, so a 24-participant Turkish private school and a 3,225-student public university contribute side by side. Some percentages are also undefined in the source: a "169% efficiency gain" appears with no measure behind it. Read the direction — most implementations report improvement — and treat the magnitudes as unreplicated.

## The framework's four-stage path

The authors' own contribution, AIPLF-LMS, layers data fed to predictive models, adaptive algorithms and generative services, which in turn drive sequencing, performance-based feedback and material generation under teacher oversight. What makes it more than a diagram is the maturity path: [[teacher-ai-competency|teacher readiness]] in reading analytics and using generative tools responsibly; interoperable infrastructure with LTI/xAPI, auditable logs and explainable panels; deployment of strategies with both technical and [[pedagogy|pedagogical]] input; and continuous evaluation of learning, equity, workload and privacy.

For an institution, that order inverts the usual procurement sequence. The interoperability layer comes before the personalization strategy, which is the same claim the platform research makes from the other direction: what the LMS can expose decides what any model above it can adapt to.

## What this means for practice

- **Instructors.** Ask which of the four functions a tool performs before adopting it, and whether it adapts on a style label or on work the student has actually done; only one of those tracks learning.
- **Instructional designers.** Spec the feedback loop's latency and destination — inside the gradebook, after the attempt, or in a dashboard nobody opens — because that placement decides whether feedback reaches the student who needs it.
- **Educational technology developers.** Check the LTI and API surface before promising a personalization feature; the reviewed failures cluster where the platform could not return question content or accept a runtime answer.
- **Administrators.** Fund teacher readiness and auditable logs before buying models, and require an equity and workload evaluation in the deployment plan rather than after it.
- **Researchers.** Report an effect size and a design-quality weight when synthesizing this literature; the field's current practice is a count of positive findings.

## Limitations

- The review pools nothing: no effect size, no heterogeneity statistic, no risk-of-bias weighting across the 43 studies.
- Evidence was extracted by ChatGPT o3 from 100 full texts, with two reviewers validating outputs by consensus rather than double-extracting independently.
- Several reported magnitudes are undefined in the source, including a 169% efficiency gain, and none was re-checked against the primary study here.
- The 43 studies are heterogeneous in population, platform and outcome measure, so the per-function summaries mix [[primary-education|primary school]], [[higher-ed|university]] and corporate contexts.
- AIPLF-LMS is a synthesis proposal; no institution in the sample implemented it, and the maturity path has no outcome data.
- The search was limited to open access and to English and Spanish, so paywalled and non-English implementations are absent.

## Citation

Moreno-Guaicha, J., Escobar-Córdova, S., Salazar-Luna, P., Rendón-Enríquez, I., Miño Armijos, P., Vimos, T., & Quizhpi, E. (2026). [Artificial Intelligence in LMS Integration: A Systematic Review of Its Impact on Learning Personalization, Academic Performance, and Motivation](https://doi.org/10.19173/irrodl.v27i4.9406). *International Review of Research in Open and Distributed Learning, 27*(4), 308–333.
