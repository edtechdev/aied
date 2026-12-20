---
title: "Large language model-assisted modern programming pedagogy model: a perspective on teaching programming in the era of LLMs"
created: "2026-12-20T10:36:41-05:00"
updated: "2026-12-20T12:25:00-05:00"
published: "2026"
type: article
authors: ["Rex Bringula", "Fredrik Heintz"]
venue: "Frontiers in Artificial Intelligence"
doi: "10.3389/frai.2026.1945247"
source_url: "https://doi.org/10.3389/frai.2026.1945247"
evidence_context: educational
page_kind: [framework]
research_method: [theoretical analysis]
discipline: [cs education]
level: [higher ed]
audience: [instructors, curriculum designers, researchers]
foundations: [ai-literacy]
technology: [generative-ai]
sources: ["raw/papers/bringula-llm-programming-pedagogy-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [ai-literacy, assessment, cs-education, ethics, llm, pedagogy, teacher-role]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Bringula and Heintz (2026) propose the LLM-Assisted Modern [[cs-education|Programming]] Pedagogy (LAMPP) model as a theory-informed framework for teaching programming with [[llm|large language models]]. The authors argue that the literature offers many guidelines and recommendations, but few frameworks that connect those recommendations to a coherent pedagogy. LAMPP organizes integration around four design principles—teaching, lesson design, engagement and [[assessment|assessment]]—and adds [[ethics|ethics]] as a cross-cutting dimension. The model also proposes mechanisms to mitigate learning losses associated with inappropriate or excessive reliance on LLMs. This is a perspective paper: its contribution is a framework for [[teacher-role|educators]], researchers and policymakers to test, not an evaluation of a deployed intervention. The paper's contribution is a design vocabulary that makes [[pedagogy|pedagogical]] choices explicit, not a claim that a particular sequence of tools will improve learning. The authors call for studies that test the proposed mechanisms and report how the framework is enacted in a course. That call is especially important for programming, where the final artifact can hide the reasoning behind it.

## Key Findings
1. LAMPP is a theory-informed framework for integrating large language models into programming pedagogy.
2. The framework is organized around four pedagogical components: teaching, lesson design, engagement and assessment.
3. Ethics is treated as a cross-cutting dimension rather than a separate add-on.
4. The authors identify a need for pedagogical orchestration, not simply access to code-generating tools.
5. The model proposes mechanisms intended to reduce learning losses from inappropriate or excessive LLM reliance.
6. The paper is a perspective and calls for future empirical tests of the model's mechanisms.

## What the model is trying to solve
Programming education has a distinctive problem with LLMs. A student can generate a working solution without working through the planning, debugging and explanation that the task was designed to teach. That does not make the tool useless; it makes the pedagogy consequential. Bringula and Heintz argue that teachers need a way to think about how LLMs enter teaching, lesson design, engagement and assessment together. A lesson that uses a model to generate examples but assesses only the final program may teach students to prompt rather than to reason. A lesson that asks students to explain, test and revise the model's code can use the same tool for a different purpose.

LAMPP's four components give that design problem a structure. Teaching includes the routines and explanations a teacher provides; lesson design covers the sequence of examples, tasks and scaffolds; engagement concerns how students interact with the model and one another; and assessment asks what evidence shows that learning has occurred. Ethics cuts across all four: attribution, data privacy, reliance and the social consequences of generated code are not confined to a single lesson. The authors also discuss mechanisms for mitigating learning loss, which is useful because it moves the conversation beyond prohibitions. A ban may return the task to its pre-LLM form, but it does not teach students how to use a model responsibly in the work they will enter.

## From model to testable practice
For CS Education, LAMPP suggests that assessment is the hinge. If the assessment rewards only a correct final program, a student can outsource the reasoning. If it requires a design rationale, a test plan, an explanation of a bug or an oral defense of a modification, the model can become a resource for thinking rather than a substitute for it. For [[ai-literacy]], the ethics dimension should not be reduced to a warning about cheating. Students need practice in checking generated code, recognizing when a solution is incomplete and deciding whether a tool is appropriate for the task. Those are professional competencies in software work, not only academic ones.

The paper is a perspective, so its claims should be read as proposals. The authors do not report a classroom trial, a comparison with conventional instruction or a validated instrument. That is not a defect in the genre, but it does mean that the model's value depends on whether later studies specify which mechanisms are being tested and what outcome would count as success. A school that adopts LAMPP should begin with a small design cycle: define the learning outcome, choose one LLM-supported task, collect student work and revise. The framework is most useful when it guides that discipline of design and evidence.

## What this means for practice
- **Instructors.** Ask students to explain, test and revise generated code, and include those processes in the assessment rather than only the final answer.
- **Curriculum designers.** Treat ethics, attribution and verification as cross-cutting requirements in programming courses, not as a single lecture.
- **Administrators.** Evaluate LLM use against learning outcomes and academic-integrity processes rather than banning or mandating a tool.
- **Researchers.** Turn LAMPP's proposed mechanisms into measurable interventions and report which features of the model were actually implemented.

## Limitations
- The paper is a perspective and proposes a model without empirical testing.
- The framework is not a validated instrument or a curriculum with a specified sequence of activities.
- The authors do not report student outcomes, effect sizes, or evidence from a particular programming course.
- The model's generalizability across languages, institutional contexts and levels of prior programming experience remains untested.

## Citation

Bringula, R., & Heintz, F. (2026). [Large language model-assisted modern programming pedagogy model: a perspective on teaching programming in the era of LLMs](https://doi.org/10.3389/frai.2026.1945247). Frontiers in Artificial Intelligence, 9, 1945247.
