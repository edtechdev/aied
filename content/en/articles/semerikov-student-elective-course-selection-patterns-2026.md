---
title: "Student elective course selection patterns and satisfaction determinants identified through educational data mining"
created: "2026-12-21T19:09:55-05:00"
updated: "2026-12-21T19:09:55-05:00"
published: "2026-02-02"
type: article
authors: ["Serhiy O. Semerikov", "Olha V. Bondarenko", "Pavlo P. Nechypurenko", "Tetiana A. Vakaliuk", "Iryna S. Mintii"]
venue: "Scientific Reports"
doi: "10.1038/s41598-026-37712-7"
source_url: "https://doi.org/10.1038/s41598-026-37712-7"
evidence_context: educational
page_kind: [evaluation]
research_method: [survey]
methods: [mixed-methods-research]
discipline: [learning sciences]
level: [higher ed, undergraduate, graduate]
audience: [administrators, instructors, learning analytics designers, researchers]
foundations: [curriculum-design]
pedagogy: [student-experience, career-development-and-readiness]
technology: [learning-analytics]
ethics: [privacy, digital-divide]
sources: ["raw/papers/semerikov-student-elective-course-selection-patterns-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [career-development-and-readiness, curriculum-design, digital-divide, learning-analytics, mixed-methods-research, personalized-learning, privacy, recommender-systems-and-learning-paths, student-experience]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Semerikov et al. (2026) used educational data mining to examine how students choose electives and what predicts their satisfaction at [[higher-ed|Kryvyi Rih State Pedagogical University]] in Ukraine, where the individual educational trajectory framework reserves a substantial share of credits for student-selected courses. The [[mixed-methods-research|mixed-methods]] study combined a survey of 1,089 students, K-means clustering, multiple regression, and thematic analysis of open-ended Ukrainian-language responses. The authors identify four student segments (career-focused pragmatists, content enthusiasts, process-sensitive selectors, and balanced optimizers) and report that alignment with expectations, information availability before selection, teaching quality, [[career-development-and-readiness|career relevance]], and variety of offerings predict overall satisfaction. Predictor profiles differ by segment, which the authors treat as evidence that uniform support for [[curriculum-design|curriculum design]] and [[student-experience]] will serve students unequally. They connect these patterns to concerns about [[privacy]] and the [[digital-divide]], then propose a five-layer [[learning-analytics|learning analytics]] framework for personalized course selection support. The framework is derived from patterns in one institution's self-reported data and has not yet been tested.

## Key Findings

1. Students approach elective selection through four distinct profiles rather than one shared strategy, and those profiles differ in what they prioritize and how satisfied they are.
2. Career relevance, topic interest, and instructor reputation are the considerations students cite most often, while peer recommendations and faculty advisor guidance are cited far less.
3. Satisfaction is moderate overall and is consistently higher for course content and teaching quality than for administrative aspects such as registration, timing, and support.
4. Alignment with expectations and the availability of information before selection are the strongest predictors of overall satisfaction, ahead of teaching quality, career relevance, and variety of offerings.
5. Predictor profiles vary by segment: career relevance dominates for career-focused pragmatists, teaching quality and content for content enthusiasts, and information and process ease for process-sensitive selectors.
6. Process-sensitive selectors, who are concentrated among first- and second-year students, report the lowest satisfaction and are most affected by administrative friction.

## Four distinct student segments

K-means clustering on seven standardized satisfaction dimensions, testing k = 2 to k = 8, produced a four-cluster solution with a silhouette coefficient of 0.47. Career-focused pragmatists (32%) select for career relevance and rate profession-specific electives (M = 3.87) above general electives (M = 2.98). Content enthusiasts (27%) choose by topic interest and rate course content (M = 4.12) and teaching quality (M = 3.98) highly. Process-sensitive selectors (24%) report the lowest overall satisfaction (M = 2.89), with particularly low ratings for registration systems (M = 2.32) and selection timing (M = 2.41). Balanced optimizers (17%) weigh several factors and report the highest satisfaction (M = 3.95). Segments also concentrate by program: career-focused pragmatists are overrepresented in Natural Sciences (41%) and Foreign Languages (38%), while content enthusiasts are overrepresented in Humanities (35%) and Arts (33%).

## Predictors, segments, and what averages hide

The regression model explained 63% of variance (R2 = 0.63, adjusted R2 = 0.62, F(7, 1081) = 263.4). Five dimensions predicted satisfaction: alignment with expectations, information availability before selection, teaching quality, relevance to career goals, and variety of offerings. Registration system usability and timing did not reach significance. Segment-specific regressions differed: career relevance led for career-focused pragmatists (β = 0.42), teaching quality and course content quality for content enthusiasts (β = 0.38 and β = 0.31), information availability and process ease for process-sensitive selectors (β = 0.36 and β = 0.29), and alignment, information, and variety for balanced optimizers (β = 0.29, β = 0.27, β = 0.25). Satisfaction also varied by program: Arts students reported higher satisfaction (M = 3.78) than Natural Sciences students (M = 3.12), and Arts programs offered 0.18 elective courses per student against a university average of 0.11. Qualitative responses echo the tension. Among 847 non-empty responses, substantive feedback most often concerned course relevance (32%) and information quality (27%), and 10% raised concerns about selection agency.

## From patterns to a support framework

The authors translate these results into five design principles (segment-aware personalization, information quality prioritization, expectation-outcome alignment, career pathway integration, and process accessibility) and a five-layer architecture: data collection, analytics, personalization, interface, and feedback. Segment membership determines what information each student sees; the analytics layer repeats the clustering and regression approach; the feedback layer collects post-selection satisfaction to refine classification. The authors present this as a bridge from descriptive data mining to system design, unlike theory-driven frameworks. Work on [[recommender-systems-and-learning-paths|recommender systems]] suggests that segment-aware weighting could be embedded in collaborative filtering, and the authors propose combining it with language-model analysis of course descriptions. Ethically, the same measures used to sort students would drive [[personalized-learning|personalized course recommendations]], and the authors call for transparent recommendation logic, fairness monitoring across programs, and [[digital-divide|access safeguards]]. No prototype or user test is reported, so the architecture is a proposal rather than a validated tool.

## What this means for practice

- **Institutions.** Improve pre-selection information before adding other interventions: detailed syllabi, course content descriptions, and expected outcomes address the strongest modifiable predictor.
- **Administrators.** Audit registration timing, usability, and support as a separate track, because the students least satisfied with the elective system are reacting to process friction that an overall model discounts.
- **Learning analytics designers.** Treat segment labels as a design hypothesis rather than a diagnosis: show why a recommendation appears, keep students free to choose otherwise, and log consent for reuse of satisfaction data.
- **Researchers.** Test the five-layer framework against uniform support in implementation or randomized studies, and include enrollment, completion, and grades as outcomes.

## Limitations

- The design is cross-sectional and self-reported at a single institution, so it cannot establish that satisfaction predictors cause satisfaction or that segments are stable over time.
- The 31% response rate leaves open selection bias toward students with stronger views about the elective system.
- Satisfaction is only one outcome; the study does not link selection patterns to enrollment, completion, grades, or career outcomes.
- The framework derived from the data awaits empirical validation, and the authors call for randomized comparisons with uniform approaches.

## Citation

Semerikov, S. O., Bondarenko, O. V., Nechypurenko, P. P., Vakaliuk, T. A., & Mintii, I. S. (2026). [Student elective course selection patterns and satisfaction determinants identified through educational data mining](https://doi.org/10.1038/s41598-026-37712-7). Scientific Reports, 16(1), 6965.
