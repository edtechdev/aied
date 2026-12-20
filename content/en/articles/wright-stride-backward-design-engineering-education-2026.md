---
title: "Using the STRIDE Framework and Backward Design for Reimagining Assignments for Productive Learning in Engineering Education in the Age of Artificial Intelligence"
created: "2026-12-20T14:32:00-05:00"
updated: "2026-12-20T14:32:00-05:00"
type: article
authors: ["Wright, J.", "Osunbunmi, I."]
published: "2026-12-17"
venue: "Computer Applications in Engineering Education"
source_url: "https://doi.org/10.1002/cae.70304"
doi: "10.1002/cae.70304"
sources: ['raw/papers/wright-stride-backward-design-engineering-education-2026.md']
confidence: medium
evidence_context: educational
page_kind: [framework]
research_method: [theoretical analysis]
discipline: [engineering education]
level: [higher ed, undergraduate]
audience: [instructors, curriculum designers, assessment designers, faculty developers]
foundations: [cognitive-offloading, framing-ai-use-for-students, learning-design, theories-and-frameworks]
pedagogy: [cognitive-load-theory, metacognition, reflection, scaffolding]
technology: [generative-ai]
assessment: [assessment, process-oriented-assessment, rubrics]
ethics: [ai-use-disclosure, privacy]
contributors: [editor]
source_depth: full text
verified: [citation, links]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [higher-ed, privacy, reflection]
---

> **Synthesis:** Wright and Osunbunmi (2026) propose STRIDE, a [[learning-design|learning design]] framework that adapts backward design to assignments in [[generative-ai|generative AI]]-mediated courses. The authors argue that the central question is not whether students may use AI but which cognitive work must remain theirs and how evidence of that work will be collected. STRIDE expands backward design into six components: student outcomes, thinking ownership, role of AI, instructions, documentation, and evaluation. Student outcomes and thinking ownership clarify desired results; documentation and evaluation specify acceptable evidence; the role of AI and instructions shape the learning experience. The editorial applies the framework retrospectively to a senior polymer engineering assignment, defining AI as a formulation design critic and requiring students to show their pre-AI reasoning, verify AI claims, and defend a final recommendation. The authors present STRIDE as a conceptual [[theories-and-frameworks|framework]] with one illustrative redesign, not an empirical study, and state that the redesign has not been implemented or evaluated.

*This page summarizes a conceptual paper. It reports no new data: STRIDE is presented as a design framework with one retrospective assignment example that has not been implemented or evaluated.*

## Key Findings

1. **Backward design, not tool permission, drives the assignment.** Faculty begin with what students should be able to do and what evidence would prove it, rather than starting from whether AI is allowed.
2. **Thinking ownership is a separate design decision.** Instructors must identify the cognitive work students perform independently before deciding where AI can support them.
3. **AI receives a bounded role.** In the example, AI acts as a formulation design critic that challenges assumptions and surfaces missing tradeoffs rather than generating the answer.
4. **Instructions must make the boundary explicit.** Vague permission such as "AI is permitted" leaves students without guidance; students need reasons, examples, checkpoints, and submission requirements.
5. **Documentation should show selected evidence of process.** Pre-AI drafts, annotated prompts, verification notes, and final reasoning make thinking visible without requiring full chat logs.
6. **Evaluation shifts toward process and judgment.** The proposed rubric rewards student-only starting work, verification, critical evaluation of AI, and student-owned engineering judgment rather than only the final product.
7. **The framework is a design proposition, not a tested intervention.** The authors call for empirical validation across disciplines, levels, and instructional modes before claiming effects on learning or cognitive effort.

## Designing for productive struggle, not just for AI use

Wright and Osunbunmi begin with a familiar worry: when engineering tasks are not deliberately designed for AI-supported learning, students may use generative AI to bypass the reasoning and design work a course is meant to develop. They read this through [[cognitive-offloading|cognitive offloading]] research and [[cognitive-load-theory|cognitive load theory]], distinguishing beneficial offloading of lower-level tasks from detrimental offloading that removes the impasse itself. In their account, the difference is not the tool but the assignment structure: AI should support, not replace, the problem-solving and design thinking students need to practice.

The editorial also asks why students choose the shortcut. Low confidence, fear of failure, time pressure, a weak sense of task value, and a focus on grades can all make AI-assisted completion look rational. That framing moves the instructor's attention from policing tools to designing tasks whose purpose and sequence make sustained thinking the sensible path. The authors connect this to [[metacognition|metacognitive]] monitoring and to the design of [[scaffolding|scaffolds]] that keep students engaged with difficulty long enough to learn from it.

## The six STRIDE components

STRIDE is grounded in backward design, which starts with the results a course wants and the evidence that would show them before choosing activities. Wright and Osunbunmi align six design questions with backward design's three stages. Student outcomes and thinking ownership define desired results: faculty first name what students should know and be able to do, then identify which cognitive work must remain student-owned. Documentation and evaluation define acceptable evidence: curated artifacts and revised scoring practices should make students' reasoning visible. The role of AI and instructions guide the learning experience, specifying what AI will do and how students are told to use it.

The mapping is deliberately not mechanical. Following backward-design theory, the authors say the components should be revisited iteratively rather than completed as a fixed sequence. The important move is that AI's place is defined after the learning goal, not before it. Instead of granting broad permission such as "AI may assist in the analysis," a teacher might break analysis into subcomponents, require students to interpret the core evidence themselves, and invite AI to challenge assumptions or surface missing tradeoffs.

## A polymer assignment redesigned

The editorial's example is a senior-level Polymer Formulation for Processing and Design course at Pennsylvania State [[higher-ed|University]]. The original homework asks students to recommend two additive strategies for increasing the stiffness of an unfilled impact-copolymer polypropylene automotive cover from 1.25 GPa to at least 2.0 GPa while keeping it suitable for injection molding. The redesign is retrospective rather than a classroom trial.

The authors reframe the assignment around outcomes, thinking ownership, AI role, instructions, documentation, and evaluation. Students must first calculate the required modulus improvement and propose strategies without AI. They then use AI as a formulation design critic, asking it to challenge assumptions, identify missing tradeoffs, and test the coherence of their reasoning; the provided prompt tells the AI not to write the memo or invent datasheet values. Students submit curated [[ai-use-disclosure|AI-use documentation]]: their pre-AI thinking, an annotated excerpt or summary of the AI critique with accepted and rejected feedback, a verification section citing course slides, readings, datasheets, instructor data, or calculations, and a final technical memo that defends their own recommendation.

The proposed [[assessment|assessment]] uses [[process-oriented-assessment|process-oriented assessment]] and [[rubrics|rubrics]] to give credit for the student-only starting point, correct calculation, reasonable strategies, tradeoff comparison, critical evaluation of AI, and student-owned engineering judgment. Organization receives the least weight. In a large course, the authors note that reviewing every interaction can be unsustainable, so they suggest spot checks, short [[reflection|reflection]] prompts, and selective review when integrity concerns arise. The design is meant to illustrate how [[engineering-education|engineering education]] can make [[framing-ai-use-for-students|student-facing guidance]] explicit rather than relying on vague permission.

## What the framework does not yet show

The authors are explicit that STRIDE is a conceptual framework and that the redesigned assignment has not been implemented or evaluated. They call for studies of learning outcomes, cognitive effort, ownership, and perceptions of productive struggle across disciplines, course levels, and instructional modes, as well as research on which components matter most and what faculty development supports them. They also identify access inequities, [[privacy|privacy]] and data-governance risks in documentation, and the danger that process records become procedural compliance. Because the example comes from one senior polymer course, the transfer to large introductory courses and other disciplinary contexts remains a design proposal rather than a demonstrated outcome.

## What this means for practice

- **Instructors.** Start with the learning outcome and name the work students must do without AI before defining AI's role; give AI a narrow, explicit job such as critic or questioner, and show students what to submit as evidence of their reasoning.
- **Curriculum designers.** Use backward design to sequence student-only work, AI-supported critique, verification, and final judgment, and check that the assessment rewards the process rather than only the polish of the product.
- **Assessment designers.** Build rubrics that credit pre-AI reasoning, verification of AI claims, and justified tradeoffs, and keep documentation requirements focused enough to remain feasible in large classes.
- **Faculty developers.** Support instructors in writing student-facing instructions, testing prompts, and anticipating access and privacy concerns before adopting an AI-integrated assignment.
- **Administrators.** Provide equitable access to tools and clear guidance on data retention so that documentation requirements do not create new barriers or surveillance risks.

## Limitations

- STRIDE is a conceptual framework; the redesigned assignment was not implemented or evaluated, so its effects on learning, cognitive effort, ownership, and productive struggle are untested.
- The single example comes from a senior-level polymer engineering course at one institution, leaving transfer to other disciplines, levels, and class sizes open.
- Access to AI tools is uneven across institutions and students, and requiring advanced paid models could worsen inequitable learning conditions.
- Documentation of AI interactions raises privacy and data-governance concerns, and required process records can become procedural compliance for students and faculty.
- The authors do not report reliability or validity evidence for the proposed evaluation rubric.

## Citation

Wright, J., & Osunbunmi, I. (2026). [*Using the STRIDE Framework and Backward Design for Reimagining Assignments for Productive Learning in Engineering Education in the Age of Artificial Intelligence*](https://doi.org/10.1002/cae.70304). *Computer Applications in Engineering Education, 35*(1), e70304.
