---
title: "Code similarity does not establish incompetence: longitudinal evidence from generative AI-assisted programming"
created: "2026-12-08T04:41:49-05:00"
updated: "2026-12-15T13:43:00-05:00"
type: article
assessment: [assessment-validity, academic-integrity]
technology: [generative-ai]
audience: [instructors, administrators, researchers]
level: [higher ed]
discipline: [cs education]
research_method: [longitudinal study]
page_kind: [evaluation]
evidence_context: educational
sources: ['raw/papers/du-code-similarity-ai-programming-2026.md']
source_url: "https://doi.org/10.1186/s40594-026-00667-2"
doi: "10.1186/s40594-026-00667-2"
confidence: high
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-08"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
source_depth: full text
---

> **Synthesis:** Du (2026) linked students' conversations with a course [[generative-ai|ChatGPT]]-based assistant to their programming submissions in an [[undergraduate-education|undergraduate]] [[cs-education|AI programming course]] and found that students' own code resembled their own assistant conversations more than it resembled assignment-matched peers' code. That student-specific similarity was measurable, but it did not reliably predict coursework or later [[summative-assessment|examination]] performance, and adding it barely improved prediction. Similarity was common — about two-thirds of linked submissions met the exposure criterion — but its association with marks was small and uncertain. The paper's central claim is [[assessment-validity|validity]]-focused: similarity can show that a conversation and a submission are related, not that the student understood, copied, or can [[transfer-of-learning|transfer]] the code. The analysis compared each student's submissions with those of peers on the same assignment and asked whether similarity predicted coursework or examination marks. A match is consistent with verification and adaptation, with uncritical acceptance, with independently written similar code, or with a source outside the recorded conversation, so it is evidence for a question, not a verdict about competence.

## Key Findings

1. **Student-specific similarity exists beyond task-common code.** Submissions shared more code with the student's own assistant conversations than with assignment-matched peers' submissions, on both lexical and structural measures.
2. **The own-versus-peer gap was large and consistent.** Mean differences were substantial on both measures, and own similarity exceeded the peer mean in about four-fifths of observations.
3. **Similarity was common but far from universal.** About two-thirds of linked submissions met the exposure criterion, two-fifths reached the threshold overall, and among exposed submissions with valid code it was about two-thirds.
4. **The coursework association was negative in pooled models but uncertain within students.** The pooled estimate was negative, but the within-student interval spanned zero and the student fixed-effects estimate sat close to zero.
5. **Later examination performance was not clearly related.** The fully adjusted estimate was small and its interval included zero, and the same held for alternative covariate specifications.
6. **Similarity added almost nothing to prediction.** The fitted model scored about the same with similarity in it as without, and similarity improved prediction in only about one in ten repeated splits.
7. **The educational meaning of a match is underdetermined.** A match may reflect verification and adaptation, uncritical acceptance, independently written similar code, or a source outside the recorded conversation.

## What the study did

The data came from StudyChat, a public dataset of conversations with a [[generative-ai|ChatGPT]]-based assistant in an undergraduate artificial-intelligence course across two semesters. The archive contained more than sixteen thousand interaction records from about two hundred students, plus final programming submissions from a smaller group of them. The deployed assistant was a small model, GPT-4o mini.

Du extracted Python from final files and notebook cells, tokenized it into short shingles, and removed starter code and code that appeared in a large share of same-semester, same-assignment submissions. The remaining submission code was compared with assistant-introduced code, defined as code in assistant responses that was absent from the current prompt, earlier turns, starter code, and task-common material. A parallel structural measure used normalized abstract syntax tree fingerprints. The comparison baseline was the mean overlap with every other eligible submission for the same assignment and semester.

The outcome analyses used the graded student–assignment observations and the subsequent examination records. Du estimated pooled, within-between, and student fixed-effects models, then tested whether similarity improved student-grouped cross-validation of examination marks. The design is observational; the archive has final submissions but no authenticated timestamps or version histories.

## What the numbers show

The own-versus-peer comparison is the strongest result. Median lexical similarity to the student's own submission was 15.5%, compared with 2.9% for the peer baseline, and own similarity exceeded the peer mean in about four-fifths of the lexical-validation observations. The structural measure told the same story: 16.6% against 5.3%, with own similarity above the peer mean in just under four-fifths of observations. The two measures correlated strongly.

Prevalence depended on the denominator. Across all linked submissions, just under two-thirds met the exposure criterion, and the unconditional share reaching the similarity threshold was two-fifths. Among exposed submissions with a valid distinctive-code denominator, the conditional share was about two-thirds. The authors are explicit that these are operational estimates: lexical matching misses rewriting, structural matching misses semantic equivalence, and the archive cannot establish who wrote what first.

The outcome models are more cautious than the prevalence numbers. Qualifying exposure alone was not reliably associated with coursework marks. Similarity share had a small negative pooled association, but the within-student estimate was smaller and its interval spanned zero, as did the student fixed-effects estimate. The between-student slope was larger, but the within–between difference was not reliably distinguishable from zero. For the subsequent examination, the fully adjusted estimate was small and positive with an interval spanning zero; omitting coursework, activity volume, or both left every interval spanning zero.

Prediction added little. Across repeated paired repetitions of nested student-grouped validation, median out-of-sample prediction was essentially the same for the baseline and the model with similarity. The median change was negligible, and similarity improved fit in only about one in ten repetitions. Cross-semester validation produced only small gains.

## What this means for practice

- **Instructors.** Do not treat a similarity score as proof of [[academic-integrity|misconduct]] or incompetence. Use a match to decide what to ask next: an explanation of assumptions, a live modification, a test the student designs, or an [[oral-assessment|oral defense]].
- **Administrators.** Separate the claim that a student can produce a working solution with AI from the claim that the student can implement, evaluate, and transfer the solution without it. Those are different constructs and need different evidence.
- **Assessment designers.** Build process evidence into AI-permitted work: version histories, test suites, short explanations, or in-class modifications. A final artifact alone cannot carry an individual-competence claim.
- **Researchers.** Replicate with timestamped code histories and independent measures of explanation, testing, and transfer. Similarity is a behavioral trace, not a learning outcome.

## Limitations

- The design is observational; students chose when and how to use the assistant, and time-varying confounders such as [[prior-knowledge|prior knowledge]], confidence, and task demands remain.
- The archive lacks authenticated submission timestamps and version histories, so the temporal direction of a match cannot be verified; lexical and structural measures also miss rewriting and semantic equivalence.
- The study covers one AI course, one model, and one institution; examination items were not aligned at the item level, and score reliability was unavailable.
- Neither [[computational-thinking|computational thinking]] nor [[ai-literacy|AI literacy]] was directly assessed, and the study did not observe verification, epistemic engagement, or transfer.
- The negative pooled coursework association should not be read as evidence that AI assistance lowers learning; the within-student estimates are too uncertain for that claim.

## Citation

Du, Y. (2026). [*Code similarity does not establish incompetence: longitudinal evidence from generative AI-assisted programming*](https://doi.org/10.1186/s40594-026-00667-2). International Journal of STEM Education, 13, 75.
