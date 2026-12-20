---
title: "From Rationale to Integration: A Systematic Review of Indicators in Student-Facing Learning Analytics Systems in Higher Education"
created: "2026-12-20T04:05:00-05:00"
updated: "2026-12-20T12:25:00-05:00"
published: "2026-11-28"
type: article
authors: ["Yücepur, V.", "Misiejuk, K.", "Jivet, I."]
venue: "Technology, Knowledge and Learning"
doi: "10.1007/s10758-026-10047-y"
source_url: "https://doi.org/10.1007/s10758-026-10047-y"
evidence_context: educational
page_kind: [synthesis]
research_method: [literature review]
methods: [meta-analysis-systematic-review]
discipline: [learning sciences]
level: [higher ed]
audience: [learning analytics designers, researchers, instructors]
technology: [learning-analytics]
sources: ["raw/papers/yucepur-student-facing-learning-analytics-indicators-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [assessment, feedback, feedback-literacy, higher-ed, learning-analytics, meta-analysis-systematic-review, privacy, self-regulated-learning, visualization]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Yücepur et al. (2026) trace how indicators are selected, computed, and delivered in student-facing [[learning-analytics]] systems in [[higher-ed|higher education]]. Following [[meta-analysis-systematic-review|PRISMA]], they screen 5,402 records and analyze 38 distinct systems published over the past decade. Indicator selection is justified mainly by prior literature or not at all, with theory and human-centered design rare; most indicators are simple counts computed from log and [[assessment|assessment]] data and serve descriptive purposes; and dashboards are by far the dominant delivery route, with nudges, recommendations, rule-based [[feedback|feedback]], prediction, and early warnings used far less. The authors conclude that indicator development often lacks explicit theoretical grounding and a learner-centered perspective, and that more complex indicators must be balanced with transparency. The review is descriptive, mapping design choices across published systems without estimating their effects on learning, and it reports no inter-rater reliability for its coding. The authors also call for indicators more closely tied to learning constructs, though the review cannot show whether such indicators improve learning.

## Key Findings
1. **Indicator selection is weakly justified.** More than a quarter of systems offered no explicit rationale, and prior literature was the most common justification when one was given.
2. **Theory-based justification is rare.** Only six of the 38 systems used educational theory, most often [[self-regulated-learning|self-regulated learning]].
3. **Logs and assessments supply most indicators.** Most systems relied on a single data source, and log data was the most common input.
4. **Simple indicators dominate.** Counting events was the typical computation; complex, model-based indicators appeared in about half the systems, and multimodal data were used only to build complex indicators.
5. **Analytics remain descriptive.** Most systems described what had happened rather than diagnosing causes, predicting outcomes, or prescribing next steps.
6. **Dashboards are the default interface.** Nudges, recommendations, rule-based feedback, grade prediction, and early warning systems appear far less often.
7. **Diagnostic and predictive purposes are marginal.** Only a handful of systems attempted either, and just one combined all four analytical purposes.

## Justifying an indicator

The review codes four rationales. Literature grounded indicator selection in 21 systems (55.3%), human-centered design in eight (21.1%), educational theory in six (15.8%), and data-based predictive analysis in five (13.2%). Eleven systems (28.9%) gave no explicit rationale. Fifteen (39.5%) used a single rationale, twelve (31.6%) combined several, and only one combined three.

Theory was the thinnest strand. Self-regulated learning theory accounted for four of the six theory-based cases (10.5%), with emotions, goal orientation, and feedback theory each appearing once. The authors note that many studies discuss theory in their background but rarely describe how it was operationalized in the indicator itself. Human-centered work usually validated an existing design rather than driving selection, which the authors link to the time participatory methods require. They also flag a data-based trap: choosing whatever predicts best can produce indicators that are statistically strong but educationally opaque.

## From clicks to constructs

Log data fed indicators in 27 systems (71.1%), assessment data in 14 (36.8%), multimodal data in seven (18.4%), self-report in four (10.5%), observational data in three (7.9%), and student profiles in two (5.3%). Twenty-four systems (63.2%) used a single source; only five combined more than two.

Computation was mostly simple: 28 systems (73.7%) used simple indicators such as event counts, 19 (50.0%) used complex ones, and nine (23.7%) used both. Multimodal data appeared only in complex indicators (18.4% of systems), reflecting how much processing sensor data needs, while log data supplied simple indicators in 65.8% of systems. A simple example is counting video views; a complex example is using process mining to group students into time-management profiles.

The analytical purpose followed the same pattern: descriptive analytics in 35 systems (92.1%), prescriptive in 12 (31.6%), predictive in seven (18.4%), and diagnostic in four (10.5%). One system addressed all four.

## How indicators reach students

Dashboard [[visualization|visualization]] delivered indicators in 31 systems (81.6%), most often as charts or widgets. Nudges appeared in nine (23.7%), recommendations in seven (18.4%), rule-based [[feedback|feedback]] text and grade prediction in five each (13.2%), and early warning systems in three (7.9%). Seventeen systems used dashboard visualization alone.

Because most systems served descriptive purposes, the burden of interpretation falls on students. The authors argue that reading a dashboard requires visualization literacy, and turning it into action requires [[feedback-literacy|feedback literacy]]; making processes visible is not the same as supporting a decision. They see a gradual move toward prescriptive analytics, with dashboards absorbing recommendations and nudges. But prediction and diagnosis remain scarce, and the review offers no evidence that any delivery mode improves learning. Questions of [[privacy]] and equity also matter: self-report and multimodal data raise consent and access questions, and sensitive data such as gender, age, and race should be handled with caution.

## What this means for practice

- **Learning analytics designers.** Give each indicator a stated rationale and tie it to a construct before choosing the data. The common weakness is an indicator that exists because the log makes it easy.
- **Educational technology developers.** Build explanations into complex indicators: the data source, the computation, and what a student should do. Transparency is the price of complexity.
- **Instructors.** Ask whether students can read the dashboard before assigning it. Visualization and feedback literacy are prerequisites the review finds assumed rather than taught.
- **Researchers.** Report coding reliability and test whether indicators change behavior or learning; the current evidence base is a descriptive map of 38 systems.
- **Administrators.** Set consent, opt-out, and data-minimization rules before deploying predictive or multimodal indicators; sensitive attributes and sensor access raise equity issues.

## Limitations

- The corpus is 38 systems from 41 English-language, peer-reviewed, empirical studies in higher education, published 2012–2024.
- The review is descriptive: it maps indicator choices across published systems and offers no estimate of whether indicators improve learning or behavior.
- Extraction was carried out mainly by one author, and no inter-rater reliability statistic is reported.
- Category counts are not mutually exclusive, so the percentages can overlap rather than sum to a whole; the paper also describes six integration approaches while listing seven, including teacher-written text feedback.
- Some patterns rest on small numbers: theory-based rationale appears in six systems, and only one combined all four analytical purposes.
- Indicator terminology is inconsistent, so a search built on the term "indicator" may miss systems labeled otherwise.

## Citation

Yücepur, V., Misiejuk, K., & Jivet, I. (2026). [From Rationale to Integration: A Systematic Review of Indicators in Student-Facing Learning Analytics Systems in Higher Education](https://doi.org/10.1007/s10758-026-10047-y). *Technology, Knowledge and Learning*.
