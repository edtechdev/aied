---
title: "Programming task performance and perceived cognitive engagement across three LLM support configurations"
created: "2026-12-05T10:10:00-05:00"
updated: "2026-12-05T20:30:00-05:00"
type: article
evidence_context: educational
page_kind: [evaluation]
research_method: [experiment]
level: [higher ed]
audience: [instructors, instructional designers, researchers, educational technology developers]
technology: [llm, generative-ai, conversational-ai]
pedagogy: [scaffolding, help-seeking]
foundations: [cognitive-offloading, critical-thinking]
confidence: medium
sources: ['raw/papers/giannakos-llm-support-programming-engagement-2026.md']
source_url: "https://doi.org/10.1016/j.chbah.2026.100421"
doi: "10.1016/j.chbah.2026.100421"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-05"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers, links]
---

> **Synthesis:** Giannakos and colleagues (2026) randomly assigned 45 [[higher-ed|university]] students with [[cs-education|introductory programming]] experience to one of three configurations for a single Python task: no AI, a [[feedback|code-feedback]] assistant built to withhold direct solutions, or unrestricted chat. The unrestricted group scored highest, 9.43 out of 10 against 6.20 for restricted feedback and 4.80 for no AI, and both AI groups rated their support as more useful than the plain environment. The interviews invert the ranking. Six of the eight restricted-feedback interviewees said the tool helped them think more critically, while five of the seven unrestricted interviewees said it did the thinking for them. The authors read this as the familiar [[desirable-difficulties|performance-learning]] split and are careful about it: no unassisted post-test was administered, so the study measures assisted performance and reported experience, not what students retained.

## Key Findings

1. **Unrestricted access won on the task.** Mean scores were 9.43 (SD 1.25) for unrestricted chat, 6.20 (SD 3.81) for restricted code feedback and 4.80 (SD 4.31) for the no-AI environment, with the chat group above both others and the two remaining groups indistinguishable.
2. **Both AI conditions were rated more useful than no AI.** Usefulness differed across configurations, with restricted feedback and unrestricted chat both above the baseline and no significant difference between them.
3. **Only unrestricted chat raised intention to use.** That group exceeded the no-AI environment, while the restricted-feedback condition was not significantly different from either.
4. **The interface, not just the answer policy, did work.** Thirteen of the fifteen interviewees were satisfied with the guidance they received, and several valued execution and feedback sitting in one window, which the authors note is bundled with the answer restriction rather than separate from it.
5. **Engagement reports ran opposite to scores.** Six of eight restricted-feedback interviewees described thinking more critically; five of seven unrestricted interviewees described the assistant as doing the thinking, with two saying plainly that they copied the task in and accepted the solution.
6. **Restriction had a usability cost.** Some students missed worked code examples, found the feedback verbose or poorly targeted, and said they would reach for commercial tools instead, which the authors treat as a real constraint on restricted designs rather than a preference to dismiss.
7. **The study measures performance, not learning.** No unassisted post-test, retention check or transfer task was run, so the score gap describes what students produced with the tool in the room.

## What the study did

Forty-five undergraduate IT students at one large European university, 20 female and 25 male, aged 19 to 24, all of whom had completed an introductory programming course, were randomly assigned to one of three conditions with 15 participants each. Group A used a restricted code-feedback prototype: a help button submitted the current code to GPT-3.5 Turbo with a reference context, and the design intended to hold back direct solutions. Group B used unrestricted chat with the same model, and Group C wrote code in an environment with no LLM at all. Each session lasted about 30 minutes and used a task drawn from the CS1 examination.

The measures were the submitted code scored on a 10-point rubric by two research assistants blind to condition, interaction logs covering executions, code length and assistance requests, a post-task questionnaire on usefulness, trust, self-regulation and intention to use, and interviews with 15 students from the two AI conditions the following week. Assistance requests averaged 3.80 in the restricted group and 4.93 in the chat group, a difference that was not significant.

## Why the two measures disagree

The value of the study is that it holds the model constant and varies the terms of access, then measures both the product and the account. Unrestricted chat produced better code and a stronger intention to keep using it. The interviews explain how: students in that condition described pasting the task, receiving a working solution and accepting it, with one saying directly that more learning would have happened in the condition that gave hints instead of answers. Students in the restricted condition described reading their own code, working through hints and starting when they had nothing.

The authors are explicit that the configurations differ in more than answer policy: interface, conversational flexibility and the amount of context passed to the model all varied, so the comparison cannot attribute the difference to restriction alone. They also audited the restricted responses and found explicit task-specific code guidance in 12 of 57, reaching seven participants, which suggests the restriction leaked even as it was meant to bind. That audit is a content classification, not a fidelity measure.

## What it adds to the offloading argument

The result sits beside the corpus's [[cognitive-offloading|offloading]] evidence rather than replacing it. Where survey work finds students offloading by default and interview work finds habit outrunning intention, this study supplies a controlled version: the same model, three access regimes, and a measured inverse between what students produced and what they said they engaged with. It also complicates a simple "restrict the tool" reading, because the restricted condition did not outperform no AI at all on the task, and students found it less pleasant and less useful than the alternative they could already access commercially.

The practical inference the authors draw is about evaluation rather than prohibition: judge an AI support configuration on what students can do afterward, because immediate output and perceived engagement will not tell you. That inference needs a follow-up study with an unassisted post-test, which this one did not run.

## What this means for practice

- **Instructors.** Do not grade the assisted artifact and call it learning: this design produced a gap between 4.80 and 9.43 across conditions with no evidence about what either group could do unaided.
- **Instructional designers.** Budget for the usability cost of restriction. A help design that withholds answers but cannot produce a worked example lost ground to commercial tools in students' own accounts.
- **Educational technology developers.** Log what the assistant actually returns, not what the policy says: the audit found direct code guidance in 12 of 57 restricted responses, which is the difference between a design intention and a delivered one.
- **Researchers.** Hold interface and context constant when isolating answer policy, and add an unassisted transfer task; without it the comparison cannot separate assistance from substitution.

## Limitations

- Forty-five volunteers at one institution completing one short Python task, with prior CS1 experience, so the result does not extend to beginners or longer projects.
- No objective baseline assessment, so random assignment plus non-significant background differences does not establish equivalent prior ability.
- No unassisted post-test, retention or transfer measure: the study reports assisted performance and perceived engagement only.
- Configurations bundled answer policy with interface, conversational flexibility and context, so the cause of the difference is not isolated.
- GPT-3.5 Turbo in spring 2024, which limits generalization to current models.

## Citation

Giannakos, M., Liisberg, H. G., Kvalsund, M., Wang, C., & Niforatos, E. (2026). [Programming task performance and perceived cognitive engagement across three LLM support configurations](https://doi.org/10.1016/j.chbah.2026.100421). *Computers in Human Behavior: Artificial Humans, 10*, 100421. https://doi.org/10.1016/j.chbah.2026.100421
