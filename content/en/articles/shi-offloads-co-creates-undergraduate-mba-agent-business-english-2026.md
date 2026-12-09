---
title: "Who Offloads and Who Co-Creates? Comparing Undergraduate and MBA Learners in Agent-Driven Business English Project-Based Learning"
created: "2026-12-03T06:15:57-05:00"
updated: "2026-12-03T06:15:57-05:00"
type: article
published: "2026"
doi: "10.5539/hes.v16n4p185"
sources: ['raw/papers/shi-offloads-co-creates-undergraduate-mba-agent-business-english-2026.md']
confidence: medium
evidence_context: educational
page_kind: [evaluation]
research_method: [survey]
discipline: [language learning, business education]
level: [undergraduate, graduate]
audience: [instructors, curriculum designers]
pedagogy: [project-based-learning, student-engagement, student-ai-interaction, self-regulated-learning]
technology: [generative-ai, pedagogical-agent]
assessment: [self-report-measures]
methods: [mixed-methods-research]
institutions: []
ethics: []
foundations: [cognitive-offloading, agency, human-ai-collaboration, agentic-ai]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-03"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Shi, Wu, and Zhang (2026) ran the same rule-governed [[project-based-learning|project-based]] Business [[language-learning|English]] course for two intact classes at one Chinese university — 30 first-year undergraduates and 30 MBA students, same instructor, same textbook — and asked which group slid into [[cognitive-offloading|cognitive offloading]] and which into [[human-ai-collaboration|co-creation]] with the [[agentic-ai|agent]]. Neither, disproportionately. Offloading containment was effectively identical, no outcome dimension survived correction, and the sample split instead into a "deeply engaged" 56.7% and a "prudent self-reliant" 43.3% that ran through both cohorts. Cohort added at most .021 to explained variance. The authors read the similarity as an accomplishment of the rules rather than a property of the learners.

## Key Findings

1. **Offloading was held to the same level in both populations.** Module 1 averaged 3.89 for undergraduates and 3.86 for MBA students on the five-point scale, and neither the parametric nor the rank-based test separated them. "I often copy agent output directly without thinking" averaged 2.30 in both cohorts.
2. **No outcome dimension survived correction for multiple comparisons.** AI courseware support favored undergraduates (4.09 against 3.80) and [[process-oriented-assessment|process-based assessment]] favored MBA students (3.95 against 3.71), and both differences dissolved once the tests were corrected; every other dimension sat within a third of a point.
3. **Error detection was the one medium-sized divide.** "I can detect flaws or errors in agent-generated content" scored 3.40 for undergraduates against 3.93 for MBA students — confidence rather than audited competence, the authors stress.
4. **The sample divided into two types, not two cohorts.** Cluster analysis returned "deeply engaged" (n = 34, 56.7%; co-creation 4.21, risk 3.41) and "prudent self-reliant" (n = 26, 43.3%; co-creation 3.94, risk 2.51), and the type was independent of cohort.
5. **Co-creation and dependence rose together.** The two types differed far more on risk than on co-creation, so heavy [[student-ai-interaction|engagement with the agent]] bought no protection from dependence; the split ran 20 to 10 among undergraduates against 14 to 16 among MBA students.
6. **Cohort explained almost nothing.** Background covariates accounted for between about two and seven percent of variance, and adding cohort changed that by at most two points across Modules 1, 2, 3 and 6, with cohort and background together explaining under 8% of variance.
7. **Prior AI experience conferred no protection.** Twenty-one undergraduates (70.0%) had used [[generative-ai|generative AI]] often or frequently before the course, against 12 MBA students (40.0%), and the heavier-user group did not offload less.

## What the study actually measured

The study drew on two intact classes at a foreign studies university in South China: 30 first-year International Business English majors and 30 MBA students, mostly aged 25-30 (n = 24) with one to seven years' experience. Both took a 16-week second-semester course of two weekly contact hours from the same instructor, using *Experiencing Business English, Book 3*, with the [[pedagogical-agent|agent]] configured identically in two roles — virtual business rival and professional consultant. Undergraduate prompts carried glossaries and guided scenario constraints; MBA prompts required independent market-data synthesis.

The instrument was the Questionnaire on Learning Experience and Outcomes in AI-Agent-Assisted Business English, in parallel versions: seven modules, 70 items, five-point Likert (1 = strongly disagree, 5 = strongly agree), background items, and four open-ended questions. All 30 per cohort came back valid. Four items phrased "compared with before" were removed from module scores for between-group tests, because the cohorts hold different reference frames, leaving Module 2 at 9 items, Module 6 at 8, and Module 7 at 9.

Analysis used Welch's t-tests with Mann-Whitney robustness checks, Cohen's d with confidence intervals, and Holm correction, plus a radar-chart profile comparison. Clustering standardized a co-creation composite (items 1, 2, 9, 10) against an offloading-risk composite (raw items 5, 8, 54) and ran K-means with k = 2-4 chosen by silhouette; hierarchical regression entered gender, prior GenAI experience, and use frequency before cohort. Module 6 covered [[student-engagement|engagement]], [[self-efficacy]], and collaborative [[agency|agency]]. Open-ended responses were coded by two researchers at Cohen's κ = .84.

## Both cohorts co-created; the divide ran through them

The title poses a contrast the data refuse. Asked who offloads, the answer is neither group in aggregate and both at the item level: copying sat at 2.30 in each cohort while the sparring statements — refining ideas through follow-up questions, separating independent from collaborative work — clustered between 3.90 and 4.23 in both. Asked who co-creates, the answer is 56.7% of the whole sample, not sorted by academic level.

The clustering adds the sharper claim. If offloading and co-creation were opposite poles of one axis, the high-co-creation group should have shown the low risk score; it showed the higher one, 4.21 against 3.94 on co-creation and 3.41 against 2.51 on risk. Intensity of use appears to feed both at once, so the design target becomes high engagement with low dependence. The students give each type a voice: the agent "pinpoints answers for me and gives me a safety net, but it makes my mental laziness grow by the day" (U06); "my mind feels less sharp; I'm forming a path dependence" (U12); and, from an MBA student, "I only use AI for scenarios that don't really matter" (M15).

The open-ended comparison undercut the predicted timing story. Both cohorts described one "think first, ask second" script, and experience changed what students sparred about — workplace scenarios against coursework — not whether they sparred.

## Why uniform rules, not learner level, set the floor

The authors' explanation is instructional. Three rules did the work: "independent first, collaborative second," requiring a student draft before any AI contact; "no finished texts—only interrogation," barring the agent from producing deliverables; and "trace plus reflection," obliging submitted exchanges and attribution of each major revision. Together these institutionalize what stronger learners elsewhere had to invent. Open-ended GenAI use elsewhere produced a Matthew effect: prior domain knowledge separated autonomous planners from blind copiers at d = 1.35, and only high and medium performers reflowed argumentative responsibility to themselves through deliberate [[prompt-engineering|prompting]]. Here the reflow was written into the assignment.

Expertise narrowed rather than vanished. Detecting flaws in agent output is the schema-dependent quality-control step, and there the MBA advantage appeared (d = -0.67), consistent with the expectation that [[scaffolding|scaffolds]] helping novices matter less to learners who already hold the relevant schemas. The corollary the authors press hardest is that fluency is not gatekeeping: deciding when to work unaided remains an act of [[self-regulated-learning|self-regulation]] that tool exposure does not supply.

## Why this is weaker evidence than it looks

The null is real but shallow. Thirty per cohort sits at the lower bound for clustering and regression, and the absence of corrected significance is compatible with genuine similarity and with simple lack of power. The clustering is thinnest: a silhouette of .268 for the winning solution is weak structure, and the type labels are the authors' reading of centroids, measured once.

Everything is [[self-report-measures|self-report]]. No prompt logs, no copying rates from platform records, no behavioral audit of error detection, so the one medium effect may be workplace self-assurance rather than skill — a possibility the authors raise themselves. The groups also differed at baseline, so cohort is a composite of experience, stage, and curricular position rather than an isolated treatment, and the similarity may reflect the strength of the rules as much as the equivalence of the populations.

## What this means for practice

- **Instructors.** Put the sequence in the assignment, not the syllabus. A mandatory draft before any AI contact, a ban on finished AI text, and a submitted exchange log held copying at the same level in both classes.
- **Program designers.** Stop differentiating by academic level: cohort explained at most 2.1% of additional variance while two learner types ran through both populations. Screen for dependence risk from early interaction data and target individuals, not classes.
- **Instructors working with first-years.** Teach error detection rather than assuming tool fluency supplies it; a seeded-error exercise in finding the errors and boilerplate in AI output addresses the one measurable gap.
- **Assessment designers.** Expect resistance to process-based grading to be uneven. MBA students were more receptive (Mann-Whitney p = .0099) while undergraduate perceptions were diffuse, so the rules need [[worked-examples|worked examples]] at the lower level.
- **Researchers.** Pair any self-report offloading scale with platform logs before claiming a design contains offloading; the mechanism proposed here is plausible and untested behaviorally.

## Limitations

- Cross-sectional over one semester, so no causal claim about the rules is licensed.
- Two intact convenience classes at a single institution, 30 per cohort; measurement invariance could not be tested at that size.
- Retrospective items were dropped from between-group comparisons, losing information and shortening three modules.
- Self-report throughout, with no behavioral verification of copying rates or error-detection accuracy.
- Baseline non-equivalence on prior GenAI experience and curricular position, folded into the cohort variable.
- Low reliability for Module 1 among MBA students and adjusted Module 7 among undergraduates, though the Module 1 result held on the positive-item composite; the MBA data also overlap with a companion paper's [[longitudinal-research|longitudinal study]], and a few respondents were unsure what "facilitated seminar" meant.

## Citation

Shi, J., Wu, C., & Zhang, Y. (2026). [*Who Offloads and Who Co-Creates? Comparing Undergraduate and MBA Learners in Agent-Driven Business English Project-Based Learning*](https://doi.org/10.5539/hes.v16n4p185). *Higher Education Studies*, 16(4), 185-197.
