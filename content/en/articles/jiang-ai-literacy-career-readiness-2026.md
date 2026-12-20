---
title: "Artificial intelligence literacy and career readiness profiles among Chinese undergraduates"
created: "2026-12-18T09:35:00-05:00"
updated: "2026-12-20T12:25:00-05:00"
type: article
authors: ["Jiang, D.", "Abd Majid, M. Z.", "Arham, A. F."]
published: "2026-12-17"
venue: "Frontiers in Education 11:2011427"
source_url: "https://doi.org/10.3389/feduc.2026.2011427"
doi: "10.3389/feduc.2026.2011427"
sources: ['raw/papers/jiang-ai-literacy-career-readiness-2026.md']
confidence: medium
evidence_context: educational
page_kind: [evaluation]
research_method: [survey, latent profile analysis]
discipline: []
level: [higher ed, undergraduate]
audience: [administrators, instructors, researchers]
foundations: [ai-literacy, agency]
pedagogy: [career-development-and-readiness, self-efficacy]
technology: [generative-ai, llm]
methods: [latent-profile-analysis, quantitative-research]
ethics: [equity-in-ai-education, differential-effects-across-learner-groups]
contributors: [editor]
source_depth: full text
verified: [citation, links]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-18"
    agent: hermes-agent
---

> **Synthesis:** Jiang et al. (2026) surveyed 1,200 [[undergraduate-education|undergraduates]] in three Chinese provinces to ask whether [[ai-literacy|AI literacy]], career decision-making [[self-efficacy]], and [[agency|learning agency]] with [[generative-ai|generative AI]] form distinct configurations, and whether those configurations align with perceived support. Using [[latent-profile-analysis|latent profile analysis]], the authors compared one- to ten-class models under alternative variance and covariance assumptions but retained a six-class equal-variance partition as a descriptive reference. That reference ranges from a broadly low-resource group to a high-resource group and includes two contrasting profiles, one high in measured literacy but low in career confidence and the other the reverse. Perceived [[teacher-role|teacher]] support and [[trust|trust]] in [[higher-ed|university]] management were associated with membership outside the low-resource group after adjustment, though they did not distinguish the two contrasting profiles. Focus on future career opportunities was highest in the high-resource group. The authors present the profiles as an exploratory aid to [[career-development-and-readiness|career readiness]] needs [[assessment|assessment]], not a validated typology, and the contact-based, cross-sectional design leaves the [[quantitative-research|quantitative]] contrasts concurrent for [[equity-in-ai-education|equity]]-minded decisions about [[differential-effects-across-learner-groups|differential support needs]].

## Key Findings

1. **Six reference profiles ranged from low to high resources.** The partition separated low-resource, lower-intermediate, two contrasting middle, upper-intermediate, and high-resource groups.
2. **The middle profiles split technological understanding from career confidence.** One scored high on AI literacy and low on career decision-making self-efficacy; another reversed that pattern, so a single readiness score would blur them.
3. **Model comparisons did not settle on six classes.** Information criteria favored larger solutions, and the eight- and nine-class models were nearly tied under class-specific variances.
4. **Support tracked overall resource level rather than the contrast.** Higher perceived teacher support and trust in university management were associated with membership above the low-resource reference after demographic adjustment, most strongly for the high-resource group.
5. **The two contrasting profiles were not distinguished by support.** A direct comparison of the AI-literacy-dominant and career-confidence-dominant groups found no significant association with either support measure.
6. **Career-opportunity focus was highest in the high-resource group.** Its advantage over the low-resource group was large after correction, though it did not differ significantly from the upper-intermediate group.
7. **The authors treat the partition as a descriptive reference.** They argue it should prompt direct needs assessment and outline a flexible counseling pathway for pilot testing, not an allocation rule.

## A contact-based survey of nine universities

Data were collected from July 10 to August 10, 2026, through an anonymous online questionnaire circulated on WeChat to students at nine universities, three each in Jiangxi, Hunan, and Hubei. They distributed 1,420 questionnaires through personal contacts and received 1,400 back, excluding 121 records with more than 10% missing responses and 79 with uniform extreme responding, leaving 1,200. The sample was 40.4% humanities and social sciences, 59.6% science and engineering, and 49.3% male.

Students rated six constructs on five-point scales: AI literacy, career decision-making self-efficacy, AI-supported [[agency|learning agency]] (ASA), trust in university management, career-related teacher support (CRTS), and focus on future career opportunities (FFCO). The ASA items covered adjusting questions and outputs, adapting AI use to learning tasks, and choosing prompts for [[llm|large language models]]. The six-factor model fit well (χ²(579) = 660.457, CFI = .997, RMSEA = .011), whereas a one-factor model did not (CFI = .425), supporting separation of the constructs under [[educational-measurement|educational measurement]] checks. ASA, career decision-making self-efficacy, and AI literacy were the profile indicators.

## What the six reference groups look like

In the low-resource group (n = 208), the three indicator means were 1.525 for AI literacy, 1.770 for career decision-making self-efficacy, and 2.121 for learning agency. The high-resource group (n = 231) scored 4.501, 4.067, and 3.803. The AI literacy-dominant group (n = 177) paired the second-highest literacy mean (4.092) with a low self-efficacy mean (2.276), while the career-confidence-dominant group (n = 184) paired high self-efficacy (3.712) with low literacy (1.815). They made up 30.08% of the sample, and their contrasting shapes are the evidence for treating the resources as partly independent.

Labels are sample-relative descriptions, not objective competence levels or a validated measure of career readiness. All six constructs had similar means near 3.0 and correlations from .286 to .402, and the partition depends on model assumptions.

## Why the class count stayed unresolved

The six-class solution is a chosen reference, not a winner. Under equal variances and zero covariances, minimum BIC fell at nine classes (10610.641); under equal variances with three common covariances it fell at six (10612.995); under class-specific variances it fell at eight (10520.879), with nine nearly tied (10521.269). The retained six-class model had BIC = 10617.637. Allowing class-specific variances at six classes lowered BIC to 10556.892 but changed group sizes, means, and assignments.

Split-sample checks were mixed. In the primary split, the fixed six-class model reproduced its log-likelihood but recovered less consistent assignments (ARI = .396), and independent BIC selection in the halves favored four classes. In two further splits, the six-class model agreed more closely across halves than the eight-class alternative (ARI = .823 vs .403 and .793 vs .364), yet the latter had better held-out density. The authors conclude that no unique class count was established.

## Support, trust, and career outlook

Within the six-class reference, both support measures were positively associated with membership outside the low-resource group. After adjustment for gender, discipline, year, and province, adjusted odds ratios ranged from 1.533 to 3.475 for trust in university management and from 1.722 to 3.112 for career-related teacher support, largest in the high-resource contrast. Demographic coefficients were not significant at .05, though the authors warn this does not establish the absence of demographic differences. A direct contrast between the contrasting profiles was not significant for either trust (B = −.134, p = .233) or teacher support (B = .077, p = .496).

Career-opportunity focus showed the same broad gradient. A Wald test found differences in FFCO across the six groups (χ²(5) = 194.608), and the high-resource mean exceeded the low-resource mean by 1.326 scale points, about 1.143 sample standard deviations. After Holm correction, the high-resource group differed from every group except the upper-intermediate, and the two contrasting groups did not differ. The authors read this as consistent with social cognitive career theory, but the design is not causal.

## What this means for practice

- **Instructors.** Assess the three domains separately in advising: ask students to evaluate an AI output, name a career decision, and describe how they adjust AI use, rather than inferring readiness from one score.
- **Administrators.** Treat the six profiles as a prompt to fund direct needs assessment and a flexible [[student-support-and-success|student support]] pathway, not as eligibility categories, because support tracked overall resource level.
- **Curriculum designers.** Pair foundational AI learning with guided career exploration and reflection on when to use AI, since technical understanding and career confidence can diverge.
- **Faculty developers.** Help faculty give feedback on the accuracy and quality of reasoning in AI-mediated tasks and coordinate referrals with career advisers rather than duplicating roles.
- **Researchers.** Test whether profiles add information beyond continuous scores, replicate the structure in probability samples elsewhere, and pilot the proposed pathway against usual advising.

## Limitations

- The design is cross-sectional and all measures are [[self-report-measures|self-reported]], so it cannot establish temporal order, causality, or direction; career-opportunity focus is a perception, not an employment outcome.
- Recruitment through personal contacts produced a nonprobability sample from nine universities in three neighboring provinces, with no institution identifiers; institutional resources, AI learning opportunities, and labor-market conditions were not measured.
- Measures were adapted through item selection and contextual changes. AI literacy was not assessed through demonstrated performance, learning agency is not career action, and the three indicators do not exhaust [[career-development-and-readiness|career readiness]].
- The partition depends on model assumptions. The analyses used three bounded composite indicators, omitted fully class-specific covariance matrices, and found that several half-sample optima did not replicate; the internal splits reused the same participants.
- The public data package covers the 1,200 retained respondents but not the 200 excluded questionnaires, and the unusually similar construct means require the original survey export to verify.

## Citation

Jiang, D., Abd Majid, M. Z., & Arham, A. F. (2026). [*Artificial intelligence literacy and career readiness profiles among Chinese undergraduates*](https://doi.org/10.3389/feduc.2026.2011427). *Frontiers in Education, 11*, Article 2011427.
