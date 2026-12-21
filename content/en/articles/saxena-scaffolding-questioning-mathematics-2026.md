---
title: "Using generative AI to scaffold questioning practices in mathematics teacher education"
created: "2026-12-09T12:42:11-05:00"
updated: "2026-12-21T01:39:46-05:00"
type: article
authors: ["Saxena, P."]
published: "2026"
venue: "Contemporary Issues in Technology and Teacher Education, 26(4)"
source_url: "https://citejournal.org/volume-26/issue-4-26/mathematics/using-generative-ai-to-scaffold-questioning-practices-in-mathematics-teacher-education/"
technology: [llm]
pedagogy: [scaffolding, tpack, self-efficacy, cognitive-apprenticeship]
foundations: [teacher-ai-competency, critical-ai-literacy]
level: [graduate]
audience: [instructors, faculty developers]
research_method: [case study]
page_kind: [evaluation]
discipline: [math education, teacher education]
sources: ['raw/papers/saxena-scaffolding-questioning-mathematics-2026.md']
confidence: low
evidence_context: educational
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-09"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
  - model: "openai/gpt-6"
    role: revision
    date: "2026-12-21"
    agent: "Codex"
source_depth: full text
---

> **Synthesis:** Saxena (2026) ran a [[qualitative-research|qualitative case study]] with four in-service [[teacher-role|mathematics teachers]] in a [[teacher-education|graduate methods course]], asking them to design higher-order questions for a [[math-education|middle school algebra]] task. Each teacher first analyzed the problem, anticipated student responses and wrote questions unaided; then used [[generative-ai|ChatGPT]] to generate and revise further [[prompt-engineering|prompts]], judging the output as they went. The [[cognitive-apprenticeship|cognitive apprenticeship]] frame organizes both the task sequence and the analysis — modeling, scaffolding, articulation, reflection — and the paper's evidence is the comparison of teacher-written and AI-written questions plus the teachers' [[reflection|reflections]] and class discussion. The pattern: AI reliably produced questions that asked for generalization, [[transfer-of-learning|transfer]] and structural comparison, while teachers' own questions were more variable and often procedural; and the teachers said the model had no sense of classroom dynamics, emotional nuance or what their particular students were ready for. For [[scaffolding]] and [[teacher-ai-competency]], the contribution is evidence that the useful learning happened in the revising, not in the generating.

## Key Findings

1. **AI-generated questions clustered in the higher-order categories the task was meant to elicit.** Across the five skill categories the analysis used — [[critical-thinking|higher order thinking]], [[metacognition|metacognitive thinking]], adaptive reasoning, strategic thinking and [[computational-thinking|computational thinking]] — ChatGPT's questions reliably asked students to abstract, generalize and model algebraically.
2. **Teachers' questions covered the same categories but with different emphases.** Many were grounded in procedural recall or hypothetical scenarios; some responded directly to anticipated student thinking by asking for restatement, clarification of terminology or comparison, while others lacked the precision to push reasoning.
3. **The difference was in subtypes, not in categories.** AI produced transfer questions ("What if the number of home and away games were not equal?") and structural-comparison questions ("how is this problem similar to other ratio problems we've solved?") that teachers' unaided sets largely did not contain.
4. **The teachers judged AI competent at reasoning support and blind to the classroom.** Their reflections credited it with supporting abstraction and algebraic reasoning and faulted it for missing classroom dynamics, emotional nuance and student readiness.
5. **Iterative prompting was where their own goals sharpened.** Revising prompts round by round pushed participants to specify grade level and strategy, and in doing so made them articulate what they actually wanted students to think about.
6. **The reflective sequence, not the tool, produced the learning.** Because the comparison followed unaided design, teachers could see what they had left out; the case is presented as a case of [[scaffolding]] teacher reasoning rather than of automating question writing.

## What the comparison actually showed

The study's design is the argument. Participants did not begin with the [[conversational-ai|chatbot]]; they began with the problem, their own anticipation of student responses and their own questions. The AI then supplied a second set, and the class examined both.

That order converts a model's fluent output into a contrast case. A teacher who has just written eleven procedural questions can see, in the AI set, what a generalization question looks like — and can also see that the AI set never asks whether this particular class is ready for it.

## Where the tool's limits became visible

The boundaries participants named are the ones that matter for classroom use: no knowledge of the specific students, no read on emotional state, no sense of what the class has already struggled with. Those are not defects the next model iteration fixes; they are information the teacher holds and the model does not.

That is also why the appendix documenting prompt evolution is the most practical artifact in the paper. It shows a prompt moving from generic, to grade-level specific, to strategy specific — the trace of a teacher learning to state [[pedagogy|pedagogical]] intent precisely enough for the tool to be useful.

## What this means for practice

- **Instructors.** Sequence the task as this study did: unaided questioning first, AI comparison second, revision third. The contrast is what teaches, and generating first would remove it.
- **Faculty developers.** Use prompt-evolution examples — generic, then grade-level, then strategy-specific — as the [[worked-examples|worked example]] in methods courses. The progression is short enough to teach in one session and specific enough to copy.
- **Curriculum designers.** When building AI-supported planning templates, leave a field for the classroom knowledge the model cannot have: prior struggles, emotional climate, readiness. Participants' critique of the tool points directly at what that field should capture.
- **Researchers.** Four teachers in one course is a case, not a distribution; the natural next step is a design that measures whether the comparison changes the questions teachers write months later, unaided.

## Limitations

- Four in-service teachers in one graduate methods course, with a single mathematical task and a single AI tool — the case supports mechanism claims, not generalization.
- The comparison of teacher- and AI-generated questions was made by the researcher without a second coder or a reliability statistic reported in the body of the paper.
- No measure of student learning or of classroom enactment: the questions were designed and discussed, not used with students and evaluated.
- The AI's apparent advantage in higher-order question subtypes may reflect the prompt framing as much as the model, and the study does not separate those.
- Participants were [[graduate-education|graduate students]] already interested in mathematics teaching, which likely raised both their engagement and their capacity to critique the output.

## Citation

Saxena, P. (2026). [Using generative AI to scaffold questioning practices in mathematics teacher education](https://citejournal.org/volume-26/issue-4-26/mathematics/using-generative-ai-to-scaffold-questioning-practices-in-mathematics-teacher-education/). Contemporary Issues in Technology and Teacher Education, 26(4).
