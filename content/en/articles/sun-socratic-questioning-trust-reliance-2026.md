---
title: "How Does AI-Empowered Socratic Questioning Influence Students' Trust and Reliance?"
created: "2026-12-10T09:10:07-05:00"
updated: "2026-12-15T05:55:00-05:00"
type: article
authors: ["Sun, S.", "Ma, Y.", "Cui, Z.", "Zhang, Y.", "Bai, S."]
published: "2026"
venue: "Proceedings of the 34th International Conference on Computers in Education"
source_url: "https://arxiv.org/abs/2612.14610"
sources: ['raw/papers/sun-socratic-questioning-trust-reliance-2026.md']
confidence: medium
page_kind: [evaluation]
research_method: [quasi-experiment]
discipline: [cs education]
level: [graduate]
audience: [instructors, researchers]
pedagogy: [socratic-method]
technology: [generative-ai, llm]
ethics: [trust]
foundations: [cognitive-offloading]
methods: [mixed-methods-research, quantitative-research]
evidence_context: educational
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-10"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers, links]
---

> **Synthesis:** Sun et al. (2026) report a pre-post study of [[graduate-education|postgraduate students]] in a [[computational-thinking|computational thinking]] course, where a Socratic questioning agent that refuses to give direct answers can raise students' [[trust]] in [[generative-ai|generative AI]] without raising their [[cognitive-offloading|reliance]] on it. The authors separate destructive trust, built on convenience and apparent effectiveness, from critical trust, built on evaluating evidence, assumptions, and limits. Their agent used six types of [[socratic-method|Socratic questions]] to push students back into their own reasoning, and the questionnaire results showed trust trending upward while perceived ease of use fell and self-reported reliance stayed flat. [[reflection|Reflective writing]] suggested real cognitive engagement, but the design cannot show that the shift was caused by the questioning rather than by the course or the novelty of the tool. The authors are careful about causality: the course itself taught computational thinking, so the single-group pre-post gain cannot be attributed to the agent alone without a comparison group.

## Key Findings

1. **Trust rose, though just short of statistical significance.** Students reported more trust in the agent after the course, a trend the authors treat as suggestive rather than established.
2. **Self-reported reliance did not change.** Students did not report outsourcing more of their thinking, which is the result the authors treat as the study's central puzzle.
3. **Perceived ease of use fell.** Students found the agent harder to use over time, suggesting they valued it as a support for thinking rather than as a convenience.
4. **Computational thinking test scores improved.** More students improved than declined on the test, a moderate gain in a single-group design that cannot be attributed to the agent alone.
5. **Half of the reflections reached deeper cognitive levels.** About half the reflective essays showed multi-perspective or systemic reasoning about revisions rather than simple description of the task.
6. **Human-AI synergy was weaker.** Nearly half of the reflections showed no clear evidence of meaningful [[student-ai-interaction|interaction]] with the agent's guidance, and few reached the top level.
7. **Transfer to other teaching contexts was weakest.** Most students showed no evidence of applying the approach beyond the course, a narrower result than the trust finding is sometimes taken to mean.

## The agent and the course

The intervention ran in a postgraduate course on [[cs-education|coding]] and computational thinking at a Hong Kong [[higher-ed|university]]. Sixty students enrolled and 40 completed both surveys, both tests, and the final reflection, forming the matched analytic sample. The agent was built on Google Gemini 3 Flash Preview through OpenRouter and organized around five computational thinking stages: problem definition, decomposition, pattern recognition, abstraction, and algorithm design. At each stage students entered worksheet content and asked questions, and the system answered with one of six Socratic question types drawn from Paul and Elder's framework, including clarification, probing assumptions, reasons and evidence, viewpoints, implications, and questioning the question. Completing one stage unlocked the next, so the tool functioned as a staged scaffold rather than an open chat window. The eight-week intervention sat between weeks 5 and 13 of the course, and the final reflection asked students to describe changes in their design process, their reasoning, and their insights.

## What changed, and what did not

The survey results are more interesting for their pattern than their significance, and much of the evidence is [[self-report-measures|self-reported]]. Trust moved upward but missed the conventional threshold, reliance barely moved, and perceived usefulness and perceived ability to create teaching materials were unchanged. Perceived ease of use was the one attitude that fell significantly, which matters because [[technology-acceptance-model|technology acceptance]] research usually treats ease of use as a driver of adoption and trust. Here students kept trusting the agent more while finding it harder to use, a combination the authors read as evidence that the agent was valued as a [[scaffolding|cognitive scaffold]] rather than as a convenience tool. Learning performance improved by about four-fifths of a point on a ten-item test, with a moderate effect size. The authors are careful about causality: the course itself taught computational thinking, so a single-group pre-post gain cannot be attributed to the agent alone.

## Reading the reflections

The reflective writing was scored on three dimensions adapted from Marzano's taxonomy and the [[icap-framework|ICAP framework]]. Cognitive depth was the most accessible: 15 students reached level 2 and five reached level 3, so half showed multi-perspective or systemic reasoning about their revisions. Human-AI synergy was more uneven. Nearly half the reflections showed no clear evidence of meaningful human-AI interaction, and only six reached the top level of integrating the agent's input with a shift in assumptions or decisions. Scope of application was the most demanding dimension, with 60 percent of students showing no transfer at all and only two reaching the top level. The pattern suggests the agent supported immediate reasoning more reliably than durable [[transfer-of-learning|transfer]] or consistent co-construction, which is a narrower claim than "critical trust" sometimes carries.

## Why the authors call it critical trust

The interpretation rests on the decoupling of trust from reliance. Much of the [[human-ai-collaboration|human-AI collaboration]] literature finds that greater trust predicts greater reliance, especially when a system gives direct answers or recommendations. A Socratic agent changes that relationship by withholding the answer and requiring the learner to interpret a question, reconsider an assumption, and decide what to do next. The authors describe this as a cognitive forcing mechanism consistent with prior work on [[trust-calibration|trust calibration]] and overreliance. The softened ease-of-use finding fits the same story: students may have trusted the agent because it made them think, not because it made the task easy. The evidence is suggestive rather than decisive, because critical trust was inferred from reflection and a convenience-sensitive trust scale rather than measured directly.

## What this means for practice

- **Instructors.** Test an answer-withholding mode before assuming students want the fastest response; the study's students kept trusting the tool even as it became less convenient.
- **Instructors.** Track reliance and trust as separate outcomes. A rise in trust is not evidence that students are outsourcing their thinking, and a flat reliance score is not evidence that they are not.
- **Course designers.** Build the Socratic prompts around a staged task so each question has a concrete artifact to interrogate, rather than asking for generic reflection on a chat transcript.
- **Researchers.** Measure critical trust directly, with chat-log analysis or a calibration task, instead of inferring it from reflective essays that the agent did not elicit.

## Limitations

- Only 40 of 60 enrolled students completed every measure, and the study had no control group, so the pre-post gains cannot be attributed to the agent.
- Trust and reliance were self-reported, and critical trust was inferred from reflective writing rather than measured as a distinct construct.
- The reflections covered the whole design process, not the agent interaction specifically, which may understate or overstate human-AI synergy.
- The study ran in one postgraduate computational thinking course at one Hong Kong university, with one model version, so generalization is limited.
- The eight-week window included no delayed post-test, leaving open whether the trust pattern or the test gain persisted.

## Citation

Sun, S., Ma, Y., Cui, Z., Zhang, Y., & Bai, S. (2026). [*How Does AI-Empowered Socratic Questioning Influence Students' Trust and Reliance?*](https://arxiv.org/abs/2612.14610). Proceedings of the 34th International Conference on Computers in Education.
