---
title: "The design and impacts of collaborative learning analytics dashboards: a systematic review and meta-analysis"
created: "2026-12-20T04:05:00-05:00"
updated: "2026-12-20T12:25:00-05:00"
published: "2026-11-11"
type: article
authors: ["Peng, L.", "Liu, H.", "Feng, S."]
venue: "Educational technology research and development"
doi: "10.1007/s11423-026-10729-5"
source_url: "https://doi.org/10.1007/s11423-026-10729-5"
evidence_context: educational
page_kind: [synthesis]
research_method: [literature review]
methods: [meta-analysis-systematic-review]
discipline: [learning sciences]
level: [higher ed]
audience: [instructors, researchers, learning analytics designers]
technology: [learning-analytics]
pedagogy: [collaborative-learning]
sources: ["raw/papers/peng-collaborative-learning-analytics-dashboards-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [collaborative-learning, feedback, learning-analytics, meta-analysis-systematic-review, reflection, self-regulated-learning, teacher-role, visualization]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Peng et al. (2026) examine how [[collaborative-learning]] [[learning-analytics|analytics]] dashboards are designed, what data and theory support them, and whether they improve teaching and student performance. Their [[meta-analysis-systematic-review|systematic review]] follows PRISMA and retains 51 peer-reviewed studies; the meta-analysis uses seven of those studies that compared dashboard use with a control condition. The corpus is overwhelmingly teacher-facing: 38 dashboards targeted [[teacher-role|teachers]], four targeted students, and eight served both. Teacher-facing designs mainly monitor group processes, diagnose collaboration difficulties, support intervention, and inform [[feedback|feedback]], while the few student-facing designs promote interaction, shared [[self-regulated-learning|regulation]], and group awareness. Analysis is predominantly descriptive, and theory, where reported, is often not tied to the indicators displayed. The meta-analysis finds a positive average effect on students' collaborative performance but no statistically significant effect on teaching effectiveness. Both estimates come from seven studies with substantial heterogeneity, so the student result is an average across varied designs rather than evidence of a uniform effect.

## Key Findings
1. **Teacher-facing dashboards dominate the field.** Student-only dashboards were rare.
2. **Monitoring is the most common teacher-facing goal**, ahead of diagnosis, feedback, teaching adjustment, and intervention.
3. **Student-facing dashboards target three goals:** interaction and participation, co- and shared regulation, and group awareness.
4. **Descriptive analysis appears in every reviewed study.** Content analysis, network analysis, and machine learning are less consistent.
5. **Evaluation leans on perception.** Usefulness and ease of use are examined more often than changes in teaching or outcomes.
6. **Student and teaching effects diverge.** Dashboards show a positive average effect on collaborative performance; the effect on teaching is not distinguishable from zero.
7. **The review proposes a six-step framework**, from collaborative needs to evaluation and refinement.

## What the dashboards were built to do

Of the 51 studies, 38 identified teachers as target users, four students, and eight both. Among teacher-facing designs, 37 studies (72.5%) aimed at monitoring collaborative processes, 15 (29.4%) at diagnosing difficulties, 13 (25.5%) at supporting feedback or pedagogical adjustment, and 11 (21.6%) at use as an intervention tool. Goals were not mutually exclusive, so counts sum past the number of studies.

Student-facing designs were fewer. The paper describes eight, yet reports 12 studies (23.5%) targeting interaction and participation, ten (19.6%) co- and shared [[self-regulated-learning|regulation]], and nine (17.6%) group awareness. Those counts exceed the stated total of eight dashboards, an inconsistency; the safe reading is that they count goal occurrences across coded studies. Most dashboards, 33 of the 51, were used in one-time class-level or small-group activities.

## What gets measured, and how

Process data dominate: system logs, student texts, oral discussion, and sensor signals. Product data such as grades, peer review, and assessments are used less often. Active contribution (43.1%) and social interaction (41.2%) were the most reported indicators, followed by content access and usage and knowledge co-construction (29.4% each), and academic performance and emotion or sentiment (19.6% each). Only five of the 51 articles explicitly highlighted multimodal data.

Across the reviewed studies, [[visualization]] was ubiquitous, but the analysis behind it was mostly descriptive. Descriptive analysis was used in all reviewed studies; content analysis, machine learning, and network analysis appeared less consistently. The authors report that 34 of the 51 studies used theory to guide indicator selection or dashboard design, drawing on social translucence, cognitive load, and the LATUX workflow. Evaluation used mixed methods, with 11 studies examining usefulness; stronger evidence is needed on how dashboards change [[feedback|feedback]] and teaching action.

## What the meta-analysis shows

Seven studies yielded 50 experiments: 20 on teaching and 30 on student performance. Six of the 50 had negative effects that the authors reversed before pooling. The pooled effect on student collaborative performance was positive; the effect on teaching effectiveness was not statistically significant. Heterogeneity was substantial for both.

The 50 effect sizes are nested in only seven studies, and moderator analyses were declined because candidate moderators varied at study level and were reported inconsistently. The authors describe the student result as an average effect shaped by dashboard design, context, task type, indicators, and implementation, not as evidence that any particular dashboard will work in any setting.

## A framework for building dashboards

The review closes with a six-step framework: collaborative learning needs; theory-informed indicators; collaborative data collection; analytics and interpretation; dashboard representation and action; and evaluation and refinement. Its logic is that a dashboard matters only when embedded in the activity it is meant to support, so representation and action are a design step rather than an afterthought. The authors argue that [[reflection|reflection]] and learning analytics should serve learning rather than data processing.

The framework is a synthesis of the reviewed literature, not a tested process model. The paper discusses large language models as a direction for faster analysis, but treats that material as emerging rather than as findings from the 51 studies.

## What this means for practice

- **Instructors.** Decide what you will do differently after looking at a dashboard before adopting one. Monitoring was the most common goal, but no effect on teaching was established.
- **Learning analytics designers.** Follow the framework's order: name the collaborative problem, choose the construct and theory, then the data and method. Starting from available traces is how descriptive displays multiply.
- **Educational technology developers.** Display is insufficient. A dashboard earns its place when it supports a specific orchestration, feedback, or group-awareness action.
- **Administrators.** Fund evaluation past usability. Perceived usefulness dominated the evidence base while changes in practice and outcomes were rarely tested.
- **Researchers.** Report moderators consistently and design studies that permit moderator analysis; the synthesis rests on seven studies.

## Limitations

- The search covered English-language, peer-reviewed, full-text studies published up to 2023; later work and recent AI developments are outside the corpus.
- The meta-analysis rests on seven studies and 50 nested experiments, with substantial heterogeneity and no moderator analysis.
- Most studies evaluated perceived usefulness and ease of use rather than changes in teaching or learning outcomes.
- The paper's own counts conflict: student-facing goal figures exceed the eight student-facing dashboards, target-user counts sum to 50 rather than 51, and the abstract calls theory use limited while the results count it in 34 studies.
- The six-step framework is derived from the review and has not been tested as an implementation model.
- Only five of the 51 articles highlighted multimodal data.

## Citation

Peng, L., Liu, H., & Feng, S. (2026). [The design and impacts of collaborative learning analytics dashboards: a systematic review and meta-analysis](https://doi.org/10.1007/s11423-026-10729-5). *Educational Technology Research and Development*.
