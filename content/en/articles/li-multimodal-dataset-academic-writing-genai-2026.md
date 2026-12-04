---
title: "A Multimodal Dataset of Academic Writing Under Generative AI, Human-teacher and Rule-based Analytics Support"
created: "2026-12-03T09:16:00-05:00"
updated: "2026-12-03T09:16:00-05:00"
type: article
published: "2026-12-02"
sources: ['raw/papers/li-multimodal-dataset-academic-writing-genai-2026.md']
confidence: high
evidence_context: educational
page_kind: [implementation]
research_method: [system development]
discipline: [writing education]
level: [higher ed]
audience: [researchers, learning analytics designers]
pedagogy: [self-regulated-learning]
technology: [generative-ai, learning-analytics, multimodal]
assessment: [rubrics, feedback]
methods: [mixed-methods-research]
institutions: []
ethics: [ai-use-disclosure]
foundations: [cognitive-offloading]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-03"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Li and colleagues release a [[multimodal|multimodal]] dataset from 117 [[higher-ed|university]] students who completed a common reading-and-writing task and then revised their essays with GPT-4, a human [[teacher-role|teacher]], writing analytics or no additional support. The release joins three kinds of evidence that are usually studied apart: 3,820,220 platform trace events, 351 student-AI question-answer pairs and 989 student-teacher messages, alongside initial and revised essays, [[self-report-measures|questionnaires]], [[rubrics|rubric]] scores from self, GPT and human raters, and three interview waves. The framing is [[self-regulated-learning|self-regulated learning]]: seeking and using support is a regulation decision, and [[generative-ai|generative AI]] changes what a learner can delegate. The dataset is designed to let researchers connect process traces to dialogue to writing outcomes, which essay scores alone cannot do.

## Key Findings
1. **Three support conditions plus a control.** Students revised with GPT-4, a human teacher, rule-based writing analytics or no added support, allowing comparisons across AI, human and analytic help.
2. **The traces are large.** The dataset contains 3,820,220 platform trace events from 117 students, enough to model revision behavior at fine grain.
3. **Dialogue is captured on both sides.** It includes 351 student-AI question-answer pairs and 989 student-teacher messages, so [[help-seeking|help-seeking]] can be compared across sources.
4. **Outcomes are multiply scored.** Initial and revised essays carry rubric scores assigned by the student, by GPT and by a human rater, which makes rater disagreement analysable.
5. **Interviews run in three waves.** All 117 participants contributed to three interview waves, two of them brief reflective interviews, adding accounts of regulation to the behavioral record.
6. **The dataset links process to product.** Its contribution is the join between trace, dialogue and essay, not any single measure on its own.

## What the dataset contains

The design is a common task with randomized support. Every student read and wrote on the same prompt, then revised with one of the four supports. The environment logged platform events throughout, captured the dialogues students held with the AI or teacher, and collected essays before and after revision. Questionnaires covered background, motivation, knowledge, feedback-source judgment and post-task affect and value.

The scoring arrangement is unusually complete. Each essay has a self-assigned rubric score, a GPT-assigned score and a human-assigned score, which lets a researcher study not only [[writing-education|writing quality]] but the calibration of [[self-assessment|self-assessment]] and the reliability of [[automated-assessment|automated scoring]] against a human anchor. The interview waves add a [[qualitative-research|qualitative]] layer that the traces alone cannot supply.

## Why the framing is regulation, not tool use

The paper treats support seeking as an SRL decision: planning, monitoring and adjusting include deciding whether to ask for help, from whom and how much. Introducing [[generative-ai|generative AI]] changes the cost and the granularity of that decision, because a student can delegate drafting, revising or evaluating to a system that responds instantly.

That framing is what makes the dataset more than a corpus of essays. A researcher can ask whether students who lean on the AI differ from those who lean on the teacher in how they monitor their own text, whether [[cognitive-offloading|delegation]] shows up in revision traces, and whether rubric self-scores drift when the tool supplies fluent alternatives. None of those questions is answerable from final scores.

## Reading the release critically

The dataset is an infrastructure contribution, and its limits are those of its collection context. The support conditions are not described here as equivalent in dose: a conversation with a teacher and a conversation with GPT-4 differ in latency, availability and social pressure, so "support type" is a bundle rather than a clean factor. The human and GPT rubric scores are useful but not interchangeable, and the paper treats them as separate measures rather than validation.

The value for the field is cumulative. Datasets of this kind let secondary analysts test regulation hypotheses across behavioral, dialogic and outcome layers without running a new study, and the three interview waves give qualitative researchers something to reanalyse. The release is a foundation for [[learning-analytics|learning analytics]] work on AI-supported writing, not a finding about which support works best.

## What this means for practice

- **Writing instructors.** Treat help-seeking as a skill to teach: which support to use, when, and how to judge what comes back.
- **Learning analytics designers.** Log revision events and dialogue together; either alone tells you little about regulation.
- **Instructors using AI in writing courses.** Compare self, AI and human rubric scores on the same draft to surface calibration gaps.
- **Researchers.** Reuse the release to test delegation and monitoring hypotheses rather than collecting another single-condition sample.

## Limitations

- One reading-and-writing task at one institution with 117 students; generalization to other genres and levels is untested.
- Support conditions differ in availability and social context, so they are bundles rather than controlled doses.
- GPT-assigned rubric scores are model-dependent and were collected with a specific model version.
- The dataset is descriptive infrastructure; it reports no causal effect of support type on learning.

## Citation

Li, X., Tang, L., Xia, M., Li, Z., Gašević, D., & Fan, Y. (2026). [*A Multimodal Dataset of Academic Writing Under Generative AI, Human-teacher and Rule-based Analytics Support*](https://arxiv.org/abs/2612.02967). arXiv:2612.02967.
