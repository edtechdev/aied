---
title: "CritiQAL: Critiquing via questions and answers for assurance of learning"
created: "2026-12-24T06:12:25-05:00"
updated: "2026-12-24T06:12:25-05:00"
published: "2026"
type: article
authors: ["Thommen George Karimpanal"]
venue: "Proceedings of ASCILITE 2026"
doi: "10.65106/apubs.2026.3084"
source_url: "https://doi.org/10.65106/apubs.2026.3084"
evidence_context: educational
page_kind: [implementation]
research_method: [system development]
methods: []
discipline: [cs education]
level: [graduate, higher ed]
audience: [instructors, assessment designers, curriculum designers, institutions, researchers]
foundations: [learning-design, critical-thinking, critiques-of-ai-in-education]
pedagogy: [mastery-learning, metacognition, worked-examples]
technology: [generative-ai, llm]
assessment: [assessment, oral-assessment, evaluative-judgment, rubrics, assessment-validity, academic-integrity]
sources: ["raw/papers/karimpanal-critiqal-viva-assessment-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-24"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Karimpanal (2026) describes CritiQAL, a structured [[assessment|assessment]] design built around a recurring [[oral-assessment|oral assessment]] in which a tutor-built [[generative-ai|generative AI]] tool generates questions and partly flawed suggested answers that students must both answer and critique. It ran in SIT796 Reinforcement Learning, a postgraduate unit at Deakin University, with 139 students; students had to accumulate five points across the second half of the unit. The design's central purpose is to exercise [[evaluative-judgment|evaluative judgment]], the capacity to judge whether an explanation or solution is sound rather than merely to produce one. Questions were generated from unit materials, and the suggested answers deliberately mixed correct, incorrect, incomplete and misleading elements for students to identify and justify. The paper reports no formal student data, so it is a design rationale and implementation account rather than evidence of effect. Its most transferable idea is to treat AI-generated content as an object of critique, not a source of answers, while accepting the demands this places on tutor expertise and time.

*This page summarizes a design and implementation report. It reports no new data: it sets out the rationale, tool design and rollout of a viva task, with formal analysis of student data pending ethics approval.*

## Key Findings
1. **Students critique as well as answer.** Each question carries a suggested answer with correct, incorrect, incomplete or misleading parts to evaluate and justify.
2. **Questions target single concepts.** Each item addresses one core idea or tight cluster, and none is binary or true/false.
3. **Difficulty shapes the reasoning.** Pass and Credit items test foundational ideas; Distinction and High Distinction items pose hypothetical or counterfactual scenarios.
4. **Flaws are scattered deliberately.** Short answers vary error type and position to defeat scanning.
5. **Partial understanding is recorded.** A full, half or zero point separates an incomplete but sound answer from a fundamental error; five points were needed by the end.
6. **Attempts are unlimited and ungraded.** Question level, attempts and success gave tutors supplementary evidence for grading separate written work.
7. **The viva spilled over.** Students discussed questions after finishing, and attendance rose compared with earlier years, though neither effect was studied.

## Why answering is not the same as judging
The paper starts from a familiar problem: polished written answers are now cheap. When students can obtain explanations cheaply, what they submit can diverge from what they can explain, defend or critique. CritiQAL makes evaluation the task: students see a question and a suggested answer, identify which parts are wrong and justify the judgment. That shifts demand toward [[critical-thinking|critical thinking]] and self-applied standards. Karimpanal links this to a broader [[critiques-of-ai-in-education|critique of AI in education]]: if plausible answers are free, the revealing question is whether students spot an incomplete one. Judging a flawed answer also demands [[metacognition|metacognition]] about why a step fails.

## How the tool and its questions were designed
CritiQAL was built on a [[llm|large language model]] as a custom GPT grounded in unit materials like lecture slides, keeping output close to unit content and terminology. A tutor could ask in plain language for questions and answers on a topic or week at a chosen difficulty. Suggested answers were short, cohesive paragraphs or bullet points suited to a viva. They mixed correct, incorrect, incomplete and misleading elements, with errors varied in type and position to defeat scanning. Each question addressed a single core concept; none was true/false or binary. Pass and Credit items tested foundational ideas; distinction levels used hypothetical or counterfactual scenarios. This [[learning-design|learning design]] uses [[worked-examples|erroneous worked examples]] as material for critique, not models to copy.

## Running the viva across the unit
The task ran from week six of an 11-week unit, covering foundational material before it. Each student answered five questions in a short viva. On-campus students were recommended to attend in person, online students in online sessions, with extra individual slots for anyone unable to attend or uneasy before peers. Responses earned a full, half or zero point under a [[rubrics|rubric]]; students had to reach the point threshold by the end, though scores were not graded directly. The half-point category kept partial understanding distinct from fundamental error, consistent with a [[mastery-learning|mastery learning]] orientation. Follow-up questioning was central: since questions and answers were visible, students could prepare with external tools, so probing protected [[academic-integrity|academic integrity]] and was central to [[assessment-validity|validity]]. An optional reveal command showed tutors where planted errors lay.

## What the design demands of teachers
Karimpanal is candid that the tool does not remove the teacher. It generates questions and answers, but quality depends on a tutor's ability to judge responses and ask productive follow-ups; the reveal command helps only partly. The method is labor-intensive: short vivas add up across a large cohort in scheduling, evaluating responses and sustaining attention. Two encouraging observations sit outside the design: students kept discussing questions after their vivas, and attendance rose compared with previous years. Karimpanal flags both as unexpected and unstudied, so the rise cannot be attributed to CritiQAL alone.

## What this means for practice
- **Instructors.** Pair each generated question with a short answer containing planted errors, vary where errors sit, and prepare follow-ups that probe reasoning.
- **Assessment designers.** Require students to justify a critique, and use a full, half or zero rubric so partial understanding is recorded.
- **Institutional leaders.** Budget tutor time and expertise for scheduling, probing and moderation before adopting an oral critique assessment.

## Limitations
- No formal analysis of student data or perceptions; ethics approval was pending.
- Single unit, institution and postgraduate AI cohort; transfer to other disciplines is argued rather than tested.
- No comparison group or pre/post measure, so gains in evaluative judgment cannot be estimated.
- Attendance gains and post-viva discussion were noticed informally, not studied.
- Tutor workload and probing reliability were not measured; visibility of answers allowed external preparation.

## Citation

Karimpanal, T. G. (2026). [*CritiQAL: Critiquing via questions and answers for assurance of learning*](https://doi.org/10.65106/apubs.2026.3084). In *Proceedings of ASCILITE 2026: The Future is Connection* (pp. 654–659).
