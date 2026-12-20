---
title: "Fostering flow experience in programming education based on a dynamic LLM agent"
created: "2026-12-20T10:03:00-05:00"
updated: "2026-12-20T10:03:00-05:00"
published: "2027"
type: article
authors: ["Xin Pan", "Xiangfei She", "Jian Zhao", "Zhankui Tang"]
venue: "Computers and Education Open"
doi: "10.1016/j.caeo.2026.100441"
source_url: "https://doi.org/10.1016/j.caeo.2026.100441"
evidence_context: educational
page_kind: [design case]
research_method: [design and evaluation study]
methods: [mixed-methods-research]
discipline: [cs education]
level: [higher ed]
audience: [instructors, researchers, instructional designers]
foundations: [ai-literacy]
pedagogy: [cognitive-load-theory, self-regulated-learning, scaffolding]
technology: [llm, generative-ai, conversational-ai, personalized-learning]
assessment: [feedback]
sources: ["raw/papers/pan-flow-experience-programming-llm-agent-2027.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [adaptive-learning, cognitive-load-theory, cs-education, llm, metacognition, scaffolding, student-modeling]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Pan and colleagues (2027) ask whether a dynamic [[llm|large language model]] agent can keep programming novices in flow by managing the challenge–skill balance and cognitive load of debugging. CognitiveFlow-LLM generates defective code matched to an inferred proficiency level and supplies staged, Socratic [[scaffolding]] instead of answers, pairing [[adaptive-learning]] with [[cognitive-load-theory]]. In a between-subjects experiment, 70 undergraduate programming beginners were randomly assigned to the agent or a static exercise platform; both groups completed 16 debugging tasks in four 90-minute sessions over two weeks. The experimental group reported higher flow on an adapted Flow State Scale, repaired more defects with fewer attempts, reported lower extraneous and higher germane load, and gained more in motivation and self-efficacy; interview and think-aloud evidence showed a shift from trial-and-error editing toward hypothesis-driven debugging. Four limits qualify the result: tasks differed by design between groups, adaptive difficulty and scaffolding were bundled, only one LLM was used, and the intervention lasted two weeks.

## Key Findings
1. **Random assignment, non-identical tasks.** Seventy beginners were randomly assigned to the agent or a static platform with no significant pre-test difference; the experimental group then worked on adaptively chosen defects.
2. **Flow was higher with the agent.** The experimental mean on an adapted Flow State Scale was 4.33 out of 5, more than a point above controls, on all four dimensions.
3. **Debugging was faster and more accurate.** The experimental group repaired 92.5% of defects against 78.0%, with fewer attempts and less time per defect.
4. **Extraneous load fell, germane effort rose.** Extraneous load was lower and germane load higher with the agent while intrinsic load did not differ; germane load is effort, not overload.
5. **Motivation and self-efficacy gains were larger.** Both rose more in the experimental group, with significant group-by-time interactions.
6. **Learners found the challenge "just right".** Thirteen of 15 interviewees said difficulty matched their skill; 12 described flow and more deliberate debugging.
7. **Strategy use shifted in think-aloud protocols.** Six of eight moved from editing before reading the error to testing a hypothesis; trial-and-error editing fell from 41% to 18% of segments.

## How the framework works

Debugging one's own code provokes frustration quickly. The authors' design move is to have the LLM inject the defect rather than wait for the learner's error. A deterministic controller outside the model keeps a [[student-modeling|student model]] with a mastery estimate and an error-type profile, updated after each task from repair success, hint level and completion time. Defects fall into four ordered levels — syntax and lexical, runtime and state, logical and semantic, conceptual — with 11 subtypes; the next task rises a level under [[adaptive-learning|adaptive difficulty]] when the estimate reaches 0.70 and the defect was repaired, falls below 0.40, and untried subtypes come first.

Scaffolding is staged and non-answering: help moves from a broad heuristic pointing at a code region to a focused prompt about a specific condition to a [[metacognition|metacognitive]] question after repair. The experimental group completed 560 tasks, 17.5% at the highest defect level, on Qwen2.5-Max.

## What the experiment found

Participants were 70 undergraduate [[cs-education|computer science]] students who had just finished an introductory Java course, with no significant pre-test difference. Both groups completed 16 debugging tasks in four 90-minute sessions over two weeks. Controls used fixed exercises and hints in ascending difficulty; the experimental group's followed the adaptive rules.

The adapted scale covered clear goals, action–awareness merging, concentration and time transformation. The experimental mean was 4.33 against 3.10, with effect sizes from 1.25 to 1.95. On performance, the experimental group repaired 92.5% of defects against 78.0%, took 8.2 against 15.6 minutes per defect, used 5.5 against 10.1 attempts, and fixed 65.0% against 35.0% on the first attempt. Cognitive load showed no intrinsic difference, extraneous load at 2.1 against 4.8 and germane load at 6.2 against 4.5; mixed-effects models on 1,120 task-level ratings agreed. Intrinsic motivation rose from 3.10 to 4.02 against 3.08 to 3.32, and self-efficacy from 2.95 to 3.85 against 2.90 to 3.10, with partial η² of 0.25 and 0.24.

## What learners did and said

Logs show where support was used: asking for debugging idea guidance was most frequent at 3.2 requests per task, then logic error analysis at 2.5 and syntax help at 1.8; code-example requests at 1.1 were least frequent and least helpful. Within the experimental group, frequency of asking for debugging idea guidance was associated with shorter completion time and a higher total flow score, and both survived correction across the 15 correlations; syntax help and code examples were not associated with any outcome. The authors call these correlations exploratory.

Qualitative data come from interviews with 15 experimental participants and think-aloud protocols from eight. Thirteen described adaptive difficulty as "just right", and 12 reported a stronger sense of control, flow characteristics and a shift toward systematic debugging. In the think-aloud data, six of eight shifted from editing before examining the error to testing a hypothesis; trial-and-error editing fell from 41% of 196 coded segments to 18% of 171, while hypothesis-driven testing rose from 23% to 47%.

## What this means for practice

- **Instructors.** Keep the agent from answering: localization, then a focused prompt, then reflection. A tutor that repairs code on request recreates the answer-giving pattern the authors contrast with it.
- **Instructional designers.** Calibrate from performance traces, not a single placement score: the controller used repair success, first-attempt fixes, hint level and time, moving learners on explicit thresholds.
- **Educational technology developers.** Pre-test generated defects and hints; the authors flag hallucinated or unsolvable defects as a threat to flow and call for execution and verification modules.
- **Researchers.** Add a common post-intervention benchmark and component-level comparisons; as reported, the study cannot separate adaptive difficulty from scaffolding or show transfer to unscaffolded debugging.

## Limitations

- 70 beginners in one introductory Java setting; the advantage may be specific to these concepts, and advanced learners or other languages are untested.
- A single LLM (Qwen2.5-Max); reasoning and prompt sensitivity vary across models. The two-week intervention had no delayed follow-up, so retention is unknown.
- Task sequences differed between conditions by design, and adaptive difficulty and staged scaffolding were evaluated as one combined intervention.
- Strategy evidence rests on eight think-aloud participants; the interaction–outcome correlations are exploratory; the flow instrument omitted challenge–skill balance and sense of control.
- The student model is simplified, and generated defects may be ambiguous or unsolvable.

## Citation

Pan, X., She, X., Zhao, J., & Tang, Z. (2027). [Fostering flow experience in programming education based on a dynamic LLM agent](https://doi.org/10.1016/j.caeo.2026.100441). *Computers and Education Open, 12*, 100441.
