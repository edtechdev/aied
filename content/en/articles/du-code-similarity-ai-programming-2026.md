---
title: "Code similarity does not establish incompetence: longitudinal evidence from generative AI-assisted programming"
created: "2026-12-08T04:41:49-05:00"
updated: "2026-12-09T04:00:05-05:00"
type: article
foundations: [academic-integrity]
assessment: [assessment-validity]
technology: [generative-ai]
audience: [instructors, administrators, researchers]
level: [higher ed]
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
source_depth: full text
---

> **Synthesis:** Du linked 16,851 chat interactions from 203 students to 921 programming submissions in an undergraduate AI course and found that students' own code resembled their own assistant conversations more than it resembled assignment-matched peers' code. That student-specific similarity was measurable, but it did not reliably predict coursework or later examination performance. The paper's central claim is [[assessment-validity|validity]]-focused: similarity can show that a conversation and a submission are related, not that the student understood, copied, or can transfer the code.

## Key Findings

1. **Student-specific similarity exists beyond task-common code.** The median share of distinctive submission code also present in the student's own assistant-introduced code was 15.5%, against 2.9% for the peer baseline; the structural measure was 16.6% against 5.3%.
2. **The own-versus-peer gap was large and consistent.** Mean differences were 21.5 percentage points for lexical similarity and 20.1 for structural similarity; own similarity exceeded the peer mean in about four-fifths of observations.
3. **Similarity was common but far from universal.** Of 921 linked submissions, 64.8% met the exposure criterion, and 40.0% reached at least 5% lexical similarity under the unconditional denominator; among exposed submissions with valid code, 67.8% reached that threshold.
4. **The coursework association was negative in pooled models but uncertain within students.** The pooled estimate was −0.106, the within-student estimate −0.047 with a confidence interval spanning zero, and the student fixed-effects estimate −0.023.
5. **Later examination performance was not clearly related.** The fully adjusted estimate was 0.034 with a confidence interval from −0.084 to 0.151; alternative covariate specifications also included zero.
6. **Similarity added almost nothing to prediction.** The fitted model scored about the same with similarity in it as without, and similarity improved prediction in only 10% of repeated splits.
7. **The educational meaning of a match is underdetermined.** A match may reflect verification and adaptation, uncritical acceptance, independently written similar code, or a source outside the recorded conversation.

## What the study did

The data came from StudyChat, a public dataset of conversations with a [[generative-ai|ChatGPT]]-based assistant in an undergraduate artificial-intelligence course across Fall 2024 and Spring 2025. The archive contained 16,851 interaction records from 203 students in 2,214 conversations, plus 921 final programming submissions from 156 students. The deployed assistant was GPT-4o mini.

Du extracted Python from final files and notebook cells, tokenized it into five-token shingles, and removed starter code and code that appeared in at least 20% of same-semester, same-assignment submissions. The remaining submission code was compared with assistant-introduced code, defined as code in assistant responses that was absent from the current prompt, earlier turns, starter code, and task-common material. A parallel structural measure used normalized abstract syntax tree fingerprints. The comparison baseline was the mean overlap with every other eligible submission for the same assignment and semester.

The outcome analyses used 606 graded student–assignment observations from 134 students and 261 student–period observations for the subsequent examination. Du estimated pooled, within-between, and student fixed-effects models, then tested whether similarity improved student-grouped cross-validation of examination marks. The design is observational; the archive has final submissions but no authenticated timestamps or version histories.

## What the numbers show

The own-versus-peer comparison is the strongest result. Median lexical similarity to the student's own submission was 15.5%, compared with 2.9% for the peer baseline. The mean paired difference was 21.5 points (95% CI [17.7, 25.2]), and own similarity exceeded the peer mean in 80.3% of the 543 lexical-validation observations. The structural measure told the same story: 16.6% versus 5.3%, a mean difference of 20.1 points (95% CI [16.9, 23.5]), with own similarity above the peer mean in 78.8% of observations. The two measures correlated at Spearman's ρ = 0.81.

Prevalence depended on the denominator. Across all 921 linked submissions, 597 (64.8%) met the exposure criterion, and the unconditional share reaching 5% similarity was 40.0%. Among the 543 exposed submissions with a valid distinctive-code denominator, the conditional share was 67.8%. The authors are explicit that these are operational estimates: lexical matching misses rewriting, structural matching misses semantic equivalence, and the archive cannot establish who wrote what first.

The outcome models are more cautious than the prevalence numbers. Qualifying exposure alone was not reliably associated with coursework marks (−0.056, 95% CI [−0.418, 0.305]). Similarity share had a negative pooled association (−0.106, 95% CI [−0.170, −0.042]), but the within-student estimate was −0.047 (95% CI [−0.155, 0.062]) and the fixed-effects estimate −0.023 (95% CI [−0.156, 0.110]). The between-student slope was larger (−0.156), but the within–between difference was not reliably distinguishable from zero. For the subsequent examination, the fully adjusted estimate was 0.034 (95% CI [−0.084, 0.151]); omitting coursework, activity volume, or both left every interval spanning zero.

Prediction added little. Across 50 paired repetitions of nested student-grouped validation, median out-of-sample R² was 0.359 for the baseline and 0.356 with similarity included. The median change was −0.003, and similarity improved R² in 10% of repetitions. Cross-semester validation produced only small gains.

## What this means for practice

- **Instructors.** Do not treat a similarity score as proof of misconduct or incompetence. Use a match to decide what to ask next: an explanation of assumptions, a live modification, a test the student designs, or an [[oral-assessment|oral defense]].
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
