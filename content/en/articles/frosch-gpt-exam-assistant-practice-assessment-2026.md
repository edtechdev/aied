---
title: "Utilizing a GPT-based exam assistant to support practice and assessment in higher education: an exploratory study on learner engagement and perceptions"
created: "2026-12-20T07:43:00-05:00"
updated: "2026-12-20T12:25:00-05:00"
published: "2026-11-20"
type: article
authors: ["Frosch, K.", "Lindauer, F.", "Winkel, C."]
venue: "Educational technology research and development"
doi: "10.1007/s11423-026-10749-1"
source_url: "https://doi.org/10.1007/s11423-026-10749-1"
evidence_context: educational
page_kind: [evaluation]
research_method: [case study]
methods: [quantitative-research]
discipline: [business education]
level: [higher ed]
audience: [instructors, researchers, instructional designers]
technology: [generative-ai, conversational-ai, llm]
assessment: [feedback, automated-assessment]
sources: ["raw/papers/frosch-gpt-exam-assistant-practice-assessment-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [assessment, assessment-validity, automated-assessment, automated-question-generation, case-based-learning, conversational-ai, feedback, generative-ai, higher-ed, human-in-the-loop-ai, learning-analytics, llm, student-engagement, teacher-role, undergraduate-education]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Frosch et al. (2026) asked whether a GPT-based exam assistant (EA) used for practice and a graded assignment could match instructor-authored Moodle quizzes on [[student-engagement|engagement]] and perceived fairness while asking less of [[teacher-role|instructors]]' authoring time. The EA ran on a commercial [[generative-ai|generative AI]] model grounded in the course reader, posed open-ended questions with immediate [[feedback]], and supported [[automated-assessment|automated scoring]] under [[human-in-the-loop-ai|instructor review]]. The design is an exploratory classroom evaluation rather than an experiment: 30 [[undergraduate-education|undergraduate]] business students at a German [[higher-ed|university]] used the EA in the first phase of a blended module and Moodle quizzes in the second, and the comparison is descriptive, drawing on [[learning-analytics|learning analytics]], logs from 224 EA sessions, and post-assessment surveys completed by 16 and 23 students. Practice intensity was comparably high in both modes, students fully completed about 40% of their EA runs, and perceived fairness was high in both formats. Students still preferred Moodle quizzes for future graded [[assessment|assessments]], which the authors attribute to the free-text question format and the time pressure it created rather than to fairness. The authors caution that the sample is small, the formats ran in sequence on different topics, and a technical failure forced a model change mid-exam.

## Key Findings
1. **Practice intensity was similar in both formats.** Most surveyed students reported practicing between half an hour and two hours a week in either format.
2. **Students used the EA more than earlier [[conversational-ai|chatbot]] studies report.** About 40% of launched sessions ran through to the final case study.
3. **Progress was uneven.** Roughly two thirds of launches reached the case study, and many students viewed questions rather than answering them.
4. **Fairness was rated high in both modes.** Students reported understanding their grades and accepted the grading criteria at similar levels in each phase.
5. **Time pressure was the largest fairness gap.** Students were less likely to agree they had enough time to answer the EA questions than the Moodle ones.
6. **Students preferred Moodle for graded work.** For future graded assignments most wanted Moodle quizzes, though one third accepted either format or preferred the EA.
7. **The assistant roughly halved authoring effort.** Instructors estimated the EA took about half the authoring time of the Moodle version.

## The assistant and the comparison it set up

The EA was configured by system prompt on an off-the-shelf [[llm|GPT]] model, with the module's 135-page lecture reader as its knowledge base. Questions were produced by [[automated-question-generation|automated generation]]: four free-text items and a closing [[case-based-learning|case-based]] question, with feedback after every task and a summary flagging the strongest answer. Instructors reviewed every EA-generated score and adjusted it where needed; six students requested manual grading, four over technical problems, two over disagreement. The comparison was the instructor-authored Moodle set of drag-and-drop, numerical and multiple-choice items plus a small share of free-text questions. The same students took both phases, EA first, on different topics, and the graded assignments differed in delivery: supervised on site for the EA, take-home for Moodle. The paper reports no random assignment and calls the comparison descriptive.

## What the logs showed about practice

Across the module, 224 EA sessions launched, roughly seven to eight attempts per student, 88 of them on the day before the exam, when students averaged about three attempts each. Students answered the first question in 52.7% of launches, reached the case study in 65.2%, and completed a full run in 40.6%. Responses averaged about 50 words, and the logs held more than 40,000 words of learner input. In the Moodle phase students made 181 attempts, between 53 and 67 per exercise and about six per student, which the authors call comparable given three public-holiday days. Moodle records show attempts but not depth, so how far students worked, and whether they wrote answers, is unknown. Most surveyed students in both phases reported practicing between 30 minutes and two hours a week.

## Fairness, preference, and the cost of free text

On a 10-point scale, median informational fairness was 8.5 with the EA and 9.0 with Moodle, median procedural fairness 8.1 and 8.9, and the general fairness rating 8.0 in both. The gap the authors stress concerns time: students were less sure they had enough time to answer the EA questions (median 7.5) than the Moodle ones (10.0). Every EA question required a written answer, against about one fifth of Moodle items, and the EA ran into a system failure during the exam and was restarted on a second model with 15 extra minutes and a five-percentage-point bonus. Preference split the same way: more than half of the 23 students surveyed after the second phase preferred the EA or rated both formats equally suitable for practice, but for graded assignments most preferred Moodle quizzes. Instructors retrospectively put Moodle at about 50 person-hours for three practice assignments and the graded assessment, against 25 to 30 for the EA. Where engagement and fairness look comparable, the authors conclude, the choice becomes a workload decision.

## What this means for practice

- **Instructors.** Align chatbot practice with the graded assessment and tell students so; the authors attribute the higher-than-typical use to that alignment, not to the tool.
- **Instructional designers.** Do not treat free-text as the neutral choice. All-written items carried a time penalty, and students preferred Moodle for timed graded work.
- **Administrators.** Weigh authoring effort, not only outcomes: the saving was instructor time, and learning was not tested here.
- **Researchers.** Compare formats with validated outcome measures and counterbalanced designs; this comparison is descriptive and the phases differed in topic and order.

## Limitations

- One undergraduate business course, 30 students at a single German university; the authors call the sample context-specific and note that the close instructor support may not scale.
- Fixed sequence on different topics with no counterbalancing, so order, topic difficulty and prior knowledge cannot be separated from format effects.
- No random assignment, and all participants shared one classroom, so their responses may not have been fully independent.
- Learning outcomes were not compared, and the assessments' reliability and [[assessment-validity|validity]] were not formally established.
- Detailed usage data exist only for the EA; Moodle attempts say nothing about depth of practice. Workload estimates were retrospective, and a system failure forced an unplanned model and platform switch mid-exam.

## Citation

Frosch, K., Lindauer, F., & Winkel, C. (2026). [Utilizing a GPT-based exam assistant to support practice and assessment in higher education: an exploratory study on learner engagement and perceptions](https://doi.org/10.1007/s11423-026-10749-1). *Educational Technology Research and Development*. Advance online publication.
