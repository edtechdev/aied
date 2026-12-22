---
title: "GenAI-supported portfolio assessment for complex thinking: a GPT-based innovation in business education"
created: "2026-12-21T18:58:26-05:00"
updated: "2026-12-21T18:58:26-05:00"
published: "2026-02-06"
type: article
authors: ["May Portuguez-Castro", "Isolda Margarita Castillo-Martínez"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1729156"
source_url: "https://doi.org/10.3389/feduc.2026.1729156"
evidence_context: educational
page_kind: [evaluation]
research_method: [design and evaluation study]
methods: [qualitative-research, quantitative-research]
discipline: [business education]
level: [graduate, higher ed]
audience: [instructors, researchers, assessment designers]
foundations: [ai-literacy]
pedagogy: [self-regulated-learning]
technology: [generative-ai, prompt-engineering]
assessment: [authentic-assessment, eportfolio, rubrics]
ethics: [privacy]
institutions: [governance]
sources: ["raw/papers/portuguez-castro-genai-supported-portfolio-assessment-complex-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [ai-literacy, authentic-assessment, eportfolio, generative-ai, governance, privacy, prompt-engineering, qualitative-research, quantitative-research, rubrics, self-regulated-learning]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Portuguez-Castro and Castillo-Martínez (2026) tested whether a GPT-based evaluative agent configured with the eComplex rubric can support [[authentic-assessment]] of complex thinking through digital [[eportfolio]] work in graduate [[business-education|business education]]. At a graduate business school in Peru they analyzed 120 student portfolios produced by 17 cohorts between July 2024 and July 2025. The design combined a [[qualitative-research]] documentary analysis of portfolio evidence with a [[quantitative-research]] correlational comparison of instructor and AI ratings in a 12-portfolio pilot, using [[rubrics]] criteria operationalized through [[prompt-engineering]] rather than automated grading. The agent's scores closely tracked instructors' rankings; exact agreement was strongest for critical and systemic thinking and weakest for scientific thinking, and the portfolio captured reflective and ethical reasoning more fully than hypothesis testing or data use. The authors frame [[generative-ai]] as a complementary evaluator that requires teacher calibration, [[ai-literacy]], designs that foster [[self-regulated-learning]], and attention to [[privacy]] and institutional [[governance]]. The small pilot subsample and single-institution setting make the alignment evidence exploratory.

## Key Findings
1. The assistant produced every required report component for each calibration portfolio, though some reports lacked full traceability.
2. Its ratings closely tracked instructor judgments overall and stayed within one score point in nearly all items.
3. Exact agreement was highest for critical and systemic thinking and lowest for scientific thinking.
4. Large discrepancies were rare and concentrated in items near rubric category boundaries.
5. The portfolio surfaced systemic and critical thinking well while underrepresenting scientific reasoning such as hypothesis formulation and data use.
6. Across the full portfolio set, innovative and systemic scores exceeded critical and scientific scores.
7. The authors propose the AI-PROMPT framework as a guide for transparent, teacher-supervised prompt design.

## How the evaluator was configured and compared

The corpus comprised 120 portfolios from 17 cohorts enrolled in three graduate business courses between July 2024 and July 2025. The authors drew a 10% sample of 12 portfolios, had two instructors score them blind to the AI output, then ran the GPT-eComplex Assistant once on the same set as an exploratory calibration before applying it to the full corpus. The assistant was built on ChatGPT around the eComplex rubric, a 27-item instrument covering systemic (6 items), scientific (7), critical (9) and innovative (5) thinking, each scored at basic, intermediate or advanced level. Its prompt combined persona, template and cite-sources patterns and required a scored item table, a dimension-level analysis, a synthesis and a global score, with no final grade. An explicit instruction to declare insufficient evidence protected against unsupported inferences. [[prompt-engineering]] thus functioned as the mechanism that made the rubric auditable rather than as a technical afterthought.

## Where agreement holds and where it breaks

In calibration, coverage and structure were complete in 100% of reports, while quality and style reached a high level in eight reports (67%); four reports (33%) offered general justifications or missing citations. Across 324 evaluated items the agent matched Instructor 1 in 188 cases (58.0%) and Instructor 2 in 175 cases (54.0%), and all three evaluators agreed on 119 items (36.7%). Agreement within a one-point margin exceeded 98%. By dimension, critical thinking showed the highest exact agreement at 65.7%, systemic thinking followed at 61.1%, scientific thinking fell to 48.8% against Instructor 1, and innovative thinking sat between. Inferentially, Kendall's W was 0.68, Fleiss' kappa was 0.28, single-rater ICC was 0.51, average-rater ICC was 0.76, and Spearman's rho was 0.55. The authors read this as substantial ranking concordance with only fair exact agreement: the agent is useful inside a multi-evaluator system, not as a stand-alone rater. Disagreements clustered at category boundaries, where the agent weighted explicit statements while instructors credited implicit reasoning. A revised prompt cut the widest discrepancies to 0% and raised one-point agreement to 100%.

## What the portfolios reveal about complex thinking

Across the 120 portfolios the mean score was 2.40, with innovative thinking at 2.66 and systemic thinking at 2.56 above critical thinking at 2.31 and scientific thinking at 2.06. Strong portfolios connected social, environmental and economic variables, drew on evidence and proposed creative solutions such as recycled construction materials and circular-economy models. Chemical and agricultural projects often lacked explicit hypotheses, methods, indicators or validated results. The authors conclude that the [[eportfolio]] is a credible vehicle for [[authentic-assessment]] of systemic and critical thinking but a weak one for scientific reasoning, and they recommend task designs that require hypothesis formulation, evidence validation and critical argumentation alongside reflection. They also propose the AI-PROMPT framework and design principles covering reflective, authentic, evidential, interactive, personalized and flexible portfolios.

## What this means for practice

- **Assessment designers.** Keep final grades with instructors, require evidence citations for every rubric judgment, and audit a sample of reports for traceability before scaling.
- **Instructors.** Calibrate prompts against the rubric and compare agent ratings with your own on a small set first; agreement is strongest on ranking and weaker on exact level.
- **Faculty developers.** Build [[ai-literacy]] around prompt design, rubric interpretation and critical reading of AI reports, because the assistant still needed calibration and sometimes omitted citations.
- **Institutions.** Set clear expectations for transparency, privacy and teacher oversight, and recognize that portfolio assessment in the region often depends on individual faculty initiative.
- **Researchers.** Replicate the concordance design with larger samples, other disciplines and learning products, and include teacher and student perceptions.

## Limitations

- The correlational comparison rests on 12 portfolios, so agreement statistics are exploratory and not generalizable.
- The setting is a single graduate business school in Peru with Spanish-language portfolios, which limits transfer to other contexts.
- The agent used predefined prompts and ran once on the full corpus, leaving prompt sensitivity and repeatability untested.
- The study did not examine teacher or student perceptions, fairness across student groups, or technological disparities in the region.
- The AI-PROMPT framework was not tested with other rubrics or against measures of learning improvement.

## Citation

Portuguez-Castro, M., & Castillo-Martínez, I. M. (2026). [GenAI-supported portfolio assessment for complex thinking: a GPT-based innovation in business education](https://doi.org/10.3389/feduc.2026.1729156). Frontiers in Education, 11, 1729156.
