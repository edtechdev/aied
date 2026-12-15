---
title: "The division of epistemic work in learning ecologies with Generative AI"
created: "2026-12-14T04:58:00-05:00"
updated: "2026-12-15T05:55:00-05:00"
type: article
authors: ["Xiao, J.", "Dai, Y.", "Feng, Y.", "Xu, F.", "Li, H."]
published: "2026-11-20"
venue: "Research Square preprint"
source_url: "https://doi.org/10.21203/rs.3.rs-11296160/v1"
doi: "10.21203/rs.3.rs-11296160/v1"
foundations: [ai-education, agency]
pedagogy: [self-regulated-learning]
technology: [generative-ai, llm]
discipline: [teacher education]
level: [graduate]
audience: [researchers, educational technology developers]
sources: ['raw/papers/xiao-division-epistemic-work-genai-2026.md']
confidence: medium
source_depth: full text
evidence_context: educational
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-14"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-14"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
page_kind: [evaluation]
research_method: [user study]
methods: [qualitative-research]
---

> **Synthesis:** Xiao et al. (2026) analyzed screen recordings of 29 [[higher-ed|graduate student]] groups building education plans with DeepSeek to see who does the work of knowing when [[generative-ai|generative AI]] is in the loop. Students kept [[agency|control]] of the task -- restating requirements, steering requests, judging whether an answer fit the [[learners|learners]] -- but handed the machine the job of establishing that an answer was true. None reopened a reasoning trace or opened a cited source, though many asked the system to certify that its materials were real. The authors call this asymmetric complementarity: influence over a dialogue is not responsibility for its content. The practical target is narrower than reducing AI use: connect the [[critical-thinking|critical judgment]] students already show to the evidence needed to justify accepting an answer. Many groups also coordinated several platform families within one assignment. The study is a preprint from one course at one university in Macao, and it records visible actions only.

## Key Findings

1. **Task directives persisted while course grounding faded.** In the second task, references to course materials declined as requests for elaboration rose, handing more of the exchange to the machine.
2. **Reasoning display and web search lengthened machine turns.** Both features increased the machine's share of coded interaction time and pushed students toward a longer reply.
3. **Students corrected [[pedagogy|pedagogical]] fit, not facts.** Their correction and redirection prompts concerned suitability, task alignment, scope and format, but none disputed a factual claim or a source.
4. **Verification was addressed to the machine.** Students asked the system to confirm that sources and materials were real rather than checking the evidence independently for themselves.
5. **No displayed reasoning trace or cited source was reopened.** Across turns that showed reasoning or retrieved material, students read more answer text instead of inspecting the origin.
6. **Coordination across systems was unchecked.** Groups moved outputs between platforms and feature configurations without any visible tests of the evidence those outputs rested on.
7. **Influence over the dialogue is not responsibility for content.** The authors name asymmetric complementarity a division of labor in which students control the request and the machine warrants the answer.

## The course and the recordings

Twenty-nine groups of first-year master's students in one course at a university in Macao completed two educational design tasks with DeepSeek. The team analyzed 81 screen recordings, [[qualitative-research|coding]] 1,149 events and 275 prompts. The recordings capture what was displayed, not audio, gaze or learning outcomes. Two relays carry a [[teacher-role|teacher's]] design into the dialogue: directive relay carries the task statement and required components; epistemic relay supplies course readings as grounds for an answer. They behaved differently across the two assignments.

## What the prompts showed

In the first task, nearly half of students' prompts reproduced the task statement and about a third carried a teacher-derived source. Directive anchoring stayed flat from first prompt to later turns, as groups split the specification into requests for reform goals, implementation steps, effects and challenges. In the second task, fewer than one in twenty prompts restated the statement, while about a third asked for grounding in course materials. Material grounding fell from about half of first prompts to about one in seven by later turns, and requests for elaboration rose to about two in five.

Students were active evaluators of one kind of object. Of 25 correction or redirection prompts, 13 concerned fit to learners or setting, seven re-anchored the answer to the task or materials, and five addressed scope or format. None disputed a fact. Seven verification prompts asked the system to "list the real web addresses for reference" or insisted that materials "must not be fabricated" -- standards stated to the machine rather than applied to evidence. Review was the first student action after an answer in most eligible cycles, but in search-only sequences the next move was usually to read more answer text, not to open the source. Across 150 turns displaying reasoning and 86 with web retrieval, no trace or cited source was reopened.

## Control without responsibility

Enabling reasoning display or web search lengthened machine turns and raised the machine's share of coded interaction time: from about half with neither feature to nearly nine in ten with both. What students did with that interval is less clear. On an [[icap-framework|ICAP]] reading, longer machine time is an opportunity to state a criterion, read or discuss, not a gain or a loss in itself. Groups also moved outputs across configurations and [[edtech-platform|platform]] families without visible tests of their evidential basis.

Retaining, for a selected recommendation, its originating platform, supporting passage and the reason for preferring it would turn an invisible selection into something a teacher could respond to. That is the practical edge of [[ai-literacy|AI literacy]]: a standard addressed to the machine is not a standard applied to evidence. The instructional target the authors derive is narrower than reducing reliance. It is connecting a capacity students already show -- rejecting an unsuitable recommendation -- to the evidence needed to justify accepting a suitable one.

## What this means for practice

- **Instructors.** Require each group to check one claim its recommendation depends on, by opening the cited source or testing the assumption against the course reading, and to state why the answer was kept or changed.
- **Instructors.** Do not count "the materials must not be fabricated" as verification. Ask for the opened source or the examined trace instead.
- **Instructional designers.** Credit the quality of the evidential decision, including a documented decision to retain an answer for a well-supported reason, rather than rewarding revision for its own sake.
- **Researchers.** Compare ordinary feature selection with a structured verification requirement, measuring plan quality alongside later unaided explanation.
- **Policymakers.** Ask platforms to preserve the link between a claim and a student's judgment about it -- platform, passage, stated reason -- and make that record available to teachers.

## Limitations

- One graduate course at one university in Macao: 29 groups of first-year master's students, so transfer to other levels, disciplines and institutions is untested.
- Feature use was self-selected and could change mid-task, so differences between configurations may partly reflect why students chose them; the both-features sample was small.
- Screen recordings capture visible actions only; audio, gaze, outcomes and product quality were outside the analysis, so an unrecorded check cannot be ruled out.
- Teacher presence was identified only through task requirements and course materials, not planning records or interviews.
- Some event boundaries had a resolution of about five seconds, and reliability was human-[[llm|LLM]] agreement on pre-segmented events rather than independent human coding.

## Citation

Xiao, J., Dai, Y., Feng, Y., Xu, F., & Li, H. (2026). [*The division of epistemic work in learning ecologies with Generative AI*](https://doi.org/10.21203/rs.3.rs-11296160/v1). Research Square preprint.
