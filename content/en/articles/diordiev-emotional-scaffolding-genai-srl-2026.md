---
title: "Prompt-based emotional scaffolding in generative AI: Effects on self-regulated learning and socio-emotional outcomes"
created: "2026-10-24T06:15:00-04:00"
updated: "2026-12-15T17:06:00-05:00"
type: article
authors: ["Diordiev, E. A.", "Stenberdt, V. A.", "Makransky, G."]
published: "2026-10-18"
venue: "British Journal of Educational Technology"
source_url: https://doi.org/10.1111/bjet.70094
doi: "10.1111/bjet.70094"
foundations: [agency, human-ai-collaboration]
pedagogy: [self-regulated-learning, motivation, metacognition]
technology: [generative-ai, conversational-ai, pedagogical-agent]
ethics: [trust-calibration]
research_method: [experiment]
discipline: [learning sciences]
level: [secondary]
audience: [instructors, instructional designers, researchers]
sources: ['raw/papers/diordiev-emotional-scaffolding-genai-srl-2026.md']
confidence: high
methods: [quantitative-research]
source_depth: full text
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-10-24"
    agent: hermes-agent
reviewed_by: [editor]
---
> **Synthesis:** Diordiev, Stenberdt, and Makransky (2026) ran a preregistered randomized experiment with 144 Danish high school students in a regular psychology lesson, giving each a 25-minute [[conversational-ai|chatbot]] session on the multi-store memory model in one of three conditions: plain [[generative-ai|ChatGPT]], an SRLbot built to scaffold the forethought, performance and [[reflection|self-reflection]] phases of [[self-regulated-learning|self-regulated learning]], and an Emotional SRLbot that added control-value-theory-driven emotional support, asking students how they felt at three points and adapting tone, challenge and affective scaffolding in response. The learning results were null in the way that matters: conceptual knowledge and transfer rose in every condition, and the time-by-condition interaction was essentially flat, so the designed bots did not produce more learning than plain ChatGPT in 25 minutes. What did separate the conditions was behavior and emotion, and the two sources of evidence disagreed in an instructive way. [[self-regulated-learning|Self-reports]] showed a condition effect only in the performance phase. Trace coding of the dialogue showed large condition effects in all three phases, with the emotional layer adding significantly more performance-phase and self-reflection activity on top of SRL scaffolding alone. Enjoyment rose and boredom fell under both scaffolded bots but not under plain ChatGPT, hopelessness fell everywhere, and [[self-efficacy|self-efficacy]] and [[trust|trust]] did not move at all. The study's honest contribution is a phase-level account of what a prompt can do: [[scaffolding|cognitive scaffolding]] buys forethought, and the emotional layer buys the later phases.

## Key Findings

- **No learning advantage for either designed bot.** Conceptual knowledge rose from pretest to posttest in all three groups, and so did transfer. Growth over the lesson did not depend on which bot a student used.
- **Descriptive ordering favored the emotional bot without reaching significance.** Posttest gains were slightly larger in the Emotional SRLbot group than in the SRLbot group and smallest under plain ChatGPT, for both knowledge and transfer. The authors report the ordering and decline to claim it.
- **Four-week retention did not differ by condition.** Of 144 students, 85 completed the follow-up. Knowledge fell from posttest to follow-up across groups and transfer fell more sharply, with the steepest descriptive declines in the ChatGPT group and no significant interaction.
- **Enjoyment and boredom moved only in the scaffolded conditions.** The gap between conditions grew over the lesson for both emotions. Enjoyment rose in SRLbot and rose more in Emotional SRLbot but did not move significantly under plain ChatGPT; boredom fell in both scaffolded groups and not under ChatGPT.
- **Hopelessness fell for everyone, including plain ChatGPT.** The drop over time was large, with no condition effect and no interaction.
- **Trace-coded SRL separated the conditions far more sharply than self-report.** Aggregated trace scores differed by condition in all three phases — forethought (goal setting and planning), performance (elaboration, summarization, judgments of learning, attention control) and self-reflection. SRL scaffolding alone lifted forethought to the same level as the emotional version; the emotional layer added further gains in the performance phase and in self-reflection.
- **Self-report and trace data converged in one phase out of three.** [[self-report-measures|Self-reported]] performance-phase engagement differed by condition, with Emotional SRLbot above plain ChatGPT, while forethought and self-reflection showed no significant self-report differences. The exploratory correlations between the two sources were moderate for performance, weak for forethought and near zero for self-reflection.
- **Self-efficacy and trust were flat.** Self-efficacy did not differ across conditions and neither did trust in the chatbot. Chatbot enjoyment, a separate measure from lesson enjoyment, was higher for Emotional SRLbot than for plain ChatGPT.

## How the three conditions were built

All three agents ran on GPT-4o through OpenAI's API in a research platform that held the interface constant and swapped only the system prompt. SRLbot used the assistant API with the lesson materials uploaded, prompted students through forethought, performance and self-reflection, presented questions one at a time and capped replies at 20 lines to limit cognitive load. Emotional SRLbot kept that prompt and added check-ins at the start, after the first concept and in self-reflection, where reported emotions triggered instruction-based adaptations to tone, affective scaffolding and cognitive challenge, aimed at the student's appraisals of control and value rather than at the emotion itself. Temperature was set to 0.7 so the adaptations guided rather than fixed the replies. The study was preregistered on AsPredicted, with deviations listed in an appendix, and the system prompts are published.

The sample was 144 students across two Danish high schools in spring 2025, 48 per condition, mean age 18.29, in a 90-minute lesson that included a [[teacher-role|teacher]]-led introduction and 25 minutes of chatbot work. Outcomes were multiple-choice knowledge, a written case-analysis [[transfer-of-learning|transfer]] task, achievement-emotion scales, self-efficacy, trust, chatbot enjoyment, self-reported SRL, and dialogue traces coded into ten micro-level SRL processes.

## What this means for practice

- **Instructors.** Choosing between a generic chatbot and a designed one, note that over a single short lesson the designed features changed what students did and how they felt, not what they scored. If the goal is a test result, this study gives no reason to expect a prompt-engineered agent to beat ChatGPT.
- **Instructional designers.** When only one kind of scaffolding can be built, build the SRL prompts first: they alone delivered the forethought gain, while the emotional layer paid off in the later phases. What matters is the ordering rather than the total.
- **Researchers.** Evaluating a chatbot design, measure what students do and not only what they say. The design effect was three to four times larger in trace data than in self-report, and inactive in two of the three phases when students were asked. An evaluation that only surveys students would have found almost nothing here.
- **Administrators.** Reading emotional-design claims, hold them to evidence of trust and self-efficacy, not warmth alone: making chat warmer did not make students trust it more, and did not raise self-efficacy, which is the honest counterweight to the paper's positive findings on enjoyment and engagement.

## Limitations

- The intervention lasted 25 minutes and the follow-up sample lost 59 of 144 students, with attrition concentrated among students who reported higher prior AI use and more baseline boredom, so the retention analysis rests on a sample that is not the randomized one.
- The knowledge test had internal consistency below 0.6 at pretest and follow-up, which the authors say limits confidence in the learning-gain estimates.
- Trace differences record scaffolded behavior inside one conversation, not independent regulation: the prompts created the opportunities for goal setting, strategy use and [[self-assessment|self-evaluation]] that the coding then counts, and the authors are explicit that this is co-regulated enactment.
- Six confirmatory hypotheses were preregistered but no study-wide correction was applied across outcome families, and several results sit just under 0.05.
- One lesson on one topic in a psychology elective, in a population with heavy prior GenAI use, leaves generalization to other subjects and to first-time users untested.

## Citation

Diordiev, E.-A., Stenberdt, V. A., & Makransky, G. (2026). [*Prompt-based emotional scaffolding in generative AI: Effects on self-regulated learning and socio-emotional outcomes*](https://doi.org/10.1111/bjet.70094). *British Journal of Educational Technology*. Advance online publication.
