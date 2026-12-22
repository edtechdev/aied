---
title: "Thinking More, Fixing Less? Experiences from Using SocratesLLM in SE Education"
created: "2026-12-22T09:08:05-05:00"
updated: "2026-12-22T09:12:30-05:00"
type: article
authors: ["Ferino, S.", "Hoda, R.", "Arora, C.", "Grundy, J.", "Treude, C.", "Gunatilake, H.", "Fernandes, M.", "Chen, Z.", "Ali, R.", "Pathiranage, R."]
published: "2026-12-21"
venue: "arXiv preprint"
source_url: "https://arxiv.org/abs/2612.34103"
doi: "10.48550/arXiv.2612.34103"
sources: ['raw/papers/ferino-socraticllm-se-education-2026.md']
source_depth: full text
confidence: medium
evidence_context: educational
page_kind: [evaluation]
research_method: [experiment]
discipline: [cs education]
level: [higher ed, undergraduate]
audience: [instructors, researchers, educational technology developers]
foundations: [critical-thinking, cognitive-offloading]
pedagogy: [socratic-method, scaffolding, student-ai-interaction]
technology: [llm, generative-ai, conversational-ai]
methods: [mixed-methods-research, qualitative-research, quantitative-research]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-22"
    agent: hermes-agent
---

> **Synthesis:** Ferino et al. (2026) built SocratesLLM, a prototype that adapts the [[socratic-method|Socratic method]] to [[cs-education|software engineering education]] for code generation, explanation, and debugging, and tested it with 13 undergraduate IT students. Seven used the prototype with Socratic guidance and six used the same prototype without it; group assignment followed seating position rather than randomization, and the session lasted two hours. Students in the Socratic group said the tool pushed them to reason instead of copying answers and that they were guided to discover solutions themselves, but they also described it as slower and sometimes frustrating. On code explanation, Socratic students reached deeper levels of explanation with fewer prompts; on debugging they needed many more prompts and were more likely to believe they had fixed a program they had not. No survey differences survived correction for multiple comparisons.

## Key Findings

1. **Students credited the Socratic guidance with making them think.** Six of seven Socratic participants said the approach prompted them to reason rather than rely on answers, and all seven agreed they were guided to find the solution themselves.
2. **Frustration came with the withholding.** Students reported that the tool gave no direct answers, took more time, and was "slow and inefficient" when they were stuck.
3. **Code explanation came out deeper with fewer prompts.** One Socratic participant reached the top level of a five-level explanation rubric, no non-Socratic participant did, and Socratic students spent a median of five minutes prompting against 9.5.
4. **Debugging took more effort under Socratic guidance.** Students who completed the debugging task used far more prompts and minutes than the non-Socratic group, which points to a task-dependent trade-off.
5. **Students overestimated their debugging success.** Among those reporting full completion, one of five Socratic students actually passed every test case against three of five in the non-Socratic group.
6. **Survey differences were not statistically significant.** Bloom's-taxonomy engagement ratings leaned toward the Socratic group on analysis and evaluation, but no comparison survived correction and the sample is small.
7. **The approach fits some tasks better than others.** The authors advise using Socratic guidance for semantic tasks such as code explanation and requirements, not quick syntax fixes.

## How SocratesLLM works

The prototype was built on GPT-4o mini and implemented the four Socratic phases — elicit, clarify, test, decide — as six steps: elicit the problem through open questions, clarify current understanding, guide discovery through progressively focused questions, fill a knowledge gap with a brief analogy or one hint when needed, validate that the student can explain the solution, and escalate to pair programming with an experienced developer when guided discovery stalls. The system prompt asks one question at a time, never corrects a misconception directly, and moves through the steps without returning to earlier ones. The control group used the same prototype as a [[scaffolding|scaffold]] with the Socratic prompt disabled.

Thirteen third-year information technology undergraduates at one university took part in a two-hour workshop in June 2026, seven in the Socratic group and six in the control group, seated on opposite sides of the room. Tasks were a ten-minute warm-up, a debugging task on a vote-counting function, and an explanation task for a two-player color game. Participants could skip questions and could use a search engine for Python syntax. Surveys covered attitudes toward AI, perceived learning, and cognitive engagement by Bloom's level, and the authors triangulated them with interaction logs, submitted code, and the depth of code explanations scored on a five-level SOLO rubric.

## What changed across the two tasks

The quantitative picture is mixed. On the Bloom's-taxonomy items, Socratic participants had higher median ratings on the analysis and evaluation items, and the unadjusted test for one analysis item reached p = .038, but after correction for nine comparisons no difference was reliable. Both groups rated their learning experience as neutral to good, and willingness to use the approach for learning programming concepts was high in both (six of seven against five of six).

Performance separated by task. In code explanation, Socratic students produced deeper explanations — one reached the extended-abstract level, none in the control group did — and reached the higher levels with a median of four prompts and about five minutes of prompting, while control students took a median of 9.5 minutes prompting and clustered at lower levels. In debugging the pattern reversed: completed Socratic attempts used 39 prompts and a median of 20 minutes of prompting, against 8 prompts and 14 minutes for control students who completed it.

Both groups overestimated their debugging. Among students who [[self-report-measures|self-reported]] full completion, manual testing showed one of five Socratic students passed every test case, against three of five in the control group. The authors read this as a warning that a successful-feeling dialogue is not a verified fix, and recommend that students dry-run and test the resulting code rather than trust [[critical-thinking|critical thinking]] alone.

## What this means for practice

- **Instructors.** Use Socratic guidance for tasks about explaining and reasoning over code, and fall back to direct help for quick syntax questions; otherwise the time cost has no matching learning gain.
- **Instructors.** Pair early-stage programmers with syntax reference material, because novices cannot reason about semantics while they are still hunting for the Python method name.
- **Instructors.** Normalize the frustration: tell students that a Socratic tool will withhold answers, take longer, and sometimes feel inefficient, so they do not read that friction as failure.
- **Educational technology developers.** Build in an escape hatch, such as escalating to a human tutor or pair programmer, for the points where guided questioning stops working.
- **Researchers.** Measure correctness independently of self-reported completion; this study's gap between the two is one of its most useful results.

## Limitations

- The sample was 13 third-year IT students in one elective workshop at one university, recruited by convenience, so students who chose to attend may have been more motivated.
- Groups were assigned by seating position rather than randomization, leaving prior experience and familiarity with Python or AI tools uncontrolled.
- The study ran for a single two-hour session with one model, GPT-4o mini, and one prompt design, so it cannot speak to persistence or a different model.
- Perceived learning and cognitive engagement are self-reported, and the small sample leaves the quantitative comparisons underpowered.

## Citation

Ferino, S., Hoda, R., Arora, C., Grundy, J., Treude, C., Gunatilake, H., Fernandes, M., Chen, Z., Ali, R., & Pathiranage, R. (2026). [*Thinking More, Fixing Less? Experiences from Using SocratesLLM in SE Education*](https://arxiv.org/abs/2612.34103). arXiv preprint arXiv:2612.34103.
