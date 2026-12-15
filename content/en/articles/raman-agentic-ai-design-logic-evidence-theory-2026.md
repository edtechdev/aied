---
title: "Agentic AI in education: design logic, evidence quality, and theoretical foundations"
created: "2026-11-24T01:05:00-05:00"
updated: "2026-12-15T17:06:00-05:00"
type: article
published: "2026"
venue: "Frontiers in Education, 11"
doi: "10.3389/feduc.2026.1948156"
sources: ["raw/papers/raman-agentic-ai-design-logic-evidence-theory-2026.md"]
confidence: medium
evidence_context: educational
page_kind: [synthesis]
research_method: [literature review]
level: [higher ed, k 12]
audience: [researchers, instructional designers]
foundations: [agency, agentic-ai, theory-development-aied]
technology: [pedagogical-agent, generative-ai, llm]
methods: [meta-analysis-systematic-review]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-02"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Raman, Tang, and Nedungadi code 170 primary studies of [[agentic-ai|agentic AI]] in education, published between 2022 and 2026 and retrieved from a single Scopus search, against the ADO-TCM framework. The corpus is weighted toward [[higher-ed|higher education]] and toward language and STEM teaching. What they describe is a field building capable systems without a theory of learning: most papers engage no learning theory in title or abstract, many never state whether the agent acts autonomously, and most provide only weak evidence by the authors' own test. The constructive half of the review is a set of propositions about what agent initiative does to [[agency|learner agency]] — scaffolding anticipation, autonomy load and distributed autonomy — offered as proposals for future testing rather than as findings.

## Key Findings

1. **Theory is largely absent.** Nearly all of the 170 papers engage no learning theory in title or abstract; a few use concepts without naming them, fewer name a theory, and none integrates one deeply — cognitive load theory appears once, schema theory and sociocultural theory not at all.
2. **The evidence base is weak by the review's own standard.** 125 papers meet fewer than two of the three evidence criteria; 5 meet all three, and only a minority use a comparison group or report an effect size.
3. **Autonomy is rarely reported.** 97 papers do not say whether the agent acts autonomously; among those that do, most describe semi-autonomous systems, with fewer fully autonomous and a handful supervised.
4. **Roles are bundled rather than argued.** 74 papers give one agent several pedagogical roles and 38 make assessment the primary role; multi-problem papers bundle roles more often than single-problem ones.
5. **Capability is the stated reason for building.** About half justify development by leveraging AI capabilities and nearly as many by enhancing engagement, while only a small minority identify a gap in prior research or report consulting teachers or students.
6. **Coverage runs opposite to enrollment.** Undergraduates appear in 37 papers, graduate and professional students less often and [[k-12|K-12]] pupils less again; students with disabilities, English language learners and at-risk students appear rarely.
7. **Positive outcomes outnumber tested ones.** 48 papers report positive results, but only 1 of those provides strong evidence; many report no outcome in the abstract and most report no effect size.

## What makes an agent agentic rather than a chatbot

The review has to settle this before counting anything, and its answer is a design definition, not a technology label. A system qualifies as agentic if it shows at least two of three properties: autonomy, meaning it makes pedagogical decisions about difficulty, content, timing or feedback without human input for each action; proactivity, meaning it initiates interventions from monitored learner state rather than waiting for a request; and goal-direction, meaning it pursues a learning objective across sessions while holding a model of the learner's progress. The two-of-three threshold is deliberate: the authors treat agency as a matter of degree, following the weak notion of agency in agent research, and one characteristic alone would also describe a reminder system. Semi-autonomous systems in which teachers retain periodic control are included; systems needing approval for every action are not.

The boundary cases carry the argument. A chatbot that only responds when prompted is excluded, but one that checks in after elapsed time or detected struggle is included on proactivity alone. [[pedagogical-agent|Pedagogical agents]] that adapt difficulty autonomously are included; those following pre-set sequences are not. Systems described only as "conversational agents," without implementation detail, are excluded for want of evidence. The definition is also a reporting demand: 97 of the 170 studies never say how much the agent decides.

## What the evidence quality of the field looks like

The distribution is not a spread of quality but a concentration at the bottom. Of 170 studies, 125 (73.5%) provide weak evidence, 16 (9.4%) moderate and 5 (2.9%) strong, with 24 conceptual papers (14.1%) outside the empirical count. The weakness is structural. Comparison groups appear in 19 papers (11.2%) and are absent from 127 (74.7%). Effect sizes are reported in 16 papers (9.4%), and no paper reports a medium or small effect, which the authors read as a reporting artifact rather than a finding about agentic AI.

Measurement compounds it. Tests and assessments are the most common source (90 papers), surveys follow (71), learning analytics appear in 32 and interviews in 14; no abstract names classroom observation. Sample sizes are absent from 119 of the 146 empirical abstracts (81.5%), and only 2 studies exceed 300 participants.

The authors are careful about the inference. Coding came from titles and abstracts, so a low score describes what a paper reports, not necessarily what it did. Even so, the pattern holds where it matters: of the 48 papers reporting positive outcomes, 42 rest on weak evidence. The five strong studies share experimental or quasi-experimental designs, comparators and samples above 30, which shows rigorous evaluation is possible rather than common.

## Where cognitive load, self-determination and activity theory fall short

The review argues that the canonical frameworks were built for a human deciding in real time, and an agent that decides without being asked sits outside their assumptions. The zone of proximal development treats [[scaffolding|scaffolding]] as responsive to learner-initiated activity; an agent that detects difficulty and intervenes before the learner asks has no construct there for whether support expands the zone or collapses it. Cognitive load theory assumes an instructor managing working memory through materials and pacing; it says nothing about the load created by following and anticipating an agent that acts on its own initiative. Self-determination theory treats autonomy as the learner's experience of volition, assuming a human chooser; the reviewed papers invoke autonomy for the agent's capability and the learner's need in the same sentence without theorizing the relation. Activity theory casts tools as mediating artifacts under human control, a distinction autonomous agents initiating activity break.

These theories are not wrong. Each carries an unexamined assumption about who holds the decision, and named theory is absent from 90.0% of the corpus, so the assumption is rarely examined. The authors also note theoretical silence around pedagogical tradeoffs — personalization against collaboration, efficiency against desirable difficulty, proactive support against learner control — treated in the literature as implementation problems rather than contradictions needing resolution.

## The propositions the authors offer

The [[theory-development-aied|theory development]] on offer is three constructs, and the authors are explicit that they are conceptual propositions derived from patterns in the review, not results of it. Scaffolding anticipation names support an agent initiates on predicted rather than expressed difficulty, distinguishing it from contingent scaffolding that responds to current performance; the accompanying proposition is that anticipatory support helps when the prediction is accurate and the learner can decline it, but suppresses help-seeking when it arrives before the learner's attempt. Autonomy load names the cognitive resources a learner spends understanding, predicting and coordinating with an agent acting on its own initiative, distinguished from extraneous load, which arises from the design of materials; the proposition is that this load rises with unrequested actions and falls when agents explain their basis. Distributed autonomy extends self-determination theory by treating a human-AI system as several autonomous actors whose agency may complement, compete or negotiate, with perceived autonomy higher when agent decisions are visible and revisable.

Around these it sets an agenda: comparison groups even in quasi-experimental form, samples sized for power, validated measures, replication over novelty, and funders rewarding rigorous null results. For adoption, it asks institutions to require autonomy level, role boundaries, theoretical rationale and population coverage before procurement.

## What this means for practice

- **Instructional designers.** Ask what the agent decides and who can override it before asking what it can do; a design that cannot state its autonomy level has not settled its pedagogy.
- **Instructors.** Budget supervision time explicitly. Abstracts that promise reduced workload rarely account for interpreting recommendations, overriding bad interventions and troubleshooting, and supervision is the regime most reported systems actually run in.
- **Researchers.** Report educational level, domain, institution type, sample size with a power analysis, effect size and autonomy level, and treat the absence of a comparator as a limit on the claim, not a detail.
- **Administrators.** Treat vendor case studies and short pilots as hypothesis-generating: only 5 of 170 studies clear the review's strong-evidence bar, below what a procurement decision should rest on.
- **Policymakers.** Direct funding toward K-12, disability, language-learner and underserved settings, where reported coverage is thinnest (8.8%, 8.8%, 1.8% and 0.6%) and personalized support matters most.

## Limitations

- **Coding stopped at titles and abstracts.** Eligibility and every code rest on what each abstract reported, so the high "not specified" rates for theory, autonomy, technical foundation and sample size may overstate the gaps.
- **One database, one language, one window.** The search used Scopus only, restricted to English-language articles, conference papers and reviews from 2022 to 2026; work indexed elsewhere or published in other languages falls outside.
- **The inclusion threshold is a judgment call.** Requiring two of three characteristics is an operational boundary; a stricter or looser rule would produce a different set.
- **The evidence rating is not a risk-of-bias appraisal.** It combines design, comparison and a lenient sample threshold above 30, and the count of strong studies falls from 5 to 3 above 100.
- **The association tests are exploratory.** Six pre-specified tests on sparse indicators have low power, and Cramér's V shows the dimensions record distinct information without establishing construct validity.
- **The framework may confirm its own premises.** ADO-TCM defines what is recorded and organizes the findings, and excluded secondary studies mean evidence from prior syntheses is missing.

## Citation

Raman, R., Tang, K.-Y., & Nedungadi, P. (2026). [*Agentic AI in education: design logic, evidence quality, and theoretical foundations*](https://doi.org/10.3389/feduc.2026.1948156). Frontiers in Education, 11. https://doi.org/10.3389/feduc.2026.1948156
