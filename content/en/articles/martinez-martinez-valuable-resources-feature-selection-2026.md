---
title: "Determining Valuable E-Learning Resources through Feature Selection for Prediction Based on Student Interactions"
doi: "10.1016/j.ijaied.2026.100017"
source_url: "https://doi.org/10.1016/j.ijaied.2026.100017"
created: "2026-12-12T11:40:00-05:00"
updated: "2026-12-15T05:55:00-05:00"
type: article
authors: ["Martínez-Martínez, A.", "Montoliu, R.", "Remolar, I."]
pedagogy: [online-teaching-and-learning]
technology: [learning-analytics, machine-learning, student-modeling, personalized-learning]
research_method: [secondary analysis, process-outcome modeling]
audience: [learning analytics designers, instructors, researchers]
level: [higher ed]
page_kind: [evaluation]
sources: ['raw/papers/martinez-martinez-valuable-resources-feature-selection-2026.md']
confidence: high
contributors: [editor]
evidence_context: educational
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-12"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-14"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
---

> **Synthesis:** Martínez-Martínez et al. (2026) ask which [[online-teaching-and-learning|online course]] resources carry the signal that predicts student outcomes, using the Open [[higher-ed|University]] [[learning-analytics|Learning Analytics]] Dataset. Instead of predicting from every resource a student touches, they test whether 20 selected resources per course stage can do as well or better. A genetic algorithm that searches for subsets outperformed both the full resource set and a voting ensemble of standard selectors, which lost accuracy in several stages. The gain grows late in the course: early stages remain close to chance, while later stages reach about three-quarters accuracy on four outcomes. Only interaction and outcome data were used, no demographics, which lowers [[governance|governance]] cost but leaves [[equity-in-ai-education|equity]] questions untested. A course team can cut most of the catalog without losing much accuracy in practice if the subset is chosen by search rather than by vote. The work identifies resources that predict passing, not resources that teach well.

## Key Findings

1. **Which resources you keep matters more than keeping fewer.** The genetic selector matched or beat using every resource; the voting selector fell below the full set in several stages.
2. **A small subset can predict outcomes.** Twenty resources per stage, a small fraction of the catalog, were enough for accuracy comparable to or better than the full set.
3. **Prediction is weakest when early warning matters most.** Accuracy sat near chance in the first stage and climbed through the course, reaching about three-quarters by the end.
4. **The two selectors chose different resources.** The voting method favored core content; the genetic method mixed core content with forums, links, and other auxiliary types.
5. **Prediction leans on behavior, not demographics.** Interaction and outcome records alone fully supported the models, which lowers [[privacy|privacy]] exposure but leaves equity questions untested.
6. **Random Forest was the practical model choice.** It had the best median accuracy and was simple enough to explain, even though a [[machine-learning|neural network]] scored slightly higher on a secondary ranking measure.
7. **A resource that predicts passing is not a proven teaching aid.** The study measures interaction with materials and final outcomes, not what students learned from any resource.

## What the study did

The data are the Open University Learning Analytics Dataset: 28,785 students across 22 courses from 2013 to 2014, with four outcomes (distinction, pass, fail, withdraw). Each course was split into ten stages at ten-percent completion, so a prediction at the first stage uses only early interactions. Every resource a student clicked is a feature; the study fixes the shortlist at 20 resources per stage for comparability. Two selection methods were compared: a voting ensemble of standard selectors (mutual information, a rank test, recursive elimination, forward selection, and tree-based selection) and a genetic algorithm that searches directly for good subsets. Several classifiers were tested; Random Forest was carried forward because it had the best median accuracy and was easier to explain, though a neural network had a slightly higher median AUC. Demographic fields were excluded on [[ethics|ethical grounds]], leaving interaction and outcome records. Nine intervals separate the stages, and predictions at a stage use only interactions up to that point. The code is public.

## What they found

With the voting selector, accuracy rose from about 45% at the first stage to 67% at the final stage, but it was at least two points below using every resource in the early and final stages. The genetic selector started near 52% and reached 74% at the final stage, at least three points above the full-set baseline across stages, with differences significant in the later stages. In the illustrative course the genetic selector improved accuracy by about 27% at some stages and five to ten points at others. The resource choices differ. Voting drew about half its picks from oucontent, core notes and multimedia, with forums recurring. Genetic split its picks between oucontent and generic resource materials and also chose links and subpages; across course-stage pairs, collaborative resources were among the most frequently chosen. On the EEE2014J course the genetic shortlist beat the full set at every stage. The paper also reports that the genetic selector's advantage is not only a better score: its shortlists spread across more resource types, which the authors read as a more robust model of course use.

## What it means for course teams

The study identifies resources whose interaction pattern predicts the final result; it does not show that they teach better. A resource can predict passing because strong students seek it out, because it is required, or because it holds the main explanation. The early stages are where an early-warning system needs the most, and where both selectors are weakest. Because the useful subset changes by stage, review a shortlist at each checkpoint rather than set one list for the course. The 20-resource budget is for comparability and interpretability, not a finding that 20 is optimal. Excluding demographics makes the model easier to govern, but it also means the study cannot test whether a shortlist disadvantages a group. The practical use is a conversation starter: these materials carry the signal; what do they ask students to do, and what is missing? A shortlist can also expose coverage gaps: a course built on lecture notes alone may show a narrow set of predictors. That question belongs to [[learning-analytics]] and [[curriculum-design]], not to a teaching-quality ranking.

## What this means for practice

- **Instructors.** Read a resource shortlist as a prompt to ask what the resource asks students to do, not as evidence that other materials are dispensable.
- **Learning analytics designers.** Select and validate features at each course stage against the full-set baseline; a voting ensemble can look efficient while costing accuracy.
- **Curriculum designers.** Check which resource types the selector keeps at each checkpoint; a shortlist dominated by lecture notes may signal a gap in [[formative-assessment|formative]] or collaborative work.
- **Administrators.** Interaction logs the institution already holds can support a course review without new instrumentation or demographic data; document the limits before using them.
- **Researchers.** Compare selection methods on the same data and report the resource sets, not only the best accuracy; the methods disagree.

## Limitations

- One institution, one dataset from 2013 to 2014, one platform and taxonomy; other course designs may yield different shortlists.
- The fixed 20-resource budget was not tested against other sizes or per-course budgets.
- Resource types are labels in the dataset; the study never inspects the materials, so it cannot say why it predicts.
- The illustrative course was chosen for cohort size and outcome balance; its 27% gain is not an average.
- Outcomes are pass, fail, and withdrawal, not learning; prediction is not evidence of teaching quality.

## Citation

Martínez-Martínez, A., Montoliu, R., & Remolar, I. (2026). [*Determining Valuable E-Learning Resources through Feature Selection for Prediction Based on Student Interactions*](https://doi.org/10.1016/j.ijaied.2026.100017). *International Journal of Artificial Intelligence in Education*.
