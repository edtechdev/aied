---
title: "Governing Learner Interaction with Generative AI in Programming Education: An Interaction Governance Framework and Classroom Evaluation"
created: "2026-12-25T09:08:08-05:00"
updated: "2026-12-25T09:08:08-05:00"
type: article
authors: ["Wen, S.-F.", "Nguyen Duc, A.", "Teymoori, P."]
published: "2026-12-24"
venue: "Education Sciences, 17(1), 25"
doi: "10.3390/educsci0004760258"
source_url: "https://doi.org/10.3390/educsci0004760258"
sources: ['raw/papers/wen-governing-learner-interaction-genai-programming-2026.md']
source_depth: full text
confidence: medium
evidence_context: educational
page_kind: [framework]
research_method: [design and evaluation study]
discipline: [cs education]
level: [higher ed, undergraduate]
audience: [instructors, instructional designers, educational technology developers, researchers]
foundations: [cognitive-offloading, critical-thinking]
pedagogy: [help-seeking, productive-failure, scaffolding]
technology: [generative-ai, llm, intelligent-tutoring]
assessment: [self-report-measures]
methods: [qualitative-research]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-25"
    agent: hermes-agent
---

> **Synthesis:** Wen, Nguyen Duc, and Teymoori (2026) propose an interaction-governance framework for [[generative-ai|generative AI]] in programming education, specifying when assistance should proceed, which design and reasoning decisions stay with the learner, and what support the AI may give. They examine it through the Java Pedagogical Tutor, a custom GPT configured with persistent instructions and required in a four-week second-year [[cs-education|programming]] assignment at a Norwegian university. Across 74 student reflection reports, students described conceptual and debugging support, reported that restrictions on direct solutions were salient, and a subset described revising questions, articulating goals, or reasoning before coding when help was conditional. Counterexamples pointed the other way: repetitive clarification, vague replies, and one case of over-assistance. The evidence documents perceived trade-offs in governed [[help-seeking|help-seeking]], not [[learning-gains|learning gains]], since no programming performance was measured.

## Key Findings
1. **Assistance was governed, not blocked.** The framework has four mechanisms: interaction gatekeeping, structural protection of solution decisions, reasoning-oriented response control, and minimal scaffolding for incidental barriers.
2. **Students saw the restrictions.** Sixty-five of 74 reports described restricted or redirected assistance, and students contrasted the tutor with general-purpose tools that answer more directly.
3. **Some students articulated more before asking.** Twenty-nine reports described thinking before coding, 20 described reformulating questions, and 13 described the need to explain goals, which the authors connect to productive friction.
4. **Conceptual and debugging support dominated.** Conceptual clarification appeared in 71 reports and debugging reasoning in 62, while 53 raised concerns about shortcuts or dependency on AI.
5. **Restriction alone did not work.** Counterexamples included a reply that repeated the student's question, overly brief or generic guidance, and one report of too much help reducing independent discovery.
6. **No learning outcomes were measured.** The study reports retrospective accounts and student-selected screenshots, not complete dialogues, compliance rates, or gains in programming ability.

## The governance framework

The framework treats a tutoring dialogue as an instructional design object. Educators first name the reasoning the assignment targets, such as problem interpretation, design decisions, and solution construction. Requests are then interpreted by instructional purpose, gatekeeping can require clarification before help proceeds, structural protection keeps task-specific decomposition and algorithms with the learner, and reasoning-oriented response control limits the AI to explanations, diagnostics, and reflective prompts. Minimal scaffolding covers incidental barriers such as tooling or syntax without revealing solution logic. Three principles motivate these mechanisms: [[productive-failure|productive friction]] when it prompts articulation, structural reasoning before implementation, and calibrated [[scaffolding|scaffolding]] that reduces extraneous load rather than the intended challenge. The authors stress that these are pedagogical requirements, not guaranteed technical states, and the named mechanisms are interpretive lenses rather than observed software stages.

## What the classroom showed

The Java Pedagogical Tutor was a custom GPT with persistent instructions, used in a second-year object-oriented programming course where 95 students were enrolled. The study analyzed 74 reflection reports from a required four-week assignment in which students submitted at least four screenshots and explained why each exchange mattered. Conceptual clarification was the most common reported use, followed by debugging reasoning and comparisons with ChatGPT, Copilot, or Gemini, which students often called more direct. The selected examples show clarification menus before guidance, diagnostic hypotheses without corrected code, and design alternatives where the student kept the final choice. The authors also note a sequence that departed from the intended clarification-first order, and a design exchange where listing three candidate locations had already done part of the design work, which complicates any simple claim that non-prescriptive help preserves reasoning.

## Reading the trade-offs

Students' accounts were collected under a guided assignment that explained the tutor's purpose and prompted reflection, so reported behavior cannot be attributed to the tutor alone. Compliance with the original instructions was not audited, and the prototype could not enforce its rules deterministically. The authors frame governance as more than withholding information: an evaluation criterion should ask which part of the task the learner still has to perform after a hint, and whether the dialogue still offers a path to useful support. Because the study measured no performance, retention, transfer, or independent problem-solving, it supports design hypotheses about allocating cognitive responsibility, not claims that governed tutoring improves learning.

## What this means for practice

- **Instructors.** State the reasoning the assignment targets before adopting a tutor, then decide which decisions students must make and require clarification when a request would transfer one of those decisions to the AI.
- **Instructional designers.** Build assistance conditions into the AI's instructions: gatekeeping questions, boundaries on solution disclosure, diagnostic rather than corrective replies, and neutral help for setup and syntax.
- **Educational technology developers.** Implement governance as a deterministic layer rather than persistent prompt text, and log full dialogues so compliance and circumvention can be audited.
- **Researchers.** Compare governed and unrestricted assistants on independent programming performance and [[transfer-of-learning|transfer]], not only on self-reported help-seeking.

## Limitations

- The evaluation covered one second-year Java course at one Norwegian university, with a mandatory four-week assignment that explained the tutor's purpose and prompted reflection.
- The evidence is 74 retrospective student reports plus student-selected screenshots, so selection effects remain and frequency of governance behaviors or violations cannot be established.
- No programming performance, conceptual learning, retention, or independent problem-solving was measured, and access to other AI tools was not controlled.
- Governance relied on persistent instructions without deterministic enforcement, so compliance is unverified.
- Qualitative coding was done by the lead author, who also developed the tutor, with no preregistration or independent double-coding, and the AI-assisted consistency check's flagged cases were not retained.

## Citation

Wen, S.-F., Nguyen Duc, A., & Teymoori, P. (2026). [*Governing Learner Interaction with Generative AI in Programming Education: An Interaction Governance Framework and Classroom Evaluation*](https://doi.org/10.3390/educsci0004760258). *Education Sciences*, 17(1), 25.
