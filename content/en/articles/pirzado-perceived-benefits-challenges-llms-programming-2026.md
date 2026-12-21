---
title: "Perceived benefits and challenges of LLMs in programming education: a student-centered analysis"
created: "2026-12-20T19:04:44-05:00"
updated: "2026-12-20T19:04:44-05:00"
published: "2026-06-03"
type: article
authors: ["Farman Ali Pirzado", "Awais Ahmed", "Mohd Anas Wajid", "Hugo Terashima-Marin"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1814773"
source_url: "https://doi.org/10.3389/feduc.2026.1814773"
evidence_context: educational
page_kind: [evaluation]
research_method: [survey]
methods: [quantitative-research]
discipline: [cs education]
level: [undergraduate]
audience: [instructors, researchers]
foundations: [ai-literacy]
pedagogy: [student-engagement]
technology: [generative-ai, llm]
ethics: [privacy, trust]
institutions: [governance]
sources: ["raw/papers/pirzado-perceived-benefits-challenges-llms-programming-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [ai-literacy, cognitive-offloading, cs-education, generative-ai, governance, llm, privacy, quantitative-research, scaffolding, self-efficacy, student-engagement, trust, trust-calibration, undergraduate-education]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Pirzado et al. (2026) surveyed 300 [[undergraduate-education|undergraduate]] computing students at two Mexican universities to map how students perceive [[llm|large language models]] and [[generative-ai|generative AI]] as programming assistants. A [[quantitative-research|quantitative survey]] measured six factors: perceived support, skepticism, doubt and dependency, [[student-engagement|engagement]], social expectations, and [[trust|trust]], alongside concerns about [[privacy]] and the need for institutional [[governance]]. The authors compared responses by gender, institution type, semester, and programming experience, and they frame the implications for [[ai-literacy|AI literacy]] and guided use. Students were moderately positive overall, valuing LLMs for explanations, debugging, and engagement while retaining skepticism about accuracy, security, and dependence. Programming experience mattered more than demographics: students with one to two years of study reported the strongest support, engagement, and trust, while novices and more advanced students were more reserved. The design is cross-sectional and self-reported, so the patterns describe perceptions rather than measured learning gains.

## Key Findings
1. Students view LLMs as moderately supportive tools for programming goals, debugging, and meeting course requirements.
2. Students retain moderate skepticism about the reliability and accuracy of LLM outputs, especially on complex tasks.
3. Students report moderate concern about data security, code confidentiality, errors, and over-reliance on LLMs.
4. LLM use is associated with modest gains in programming engagement, interest, and motivation.
5. Peer encouragement is more visible than instructor expectations, pointing to weak institutional guidance.
6. Programming experience, rather than gender, institution type, or semester, shapes perceptions most strongly.
7. Students with one to two years of experience report the most favorable views, producing a U-shaped pattern.

## A cautious middle ground on support, trust, and dependency
Across the six factors, 24 items, and a five-point Likert scale, responses clustered near the midpoint. Perceived support item means ranged from 3.28 to 3.54, skepticism from 3.12 to 3.25, and doubt and dependency from 3.04 to 3.32. Engagement and perceived support had the highest factor distributions (m = 3.35, SD = 0.92 and m = 3.38, SD = 0.87), while trust sat at m = 3.25, SD = 0.81. Students trusted LLMs for debugging and optimization (TLP2 = 3.30, TLP3 = 3.31) more than they trusted them to avoid misleading code (TLP4 = 3.11). This conditional pattern is close to [[trust-calibration|trust calibration]]: students value assistance but check it. The gap between peer encouragement (SELU1 = 3.40) and instructor expectation (SELU2 = 2.99) suggests that LLM use is sustained by peer norms more than course design. Concerns about security, confidentiality, and weakened independent debugging point to [[cognitive-offloading|cognitive offloading]] as a real anxiety rather than an abstract risk.

## Programming experience shapes perceptions more than demographics
Independent-samples t-tests found no statistically significant differences by gender or institution type for any factor. One-way ANOVA showed that semester group produced no significant item-level differences, while programming experience was significant on 17 of 24 items (70.8%) with an average effect size of 0.039. At the factor level, experience predicted perceived support (p = 0.0105), skepticism (p = 0.0060), engagement (p = 0.0013), trust (p = 0.0021), and social expectations (p = 0.0006); dependency did not differ (p = 0.4791). All effect sizes were small, from 0.037 to 0.056. Students with one to two years of programming reported the highest means for perceived support (M = 3.53), skepticism (M = 3.35), engagement (M = 3.55), trust (M = 3.39), and social expectations (M = 3.42), while novices and the three-to-four-year group scored lower and similarly. The authors call this a U-shaped pattern and read it through [[cs-education|computer science education]]: intermediate learners may have enough [[self-efficacy]] to use LLMs productively while still noticing their limits, whereas novices lack foundations and advanced students rely less on them.

## What the study adds and how far it reaches
The instrument performed well: Cronbach's alpha values ranged from 0.780 to 0.900 and factor loadings exceeded 0.53, and the sample split evenly between 150 private and 150 public students. The contribution is a student-centered account of moderate adoption that separates support, skepticism, dependency, and trust instead of treating acceptance as one attitude. The account also identifies an institutional gap: students report peer encouragement but weak instructor expectation, implying that [[scaffolding]] and guidance should be explicit. The evidence stops at perception. Responses are self-reported and cross-sectional, and no coding accuracy, task time, or longitudinal learning outcome was measured, so the engagement and trust advantages of the one-to-two-year group cannot be read as demonstrated learning gains.

## What this means for practice
- **Instructors.** Design assignments that require students to evaluate, test, and refine LLM-generated code, and compare AI output with their own solutions before using it.
- **Curriculum designers.** Sequence LLM integration by programming experience, with guided practice for novices, critical evaluation tasks for intermediate learners, and more autonomous problem-solving for advanced students.
- **Institutions.** Publish explicit expectations for LLM use in coursework and address the gap between peer encouragement and instructor guidance, especially around data privacy and confidentiality.
- **Educational technology developers.** Surface uncertainty in tool output and prompt verification steps so that support does not become uncritical dependence.
- **Researchers.** Pair perception surveys with objective measures of coding accuracy, task time, and longitudinal learning to test whether the observed patterns translate into skill outcomes.

## Limitations
- The sample is limited to undergraduate students from two institutions in Mexico and was recruited by convenience sampling, which restricts generalizability.
- Reliance on self-reported, cross-sectional data introduces social desirability bias and inaccuracies in students' assessments of their own abilities and interactions.
- The study reports no objective performance measures such as coding accuracy, task completion time, or longitudinal tracking of learning outcomes.
- Only students' perspectives were examined, and the study did not compare specific LLM models or incorporate instructors' views.
- The analysis covers a limited set of demographic factors, and the authors call for more work on data privacy, security, and AI biases.

## Citation

Pirzado, F. A., Ahmed, A., Anas Wajid, M., & Terashima-Marin, H. (2026). [Perceived benefits and challenges of LLMs in programming education: a student-centered analysis](https://doi.org/10.3389/feduc.2026.1814773). Frontiers in Education, 11, 1814773.
