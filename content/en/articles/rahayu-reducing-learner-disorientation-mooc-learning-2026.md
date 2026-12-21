---
title: "Reducing learner disorientation in MOOC learning paths: Evidence from a hybrid recommender system"
created: "2026-12-21T03:12:24-05:00"
updated: "2026-12-21T03:12:24-05:00"
published: "2026-09-01"
type: article
authors: ["Nur W. Rahayu", "Irwan N. Kurniawan", "Indriana Hidayah", "Ridi Ferdiana", "Sri S. Kusumawardani"]
venue: "Online Learning"
doi: "10.24059/olj.v30i3.4956"
source_url: "https://doi.org/10.24059/olj.v30i3.4956"
evidence_context: educational
page_kind: [evaluation]
research_method: [quasi-experiment]
methods: [quantitative-research]
discipline: [cs education]
level: [higher ed]
audience: [instructors, instructional designers, educational technology developers, researchers]
pedagogy: [online-teaching-and-learning, self-regulated-learning]
technology: [recommender-systems-and-learning-paths, adaptive-learning, personalized-learning]
assessment: [assessment]
sources: ["raw/papers/rahayu-reducing-learner-disorientation-mooc-learning-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [adaptive-learning, assessment, behaviorism, cognitive-load-theory, metacognition, online-teaching-and-learning, personalized-learning, prior-knowledge, quantitative-research, self-regulated-learning, usability-research]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Rahayu et al. (2026) test whether a hybrid recommender that pairs an ontology with PrefixSpan sequential pattern mining reduces learner disorientation in [[online-teaching-and-learning|MOOCs]] by generating [[personalized-learning|personalized]] [[adaptive-learning|adaptive learning]] paths. In a Moodle-based database course, 209 registrants took part in a quasi-experimental [[quantitative-research|quantitative study]] that compared a sequential comparison group, an ontology recommender group, and a hybrid recommender group using log data, [[assessment|module assessment]] scores, a satisfaction survey, and navigation graphs. The hybrid group accessed less material than either other group, repeated assessments more often, and rated the experience higher on most satisfaction items, while efficiency showed no group differences and achievement scores were equivalent. The authors read this as process-level improvement without outcome-level gain: learners in every group still moved forward through modules in order despite the option to jump. Qualifications include an active sample far smaller than the registrant pool and an untested assumption that adult volunteers hold the [[self-regulated-learning|self-regulated learning]] skills nonlinear study requires.

## Key Findings
1. The hybrid recommender changed which material learners opened without changing what they learned: the group covered less of the course yet scored the same on module assessments.
2. Learning efficiency showed no group advantage once covariates were controlled, so the design did not visibly speed task completion.
3. The hybrid group repeated assessments on the same module more often, suggesting a study strategy built on retakes rather than broader coverage.
4. Satisfaction favored the hybrid group on most survey items, with reliable differences confined to usability, Moodle preference, and learner behavior.
5. Nearly all learners who answered the recommendation survey said the nonsequential path met or exceeded expectations, in both recommender groups.
6. Navigation graphs were nearly identical across groups: learners moved forward through modules in alphabetical order, except for the comparison group's first three modules.
7. Participation period, age, gender, field of study, and work or activity status each shifted a small subset of outcomes, limiting any claim of uniform effects.

## Design and what the experiment could show

Nonlinear paths let learners choose their sequence, a freedom the paper ties to [[metacognition|metacognitive]] monitoring: learners must judge where they stand and what comes next; those lacking that skill or a workable map of the content stall and lose direction. The authors scanned 35 articles and found 28 research papers, 23 (82%) recommending whole courses and only 5 (18%) in-course components. Their design pairs an ontology, which encodes topic relations and keeps a set coherent, with PrefixSpan, which mines temporal access sequences for implicit preference, so skills that drift can be tracked. It ran as a Moodle plugin for a database mini course with three sub-learning outcomes, 11 modules, 11 assessments, and 97 pages.

Registered learners aged 18 or older were assigned without randomization to comparison (n = 149), ontology (n = 28), and hybrid (n = 32) groups. Of 209 registrants, 121 consented to data use and 102 recorded activity; 53 answered the satisfaction survey. Efficiency showed no group difference in access duration (p = .443, ηp² = .017) or assessment duration (p = .883, ηp² = .003), with participation period the only significant covariate. Effectiveness split by measure: the hybrid group accessed a significantly smaller percentage of material (p = .024, ηp² = .075) than the comparison (p = .043) and ontology (p = .023) groups, while outcome and final scores did not differ. A supplementary [[prior-knowledge|prior knowledge]] analysis with 24 learners left this unchanged. Satisfaction favored hybrid on 22 of 30 items, with significant contrasts on [[usability-research|usability]], Moodle preference, and learner behavior between hybrid and ontology groups; recommender items averaged 2.5 out of 3, and 89% said the system met or exceeded expectations.

## Navigation, tension, and the mechanism claimed

Navigation graphs from Moodle logs show that flexibility went unused. Every class moved forward through modules in alphabetical order; only the comparison group mixed backward transitions, and only in its first three modules. The ontology group completed assessments 5% more frequently using 15.2% more varied paths; the hybrid group repeated same-module assessments more often and finished with an average duration 21% shorter. The authors explain flat navigation through B. F. Skinner's [[behaviorism|operant conditioning]]: learners schooled in sequence carry the habit into settings that permit deviation. The paper's clearest contribution is separating process-level from outcome-level evaluation, yet its descriptive summaries sit in tension with that caution: the hybrid group beat the ontology group on average efficiency and held the highest means on two of three sub-learning outcomes, while covariate-adjusted tests support neither. Shorter assessment duration is attributed partly to clearer layouts adopted after Period I feedback, implicating the period difference; the satisfaction gain is credited to reduced extraneous load, consistent with [[cognitive-load-theory|cognitive load theory]].

## What this means for practice

- **Instructors.** Offering a nonlinear path will not loosen study habits by itself, so schedule out-of-order tasks that count toward assessment rather than expecting unprompted exploration.
- **Instructional designers.** Treat the hybrid recommender as a tool for coverage discipline and retake management, and decide in advance how untested material gets covered.
- **Educational technology developers.** Report behavior metrics such as material coverage, repetition, and completion duration separately from achievement, because this evidence shows the two can diverge.
- **Researchers.** Run comparison and recommender groups in the same period, report descriptive and covariate-adjusted results side by side, and collect prior knowledge from every group.

## Limitations

- The active sample is small relative to the registrant pool (102 of 209), and cells shrink further per measure, so modest effects could go undetected.
- Assignment was not randomized and the hybrid system ran only in Period II; participation period was a significant covariate for access duration, material accessed, and usability.
- Prior knowledge covered 24 learners in two groups, the comparison group completed no self-assessment, and anonymous surveys blocked individual linkage.
- The study covers one database course at one institution in Indonesia on Moodle, and reports no formal ethics board approval before data collection.

## Citation

Rahayu, N. W., Kurniawan, I. N., Hidayah, I., Ferdiana, R., & Kusumawardani, S. S. (2026). [Reducing learner disorientation in MOOC learning paths: Evidence from a hybrid recommender system](https://doi.org/10.24059/olj.v30i3.4956). Online Learning, 30(3), 561-600.
