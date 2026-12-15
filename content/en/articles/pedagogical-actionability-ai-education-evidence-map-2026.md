---
title: "Beyond Accuracy: A Systematic Evidence Map of Pedagogical Actionability in Predictive and Adaptive AI for Education"
created: "2026-12-08T09:15:00-05:00"
updated: "2026-12-15T05:55:00-05:00"
type: article
authors: ["Harshvardhan, M.", "Al-Ahmad, B.", "Ahmad, N.", "Liu, C.", "Aydeniz, M."]
published: "2026-12-06"
venue: "Education Sciences (MDPI)"
source_url: "https://doi.org/10.3390/educsci16122095"
doi: "10.3390/educsci16122095"
foundations: [interpreting-and-applying-aied-research, limitations-in-aied-research, human-ai-collaboration]
pedagogy: [scaffolding, icap-framework]
technology: [adaptive-learning, student-modeling, learning-analytics, knowledge-tracing, intelligent-tutoring, generative-ai]
assessment: [formative-assessment, feedback, learning-gains]
methods: [meta-analysis-systematic-review, ai-ed-evaluation, benchmark]
institutions: [governance]
ethics: [differential-effects-across-learner-groups]
audience: [researchers, software developers]
research_method: [literature review]
page_kind: [synthesis]
sources: ['raw/papers/pedagogical-actionability-ai-education-evidence-map-2026.md']
confidence: medium
evidence_context: educational
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-08"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
source_depth: full text
---

> **Synthesis:** Harshvardhan and colleagues (2026) map the literature on predictive and adaptive [[ai-education|AI in education]] and ask not how accurate those systems are but how far the reported evidence travels from a model output toward a [[learners|learner]]. Each report is sorted against a six-level scale from description through prediction, recommendation, human decision support and closed-loop adaptation to educational outcome [[ai-ed-evaluation|evaluation]]. Most of the literature stops early: the largest share of reports does no more than predict, and only a handful evaluate an educational or behavioral outcome. The shortfall follows a system's educational function rather than the recency of its methods, with every risk-prediction and [[knowledge-tracing|knowledge-tracing]] report ending at estimation while recommendation, adaptation and [[feedback|feedback]] reach the upper levels. The map covers a decade of primary studies, with secondary syntheses used as context rather than counted. The authors call the accumulated shortfall pedagogical actionability debt and propose a six-link design sequence as the remedy.

## Key Findings
1. **Prediction dominates the corpus.** Most primary reports end at prediction, and a further group produces recommendations without evidence of operational use, leaving the great majority below any [[stakeholders|stakeholder]] workflow.
2. **Outcome evidence is scarce.** Less than a fifth of the reports reach operational use or adoption, and only a small handful evaluate an educational or behavioral outcome, so claims about learning rest on very few studies.
3. **Whole families never leave estimation.** Every performance-and-risk-prediction report and every knowledge-tracing report stops at prediction; none documents who receives the output or what follows it.
4. **Recommendation and adaptation carry the upper levels.** Reports in that family supply most of the examples of recommendation, closed-loop adaptation and outcome evaluation, and together they account for nearly all outcome evaluations.
5. **Deployment is thin.** Most reports were offline evaluation, prototype demonstration, design roadmap or simulation; only a minority describe operational contact with a setting.
6. **Recency did not close the gap.** The share reaching human decision support or above stayed low across the three periods, and the newest period added many prediction-level reports.
7. **Outcome designs are weak.** Only one of the outcome studies randomly assigned learners, and attrition and pre-test imbalance limit even that comparison, so the strongest outcome evidence remains fragile.

## How the review classified evidence

Four Scopus exports produced 13,287 rows and 12,626 records after cross-query deduplication. A citation and document-type rule left 1562 records; 803 of the 1,444 retrieved full texts were labeled in scope, and a venue-tier rule, deduplication and 14 exclusions left 83 — 71 primary reports and 12 secondary syntheses used as context but kept out of the coding denominator.

The A0–A5 framework draws on [[formative-assessment]] research and closed-loop [[learning-analytics]], and it asks what a [[benchmark|benchmark score]] cannot answer: does the output reach an actor, and does anything change? It is separated from causal strength — an A5 code records that an outcome was measured, not that the intervention caused it, so each outcome report was appraised separately for assignment, comparator and sample.

Coding was done by a large language model applying the [[rubrics|rubric]] to full texts, with a written evidence statement for each decision and nine low-confidence records verified by hand. Two co-authors independently coded all 71 reports: exact agreement on 47 (66.2%), agreement within one level on 63 (88.7%), and Krippendorff's ordinal alpha of 0.59 among the three human raters, 0.62 with the model added as a fourth coder.

## The prediction-to-action gap

The distribution is bottom-heavy: 43 reports at prediction, 14 at recommendation, three at human decision support, four at closed-loop adaptation and seven at outcome evaluation. Read as a conversion chain, 28 reports produce at least a recommendation, 14 reach operational use or adaptation, 11 close an adaptive loop or evaluate impact, and seven test an educational outcome. Only about a quarter of publications crossing the recommendation threshold report an outcome evaluation.

The concentration is not a counting artifact: the prediction-level work itself explains it. Many of those 43 reports contain the corpus's most sophisticated modeling, including [[knowledge-tracing]] architectures and [[student-modeling|learner modeling]]. Yet dropout probabilities are not followed by outreach, mastery estimates do not change the next explanation or task, and posts flagged as needing instructor attention are never delivered as a prioritized queue. Interpretability is repeatedly offered as the bridge that will make such outputs usable in classrooms; the corpus contains no test of whether it works.

This is where the review bears on [[interpreting-and-applying-aied-research|how AIED findings should be read]]: an accuracy figure describes one link of a chain.

## Different functions, different bottlenecks

Actionability tracks the educational function of a system more closely than the vintage of its methods. Performance and risk prediction, the largest family at 32 reports, needs an explicit plan for action: which scores trigger a response, who carries it out, how capacity limits are handled, and how false predictions are managed. Knowledge tracing needs mastery estimates tied to teaching choices, since a higher discrimination statistic does not show that a model selects a better exercise.

[[adaptive-learning|Adaptive learning]] and recommendation come closer to action because they must specify a response, yet their evaluations often substitute offline ranking metrics or simulated rewards for outcomes. Learning analytics and decision support sits in the middle, with six recommendation-level reports, two at decision support and one outcome evaluation among ten: access to data and use of data must be distinguished. [[assessment|Assessment]] and [[feedback]] is the smallest family at six reports yet shows the widest spread, including the only studies that delivered learner-facing feedback inside a live [[intelligent-tutoring|intelligent tutoring system]] and measured [[learning-gains]].

The [[pedagogy|pedagogical]] reading is constrained on purpose. Timing support to what a learner cannot yet do alone draws on [[scaffolding]] theory, and the depth of the learner's response can be judged with the [[icap-framework|ICAP framework]], but neither accuracy nor an adaptive loop establishes that the support reached the learner.

## Actionability debt and what a paper should declare

The authors call the accumulated shortfall pedagogical actionability debt: each paper that leaves the action, the responsible user, delivery and outcome to future work accumulates as unresolved cost across the field. Their remedy is a design sequence starting before model selection, with six links — output, actor, response, implementation, outcome and distribution — each carrying a minimum evidentiary requirement. The distribution link is where subgroup performance, access and who bears the cost of errors enter, connecting to [[differential-effects-across-learner-groups]] concerns an accuracy figure cannot address.

The recommendation is modest: papers should state the level of actionability their evidence supports, in the abstract and [[limitations-in-aied-research|limitations]], as clinical research separates efficacy from effectiveness and engineering uses technology readiness levels.

The framework also argues for keeping a [[human-in-the-loop-ai|human in the decision path]] where stakes are high. An A3 system with deliberate oversight can be safer than an autonomous A4 system that changes student trajectories without review — an argument about [[governance]] and teacher [[agency]], not model quality. [[generative-ai]] sits outside the map by design: the search blocks contained no language-model terms, and the single included LLM study deferred live delivery and was coded at recommendation level.

## What this means for practice

- **Researchers.** State the actionability level your evidence supports before writing the discussion. A prediction study can be strong; it misleads when the abstract implies an intervention never delivered.
- **Developers.** Specify the actor, trigger threshold, response protocol and override path at design time. A model that cannot name who receives its output is not specified far enough to be evaluated.
- **Administrators.** Ask for uptake, workload, decision-change and outcome evidence rather than accuracy alone. Work shifted onto [[teacher-role|instructors]] or errors concentrated on one student group can cost more than the system returns.
- **Faculty developers.** Use the six-link chain as a review checklist for local AI pilots, so that closing the loop in one course is not reported as evidence the approach works.

## Limitations

- Only seven of the 71 primary reports reach outcome evaluation, and that count is unstable across codings: three under the lower human codes, eleven under the higher ones.
- Human agreement was moderate — 66.2% exact, Krippendorff's alpha 0.59, lower than the authors expected — and some papers straddled the boundaries between prediction, recommendation and deployment.
- The search favored indexed English-language work, applied a ten-citation cutoff and venue tiers, and did not query LAK or EDM as separate venues.
- Generative AI was excluded by design: the Scopus blocks held no terms for [[llm|large language models]], so the map describes the predictive and adaptive literature that preceded widespread LLM use.
- Counting publications rather than systems may overstate the gap when a companion paper supplies the missing evidence.

## Citation

Harshvardhan, M., Al-Ahmad, B., Ahmad, N., Liu, C., & Aydeniz, M. (2026). [Beyond Accuracy: A Systematic Evidence Map of Pedagogical Actionability in Predictive and Adaptive AI for Education](https://doi.org/10.3390/educsci16122095). *Education Sciences, 16*(12), 2095.
