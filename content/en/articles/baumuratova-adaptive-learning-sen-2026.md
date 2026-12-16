---
title: "An AI-based dynamic adaptive learning model for learners with special educational needs"
created: "2026-12-16T13:10:00-05:00"
updated: "2026-12-16T13:10:00-05:00"
type: article
authors: ["Sholpan Baumuratova", "Tamara Zhukabayeva", "Lyazzat Zhaidakbayeva", "Dilaram Baumuratova"]
venue: "Frontiers in Education, 11, 2017009"
published: "2026-12-11"
doi: "10.3389/feduc.2026.2017009"
source_url: "https://doi.org/10.3389/feduc.2026.2017009"
sources: ["raw/papers/baumuratova-adaptive-learning-sen-2026.md"]
confidence: medium
evidence_context: educational
technology: [adaptive-learning, personalized-learning, llm, rag]
assessment: [learning-gains]
methods: [quantitative-research]
ethics: [universal-design-for-learning, accessibility, inclusive-learning, assistive-technology]
discipline: [cs education, vocational education]
level: [special education]
audience: [instructors, instructional designers, administrators, researchers]
page_kind: [evaluation]
research_method: [experiment]
contributors: [editor]
source_depth: full text
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-16"
    agent: hermes-agent
verified: [citation, numbers]
---

> **Synthesis:** Baumuratova et al. (2026) built and tested E-Inclusion, an [[adaptive-learning|adaptive learning]] model for [[inclusive-learning|inclusive learning]] that combines [[universal-design-for-learning|universal design for learning]], the Felder–Silverman account of learning preferences and a [[personalized-learning|personalized learning]] design framework with an AI adaptation engine. In a 15-week random-assignment experiment with students in [[special-education|special education]] across two [[vocational-education|college programs]] in Kazakhstan, they compared a [[cs-education|Computer Science]] course taught with the platform against the same course taught traditionally. Both groups gained; the experimental group gained more, and the authors report a large adjusted effect after accounting for pre-test scores. The design is [[quantitative-research|quantitative]] and narrow — one subject, two colleges and a single cohort — and the authors call for larger trials. For practitioners the useful part is the architecture: [[assistive-technology|assistive tools]] sit in a permanent [[accessibility|accessibility]] layer, a rule-based module and decision tree set task difficulty, and a [[rag|retrieval-augmented generation]] pipeline feeding an [[llm|LLM]] restyles content inside teacher-approved bounds. Treat the measured [[learning-gains|gains]] as promising but provisional.

## Key Findings

1. **The experimental group gained more.** Over 15 weeks its mean score gain exceeded the control group's, and the advantage held after adjusting for pre-test scores.
2. **Both groups improved.** Scores rose under both conditions, so the platform was not the only source of progress.
3. **Accessibility was held constant.** Both groups had text-to-speech, speech-to-text and visual supports on the tests, so the contrast targets adaptive content.
4. **Teacher and schedule were matched.** Both groups shared the teacher, curriculum, lesson duration and offline format, and the platform ran only during lessons.
5. **The adjusted effect was large.** After controlling for pre-test scores, group membership explained a substantial share of post-test variance.
6. **Teacher oversight was designed in, not measured.** Teachers could review, modify or withhold generated material, but their decisions went unrecorded, leaving the contribution unestimated.
7. **The evidence is bounded.** Two colleges, one subject and no students with intellectual developmental difficulties make the result preliminary by the authors' own account.

## The E-Inclusion model

[[universal-design-for-learning|Universal design for learning]] supplied the accessibility foundation through multiple means of representation, engagement, and action and expression. The four-dimension Felder–Silverman model, measured with the 44-item Index of Learning Styles, described initial preferences, and a personalized learning design framework connected objectives, activities and assessment. Preferences were starting points, not fixed categories.

An AI layer sits on top. A rule-based module maps accessibility requirements to supports; a decision tree sets task difficulty from accuracy, completion time and error patterns; and a [[rag|retrieval-augmented generation]] search over platform materials in Python, Computer Science and JavaScript feeds a Google Gemini [[llm|large language model]] that rewrites explanations, examples and questions. Generated material was prepared before lessons and shown only after teacher approval; answers to student questions appeared in real time and were reviewed afterward.

## The experiment

Fifty students were recruited by purposive sampling from two colleges in Astana: L. N. Gumilyov Eurasian National University College and Astana IT University LLP College. Selection required an inclusive setting, no prior AI-based adaptive tool use and parental consent. A teacher not involved in instruction assigned them randomly by computer within each institution, giving 25 per group, with 15 from Gumilyov and 10 from Astana IT in each. Groups were similar in age, gender and SEN category.

The course ran for 15 weeks under the same teacher, curriculum, lesson duration and offline format. Weeks 2 to 5 covered basic material, weeks 6 to 10 adapted content and difficulty, and weeks 11 to 14 added practical and project work; the platform was available only during lessons. Assessment used a 50-question Computer Science test scored 0, 1 or 2 points per item for a maximum of 100, with parallel pre-test and post-test versions. [[assistive-technology|Text-to-speech]], speech-to-text and visual supports were available to both groups and were not part of the intervention.

## What the results showed

Initial means were close: 56.76 for the experimental group and 57.12 for the control group. Post-test means were 69.24 and 65.32, giving mean gains of 12.48 and 8.20 points. Assumption checks broadly held, though the control group's pre-test distribution deviated from normality, which the paper says was weighed in interpretation.

ANCOVA with pre-test score as covariate found a significant group effect, F(1, 47) = 68.55, p < .001, with partial eta-squared of .593. Adjusted means were 69.40 and 65.16, a difference of 4.23 points (95% CI 3.20 to 5.26), and the raw post-test difference gave Cohen's d of 0.9104 and Hedges' g of 0.8961. The model accounted for 85.8% of post-test variance, which the authors note cannot be credited to the platform alone. The gap is roughly 4% of the 100-point scale, and the authors compare the raw effect with intelligent tutoring benchmarks while warning that designs differ.

## Accessibility and teacher oversight

Accessibility ran as a standing layer rather than an adaptation the system could withdraw. Text-to-speech, speech-to-text, adjustable font size, subtitles and Braille-adapted materials were governed by the student's needs, and the authors state that accessibility settings were not automatically limited by learning outcomes. When the decision tree lowered difficulty it stayed within the same learning objective, no topic was dropped and all students sat the same final assessment.

The model also keeps a [[human-in-the-loop-ai|human-in-the-loop]] step: teachers could read progress on a dashboard, revise proposed adaptations and approve generated material before students saw it, which the authors frame as support for the [[teacher-role|teacher's role]]. Because teachers' decisions and changes were not recorded, that contribution could not be estimated. Identifiers were pseudonymized, API requests carried no identifying data, communication used HTTPS and the API key sat on the server. Effects on teacher workload and early identification of difficulty were not measured.

## What this means for practice

- **Instructors.** Keep accessibility supports such as text-to-speech, captions and Braille materials on as a standing layer rather than tying them to scores, as E-Inclusion does.
- **Instructional designers.** Separate the accessibility layer from adaptive difficulty rules, and keep the learning objective fixed when lowering difficulty; the decision tree changed the path, not the goal.
- **Curriculum designers.** Build the adaptive pool from the course's own materials and define acceptable response formats; the platform generated explanations only from indexed content.
- **Educational technology developers.** Put teacher review in front of generated explanations and task examples, and plan for API cost and a connectivity fallback, which the authors flag as open concerns.
- **Researchers.** Use parallel pre-test forms, report adjusted means alongside raw effects, and log teacher corrections so the human-in-the-loop contribution can be estimated.

## Limitations

- The sample is 50 students, 25 per group, drawn by purposive sampling from two Astana colleges in one subject; power was adequate only for large effects, effect estimates may be imprecise, and the authors say the findings cannot be generalized to schoolchildren, university students, other subjects or rural areas.
- SEN categories were too small to compare: each group held roughly 3 to 7 students per category, so the average effect cannot be read as equal across visual, hearing, speech, motor and autism categories. Students with intellectual developmental difficulties were excluded, and the SEN-only sample leaves [[inclusive-learning|mixed-ability classrooms]] untested.
- The experiment measured learning success only, one of four indicators; participation, learning activity and personal progress were not evaluated, and teacher decisions went unrecorded, so the human-in-the-loop contribution is unassessed.
- The factual accuracy of generated material, its alignment with learning objectives and the number of teacher corrections were not systematically documented, and retrieval grounding does not remove the risk of hallucination.
- E-Inclusion depends on a commercial LLM API and a stable internet connection, raising questions about operating cost, reliability in under-resourced institutions and data privacy when processing happens abroad; WCAG compliance was not audited.

## Citation

Baumuratova, S., Zhukabayeva, T., Zhaidakbayeva, L., & Baumuratova, D. (2026). [*An AI-based dynamic adaptive learning model for learners with special educational needs*](https://doi.org/10.3389/feduc.2026.2017009). *Frontiers in Education, 11*, Article 2017009.
