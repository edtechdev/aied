---
title: "Development and validation of a multidimensional scale for AI tutoring acceptance in higher education"
created: "2026-12-21T05:50:38-05:00"
updated: "2026-12-21T05:50:38-05:00"
published: "2026-06-24"
type: article
authors: ["Zhuoran Zhang", "Mehdinezhadnouri Katayoun", "Lihuan Tan", "Guannan Wei"]
venue: "npj Science of Learning"
doi: "10.1038/s41539-026-00431-9"
source_url: "https://doi.org/10.1038/s41539-026-00431-9"
evidence_context: educational
page_kind: [evaluation]
research_method: [instrument development]
methods: [quantitative-research]
discipline: [learning sciences, music education]
level: [higher ed, undergraduate]
audience: [researchers, instructors, assessment designers, institutions]
foundations: [theories-and-frameworks]
pedagogy: [student-ai-interaction]
technology: [intelligent-tutoring]
assessment: [assessment-validity]
ethics: [trust]
sources: ["raw/papers/zhang-development-validation-multidimensional-scale-tutoring-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [assessment-validity, feedback, intelligent-tutoring, music-education, quantitative-research, self-determination-theory, student-ai-interaction, technology-acceptance-model, theories-and-frameworks, trust]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Zhang et al. (2026) report the development and validation of the AI Tutoring Acceptance Quality Scale, a learner-centered instrument for judging how well [[intelligent-tutoring|AI tutoring]] supports learning in [[higher-ed|higher education]]. They argue that existing measures capture adjacent fragments such as technology acceptance, satisfaction, and [[trust]], without an integrated account of tutoring quality. From four complementary [[theories-and-frameworks|theoretical frameworks]] and a five-stage design, they derived four constitutive dimensions: Feedback Quality, Instructional Effectiveness, Interaction Experience, and User Trust. A [[quantitative-research|quantitative study]] of 252 [[undergraduate-education|undergraduates]] majoring in vocal music at five universities in Shanxi Province, China, compared competing factor models; a bifactor exploratory structural equation model fit best, retaining a general factor alongside four specific dimensions and surviving checks of [[assessment-validity|construct validity]] and reliability. The authors present the scale as a diagnostic tool for evaluating [[student-ai-interaction|student-AI interaction]] and for guiding AI-supported course design. The qualification is that the evidence is cross-sectional, self-reported, and limited to vocal music programs in one region, so wider use needs revalidation, item expansion, and invariance testing.

## Key Findings

1. Learners' evaluations of AI tutoring resolve into four distinguishable dimensions: feedback quality, instructional effectiveness, interaction experience, and user trust.
2. The dimensions are components of one broader construct: a bifactor model with a general factor and four specific factors fit better than a simple four-factor model.
3. Models allowing items to cross-load fit better than strict confirmatory models, so the dimensions overlap modestly.
4. The final instrument is deliberately short, with three items per dimension after expert review and pilot screening.
5. Internal consistency and convergent validity were acceptable, with every dimension's reliability above the conventional threshold and all primary loadings adequate.
6. Trust and interaction experience carry relational content that acceptance models omit, so learners' willingness to rely on a tutor is not only a judgment of usefulness.

## How the instrument was built

The design had five stages: concept establishment, item generation, expert review, testing, and empirical validation. The authors derived an initial pool of 20 items from literature and student interviews, five per dimension, on a five-point Likert scale. Five experts in vocal music education, psychometrics, and educational AI rated clarity, theoretical relevance, and content relevance; four items were removed and the remaining 16 went to a pilot with forty undergraduate vocal music students. Two further pilot rounds (172 and 132 valid responses) and a principal component analysis (137 valid responses) trimmed the pool to 12 items, three per dimension. The ESEM sample was 252 undergraduate [[music-education|vocal music]] majors at five universities in Shanxi Province, China; a separate sample of 248 served the CFA.

## What the psychometric analyses showed

The preliminary tests reported KMO = 0.758 and a significant Bartlett test, χ² = 438.75, df = 66, p < 0.001. Principal component analysis extracted four factors with eigenvalues above 1.00 accounting for 65.421% of the total variance, with rotated loadings from 0.64 to 0.85. Fit improved as constraints were relaxed: the 4factor-CFA reached CFI = 0.989, TLI = 0.985, RMSEA = 0.027, SRMR = 0.038; the 4factor-ESEM reached CFI = 0.996, TLI = 0.989, RMSEA = 0.021, SRMR = 0.018; and the Bifactor-ESEM reached CFI = 0.998, TLI = 0.990, RMSEA = 0.020, SRMR = 0.015. Cronbach's alpha for the four dimensions ranged from 0.721 to 0.745, composite reliability from 0.723 to 0.748, and average variance extracted from 0.466 to 0.499. The authors accept convergent validity because reliabilities and loadings met criteria, though AVE values fall below the usual 0.50 guideline. Heterotrait-monotrait ratios ranged from 0.501 to 0.633 against a 0.85 ceiling, supporting discriminant validity.

## What the four dimensions mean together

The framework treats acceptance quality as a learner's judgment of tutoring as instructional support, not as satisfaction, adoption intention, or achievement. Each dimension has its own theory: [[self-determination-theory|self-determination theory]] for guidance that supports competence and autonomy; the [[technology-acceptance-model|technology acceptance model]] for perceived usefulness and ease; media richness theory for responsive exchange; and the organizational trust model for ability, reliability, and intent. Feedback Quality also draws on [[feedback]] research treating feedback as shaped by timing, object, and level. In the best-fitting model, a general factor absorbed shared variance across dimensions, which the authors read as learners experiencing the tutor as a coherent whole rather than a bundle of separate features.

## What this means for practice

- **Instructors.** Administer the four-dimension profile after a tutoring unit to see whether students find feedback usable, guidance effective, interaction workable, and the system trustworthy; treat low scores as a prompt to revise the task or tool.
- **Instructional designers.** Design AI tutoring around all four dimensions; polished feedback cannot compensate for weak guidance, and an engaging interface cannot compensate for untrustworthy advice.
- **Institutions.** Compare AI tutoring pilots across courses and target staff development, since the authors position the scale as an evidence-based diagnostic for system projects.
- **Policymakers.** Require evidence of tutoring quality alongside adoption or satisfaction when setting usage standards, and treat AI tutoring as a supplement to human teaching.
- **Researchers.** Compare learner-perceived quality across systems and contexts, and extend the scale with more items and invariance tests before group comparisons.

## Limitations

- Data come from one region, Shanxi Province, and one subject area, vocal music, so generalization to other cultures and disciplines requires revalidation.
- The design is cross-sectional and self-reported, so it cannot show causal relations between acceptance quality and learning outcomes.
- Measurement invariance across groups was not tested, leaving group comparisons and fairness of interpretation unsupported.
- Three items per dimension limits content coverage and may explain the low average variance extracted values, which fall below the 0.50 guideline.
- The reported KMO of 0.758 is below the 0.80 threshold the authors cite, an inconsistency the paper does not discuss.
- The discussion sometimes reads the general factor as "AI learning participation," drifting from the acceptance-quality construct the scale was built to measure.

## Citation

Zhang, Z., Katayoun, M., Tan, L., & Wei, G. (2026). [Development and validation of a multidimensional scale for AI tutoring acceptance in higher education](https://doi.org/10.1038/s41539-026-00431-9). npj Science of Learning, 11(1), 52.
