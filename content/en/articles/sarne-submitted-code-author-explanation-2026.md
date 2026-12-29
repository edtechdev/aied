---
title: "Can Submitted Code Tell Whether Its Author Can Explain It? Scores, Similarity and AI Style in Two Programming Courses"
created: "2026-12-29T04:12:00-05:00"
updated: "2026-12-29T04:12:00-05:00"
published: "2026-12-27"
type: article
authors: ["Sarne, D.", "Sagi, S."]
venue: "arXiv preprint cs.CY"
doi: "10.48550/arXiv.2612.43630"
source_url: "https://arxiv.org/abs/2612.43630"
evidence_context: educational
page_kind: [evaluation]
research_method: [secondary analysis]
methods: [quantitative-research]
discipline: [cs education]
level: [higher ed, undergraduate]
audience: [instructors, assessment designers, faculty developers, researchers]
pedagogy: [metacognition]
technology: [generative-ai, llm]
assessment: [oral-assessment, assessment-validity, academic-integrity, ai-detection]
sources: ["raw/papers/sarne-submitted-code-author-explanation-2026.md"]
confidence: high
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-29"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Sarne and Sagi (2026) asked whether a submitted program's score tells a teacher how well its author can explain it, in two [[cs-education|computer science]] courses at one [[higher-ed|university]] — one that permitted [[generative-ai|generative AI]] and one that forbade it. An [[llm|LLM]] examiner questioned students about specific lines of their own submissions in 597 examinations of 378 students. In neither course did a higher submission score go with a better explanation, and the same held below the score ceiling, with automated test scores, and with outside judges rescoring every answer. Near-copies have nearly vanished: the plagiarism detector that once flagged one student in eight found none in 2026. What remains are weaker signals — code resembling a classmate's or an AI solution, or reading as AI-styled, was explained less well, yet such code received higher submission scores. The authors argue that explaining code should be assessed directly through [[oral-assessment|oral examination]], whatever the AI policy.

## Key Findings

1. **A higher submission score does not mean a better explanation.** Across 597 examinations in both courses, the correlation between what the code scored and how well its author explained it was −0.08.
2. **The gap is not confined to a few weak students.** The relation stayed near zero below the score ceiling, when automated tests replaced the LLM's score, and when outside judges rescored every answer.
3. **Copy detection no longer catches the problem.** The plagiarism detector flagged one student in eight in 2021 but found no near-copy among 252 students in 2026, and fingerprint matching found two.
4. **Resemblance to other code predicts weaker explanations.** Submissions closer to a classmate's code or to an AI reference solution were explained less well, whoever scored the answers, though the associations were small and group-level.
5. **AI-styled code scores higher and is explained less well.** The most AI-styled quarter received the higher submission scores, and among well-scored work weak explanations were more than twice as common there (40% against 18%).
6. **A ban on AI did not restore the link.** In the course that forbade AI the submission score likewise failed to predict the explanation, and similarity to a classmate's code was the clearest warning sign.
7. **Who scores the explanation changes part of the result.** Outside judges reproduced the similarity findings, but the AI-style association weakened and was not significant on the test part; on questions about how the code runs and edge cases, the scorers agreed.

## What the two courses did

The data come from two mandatory [[undergraduate-education|undergraduate]] courses at Bar-Ilan University: an operating systems course that allowed AI assistants (spring 2026) and an introductory programming course that forbade them (fall 2026). Both used ATC, an examination system in which an LLM examiner asks each student three typed questions about specific lines of their own submitted code in a 16-minute sitting, then grades the answers; the final grade is 75% oral and 25% submission. After the examination, a separate model scored the submission for coverage and correctness without seeing the transcript, and an independent judge rescored every answer. Across four assignments the study covers 597 first sittings by 378 students. A random split of students set aside 186 sittings to choose the code instruments and 411 to test two pre-stated hypotheses.

## What the scores showed

Students whose code scored higher did not explain it better. Over all 597 sittings the rank correlation between submission and oral scores was ρ = −0.08, 95% CI [−0.16, 0.00]; it was −0.10 in the operating systems course and +0.01 in the introductory course, and no assignment showed a positive correlation above 0.01. High scores leaving little room to vary did not explain the result: excluding the top submissions left the correlation at −0.08, and it was −0.04 below 90 points. Automated test scores did no better where they existed, nor did outside judges' rescores of the answers. Both scores were stable in a real sense — a student's oral score predicted their next oral score (+0.31) and the submission score predicted the next submission score (+0.39) — yet neither predicted the other (+0.03 and −0.05). The authors read this as a failure of [[assessment-validity|assessment validity]]: the step from the graded artifact to what the student can do did not hold.

## What the code still signals

The old [[academic-integrity|academic integrity]] warning sign has almost disappeared. In 2021 the teaching assistant's plagiarism detector flagged 34 of 272 students (12.5%); in 2026 the same detector found none among 252 students, and the study's fingerprint measure found two (0.8%). What remains is resemblance of degree. Four of five code-only instruments were associated with weaker explanations: similarity to the nearest classmate's design (−0.173), similarity to the nearest AI reference solution (−0.149), an AI-style rating (−0.144), and fingerprint similarity (−0.112); a counted index of AI-style markers showed no signal. The same submissions tended to score higher on correctness, with correlations from +0.26 to +0.54. In the confirmatory test on the held-out part, more AI-styled code was explained less well (ρ = −0.120, p = .010), and 44% of the most AI-styled quarter sat in the bottom quarter of oral scores against 22% of the least styled. Among submissions at or above the median score, 40% of the most AI-styled quarter had weak explanations against 18% of the least. One caveat is central: the AI-style rating measures how code reads, not who wrote it, and outside judges reproduced the similarity results but not the full style association.

## Treating the conversation as the evidence

The practical conclusion is that the score of a take-home program cannot speak for its author. A course that wants students to explain their code should ask them to, in a short interview or LLM-run examination on their own submission, and report that result separately from correctness. Code signals remain useful for a different job: deciding whom to talk to first. Examining the most AI-styled quarter of a class would reach 36% of the weakest explanations against 25% for a randomly chosen quarter, the authors estimate. When an LLM examiner is used, they recommend rescoring a sample of answers with a judge that has not seen the code, and asking more questions when the examination carries a large individual weight: three questions suffice for comparing groups, but about 12 would be needed for a reliability of .70 if all measured the same ability. A ban on AI is not evidence of understanding; in the course that forbade it, far fewer submissions read as AI-styled, and the submission score was no better a guide.

## What this means for practice

- **Instructors.** Add a short oral or written explanation of students' own code to take-home work and score it separately from correctness; the submission score alone does not show understanding.
- **Assessment designers.** Treat a clean plagiarism check and a high submission score as uninformative about understanding, and pair take-home assignments with an oral defense on the submitted code.
- **Faculty developers.** Help course teams write a short interview protocol anchored to specific lines of each student's submission, and use code signals only to prioritize whom to talk to first.
- **Researchers.** Validate [[ai-detection|AI-detection]] and similarity instruments against students' explanations of the same artifact, and rescore answers with a judge that has not seen the code.

## Limitations

- Two mandatory courses at one university (operating systems with AI permitted, introductory CS with AI forbidden), 378 students, and 597 sittings; results are group-level and cannot say whether relying on AI weakens understanding or weaker students rely on it more.
- The oral score comes from three typed answers in a 16-minute LLM-run examination; a single examination is a modest measure of one student, and three questions are enough for group comparisons but below the roughly 12 needed for individual high-stakes reliability.
- The AI-style rating measures visible style, not authorship: even AI reference solutions were rated higher than student code in only 52% to 81% of comparisons across assignments.
- Outside judges reproduced the similarity findings but not the full AI-style result (test-part ρ = −0.080 with comment-stripped code, −0.044 with the question only), and the data cannot separate an LLM scorer's response to polished style from genuine quality.
- The study measures explanation of the submitted code only; it does not show whether students can write, debug, or transfer that understanding to new programs.

## Citation

Sarne, D., & Sagi, S. (2026). [*Can Submitted Code Tell Whether Its Author Can Explain It? Scores, Similarity and AI Style in Two Programming Courses*](https://doi.org/10.48550/arXiv.2612.43630). arXiv:2612.43630 [cs.CY].
