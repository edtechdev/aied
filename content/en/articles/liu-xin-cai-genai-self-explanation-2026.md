---
title: "GenAI-supported self-explanation and its effects on metacognitive monitoring and critical reading comprehension: evidence from two experimental studies"
created: "2026-11-29T08:20:00-05:00"
updated: "2026-12-16T03:20:22-05:00"
type: article
authors: ["Liu, C.", "Xin, T.", "Cai, Z."]
published: "2026"
venue: "International Journal of Educational Technology in Higher Education, 23, Article 67"
source_url: https://doi.org/10.1186/s41239-026-00645-2
doi: "10.1186/s41239-026-00645-2"
sources: ['raw/papers/liu-xin-cai-genai-self-explanation-2026.md']
source_depth: full text
confidence: high
evidence_context: educational
research_method: [experiment]
page_kind: [evaluation]
level: [higher ed, undergraduate, graduate]
audience: [instructors, instructional designers, researchers]
discipline: [learning sciences]
technology: [generative-ai, llm, conversational-ai]
pedagogy: [metacognition, self-regulated-learning, scaffolding]
assessment: [feedback]
methods: [quantitative-research]
foundations: [critical-thinking]
connected_concepts: [metacognition, self-regulated-learning, feedback, scaffolding, critical-thinking, reading-education]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-11-29"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-16"
    agent: hermes-agent
---

> **Synthesis:** Liu and Xin (2026) report that Two experiments with Chinese university students tested different forms of [[generative-ai|GenAI]] support wrapped around [[metacognition|self-explanation]] while reading conflicting science texts. In the first (N = 119), personalized GenAI [[feedback|feedback]] after an integrative self-explanation raised [[reading-education|critical reading comprehension]] to 11.4 from 9.2 with self-explanation alone and 8.6 with reading only, yet it left absolute monitoring accuracy unchanged and pushed learners from overestimating their comprehension to underestimating it. In the second (N = 113), a two-step [[scaffolding|prompt]] before error-based self-explanation produced markedly better explanations than the comparison conditions and better monitoring accuracy than no prompt, but no comprehension gain. The same tool improved the product in one design and the process in the other, not both at once.

Self-explanation is one of the better-supported generative learning activities: explaining material in your own words forces integration, and it is exactly the activity a chatbot can tutor at scale. What has been missing is evidence about which part of that support does the work, and whether improving the explanation also improves comprehension and the learner's judgment of it.

## Key Findings

- **GenAI feedback plus self-explanation beat both comparison conditions on comprehension.** 11.4 against 9.2 for self-explanation alone and 8.6 for reading only, the largest difference in either study.
- **Self-explanation without feedback did nothing measurable.** The 9.2 against 8.6 difference was not significant, so the gain came from the feedback rather than from explaining.
- **Monitoring accuracy did not improve; its direction flipped.** Absolute accuracy did not differ, but the bias index moved from +1.4 in the control and +0.9 with self-explanation alone to −1.4 with feedback.
- **Structured prompts produced much better explanations.** 1.87 against 1.40 for a generic prompt and 1.10 for none, and the generic prompt also beat none.
- **Better explanations did not become better comprehension.** No comprehension difference emerged in the second experiment, and explanation quality did not mediate the path.
- **Scaffolded prompts improved monitoring accuracy against no prompt only.** 2.2 against 3.6 in absolute discrepancy, with no difference against the standard prompt.

## Two experiments, one tool, different support

Both studies used the same four expository texts, translated into Chinese with back-translation, presenting conflicting evidence on sunlight and physical health and on sunlight and mental health. Both recruited from one [[higher-ed|university]] in central China, assigned participants randomly to three conditions, and used [[prior-knowledge|prior knowledge]] and critical thinking disposition as covariates. Both measures were immediate: comprehension on a posttest, a judgment of learning (JOL) followed by an absolute accuracy index and a bias index (JOL minus actual score), and a cognitive-load scale.

The support differed. In the first study, students in the feedback condition wrote an integrative self-explanation across a text pair and then received personalized, elaborated feedback from a GPT-4.1-based [[conversational-ai|chatbot]] that knew all four texts, identified gaps and misunderstandings, and invited revision. Task duration differed sharply by design (32.31 minutes with feedback, 27.49 with self-explanation alone, 9.83 for reading only), which is why time was excluded from the primary models rather than adjusted for.

In the second study, all three conditions received the same answer explanations after practice questions and the same post-explanation feedback. What varied was the pre-explanation prompt: a two-step structure that asked students first to localize the error and then to articulate the correct concept and its reasoning, a generic "think about where your answer went wrong", or no prompt at all. All three were delivered by GPT-4.1 chatbots built on the POE platform.

## What the feedback changed and what it did not

The first study's comprehension result is the cleanest effect in the paper, and its monitoring result is the more interesting one. Absolute monitoring accuracy, the size of the gap between predicted and actual performance, was statistically indistinguishable across conditions. The direction of the gap moved: with feedback, learners underestimated their comprehension, and without it they overestimated. Because unadjusted JOLs were nearly identical (10.0, 10.1, 9.9), the shift comes from better actual performance meeting an unchanged prediction, not from learners lowering their self-estimates.

Whether underestimation is an improvement is an interpretive question the data cannot settle. It is the safer direction for a learner deciding whether to reread, but it is still a miscalibration, and the authors treat the two indices as separate constructs rather than as one accuracy score. Germane cognitive load was higher with feedback than in the reading-only control (40.6 against 35.2) but not higher than with self-explanation alone, so the useful-load story is weaker than the comprehension story.

## Prompts shape the explanation, not the score

The second experiment separates prompt quality from feedback, which every condition received. The stepwise ordering, scaffolded above standard above none, held for explanation quality with a large effect and survived heteroscedasticity-robust and bootstrap checks. Monitoring accuracy improved for the scaffolded group against the no-prompt group. Comprehension did not move at all, and the exploratory mediation found no indirect path through explanation quality, so better error localization and conceptual correction did not translate into better reading of the next text pair.

That pattern is a useful corrective to the assumption that a better [[self-regulated-learning|self-regulated learning]] artifact is a better learning outcome. The two experiments together suggest that the choice of GenAI support should follow the target: feedback on an integrative explanation for comprehension, structured prompts before error-based explanation for the quality of the explanation and the calibration of the judgment. The authors also note that neither design matched conditions on time and activity, so the first study's advantage cannot be attributed to feedback alone with the confidence its statistics suggest.

## What this means for practice

- **Instructors.** Add GenAI feedback to a self-explanation task rather than assigning self-explanation alone; in this study explaining without feedback produced no measurable comprehension gain over reading.
- **Instructional designers.** Specify the prompt structure if you want better explanations, and specify feedback if you want better comprehension; one did not substitute for the other in either experiment.
- **Researchers.** Measure monitoring bias and absolute accuracy separately. A single accuracy score would have reported "no effect" for the feedback condition while the direction of miscalibration reversed.
- **Learning designers and developers.** Budget the time the activity actually takes. The feedback condition ran more than three times as long as reading only, which is part of why the attribution question stays open.

## Limitations

- Neither study manipulated self-regulated learning phases experimentally, and the two studies differed in activities and samples, so the phase-specific claims are interpretive rather than tested.
- Task duration and activity differed substantially across conditions in the first study, and no time-matched control was included, so the comprehension advantage cannot be cleanly attributed to GenAI feedback.
- Both studies measured immediate outcomes only; no delayed retention or [[transfer-of-learning|transfer]] test was administered.
- Monitoring was a single overall judgment rather than per-text or per-item, so its reliability could not be estimated and it may reflect self-doubt or [[anxiety-and-stress|test anxiety]].
- Both samples came from one Chinese university and were predominantly female (96 of 119 in the first study, 87 of 113 in the second), and gender was imbalanced across conditions in the first.
- The prior-knowledge measure had low internal consistency, which weakens the precision of the covariate.

## Citation

Liu, C., Xin, T., & Cai, Z. (2026). [*GenAI-supported self-explanation and its effects on metacognitive monitoring and critical reading comprehension: evidence from two experimental studies*](https://doi.org/10.1186/s41239-026-00645-2). *International Journal of Educational Technology in Higher Education, 23*, Article 67.
