---
title: "Directive, metacognitive, or a blend of both? A comparison of AI-generated feedback types on student engagement, confidence, and outcomes"
created: "2026-11-29T07:42:00-05:00"
updated: "2026-12-15T15:30:00-05:00"
type: article
authors: ["Alsaiari, O.", "Baghaei, N.", "Lodge, J. M.", "Noroozi, O.", "Gašević, D.", "Boden, M.", "Khosravi, H."]
published: "2026"
venue: "Computers and Education: Artificial Intelligence, 10, Article 100553"
source_url: https://doi.org/10.1016/j.caeai.2026.100553
doi: "10.1016/j.caeai.2026.100553"
sources: ['raw/papers/alsaiari-directive-metacognitive-feedback-types-2026.md']
source_depth: full text
confidence: medium
evidence_context: educational
research_method: [experiment]
page_kind: [evaluation]
level: [higher ed, undergraduate]
audience: [instructors, instructional designers, educational technology developers, administrators, researchers]
discipline: [cs education]
technology: [llm, generative-ai, adaptive-learning, edtech-platform, learning-analytics]
pedagogy: [metacognition, self-regulated-learning, reflection, student-engagement]
assessment: [feedback, ai-feedback-quality, formative-assessment, self-assessment]
methods: [rct, quantitative-research]
connected_concepts: [feedback, metacognition, self-regulated-learning, feedback-literacy, student-engagement, ai-feedback-quality]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-11-29"
    agent: hermes-agent
---

> **Synthesis:** Alsaiari and colleagues ran a semester-long [[rct|randomized controlled trial]] with 329 students in an introductory design and [[cs-education|programming]] course, assigning each one to AI-generated [[feedback|feedback]] that was directive, metacognitive, or a blend of both, then logging what students did next. Hybrid feedback drew the most revision at 27.5%, directive 21.1%, and metacognitive 12.1%, while time on task, self-rated confidence, and the quality of the revised resource did not differ across groups. More revision did not mean better work.

Directive feedback tells a student what to fix. [[metacognition|Metacognitive feedback]] asks the student to work out what to fix. Both can be generated at scale, yet they are rarely compared in the same course, on the same task, with the same students.

## Key Findings

- **The three types were different texts, not labels.** Reflective prompts per 100 words ran 4.45 for metacognitive, 2.20 for hybrid, and 0.01 for directive.
- **Hybrid drew the most revision and reflection alone the least.** 27.5% of students revised after hybrid feedback, against 21.1% under directive and 12.1% under metacognitive.
- **Reflection suppressed revision on its own.** Metacognitive students were significantly less likely to revise than either other group.
- **Adding concrete suggestions cost nothing.** Directive and hybrid did not differ on revision, so reflective prompts did not cancel the action explicit advice produced.
- **Engagement time, confidence, and work quality were flat.** None differed by condition, so dashboard metrics would have shown no effect.
- **Students can read feedback and choose not to act.** The metacognitive group spent comparable time with the feedback and revised least, a pattern the authors read as strategic non-action.

## How the study was run

329 students in a University of Queensland design and programming course worked on RiPPLE, an adaptive platform where students author and peer-review study resources. Coursework there counted for 10% of final grades across three four-week rounds over 12 weeks.

All feedback followed one three-part form: Summary, Strengths, and Suggestions for Improvement. Summary and Strengths were held constant, so only the Suggestions section varied by condition. The platform assigned students to directive (110), metacognitive (110), or hybrid (109) at first login according to login order, and each stayed in that condition. The design was between-subjects.

Outcomes came from platform logs (time to resubmission, whether a revision happened, task-flow transitions), a 1 to 5 confidence self-rating, and resource quality scores.

## Three feedback types, three different texts

Analysis was restricted to the Suggestions segment. Reflective prompts per 100 words came out at 4.45 for metacognitive, 2.20 for hybrid, and 0.01 for directive, F(2, 1024) = 3329.39, η² = .867. Imperatives ran the other way: 2.91 for directive, 1.34 for hybrid, and 0.00 for metacognitive, η² = .821. Length separated them too: hybrid averaged 134.14 words, metacognitive 97.10, and directive 83.25.

The blend was not an average of the other two: hybrid kept both markers at moderate rates and added length, so it differs from a directive message in more than the presence of questions.

## What students did with each type

Revision was the measure that separated the groups. 27.5% of hybrid students revised after feedback, against 21.1% in directive and 12.1% in metacognitive. Directive students were nearly three times as likely to revise as metacognitive students (OR = 2.93), and hybrid students had about 4.3 times their odds, while directive and hybrid did not differ (OR = 0.69, p = .484). Task-flow traces agree: 16% of transitions from feedback in the hybrid group returned to the question and 10% to the options, against 7% and 13% in directive and 2% and 8% in metacognitive.

Time on task did not differ, with estimated means of 107.9 seconds for directive, 87.4 for metacognitive, and 97.8 for hybrid. Confidence did not differ either, with medians of 4.0 and estimated means of 3.63, 3.25, and 3.55. Resource quality was flat as well, with medians of 4.3 and estimated means of 3.62, 3.72, and 3.75.

## Reading without revising

The metacognitive group spent comparable time with the feedback and revised least. The authors read this as possible strategic non-action, students evaluating the feedback and deciding to keep their draft, and point to [[self-regulated-learning|self-regulated learning]] accounts in which withholding a revision is itself a decision. The data cannot separate that from cognitive overload, or from students who did not know what to do with the prompts.

The flat scores have a simpler explanation the authors also give: the drafts were already good, and medians of 4.3 out of 5 leave little room to move. The study may be measuring refinement, not learning.

## What this means for practice

- **Instructors.** Pair reflective prompts with at least one concrete suggestion. Reflection alone drew the fewest revisions here, and the blend drew the most.
- **Instructional designers.** Vary one section of a feedback template at a time. Holding Summary and Strengths constant is what made this comparison readable.
- **Educational technology developers.** Instrument revision and task-flow transitions, not just time on page. Engagement time was flat and would have hidden the only effect the study found.
- **Administrators.** Treat revision counts as a signal about feedback uptake, not about learning. Final work quality did not differ between conditions.
- **Researchers.** Report the length of feedback texts alongside their style. Hybrid messages were longer as well as more reflective, which rivals reflection as an explanation.

## Limitations

- One course at one [[higher-ed|university]], with high baseline performance, so ceiling effects are likely and generalization is limited.
- Confidence is self-reported, and time on task and revision are behavioral proxies that do not show what students were thinking.
- The analysis did not separate surface edits from substantive revision, so some revisions may reflect compliance rather than learning.
- Assignment followed login order rather than individual randomization, despite the trial framing.
- There was no follow-up after the 12 weeks, so transfer beyond the course is untested.

## Citation

Alsaiari, O., Baghaei, N., Lodge, J. M., Noroozi, O., Gašević, D., Boden, M., & Khosravi, H. (2026). [*Directive, metacognitive, or a blend of both? A comparison of AI-generated feedback types on student engagement, confidence, and outcomes*](https://doi.org/10.1016/j.caeai.2026.100553). *Computers and Education: Artificial Intelligence, 10*, Article 100553.
