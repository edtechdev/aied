---
title: "Exploring the Capacity of Large Language Models to Simulate Students' Scientific Thinking: Insights for Responsive Teaching"
doi: "10.1007/s10956-026-10333-5"
created: "2026-09-25T11:42:30-04:00"
updated: "2026-12-16T03:20:22-05:00"
type: article
sources: ['raw/papers/llm-simulating-student-scientific-thinking-2026.md']
confidence: high
page_kind: [evaluation]
research_method: [interviews, thematic analysis]
discipline: [science education, teacher education]
level: [k 12, primary education, middle school, secondary]
audience: [instructors, curriculum designers, instructional designers, researchers, faculty developers]
foundations: [ai-literacy, curriculum-design, human-ai-collaboration, learning-design, teacher-role]
pedagogy: [inquiry-based-learning, prior-knowledge, scaffolding]
technology: [generative-ai, human-in-the-loop-ai, intelligent-tutoring, llm, prompt-engineering, simulating-students, student-modeling]
ethics: [equity-in-ai-education, pedagogical-safety]
assessment: [formative-assessment]
methods: [ai-ed-evaluation, benchmark, mixed-methods-research, qualitative-research, quantitative-research]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash
    role: drafting
    date: "2026-09-25"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-16"
    agent: hermes-agent
source_depth: full text
---

> **Synthesis:** Nguyen (2026) reports that Can [[llm|large language models]] stand in for a teacher's students? This two-phase study generated 8,820 simulated ideas with six models from 49 NGSS-aligned lesson plans and compared them with real-lesson ideas and with what six teachers saw. Overlap was moderate and mostly appropriate, but the models drifted most for younger students, producing reasoning that was too broad, too technical, and too certain. Teachers found them useful when the ideas triggered their own sensemaking, positioning [[simulating-students|simulating students]] as a starting point for [[scaffolding|instructional planning]] rather than a finished product. The authors frame the work as evidence for [[generative-ai|generative AI]]-supported [[science-education|responsive science teaching]] and [[teacher-role|teacher sensemaking]], not a replacement.

## Key Findings
1. **Six LLMs generated 30 ideas per lesson from 49 lesson plans** across three domains and grade bands, yielding 8,820 ideas in total.
2. **Simulated ideas matched lesson ideas at a moderate level**, inside the band prior work accepts; every model beat Mistral-7B, and Gemini-2.5-Flash scored highest.
3. **Language level was the weakest dimension:** about two-thirds of ideas sat at or below the target grade's reading level; Llama-4 was best and GPT-5-mini worst, overshooting grade level far more often than the others.
4. **Most ideas stayed within expected knowledge scope**, with GPT-4o and Llama-4 strongest; GPT-5-mini exceeded grade-level boundaries far more often than either.
5. Grade level, not subject, drove most gaps: elementary and [[secondary-education|middle school]] ideas matched lesson ideas more closely than high school ideas, though within-scope proportions were lower for middle school and lower still for elementary.
6. **Divergence coding found most ideas reasoned broadly from lesson contexts**, over a third used more technical vocabulary, fewer carried uncertainty markers, and few used analogies.
7. Six teachers found the ideas realistic and aligned with lesson objectives, most useful when they sparked sensemaking, but flagged advanced vocabulary and leading prompts.

## How the study tested six models against real lesson ideas
Phase one measured overlap, grade-level language, and knowledge scope; phase two asked how teachers judge them. The lesson plans came from OpenSciEd units; each [[prompt-engineering|prompt]] supplied lesson context and asked for partial or incorrect student reasoning, with six models spanning GPT, Claude, Gemini, Mistral and Llama families. Ideas were clustered, scored on Flesch–Kincaid Grade Level, and scope-judged by an [[llm|LLM-as-a-judge]] (GPT-5), human-checked on a sample with substantial agreement. Six teachers assessed GPT-4o ideas for their own lessons and coded them [[qualitative-research|qualitatively]].

## Similarity, readability, and scope: the three benchmarks
Similarity varied by model, with four models clustered near the top. Domain did not predict it; grade did, with elementary and middle school above high school.

Language level was weakest: about two-thirds fell at or below target grade, with Llama-4 far ahead of Mistral-7B. Domain was flat, but grade mattered, with high school far less likely than lower grades to stay at level. A grade-level revision prompt lifted most models substantially, but GPT-5-mini only partly.

Knowledge scope was strongest, with GPT-4o and Llama-4 best; GPT-5-mini exceeded scope more often than either. Domain did not matter, but grade did: against high school, within-scope proportions fell for middle school and more for elementary; only GPT-5-mini showed a within-model grade effect. Models could not represent younger students' reasoning: a fourth-grade lesson drew "atoms move but we couldn't see shape change."

## Where simulated ideas diverged from classroom ideas
Ideas overlapped lesson concepts but reasoned less specifically from lesson contexts, evidence, and mechanisms. [[misconceptions|Misconception]] substance diverged in some ideas, technical vocabulary in over a third, uncertainty markers were fewer than in lesson ideas, and analogies were more common.

## What teachers saw in the simulated ideas
Teachers judged outputs on authenticity and usefulness: realistic, aligned with lesson objectives, most useful when they prompted sensemaking; they valued [[scaffolding|instructional scaffolds]] for surfacing unexpected [[prior-knowledge|student ideas]]. Two found vocabulary too advanced, Sam and Alyssa found prompts overly leading, and Jan asked for "how/why, not yes/no questions."

## What this means for practice
- **Instructors.** Treat simulated ideas as a rehearsal aid, not a script; correct vocabulary and certainty before use.
- **Curriculum and instructional designers.** Validate lower-grade output against NGSS grade-band [[curriculum-design|curriculum]] expectations: readability and scope slipped for elementary and middle school.
- **Curriculum designers.** Model selection is not one-dimensional. [[llm|Models]] strong on similarity can still overshoot grade level; Llama-4, Gemini-2.5-Flash, and GPT-4o were most balanced, GPT-5-mini weak on level and scope.
- **Faculty developers.** Pair deployment with [[educational-development|professional development]] on [[human-in-the-loop-ai|refining]] [[generative-ai|AI-generated]] ideas through iterative re-prompting.
- **Administrators.** Set data-privacy rules for student information fed to [[llm|LLMs]]; over-reliance on inaccurate [[simulation|simulations]] can narrow responsiveness.

## Limitations
- Simulated ideas were never tested in real classrooms, so instructional impact is unmeasured.
- The comparison corpus was not student discourse: suggested ideas from pilot data and teacher predictions may not represent students.
- Scope relied on an [[llm|LLM-as-a-judge]] (GPT-5) scoring other models, mitigated with a human rater (κ = 0.69) and second judge (κ = 0.64); generation was zero-shot only, and one elementary teacher was interviewed.
- The lineup is superseded: submission 19 November 2025, acceptance 13 May 2026, no data-collection window, so results describe models current then.

## Citation
Nguyen, H., & Cao, J. (2026). [*Exploring the Capacity of Large Language Models to Simulate Students' Scientific Thinking: Insights for Responsive Teaching*](https://doi.org/10.1007/s10956-026-10333-5). *Journal of Science Education and Technology*.