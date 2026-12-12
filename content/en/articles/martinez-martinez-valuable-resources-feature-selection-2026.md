---
title: "Determining Valuable E-Learning Resources through Feature Selection for Prediction Based on Student Interactions"
doi: "10.1016/j.ijaied.2026.100017"
created: "2026-12-12T11:40:00-05:00"
updated: "2026-12-12T11:40:00-05:00"
type: article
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
---

> **Synthesis:** Martínez-Martínez, Montoliu and Remolar ask a narrower question than most [[learning-analytics|learning analytics]] work: not which students will pass, but which *course resources* carry the predictive signal. Using the Open University Learning Analytics Dataset (28,785 students, 22 courses, 2013–2014) and only interaction and outcome data — no demographics — they split each course into ten stages and compare two ways of keeping 20 resources out of a catalogue that averaged 286.91 by the final stage: a voting ensemble of five scikit-learn selectors, and a genetic algorithm searching subsets directly. The genetic selector beat the full-feature baseline by 5–10% and the voting selector by up to 8%, while the voting selector was worse than using every resource in every stage. Both improved 22 percentage points from first to last stage, reaching about 70% accuracy on a four-way outcome across just a fraction of the materials.

## Key Findings

1. **Reducing to 20 resources can help, but the selection method decides whether it does.** The voting selector (mutual information, Kruskal-Wallis, RFECV, forward selection with SVM, and tree-based selection) reached 45% average accuracy at the 10% stage and 67% in the final stage, yet fell at least 2% below the no-selection baseline in the early and final stages with 95% confidence. The genetic selector (200 genomes, 125 iterations, survival rate 0.5, mutation 0.2) instead improved on the baseline in almost every stage — around 27% on the illustrative EEE2014J course, with stage-level gains of 5% to 10% — and outperformed voting by as much as 8% on average at every stage ([[learning-analytics|learning analytics]]).
2. **Twenty resources is 5% to 15% of a course's materials.** The paper fixes the budget at 20 features for comparability rather than fitting it per course, and reports courses with an average of 286.91 resources in the final stage (SD 144.04) across 20 resource types. Prediction therefore rests on a deliberately small, interpretable slice of the catalogue, which is what makes the result usable by a course team ([[curriculum-design|curriculum design]]).
3. **Accuracy climbs with course stage, and interaction breadth narrows.** The number of unique resources students touch falls by about 110 between the first and last stage, and accuracy rises from roughly 50% on the four-way outcome early to about 70% late. Early prediction — the case an early-warning system cares about — is where this method is weakest, and the authors say so ([[student-support-and-success|student support and success]]).
4. **Core content dominates, and the selectors disagree about everything else.** The voting selector drew about 50% of its picks from `oucontent` (lecture notes, study guides, multimedia) and used only 10 of the 20 resource types; the genetic selector split its choices between `oucontent` and generic `resource` materials (over 50% together) while also selecting `url` and `subpage` types, with `oucollaborate` the second most frequent across all course-stage pairs. What a selector finds depends on whether it aggregates agreement or searches for fit ([[personalized-learning|personalized learning]]).
5. **Random Forest was the model carried forward.** Across all stages its median accuracy was 0.632456, ahead of CNN (0.620070), SVM (0.626130), XGB (0.621707) and KNN (0.600331); the CNN had the higher median AUC (0.816646 against 0.800643), and the authors chose Random Forest for balanced performance and interpretability rather than for a metric win.
6. **Behavioral data alone supports the prediction.** Demographics were excluded on ethical grounds, and only performance and interaction tables were used, so the result is a model an institution can run without collecting protected attributes — at the cost of everything demographic data would have added ([[privacy|privacy]]).

## What this means for practice

- **Instructors.** Treat the resource list as a hypothesis about what matters, not a ranking of quality: the study identifies resources that predict passing, and explicitly does not assess whether those resources teach well. Quizzes and collaborative tools showed up among the recurring types, which is consistent with formative checking and peer interaction mattering, but the paper measured prediction, not learning ([[formative-assessment|formative assessment]]).
- **Learning analytics designers.** Select features per course-stage, not once per course: the same resource pool produced different useful subsets at different points, and a selector tuned for one stage did not transfer unchanged. Validate a reduced feature set against the full-set baseline before shipping it — the voting selector's reduction read as an efficiency gain while it was a 2% accuracy loss ([[explainable-ai|explainable AI]]).
- **Researchers.** Prefer a search-based selector when the goal is predictive performance and an ensemble when the goal is a defensible, auditable shortlist; the paper's own comparison shows those two goals produce different resource sets, and reporting only the better accuracy hides the disagreement ([[research-methods-aied|research methods]]).
- **Administrators.** Interaction logs an institution already holds can rank materials without new instrumentation or demographic collection, which lowers the governance cost of a course-review pipeline ([[governance|governance]]).

## Limitations

- One dataset: the Open University's 2013–2014 courses, one institution, one platform, with its own resource taxonomy. The authors note the results may not transfer to courses with different pedagogical structure, resource types or learner populations.
- The fixed budget of 20 features may not be optimal for any given course or stage; the paper tests one threshold and recommends adaptive or data-driven selection as future work.
- Resource types are inferred, not defined: the dataset's authors do not define the 20 types, so the taxonomy behind "oucontent dominates" is the researchers' reconstruction.
- No access to the resources themselves, so the study cannot say why a resource predicts outcomes; it identifies correlates, not mechanisms, and measures passing rather than learning.
- The illustrative course (EEE2014J) was chosen for cohort size and outcome balance, and per-course numbers such as the 27% gain are that course's, not an average.

## Citation

Alex Martínez-Martínez, Raul Montoliu, & Inmaculada Remolar (2026). [Determining Valuable E-Learning Resources through Feature Selection for Prediction Based on Student Interactions](https://doi.org/10.1016/j.ijaied.2026.100017). *International Journal of Artificial Intelligence in Education*. https://doi.org/10.1016/j.ijaied.2026.100017
