---
title: "External support and university faculty’s AI-TPACK: a serial mediation model of perceived ease of use, perceived usefulness, and behavioral intention"
created: "2026-11-27T01:33:12-05:00"
updated: "2026-12-15T17:21:00-05:00"
type: article
published: "2026-09-03"
doi: "10.3389/feduc.2026.1923624"
sources: ['raw/papers/wang-faculty-aitpack-support-2026.md']
confidence: low
evidence_context: educational
page_kind: [evaluation]
research_method: [survey]
discipline: []
level: [higher ed]
audience: [instructors, researchers]
pedagogy: []
technology: []
assessment: []
methods: []
institutions: []
ethics: []
foundations: []
contributors: [editor]
ai_assist:
  - model: tencent/hy4-flash:free
    role: drafting
    date: "2026-11-27"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Wang, Xiao, and Zhang surveyed 593 [[higher-ed|university]] faculty members at 11 universities in one Chinese province to ask how external support relates to self-reported [[tpack|AI-TPACK]]. Drawing on the [[technology-acceptance-model|technology acceptance model]], they specified an ordering from support through perceived ease of use, perceived usefulness and behavioral intention to perceived AI-integrative knowledge. The five constructs were psychometrically distinguishable, and support was positively associated with AI-TPACK. Most of the indirect association ran through ease of use and usefulness, including several short and serial routes. The unique pathway through intention alone was not supported. Because everything was measured at one time, the results describe associations within a fitted model, not a demonstrated developmental or causal sequence; the outcome is self-reported competence rather than observed teaching.

## Key Findings

1. **Institutional support was linked to faculty AI-TPACK.** External support retained a positive association with self-reported AI-integrative knowledge after the other constructs were in the model.
2. **The five constructs were distinguishable.** Reliability and factor analyses separated support, ease of use, usefulness, intention and AI-TPACK into five factors with clean loadings.
3. **Ease of use was the largest single channel.** Among the specific indirect routes, the pathway through perceived ease of use had the largest point estimate.
4. **Usefulness carried part of the association.** The route through perceived usefulness was also supported, consistent with the idea that visible instructional value matters.
5. **Intention alone was not a sufficient bridge.** The unique route through behavioral intention was not distinguishable from zero, even though intention itself was related to AI-TPACK.
6. **The full ordered chain was supported but small.** The pathway through ease of use, usefulness and intention had a bootstrap interval excluding zero, with a small estimate.
7. **Direction of influence cannot be settled here.** All variables were measured together, and faculty with stronger [[prior-knowledge|prior knowledge]] may find the same tools easier to use.

## What the study measured

The cross-sectional questionnaire was administered online in August 2025. Faculty came from 11 universities in Hubei Province, China, across comprehensive, science and engineering, normal, political science and law, and agriculture and forestry institutions. Participants were nominated through a digital literacy enhancement program and an [[ai-education|AI education]] case initiative. After two predefined data-quality rules removed a small number of responses — implausibly fast completion and invariant responding — 593 valid [[self-report-measures|questionnaires]] remained, a high valid-response rate. The sample was roughly balanced by gender, with a majority holding a [[graduate-education|doctoral]] degree and most working in [[social-sciences-education|social sciences]]. The authors note that program-based recruitment may have attracted faculty with greater prior interest in AI or access to support.

The instrument used a five-point Likert format: six items measured external support, three perceived usefulness, three perceived ease of use, three behavioral intention to use AI, and three AI-TPACK. Generic technology wording was contextualized to AI-supported university teaching. Three experts reviewed item wording, and a pilot with university teachers led to refinement of several items. Construct scores were item means. The analysis combined exploratory and confirmatory factor analysis with structural equation modeling, and indirect effects were evaluated with bootstrap resampling and confidence intervals. Gender and teaching years were included as covariates.

## What the measurement and models showed

Reliability was strong across the five constructs. KMO and Bartlett’s test supported factorability. Five factors had eigenvalues above one and together accounted for a substantial share of the variance. [[primary-education|Primary]] loadings were strong and cross-loadings small. The five-factor confirmatory model fit acceptably on the usual indices. Standardized loadings, composite reliability, and average variance extracted all met conventional thresholds. In Harman’s single-factor test, the first unrotated factor accounted for well under half the variance.

The structural model also fit acceptably. It explained modest variance in ease of use and usefulness, more in intention, and the largest share in AI-TPACK. Support was positively associated with ease of use, usefulness, intention, and AI-TPACK. Ease of use related to usefulness and AI-TPACK; usefulness related to AI-TPACK; and intention related to AI-TPACK. Gender was not significant, while teaching years showed a small negative association.

For support to AI-TPACK, the direct and total indirect effects were positive, as was the total effect. The support → ease of use → AI-TPACK and support → usefulness → AI-TPACK routes were supported. The intention-only route was not supported. Three serial routes had intervals excluding zero: through ease of use and usefulness; through ease of use and intention; and through usefulness and intention. The full specified chain was supported but small.

## What this means for practice

- **Instructors.** Treat ease of use as a design target: start with tools that are easy to get started with and learn independently, so effort goes to [[pedagogy]] rather than operation.
- **Faculty developers.** Make usefulness concrete by tying AI tools to efficiency, [[personalized-learning|personalized learning]] and tracking student progress, since usefulness carried a measurable share of the indirect association.
- **Institutions.** Provide technical resources, training, evaluation incentives and a supportive climate; external support was still associated with AI-TPACK after beliefs and intention were modeled.
- **Instructors.** Do not treat willingness alone as competence. Pair experimentation with structured chances to learn tools, share experiences and judge when AI is pedagogically appropriate.
- **Researchers.** Replicate the model with [[longitudinal-research|longitudinal]] or experimental designs before reading the ordering as developmental, and test reciprocal alternatives.

## Limitations

- The cross-sectional design cannot establish temporal precedence or causal direction; reverse relationships, such as stronger prior AI-TPACK producing easier-to-use judgments, remain plausible.
- Participants were nominated through a [[educational-development|professional development]] program and case initiative, suggesting self-selection, and the social-science overrepresentation limits generalization across disciplines and institution types.
- All focal variables came from the same respondents’ self-reports. AI-TPACK is perceived competence, not performance on knowledge tests, observations or teaching tasks.
- Behavioral intention captured stated willingness rather than actual classroom AI use, so the link from intention to practice was not observed.
- The sample came from universities in a single Chinese province; cross-cultural replication and measurement-invariance testing are needed before assuming the relationships generalize.

## Citation

Wang, M., Xiao, B., & Zhang, S. (2026). [External support and university faculty’s AI-TPACK: a serial mediation model of perceived ease of use, perceived usefulness, and behavioral intention](https://doi.org/10.3389/feduc.2026.1923624). *Frontiers in Education, 11*, Article 1923624.
