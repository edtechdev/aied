---
title: "Socratic Mind: Impact of a Novel GenAI-Powered Formative Assessment Tool on Student Learning and Higher-Order Thinking"
created: "2026-12-21T05:27:19-05:00"
updated: "2026-12-21T05:27:19-05:00"
published: "2026-07-08"
type: article
authors: ["Jeonghyun Lee", "Jui-Tse Hung", "Meryem Yilmaz Soylu", "Diana Popescu", "Christopher Zhang Cui", "Gayane Grigoryan", "David A. Joyner", "Stephen W. Harmon"]
venue: "Technology, Knowledge and Learning"
doi: "10.1007/s10758-026-10007-6"
source_url: "https://doi.org/10.1007/s10758-026-10007-6"
evidence_context: educational
page_kind: [evaluation]
research_method: [quasi-experiment, survey, thematic analysis]
methods: [mixed-methods-research, quantitative-research]
discipline: [cs education]
level: [higher ed, undergraduate]
audience: [instructors, instructional designers, assessment designers, researchers]
foundations: [ai-literacy]
pedagogy: [socratic-method, student-engagement, self-regulated-learning]
technology: [generative-ai, llm, conversational-ai]
assessment: [formative-assessment, oral-assessment]
ethics: [equity-in-ai-education]
sources: ["raw/papers/lee-socratic-mind-impact-novel-genai-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [critical-thinking, formative-assessment, generative-ai, metacognition, mixed-methods-research, oral-assessment, problem-solving, reflection, self-regulated-learning, socratic-method, student-engagement]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Lee et al. (2026) evaluate Socratic Mind, a [[generative-ai|GenAI]]-powered [[formative-assessment]] tool that uses [[socratic-method|Socratic questioning]] to support learning in a large, fully online [[undergraduate-education|undergraduate]] [[cs-education|computing]] course. In a [[mixed-methods-research|mixed-methods]] quasi-experiment, students in CS1301 were randomly assigned to complete an optional dialogic assignment in either Unit 3 or Unit 4, so the comparison reflects earlier versus later exposure rather than use versus no use. The 171 students who completed the assignment and survey reported high [[student-engagement|engagement]], and engagement and user experience were closely linked to perceived learning. Difference-in-differences models showed that earlier exposure reduced the decline in quiz scores and that students with lower baseline scores benefited more. Perceived learning, however, did not track quiz and test scores, and gains in higher-order thinking were self-reported rather than measured. The authors frame the tool as an instructor-configured scaffold for [[self-regulated-learning|self-regulated learning]], not a replacement for existing assessment, and caution that the sample was self-selected within one course.

## Key Findings
1. Students reported high affective, behavioral and cognitive engagement, and their ratings of the tool’s usability and effectiveness moved together with those engagement ratings.
2. Perceived learning was predicted far more strongly by how engaged and emotionally invested students felt than by any behavioral log metric.
3. Engagement with the tool was associated with smaller declines in quiz scores over time rather than with absolute gains in achievement.
4. The benefit was concentrated among students who entered with lower quiz performance.
5. The buffering effect appeared on quizzes but not on the unit tests that required open-ended programming.
6. Students described perceived gains in problem solving, critical thinking and self-reflection, while perceived improvements in verbal communication were limited to those who spoke their answers.

## How the tool worked and how students used it
The tool combined [[llm|large language models]] with automatic speech recognition. Instructors defined opening questions, desired answers, rubrics and common misconceptions that shaped the follow-up logic. Each prompt was generated from the student’s previous response, and the system kept pressing until it detected conceptual clarity before delivering personalized feedback. Assignments were optional and worth 3 extra credit points; the Unit 3 version had 11 questions and the Unit 4 version 9.

Logs showed deliberative effort. Participants averaged 83.6 messages, about 30% of them spoken, with a median completion time of 4,321 s (approximately 72 min) and an average of 185.4 characters per message. Mean ratings were highest for behavioral engagement (4.07) and perceived effectiveness (4.09), with usability (3.99) and satisfaction (3.88) close behind. Audio input count correlated with all three engagement dimensions, which the authors read as evidence that speaking one’s reasoning, as in [[oral-assessment]], carried extra cognitive and emotional weight. Longer total time, in contrast, correlated negatively with cognitive engagement.

## Perceived learning, actual scores and the buffering effect
Self-reported engagement dominated the prediction of perceived learning. The regression explained approximately 69% of the variance, with affective engagement (β = 0.445, p < 0.001) and behavioral engagement (β = 0.181, p < 0.05) strongest, while native English status (β = 0.156, p < 0.01) and male identity (β = -0.116, p < 0.05) were also significant. Within the Unit 3 group, though, perceived learning correlated negatively with the Unit 3 quiz (r = − 0.30, p < 0.01) and test scores (r = − 0.35, p < 0.01). The authors read this as a possible illusion of competence: scaffolded conversation felt like mastery without a matching performance edge.

Actual performance was more modest. The difference-in-differences model found that quiz scores fell by approximately 11.84 points after the intervention point, but participation reduced that drop by an estimated 3.30 points (β = 0.107, p < 0.05; Cohen’s f2 = 0.31). An extended model found the benefit grew as baseline performance fell, by approximately 0.21 points for every 1-point lower baseline score (B = − 0.217 and p < 0.05). Buffering did not appear on unit tests (β = − 0.053, p > 0.05), which the authors partly attribute to assignment questions mirroring quiz topics.

## Higher-order thinking: perceived gains and their limits
Thematic analysis of 141 open-ended responses found that 69% described positive change in problem solving, 62% in critical thinking, and 60% in self-reflection, whereas only 38% described gains in verbal communication, often because they typed rather than spoke. Students wrote about slowing down, questioning assumptions, weighing alternatives and explaining code line by line. These accounts match the study’s targets: [[critical-thinking]], [[problem-solving]] and [[reflection]], with [[metacognition]] as the mechanism through which questioning surfaces gaps.

The evidence is weaker than the phrasing suggests. No performance-based measure of higher-order thinking was administered, exposure was brief, and 17%, 31% and 34% reported no change in problem solving, critical thinking and self-reflection respectively, many citing limited time with the tool. The contribution is therefore a proof of concept for scaling adaptive Socratic scaffolds in a large computing course, not a demonstration that higher-order thinking improved.

## What this means for practice
- **Instructors.** Configure opening questions, rubrics and misconception lists deliberately.
- **Instructional designers.** Build dialogue around one concept at a time and expect many turns per question.
- **Assessment designers.** Use dialogic work as formative evidence about reasoning and pair it with independent measures, because perceived learning and scores diverged here.
- **Researchers.** Report perceived and performance outcomes side by side and add direct measures of higher-order thinking.
- **Educational technology developers.** Support audio input while keeping text viable, and treat engagement logs as diagnostic signals rather than quality scores.

## Limitations
- The study ran in a single 16-week undergraduate computing course at one institution.
- Participation was optional and tied to extra credit, and the sample required both assignment and survey completion, so self-selection is plausible.
- The quasi-experimental design cannot rule out selection bias or unmeasured confounds such as prior programming experience.
- Higher-order thinking was captured only by self-report, with no interviews, think-aloud data or rubric-based assessment.
- Exposure was short and quiz-focused, so the buffering effect may not generalize to open-ended programming tests.

## Citation

Lee, J., Hung, J., Yilmaz Soylu, M., Popescu, D., Cui, C. Z., Grigoryan, G., Joyner, D. A., & Harmon, S. W. (2026). [Socratic Mind: Impact of a Novel GenAI-Powered Formative Assessment Tool on Student Learning and Higher-Order Thinking](https://doi.org/10.1007/s10758-026-10007-6). Technology, Knowledge and Learning.
