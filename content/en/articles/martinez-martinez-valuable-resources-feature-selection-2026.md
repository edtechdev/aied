---
title: "Determining Valuable E-Learning Resources through Feature Selection for Prediction Based on Student Interactions"
doi: "10.1016/j.ijaied.2026.100017"
source_url: "https://doi.org/10.1016/j.ijaied.2026.100017"
created: "2026-12-12T11:40:00-05:00"
updated: "2026-12-14T18:05:00-05:00"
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

---

> **Synthesis:** Martínez-Martínez, Montoliu and Remolar ask a narrower question than most [[learning-analytics|learning analytics]] work: not which students will pass, but which *course resources* carry the predictive signal. Using the Open University Learning Analytics Dataset (28,785 students, 22 courses) and only interaction and outcome data — no demographics — they split each course into ten stages and compare two ways of keeping 20 resources out of a catalogue that averaged about 287 by the final stage: a voting ensemble of five selectors, and a genetic algorithm searching subsets directly. The genetic selector beat the full-feature baseline and the voting selector, which was worse than using every resource in every stage. Both improved from first to last stage, reaching about 70% accuracy on a four-way outcome across just a fraction of the materials.

## Key Findings

1. **Reducing to 20 resources can help, but the selection method decides whether it does.** The voting selector (mutual information, Kruskal-Wallis, RFECV, forward selection with SVM, and tree-based selection) fell at least 2% below the no-selection baseline in early and final stages. The genetic selector instead improved on the baseline in almost every stage and outperformed voting by up to 8% on average.
2. **Twenty resources is a small slice of a course's materials.** The paper fixes the budget at 20 features for comparability rather than fitting it per course, across an average of about 287 resources in the final stage and 20 resource types. Prediction therefore rests on a deliberately small, interpretable slice of the catalogue, which is what makes the result usable by a course team ([[curriculum-design|curriculum design]]).
3. **Accuracy climbs with course stage, and interaction breadth narrows.** The number of unique resources students touch falls from the first stage to the last, and accuracy rises from roughly 50% early to about 70% late. Early prediction — the case an early-warning system cares about — is where this method is weakest, and the authors say so ([[student-support-and-success|student support and success]]).
4. **Core content dominates, and the selectors disagree about everything else.** The voting selector drew about half its picks from `oucontent` (lecture notes, study guides, multimedia) and used only about half the resource types; the genetic selector split its choices between `oucontent` and generic `resource` materials while also selecting `url` and `subpage` types.
5. **Random Forest was the model carried forward.** Across all stages Random Forest had strong median accuracy, with CNN ahead on median AUC; the authors chose Random Forest for balanced performance and interpretability rather than for a metric win.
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

Martínez-Martínez, A., Montoliu, R., & Remolar, I. (2026). [*Determining Valuable E-Learning Resources through Feature Selection for Prediction Based on Student Interactions*](https://doi.org/10.1016/j.ijaied.2026.100017). *International Journal of Artificial Intelligence in Education*.
