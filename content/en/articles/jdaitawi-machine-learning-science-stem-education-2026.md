---
title: "Machine learning (ML) in science and STEM education: a systematic review"
created: "2026-12-21T16:30:09-05:00"
updated: "2026-12-21T16:30:09-05:00"
published: "2026-03-10"
type: article
authors: ["Malek Jdaitawi", "Ashraf Fouad Kan'an", "Reda Al-Mawadieh", "Burhan Hamadneh", "Hala Alsabatin", "Seif Alkafaween", "Omar Alomar"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1751900"
source_url: "https://doi.org/10.3389/feduc.2026.1751900"
evidence_context: educational
page_kind: [synthesis]
research_method: [literature review]
methods: [meta-analysis-systematic-review]
discipline: [science education, stem education, physics education, chemistry education]
level: [k 12, primary education, secondary]
audience: [instructors, researchers, curriculum designers]
foundations: [teacher-role]
technology: [machine-learning, learning-analytics]
assessment: [automated-assessment, formative-assessment]
ethics: [equity-in-ai-education]
sources: ["raw/papers/jdaitawi-machine-learning-science-stem-education-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [assessment-validity, automated-assessment, educational-nlp, equity-in-ai-education, explainable-ai, formative-assessment, learning-analytics, longitudinal-research, machine-learning, meta-analysis-systematic-review, teacher-role]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Jdaitawi and colleagues (2026) report a [[meta-analysis-systematic-review|systematic review]] of 24 empirical studies on [[machine-learning]] in [[science-education|science]] and [[stem-education|STEM]] education, asking whether the field treats ML as an instructional resource or an analytical one. The answer is largely the second. ML appears mostly as diagnostic and assessment infrastructure: tools that automate scoring, support [[learning-analytics]], flag misconceptions and model learning progressions, and that reach students mainly through teacher-facing decisions rather than direct interaction. Learning effects look strongest where ML is embedded in pedagogically deliberate designs, curriculum-aligned materials and [[formative-assessment]], while prediction and [[automated-assessment|automated scoring]] work shows indirect benefits at best. The authors also find a literature dominated by short-term, descriptive and correlational designs, with higher-order scientific reasoning proving hard to model and with [[equity-in-ai-education|equity]], [[teacher-role|teacher capacity]] and interpretability receiving little direct study. Because the pool is small and drawn from one database, the review describes a pattern of published work rather than a pooled effect.

## Key Findings
1. Machine learning enters science and STEM classrooms mainly as assessment and diagnostic infrastructure rather than as a teaching agent.
2. Supervised models, natural language processing and clustering dominate, handling automated scoring, misconception detection and learning-progression modeling.
3. Most systems act as teacher-facing decision support, shaping feedback and instructional planning rather than working with learners directly.
4. Learning gains are reported most consistently where ML is built into curriculum-aligned interventions and formative feedback.
5. Claims about scientific reasoning, problem solving and critical thinking rest mostly on indirect evidence from short studies.
6. Persistent gaps concern higher-order cognition, interpretability, equity and teacher professional capacity.

## How the review was assembled

The authors followed PRISMA and searched Scopus only, last on December 27, 2025, for work published from 2020 to 2025. They limited results to open-access, English-language social-science articles with "Machine Learning" or "Machine-learning" as an exact keyword, and kept [[k-12|K-12]] studies reporting learning or performance. The search returned 9,785 records, reduced to 102 studies, and finally to 24. Quantitative studies account for 12 of the 24 (50.0%), mixed-methods 5 (20.8%), qualitative 2 (8.3%) and methodological or design-oriented work 5 (20.8%), a profile the authors read as a field building tools faster than it tests them.

## Where machine learning sits in the classroom

Across the included studies, ML is used most often for supervised prediction of achievement, behavior and misconceptions; for [[educational-nlp|natural language processing]] of written explanations and scientific argumentation; for unsupervised pattern discovery on learning trajectories; and for [[learning-analytics|learning analytics]] on log and sensor data. What differs is the role of the output: a diagnostic service for a teacher's next move, or something a learner sees and acts on. The first dominates. Context shapes purpose: formal [[secondary-education|secondary]] classrooms use ML for assessment and progress monitoring, STEM-labeled studies tilt toward forecasting, and science-education studies place ML inside pedagogical and cultural frames. Informal and culturally grounded settings produced the most student-centered designs, with learners acting on the tools, but these are few. Coverage clusters in [[physics-education|physics]], [[chemistry-education|chemistry]] and [[science-education|science education]].

## What the evidence shows about learning

How ML enters a classroom determines what learning the evidence captures. Where an ML diagnosis feeds a teacher's feedback or a designed intervention, studies report gains in conceptual understanding, problem solving and reasoning. Where the system ranks or predicts, as with recycling behavior or career expectations, effects are absent or mediated by a teacher's later action. The review separates direct from indirect routes and treats automated scoring as feedback infrastructure, not a treatment. The review's own line is that prediction is not learning: the strongest cases combine a curriculum-aligned sequence, ML-driven feedback and a test of conceptual change, while the weakest add an algorithm to an unchanged lesson. Reliance on predictive systems can also crowd out the open-ended experimentation that adaptive scientific reasoning needs, and higher-order reasoning has been assessed mostly in qualitative or case-based work rather than against [[longitudinal-research|longitudinal]] measures.

## Gaps the authors flag

Three constraints recur. First, model accuracy falls as the target construct becomes more complex: three-dimensional reasoning, causal-mechanical explanation, scientific argumentation and modeling competence are where automated scoring is least dependable. Second, adoption depends on trust in scores that stay largely unexplained, so the review calls for [[explainable-ai|interpretable]] or hybrid models a teacher can interrogate. Third, teacher capacity appears as a gap rather than a finding: few included studies examine training or the frameworks teachers need to read model output. [[assessment-validity|Construct validity]] runs through all three: automated scoring can be reliable and still measure the wrong thing. Bias from language, culture and data presentation surfaces most often in multilingual settings, and equity has to be designed in rather than audited afterwards.

## What this means for practice

- **Instructors.** Treat a model output as evidence and keep the decision; the strongest cases are ones where a teacher acts on a diagnosis.
- **Assessment designers.** Name the construct before automating the score. Accuracy drops for three-dimensional reasoning and causal explanation, so check agreement on the hardest responses.
- **Curriculum designers.** Put ML-supported feedback inside a unit with its own conceptual target. Standalone scoring adds throughput without changing what students reason about.
- **Faculty developers.** Build professional development around reading model output and around TPACK-style integration, since little of this literature touches teacher capacity.
- **Researchers.** Run experiments and longitudinal designs with independent outcome measures; the existing base cannot support causal claims about learning.

## Limitations

- One database (Scopus), open-access English-language articles in the social sciences; work in other indexes, languages or publication types is out of scope.
- The final set is 24 studies, and the synthesis is narrative: no pooled effect size and no formal risk-of-bias scoring.
- Table classifications reflect the review team's reading of study aims and tools, so coding is interpretive.
- Inclusion was restricted to K-12 settings, and most evidence is cross-sectional or short-term, which the review names as its central limitation.

## Citation

Jdaitawi, M., Kan'an, A. F., Al-Mawadieh, R., Hamadneh, B., Alsabatin, H., Alkafaween, S., & Alomar, O. (2026). [Machine learning (ML) in science and STEM education: a systematic review](https://doi.org/10.3389/feduc.2026.1751900). Frontiers in Education, 11, 1751900.
