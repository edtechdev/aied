---
title: "Teacher feedback vs. AI-assisted peer feedback in L2 writing: A quasi-experimental study in a Chinese university"
doi: "10.1371/journal.pone.0345976"
created: "2026-09-25T11:42:33-04:00"
updated: "2026-12-15T17:42:00-05:00"
type: article
sources: ['raw/papers/teacher-vs-ai-peer-feedback-l2-writing-2026.md']
confidence: high
page_kind: [evaluation]
research_method: [quasi-experiment]
discipline: [language learning, writing education, english education]
level: [higher ed, undergraduate]
audience: [instructors, instructional designers, researchers, assessment designers]
foundations: [teacher-role]
pedagogy: [collaborative-learning, metacognition, scaffolding, sociocultural-learning, student-ai-interaction]
technology: [generative-ai, llm]
assessment: [automated-essay-scoring, educational-measurement, feedback, feedback-literacy, formative-assessment, learning-gains, peer-assessment]
methods: [quantitative-research, research-methods-aied]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash
    role: drafting
    date: "2026-09-25"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
source_depth: full text
---

> **Synthesis:** Tang and Li (2026) report that Grounded in Vygotsky's [[sociocultural-learning|sociocultural theory]], this 8-week quasi-experiment treated [[teacher-role|teacher]] feedback and AI-assisted peer feedback as two kinds of [[scaffolding|scaffold]] and compared them within one [[writing-education|writing education]] course at an application-oriented Chinese university. The control class (n = 31) received teacher written annotations; the experimental class (n = 30) worked in pairs, using DeepSeek to check a partner's draft against the same five-dimensional checklist before negotiating revisions. Across 244 graded texts the two modes behaved as "heterogeneous scaffolds": teacher [[feedback|feedback]] offered broader coverage and adapted its focus, while [[peer-assessment|AI-assisted peer feedback]] held a narrower but steadier focus and produced a stable learning-curve in scores — after trailing in the first task it passed the teacher-feedback class in second-task average revision score. Neither mode improved syntactic complexity, and the AI-assisted advantage in lexical diversity faded after the first task. The authors argue for a hybrid "AI-Peer-Teacher" model rather than substitution.

## Key Findings
1. Sixty-one second-year English majors in two intact classes wrote 244 texts over two tasks, and their pretest means were nearly identical (82.68 against 81.56), so the groups started level.
2. On the first task teachers produced far more feedback than AI-assisted peers — 316 items against 185 — with the gap concentrated in vocabulary errors and technical detail, where teachers gave significantly more correction.
3. By the second task teacher feedback had shrunk to 169 items, nearly half on organization and content, while AI-assisted peer feedback produced 120 and gave markedly fewer content suggestions.
4. Teacher feedback led after the first task but dropped by about a third by the second, to 2.73 points of improvement, while AI-assisted peer feedback held steady at 3.89 and its second-task revisions edged past the control class.
5. AI-assisted peer feedback raised lexical diversity on the first task, by a large margin, but not on the second, so the vocabulary advantage did not persist once students revised again.
6. Syntactic complexity moved under neither mode: the only reliable change was a small rise from 2.03 to 2.14 on the first task, and no task-two effect appeared for time, group or their interaction.
7. The paper proposes an "AI-Peer-Teacher" division of labor: AI for drafting-time content guidance and error marking, peers for negotiating revisions, and teachers for complex syntax and argumentation.

## Study design: one varied factor, two scaffolds
The study ran 8 weeks with 61 second-year English majors at a Chinese application-oriented university. Two classes matched on pretest scores became the experimental group (n = 30, AI-assisted peer feedback) and the control (n = 31, teacher feedback), with gender split 4/26 vs. 4/27 and all other teaching variables constant; only 12 of 61 had used ChatGPT before.

Both classes wrote two ~200-word essays on iWrite 2.0, then revised. The control class received teacher annotations against a standardized five-dimension [[formative-assessment|feedback checklist]] covering structure, content, grammar, vocabulary, and technical details; experimental pairs used the [[generative-ai|generative AI]] tool DeepSeek on the same checklist and negotiated revisions, with no teacher content feedback. Content validity was 0.92 with three experts (tenure above 10 years) and pilot reliability Cronbach's α 0.78–0.86 on 10 non-experimental essays; Coh-Metrix 3.0 extracted features, SPSS 27.0 ran statistics.

## What each mode attended to — and how it shifted
The authors call the two modes "heterogeneous scaffolds": the teacher pattern an "expert dynamic scaffold" re-prioritizing against the learner's zone of proximal development, the AI-assisted one "core-focused" and steadily guided — strong on content and structure, weaker on language form. Unlike static [[automated-essay-scoring|automated writing evaluation]], the tool is dialogic and multi-round, not a fixed score.

## Divergent trajectories in writing scores
The paper reads authoritative error correction as a fast early gain that may encourage passive, error-avoidance revision, and links error emphasis without praise to [[motivation|reduced motivation]] and risk-taking; the AI-plus-peer loop has students evaluate suggestions and internalize the tool as a cognitive resource — a [[student-ai-interaction|student-ai interaction]] path of scaffolding that fades with competence. Gains used repeated-measures ANOVA and within-group t tests: the task-2 between-group difference was small and not significant (mean difference 1.16, 95% CI [−1.06, 3.38], t(59) = 1.048, p = .294); so was the task-1 difference (mean difference −0.19, 95% CI [−3.10, 2.72], t(59) = −0.131); the control class's draft mean was 85.62 (SD = 4.80).

## Micro-linguistic outcomes and the hybrid proposal
AI supplies an immediate "resource scaffold" of lexical choices students did not convert into a stable strategy; on draft 1 the AI-assisted class led on LDTTRc (0.80, SD = 0.07 vs. 0.71, SD = 0.06; t = −4.854, p < .001). Syntactic development needs targeted intervention, and [[llm|language models]] have not systematically identified learners' syntactic weaknesses. The proposal assigns AI to drafting-time content guidance and error marking, peers to revision negotiation, and teachers to what lies beyond both: complex syntax and argumentation.

## What this means for practice
- **Course teams.** Treat the modes as complementary: AI-assisted peer review holds the line on content and structure while teachers diagnose higher-order problems.
- **Instructors.** Front-load process training before an AI-assisted peer cycle and add verification prompts for language form.
- **Instructional designers.** General writing feedback will not move syntactic complexity; design targeted sentence-pattern work over a horizon longer than 8 weeks.
- **Administrators.** The teacher's adaptive feedback was time-expensive, its early advantage flattening once tasks demanded structural breakthroughs; offload routine error marking to AI.
- **Assessment designers.** Track holistic scores and micro-linguistic indicators separately; AI-assisted peer review needs [[feedback-literacy|intermediary capabilities]], so students must challenge tool output rather than let reliance impair [[critical-thinking|critical thinking]].

## Limitations
- The intervention lasted only 8 weeks and drew English majors from a single university, restricting generalizability.
- The study traced feedback patterns and scores, not how learners internalize feedback types, so micro-level mechanisms stay unexplained; it calls for interviews and think-aloud methods.
- DeepSeek is named without a version identifier, and consent ran 14 March to 27 March 2025; results describe a superseded model generation — a 2025 snapshot.
- Intact classes rather than random assignment, and the second-task between-group difference did not reach significance; score findings rest on within-group change.

## Citation
Tang, J., Li, P., & Luo, R. (2026). [*Teacher feedback vs. AI-assisted peer feedback in L2 writing: A quasi-experimental study in a Chinese university*](https://doi.org/10.1371/journal.pone.0345976). *PLOS ONE*.