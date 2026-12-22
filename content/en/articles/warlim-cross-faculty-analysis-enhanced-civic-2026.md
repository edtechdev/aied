---
title: "Cross-faculty analysis of AI-enhanced civic character education on digital citizenship development"
created: "2026-12-21T20:20:09-05:00"
updated: "2026-12-21T20:20:09-05:00"
published: "2026-01-12"
type: article
authors: ["Warlim Warlim", "Ridwan Effendi", "Ratna Fitria", "Mujizat Maulana Ibrahim", "Diah Nur Hadiati"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2025.1690799"
source_url: "https://doi.org/10.3389/feduc.2025.1690799"
evidence_context: educational
page_kind: [evaluation]
research_method: [experiment]
methods: [mixed-methods-research]
discipline: [civic and political education]
level: [higher ed, undergraduate]
audience: [administrators, faculty developers, instructors, policymakers, researchers]
foundations: [ai-literacy]
pedagogy: [reflection]
technology: [adaptive-learning, educational-nlp, learning-analytics]
assessment: [self-report-measures]
ethics: [culturally-relevant-pedagogy]
institutions: [educational-policy-ai]
sources: ["raw/papers/warlim-cross-faculty-analysis-enhanced-civic-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [adaptive-learning, ai-literacy, assessment-validity, civic-and-political-education, critical-thinking, culturally-relevant-pedagogy, differential-effects-across-learner-groups, digital-divide, educational-nlp, educational-policy-ai, learning-analytics, mixed-methods-research, reflection, self-report-measures]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Warlim et al. (2026) test whether an AI platform built around Pancasila values can develop civic character and digital citizenship in Indonesian [[undergraduate-education|undergraduates]], and whether the pathway differs by faculty. The [[mixed-methods-research|mixed-methods]] experiment assigned 240 students from engineering education and language and literature education to AI-enhanced or traditional [[civic-and-political-education|civic education]] for a semester, combining [[adaptive-learning|adaptive]] content, rule-based [[educational-nlp|NLP feedback]], [[learning-analytics|analytics]] dashboards, [[reflection|reflective]] prompts, [[culturally-relevant-pedagogy|culturally responsive]] materials and a digital citizenship measure that includes [[ai-literacy|AI literacy]]. Compared with traditional instruction, the platform improved both outcomes, with digital citizenship the stronger gain and the main route from engagement to character. Engineering students responded most to structured feedback; language students gained more through digital citizenship and reflection. Both faculties accepted the platform readily, but the gain patterns did not converge. The authors read this as a case for differentiated, [[educational-policy-ai|policy-supported]] adoption. Because outcomes rest on [[self-report-measures|self-report]] scales and measurement invariance was only partial, the disciplinary contrast is suggestive rather than settled.

## Key Findings
1. AI-enhanced civic character education raised civic character competencies beyond traditional instruction.
2. Digital citizenship showed the largest improvement of the measured outcomes.
3. Digital citizenship was the main mediating pathway between AI engagement and character development.
4. Engineering education students responded more strongly to the structured AI feedback system.
5. Language and literature students gained more from reflective digital citizenship experiences.
6. The cross-faculty differences were significant but qualified by partial measurement invariance.

## How the trial was built
The study ran at an Indonesian state [[higher-ed|university]] in 2024, across the Faculty of Engineering Education and the Faculty of Language and Literature Education. Each faculty contributed 120 students from a mandatory citizenship education course; the 2 × 2 design crossed faculty with AI-enhanced or traditional instruction. The intervention ran for 18 sessions from February to June.

The platform sat on Moodle 4.0 with custom Python plugins and three components: collaborative filtering for content recommendations, rule-based natural language processing with an Indonesian-adapted NLTK library, and [[learning-analytics|learning analytics]] dashboards. Cultural responsiveness was built in through an Indonesian-language interface, locally framed case studies, feedback templates tied to Pancasila principles, and explainable AI features showing students why content was recommended.

Outcomes came from a 24-item Civic Character Scale covering social responsibility, personal integrity, empathy and caring, and [[critical-thinking|critical thinking]], plus an 18-item Digital Citizenship Competency Scale. Both were adapted into Indonesian and piloted, with internal consistency of 0.84 and 0.82. Surveys ran at baseline, mid-intervention and post-intervention, with interviews and focus groups alongside.

## What the trial found
Repeated-measures ANOVA showed a main effect for time, F(1.69, 402.4) = 43.21, p < 0.001, η²p = 0.157, and for intervention, F(1, 238) = 18.47, p < 0.001, η²p = 0.074. The time-by-intervention interaction was F(1.69, 402.4) = 12.83, p < 0.001, η²p = 0.052. Effect sizes favored the AI-enhanced group: d = 0.51 for civic character, d = 0.62 for critical thinking, d = 0.58 for social responsibility and d = 0.73 for digital citizenship.

Structural equation modeling placed digital citizenship between engagement and character. The path from AI engagement to digital citizenship was 0.45, from digital citizenship to character 0.62, and from engagement directly to character 0.31; the indirect effect was 0.28, or 47.4% of the total effect. Model fit was χ²(28) = 34.7, p = 0.18, CFI = 0.97, RMSEA = 0.034.

## Why the pathway differed
The mediation split is the central claim. Digital citizenship carried 34.4% of the total effect for engineering students and 62.5% for language students. Engineering students showed larger gains in civic character (d = 0.64 versus 0.39) and critical thinking (d = 0.71 versus 0.52); language students showed larger gains in empathy (d = 0.54 versus 0.29) and digital citizenship (d = 0.82 versus 0.67). The authors read this as [[differential-effects-across-learner-groups|differential effects across learner groups]] rooted in disciplinary epistemology: a technical culture rewards structured feedback, while a humanities culture works through reflective meaning-making.

The qualification is methodological. Measurement invariance was only partial: three of the 24 character items showed differential item functioning, and the digital citizenship scale reached configural and metric but not scalar invariance, so absolute cross-faculty means deserve caution even when within-group effect sizes stand. The authors themselves flag [[assessment-validity|assessment validity]] and treat the faculty contrast as a hypothesis. Platform logs add behavioral texture: engineering students used more features (76.8% versus 69.6%), while language students wrote more forum posts (4.7 versus 2.9) and spent longer per session (25.1 versus 21.7 minutes).

The discussion turns critical. A platform students accept readily may cultivate compliance with algorithmic authority rather than independent moral reasoning, which the authors call the implementation paradox. They also warn that rule-based NLP and collaborative filtering embed cultural assumptions, that [[digital-divide|digital access]] and technical background may widen advantages, and that one semester says little about durable character.

## What this means for practice
- **Instructors.** Pair structured feedback with reflective digital citizenship tasks, and vary the balance by discipline rather than adopting one template.
- **Faculty developers.** Train technical and humanities faculty differently: modules and goal feedback for the former, collaborative reflection for the latter.
- **Educational technology developers.** Build dual-track features, keep explanations visible, and audit content for cultural assumptions.
- **Administrators.** Pilot in a few faculties first, budget for staff training, and evaluate with measures that go beyond self-report.
- **Policymakers.** Set quality standards for cultural responsiveness and require independent validation before scale-up.

## Limitations
- All outcomes are self-reported, with no behavioral observation or peer assessment, so social desirability may inflate gains.
- Cross-faculty comparisons rest on partial measurement invariance, and the digital citizenship scale did not reach scalar invariance.
- The study covers one Indonesian university and one semester, with no long-term follow-up on whether gains persist.
- Expert agreement on cultural relevance reached 85%, below the 90% target the authors set.
- Attrition was 6.7% (n = 16), handled through multiple imputation, but the sample remains small for faculty-specific mediation.

## Citation

Warlim, W., Effendi, R., Fitria, R., Ibrahim, M. M., & Hadiati, D. N. (2026). [Cross-faculty analysis of AI-enhanced civic character education on digital citizenship development](https://doi.org/10.3389/feduc.2025.1690799). Frontiers in Education, 10, 1690799.
