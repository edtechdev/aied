---
title: "How do constructivist teaching beliefs reach students? The mediating role of AI-integrated teaching competence"
source_url: "https://doi.org/10.3389/fpsyg.2026.2004262"
created: "2026-12-13T10:55:00-05:00"
updated: "2026-12-13T10:55:00-05:00"
type: article
sources: ["raw/papers/constructivist-beliefs-ai-teaching-competence-2026.md"]
confidence: medium
evidence_context: educational
research_method: [survey]
discipline: [teacher education]
audience: [instructors, faculty developers, researchers]
technology: [ai-technologies, generative-ai]
pedagogy: [constructivist, tpack, student-experience]
methods: [quantitative-research]
foundations: [teacher-ai-competency]
connected_concepts: [constructivist, teacher-ai-competency, tpack, student-experience, feedback]
connected_articles: [ethically-mediated-ai-tpack-china-2026, teachers-ai-belief-profiles-talis-2024-2026, genai-integration-constructivist-higher-ed-bangladesh-2026, liu-genai-learning-satisfaction-chain-mediation-2026]
contributors: [editor]
source_depth: full text
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-13"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-14"
    agent: hermes-agent

---
> **Synthesis:** Zhong and Wang matched teachers' beliefs, their AI capability in a course, and their students' ratings of that course, to test whether [[teacher-ai-competency|AI-integrated teaching competence]] is the route by which [[constructivist|constructivist teaching beliefs]] reach students. The route held, but part of the association ran straight from beliefs to satisfaction, so the mechanism is partial. The ordering is argued from theory and from timing across a semester, not from manipulation.

## Key Findings

1. **Constructivist beliefs went with more satisfied students.** Teachers endorsing knowledge construction and active participation taught courses their students rated more favorably, the paper's first hypothesis.
2. **Those beliefs also went with stronger AI-integrated teaching competence.** Constructivist teachers reported greater capacity to select, evaluate, and coordinate AI.
3. **Competence predicted satisfaction after beliefs were controlled.** It survived the belief measure and both sets of covariates, which makes mediation testable.
4. **The indirect path was supported but modest, and the direct path survived.** The product of the two paths excluded zero under a Monte Carlo interval, yet beliefs stayed positively associated with satisfaction once competence entered, so full mediation would overstate the case.
5. **All five competence dimensions carried a positive indirect path.** Technological, pedagogical, content, integrative, and ethical dimensions each produced an interval excluding zero — complementarity, not substitution.
6. **Teachers' self-ratings converged with what students saw.** Reported competence correlated with class-aggregated student ratings of AI-integrated teaching.

## The belief–competence–outcome model

The framework separates three things. Beliefs are the interpretive frame through which a teacher decides what counts as worthwhile learning. Competence is the capability to enact that frame with AI: judging what a system does, where it fails, how output relates to disciplinary standards, and how to preserve fairness, privacy, agency, and integrity. Course satisfaction records [[student-experience|student experience]] of that environment, not achievement.

The middle term extends pedagogical content knowledge and [[tpack|Technological, Pedagogical, and Content Knowledge]] with Celik's Intelligent-TPACK, which treats ethical judgment as professional knowledge rather than an add-on. The argument is relational: knowing a tool, a method, and a subject separately does not tell you how to combine them, and a system that generates content and recommends actions raises judgments a slide deck never raised. Beliefs supply direction, competence decides whether direction becomes practice, students evaluate what practice produces.

The link is not automatic: constructivist beliefs can be enacted without AI, through authentic problems, discussion, and student reasoning steering [[feedback|feedback]], while technical fluency can improve organization with no pedagogical orientation behind it. Hence a mediator, not a direct effect, is the claim worth testing.

## Sample, measures, and the multilevel structure

Sixty-seven teachers, each teaching one professional core course in an education-related discipline, were matched with 668 students at five universities in one province in eastern China, September 2025 to January 2026. Courses ran a full semester under one principal instructor who had confirmed AI would be used; general courses, workshops, supervision, and team-taught courses without a lead were excluded. Students were sampled 8–12 per roster by the research team, not the instructor, and linked by code stored apart from responses; two records were excluded after incomplete or failed attention checks.

Before teaching began, teachers completed the 12-item constructivist subscale from Chan and Elliott; at midterm, the 27-item Intelligent-TPACK scale covering AI technological knowledge, technological pedagogical knowledge, technological content knowledge, integrated AI-TPACK, and ethics. After instruction ended but before grades were released, students completed the 21-item course satisfaction scale. All constructs used 7-point scales, translated into Chinese and back-translated.

The nesting governs every estimate. Satisfaction is a student-level outcome nested in teacher–course units, and the unconditional model put the intraclass correlation at 0.555: more than half its variance sat between classes, not between students inside a class. Beliefs and competence vary only between teachers, so the focal paths are between-unit associations with random intercepts and no random slopes.

## What the mediation estimates support, and what they do not

The total association between beliefs and satisfaction was 0.446. The belief-to-competence path was 0.609 and the competence-to-satisfaction path 0.334, giving an indirect association of 0.203 with a 95% interval of [0.083, 0.352]. The direct association remained at 0.243 (p = 0.013), and marginal R² rose from 0.266 to 0.330 when competence entered: partial mediation, as the paper says.

Robustness checks are more informative than the headline: dropping covariates left the indirect association at 0.202 [0.081, 0.341], while excluding courses with only eight sampled students strengthened the competence-to-satisfaction path to 0.445, raised the indirect association to 0.274 [0.129, 0.451], and left the direct association at 0.184, no longer distinguishable from zero. The mechanism is not a covariate artifact, but its size moves with which classes are in the sample, and 67 units is a small denominator.

The five dimension-specific models produced indirect associations of 0.187 [0.065, 0.336] for integrated AI-TPACK, 0.108 [0.023, 0.221] for technological knowledge, 0.106 [0.008, 0.226] for technological pedagogical knowledge, 0.093 [0.011, 0.201] for ethics, and 0.092 [0.018, 0.195] for technological content knowledge. The dimensions were fitted separately, so these are five pathways rather than a ranking of unique contributions, and the ethics estimate is the smallest and least stable of the five.

What the model does not support is any claim that competence causes satisfaction, or that the 0.203 recovers a causal effect available from better training. It speaks to how students experienced alignment, interaction, and support, not achievement.

## Why a three-wave survey cannot order the variables

Temporal separation helps: beliefs were reported before instruction, competence at midterm, satisfaction after the course closed, and satisfaction came from a different informant. That rules out same-moment artifacts and makes the sequence chronologically possible, not causal.

It does not make it identified. The design is observational, and the authors say unmeasured teacher characteristics, prior course quality, and institutional conditions may contribute. A teacher whose earlier sections went well may report both stronger commitments and higher competence; a department that funds redesign may produce all three at once. No observation of practice, no AI-use records, and no student work were collected, so the mediator remains a self-description of capability.

The cross-source check is the strongest evidence against pure common-method inflation: reported competence correlated 0.713 with class-aggregated student ratings of AI-integrated teaching. But that validates visibility, not mechanism — students noticed AI-integrated teaching, which does not show it produced their satisfaction. With 67 clusters and random intercepts only, the model also cannot test whether the link differs by course type or student population, where a practitioner wants conditional answers.

## What this means for practice

- **Instructors.** Turn the dimensions into design questions: which AI functions serve this learning goal, how students will check output against disciplinary evidence, and which decisions stay with the instructor. Having AI draft a first response and requiring students to adjudicate it exercises the integrative and ethical dimensions together; course guidance should say which activities permit assistance and who decides the grade.
- **Faculty developers.** Begin from an instructional problem the teacher already cares about, not a tool catalog, and make ethics concrete rather than residual: acceptable assistance, data protection, bias, human oversight. Ethical practice is less visible than a well-run activity, yet clarity about boundaries is what students notice.
- **Institutions.** Fund what the mechanism needs: protected time for collaborative course design, worked examples of discipline-specific AI tasks, and policies preserving instructor judgment.
- **Researchers.** Keep the three-wave, multisource structure but add observation, AI-use logs, and achievement outcomes; this design can show a pathway exists, not where to intervene.

## Limitations

- **Observational, cross-sectional design.** Beliefs came before the course and satisfaction after it, but nothing was manipulated and the whole study spans one semester; the authors state that ordering and multiple reporting sources cannot establish causal effects.
- **Self-reported predictor and mediator.** Both beliefs and competence came from teachers. Convergence with student ratings is encouraging but does not establish the frequency or quality of enacted practice.
- **Outcome is satisfaction, not learning.** Satisfaction captures appraisal of the environment and cannot stand in for achievement, transfer, critical evaluation of AI output, or longer-term engagement.
- **Small, regional, purposive sample.** Sixty-seven teacher–course units from education-related courses in one province, all with confirmed AI use; replication across disciplines, institutions, and patterns of use is needed.
- **Dimensions analyzed one at a time.** Five separate models describe each pathway while keeping the models tractable, but cannot estimate any dimension net of the others, so the ordering is descriptive.
- **Model simplifications.** Random slopes were not specified, student covariates were not decomposed within and between courses, and the Monte Carlo interval assumed zero cross-equation covariance.

## Citation

Zhong, P., & Wang, M. (2026). [*How do constructivist teaching beliefs reach students? The mediating role of AI-integrated teaching competence*](https://doi.org/10.3389/fpsyg.2026.2004262). *Frontiers in Psychology, 17*, Article 2004262.
