---
title: "Development and initial psychometric evaluation of the artificial intelligence literacy scale for medical students (AIL-MS): A mixed-methods cross-sectional study"
created: "2026-11-27T09:15:00-05:00"
updated: "2026-12-15T17:42:00-05:00"
type: article
published: "2026"
doi: "10.1186/s12909-026-10936-x"
sources: ['raw/papers/chen-ail-ms-medical-students-2026.md']
confidence: medium
evidence_context: educational
page_kind: [evaluation]
research_method: [survey, instrument development]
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

> **Synthesis:** Chen and colleagues developed the Artificial Intelligence Literacy Scale for Medical Students (AIL-MS) through stakeholder interviews, item development with expert review and pilot feedback, and a single-center survey. The self-report instrument covers five domains: technical understanding and application, [[critical-thinking|critical thinking]], information and [[statistics-and-data-science-education|data literacy]], [[human-ai-collaboration|human-AI collaboration]], and [[ethics]] and morality. Its scores describe perceived [[ai-literacy|AI literacy]] and readiness, not what students can demonstrate in clinical practice. Internal-structure analyzes in two random halves of one institutional sample supported the five-dimension representation provisionally under both maximum-likelihood and ordinal estimators, while a single-factor account fit poorly. Three response profiles and grade-related differences in a self-reported performance composite described cross-sectional variation, not within-person change. The paper is an Article in Press; the authors call for external, performance-based, [[longitudinal-research|longitudinal]] and multi-institutional evaluation before consequential use.

## Key Findings
1. **The domains came from stakeholders.** Interviews with physicians, medical educators and students generated the content, which expert review and pilot feedback then refined.
2. **Five related but distinct domains were retained.** A single undifferentiated factor did not represent the response structure, but the authors still describe the five dimensions as provisional.
3. **Scores measure perception, not competence.** Students judge what they believe they can do; the authors warn that a high score does not establish safe or effective clinical performance.
4. **The internal structure was consistent across estimators.** Exploratory and confirmatory analyzes in random halves of one sample, plus ordinal analyzes, supported the proposed representation.
5. **Subscale consistency was acceptable in this sample.** The authors report no test-retest reliability or external-criterion evidence.
6. **Three response patterns emerged.** Latent profiles described lower, information/data-oriented and higher self-reported literacy, labeled descriptively rather than diagnostically.
7. **Associations differed by grade.** Links between the self-reported performance composite and dimension scores varied across grades after multiplicity adjustment, but the design cannot show change within students.

## What the study measured

The exploratory sequential [[mixed-methods-research|mixed-methods]] study had three linked phases. Fifteen stakeholders were purposively recruited from Wenzhou Medical [[higher-ed|University]] and affiliated teaching hospitals: five physicians, five medical educators and five senior medical students. Framework Analysis of the semi-structured interviews produced a large set of initial codes that consolidated into concepts and categories supporting five higher-order dimensions. Two coders independently coded three randomly selected transcripts with acceptable agreement, which improved after revision and a further independently coded transcript. Recruitment stopped at the fifteenth interview because no new major concepts emerged, a local sufficiency decision rather than evidence that all perspectives were exhausted.

The categories were mapped one-to-one to self-report items. Three experts in medical informatics, educational technology and clinical AI reviewed every item in two rounds on a relevance scale; all final items received the top ratings from all three, yielding content validity indices at their maximum. The authors describe this as descriptive preliminary content evidence, not a stable population-level estimate. Thirty medical students excluded from the main sample completed pilot testing; feedback led to minor wording changes to three Chinese items. Response options ran from "1 = Cannot do" to "5 = Can do consistently."

The cross-sectional survey was completed by 350 students at one university. Of 360 students with recorded logins, 350 submitted complete [[self-report-measures|questionnaires]]; the authors state that the completion proportion refers to logged-in students, not an overall response rate. The sample was slightly more than half men, with a mean age in the early twenties. "GPA" does not denote a transcript record: it is the equal-weight mean of a self-reported end-of-semester academic grade-point score and a self-rated clinical-skills score, each on a 1–5 scale, calculated as the average of the two scores. The authors center it at the sample mean for interaction models. Dimension scores were summed, and the paper does not establish an overall total as a decision score.

## What the psychometric results show

In the EFA half (n = 175), sampling adequacy was high and Bartlett's test was significant. Principal-axis factoring with Promax rotation extracted five factors accounting for most of the variance, with strong primary loadings and moderate inter-factor correlations. Common-factor parallel analysis retained five factors, but the principal-component sensitivity analysis retained four components, so dimensionality was not uniform. Subscale Cronbach's α values ranged from 0.778 to 0.894, and corrected item-total correlations ranged from 0.596 to 0.775. and corrected item-total correlations were adequate. A limited single-factor diagnostic found the first unrotated factor accounted for over two-fifths of variance; the authors state it cannot exclude common-method bias.

Maximum-likelihood CFA in the confirmatory half (n = 175) fit the five-factor model closely (CFI = 0.986, TLI = 0.983, RMSEA = 0.029), while the single-factor model fit poorly (CFI = 0.608, TLI = 0.559, RMSEA = 0.149). Because items were ordinal, WLSMV was used as an estimator-sensitivity check: the five-factor model showed close fit, as did the whole-sample robustness analysis. The authors note that those indices are boundaries, not error-free measurement, and that the two halves came from the same institution rather than an external sample.

Ordinal invariance evidence was mixed for gender: the scalar model fit well, but the scalar-versus-metric difference test was significant. Internship status showed preliminary support. Grade invariance was not tested, and measurement moderation across continuous GPA was not evaluated.

[[latent-profile-analysis|Latent profile analysis]] retained three roughly similar-sized classes on parsimony grounds with good classification; a bootstrap likelihood-ratio test favored four classes while the adjusted Lo-Mendell-Rubin test did not. All five dimension-level grade × GPA interactions remained significant after Holm adjustment, with small partial η² and the largest effect for Human-AI Collaboration. Positive adjusted slopes appeared mainly in later grades. These are cross-sectional associations, not within-person trajectories.

## What this means for practice

- **Instructors.** Use the five subscales for formative needs assessment and learner reflection, not to label individual students as deficient or competent.
- **Medical educators.** Pair the self-report with scenario work — critique an AI answer with missing context, verify a claim against a guideline, explain uncertainty to a simulated patient — because no performance evidence was collected.
- **Curriculum designers.** Address verification, applicability judgments, documentation, escalation of human-AI disagreement and patient-[[privacy|data protection]] together; these came directly from stakeholder accounts.
- **Assessment designers.** Interpret scores at the dimension level; the study does not validate a raw total, a cutoff or a proficiency claim.
- **Researchers.** Treat the split-half analyzes as preliminary internal evidence and seek independent, multi-institutional and longitudinal samples before any benchmarking.

## Limitations

- **Article in Press.** The paper is citable with a permanent DOI but is not the final edited version.
- **Single-center convenience sample.** Data came from one Chinese medical university; the 97.2% figure covers only students with recorded logins, so an overall response rate and nonresponse bias could not be assessed.
- **Perceived, not demonstrated, capability.** The scale measures AI literacy/readiness by self-report; there was no knowledge test, observed performance, external criterion or test-retest reliability assessment.
- **Preliminary dimensionality.** Common-factor parallel analysis retained five factors while PCA retained four; the two 175-person halves shared one institution and recruitment process, and no model-based a priori sample-size calculation was documented.
- **Unresolved comparability.** Gender ordinal scalar evidence was mixed, grade invariance was untested, and "GPA" was a self-reported equal-weight composite whose underlying assessments may not be equivalent across training levels.
- **Exploratory profiles and associations.** The three-class solution had entropy = 0.821 and conflicting fit indices, and the grade × GPA findings cannot establish developmental change or widening disparities.

## Citation

Chen F, Yang C, Chen Y, Zheng X and Zhou S (2026) [Development and initial psychometric evaluation of the artificial intelligence literacy scale for medical students (AIL-MS): A mixed-methods cross-sectional study](https://doi.org/10.1186/s12909-026-10936-x). *BMC Medical Education* (Article in Press).
