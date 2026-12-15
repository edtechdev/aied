---
title: "Assessment of Pre-Service Teachers in Higher Education: Process-Product Evidence Under Generative AI"
created: "2026-12-08T09:15:00-05:00"
updated: "2026-12-15T02:10:00-05:00"
type: article
authors: ["Sun, S.", "Bai, S."]
published: "2026"
venue: "arXiv preprint"
source_url: "https://arxiv.org/abs/2612.10710"
foundations: [ai-education, teacher-ai-competency]
technology: [generative-ai, llm]
assessment: [assessment, assessment-validity, process-oriented-assessment, academic-integrity]
discipline: [teacher education]
level: [higher ed]
audience: [instructors, researchers]
research_method: [case study]
page_kind: [evaluation]
sources: ['raw/papers/preservice-teacher-assessment-genai-validity-2026.md']
confidence: low
evidence_context: educational
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-08"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
source_depth: full text
---

> **Synthesis:** Sun and Bai ask a validity question rather than a cheating question: when [[generative-ai|generative AI]] can produce a competent-looking lesson plan, does an instructor's score on the final plan still support a claim about a pre-service [[teacher-role|teacher]]'s planning competence? In one [[graduate-education|postgraduate]] teacher-education course, they built a two-stage [[agentic-ai|agent]] that scaffolded problem analysis and evaluated plans through guidance instead of complete outputs, then compared instructor scores with the worksheets and [[reflection|reflections]] the agent left behind. Most of the 60 students produced no complete process trail, and among four cases that solved the same problem, similar and even high scores rested on very different levels of documented reasoning. The study is a pilot with one course and four compared cases, so it demonstrates an evidentiary problem and a workable analytic lens rather than an effect.

## Key Findings

1. **Most scores had no corroborating process record.** All 60 students received a final lesson plan score, but only 17 produced a complete two-stage trail, leaving 43 students whose score could not be compared with evidence from both stages.
2. **Similar scores rested on different reasoning.** Among four cases that chose the same problem, scores of 72, 82, 82, and 97 rested on process evidence of visibly different quality, and product quality was not consistently ordered with documented reasoning.
3. **The highest score had the largest gap.** The 97 case left a short process trail whose reflection asserted independent thinking without naming the decisions that improved the plan; the authors read this as missing corroboration, not misconduct.
4. **A polished product can hide a weak analysis.** One case described decomposition broadly, omitted decision conditions from its algorithm, and introduced unrelated game mechanics at the evaluation stage, yet still received a score of 72.
5. **Agent uptake fell sharply between stages.** Stage 1 drew 54 students across 133 recorded dialogue sessions and Stage 2 only 17 across 53, so voluntary use produced a thin, self-selected evidence base.
6. **Several students worked tool-first.** Only six of the 17 two-stage students chose problems that clearly required the intended [[computational-thinking|computational thinking]] practices; others selected a Scratch activity first and attached the vocabulary afterward.

## Why a polished lesson plan is not evidence of planning

GenAI unsettles a familiar assumption in [[ai-education|AI education]]: that a polished submission represents the capability being judged. [[llm|Large language models]] can produce coherent, rubric-responsive lesson plans, so the difficulty is not confined to plagiarism or authorship. Under a [[assessment-validity|validity]] argument, a score supports an interpretation only when the observations behind it do, and if [[academic-integrity|academic integrity]] is treated as the whole problem, an [[assessment|assessment]] can be clean and still uninterpretable. Frameworks such as the Artificial Intelligence Assessment Scale set five levels of permitted AI use, but permission is not evidence. Planning is a chain of connected decisions about content, [[learners|learners]], strategies, sequencing, and evaluation, and pre-service teachers may not notice weak or incorrect suggestions without careful evaluation. A polished plan can therefore conceal exactly the reasoning a [[teacher-ai-competency|teacher AI competency]] course exists to build.

## A two-stage agent built to leave a trace

The pilot ran in one postgraduate [[teacher-education|teacher education]] course on coding and computational thinking at a Hong Kong [[higher-ed|university]], where 60 pre-service teachers analyzed a problem and then built an aligned lesson plan. Computational thinking supplied the instructional context, not the theoretical focus. In Stage 1 the agent guided analysis of the problem context, decomposition, pattern recognition, abstraction, and algorithmic thinking; in Stage 2 it checked alignment among emerging ideas, objectives, activities, strategies, and assessment, then offered individualized revision suggestions as [[feedback|feedback]] on the developing plan. It was constrained from generating a finished solution or lesson plan, so the [[scaffolding|scaffolding]] stayed procedural while the decisions remained the student's. The analysis adapted validity principles into a process-product-provenance lens and scored the stage worksheets with two study-specific [[rubrics|rubrics]], crediting only concrete, internally consistent evidence; generic labels, blanks, and contradictions earned nothing.

## What the evidence chain showed

The trail was thinner than the design assumed: 17 students (28.3%) produced a complete two-stage record, and for 43 (71.7%) the final product score could not be compared with evidence from both stages. Instructor scores ran from 66 to 97 out of 100, and the four same-topic cases holding 72, 82, 82, and 97 show that proximity on the rubric did not mean proximity in reasoning. Case A (72) named an "identify-check-locate" decomposition, but its descriptions stayed broad and its algorithm omitted decision conditions. Case B (82) framed decomposition as Scratch functions rather than components of the real-world problem, and its patterns were not derived from the subproblems. Case C (82) identified relevant variables and classification steps, then let Stage 2 expand them into standardized objectives and repeated activities, so the plan looked plausible without showing how analysis shaped it. Case D (97) left the shortest trail: its reflection said the agent's suggestions were not consistently helpful and that substantial independent thinking had been required, but it never named the revisions that improved the plan. Completing both stages was no guarantee of strong reasoning: only six of the 17 chose problems that clearly required the intended computational thinking practices.

## Reading a discrepancy as a question, not a verdict

The authors' response to a mismatch is inquiry, not sanction. A high-scoring plan with limited process evidence should not be penalized automatically; it could trigger a brief verification task in which the pre-service teacher defends a decision, reconstructs a revision, or answers a counterexample, which keeps [[evaluative-judgment|evaluative judgment]] with the instructor instead of migrating to a detector. A weaker product carried by coherent reasoning may instead signal a need for help with representation rather than a gap in understanding. Because uptake collapsed when it was voluntary, they argue [[process-oriented-assessment|process evidence]] should be required but compact: one problem analysis checkpoint, one evaluated revision, and a short rationale for accepting, modifying, or rejecting major AI suggestions, without grading interaction counts. The lesson plan stays as an [[authentic-assessment|authentic professional product]], and GenAI coursework assessment is a wicked problem in which capabilities, expectations, workload, and fairness keep moving, so no [[ai-detection|detection tool]], ban, or format resolves the tension. The lens asks whether a score is proportionate to its evidence, and the next phase would test it with larger cohorts, required checkpoints, independent coding, and interviews, checking whether process indicators explain score differences and improve the [[formative-assessment|formative value]] of assessment.

## What this means for practice

- **Instructors.** Require a compact process bundle beside the final product — one problem analysis checkpoint, one evaluated revision, and a short rationale for accepted, modified, or rejected AI suggestions — rather than a fourth polished draft.
- **Instructors.** Treat a score that outruns its evidence as a prompt for a two-minute defense, not an accusation: ask the student to reconstruct a revision or answer a counterexample.
- **Faculty developers.** Write the checkpoints into the assignment brief and the rubric descriptors so process evidence is expected from the first week, because voluntary uptake collapsed between the two stages here.
- **Administrators.** Do not answer GenAI in coursework with detection or prohibition; fund the redesign that makes reasoning observable, and give instructors time to read what students submit.
- **Researchers.** Replicate the lens with required checkpoints, independent coding, and interviews that separate undocumented reasoning from AI-generated development before treating a process-product gap as a measure of anything.

## Limitations

- The study is a pilot in one postgraduate course at a single Hong Kong institution with 60 students, so it cannot show how the pattern behaves in other courses, subjects, or agent designs.
- Only 17 students produced a complete two-stage trail and just four were compared, so the central comparison rests on four cases and the remaining 43 scores had no process counterpart at all.
- Agent use was voluntary and participation fell from 54 at Stage 1 to 17 at Stage 2, so the process sample is self-selected and may differ systematically from the students who skipped it.
- Scoring was descriptive and comparative with no independent coding and no reliability statistic for the two study-specific rubrics, and the product measure was a single instructor's rubric score.
- The agent could not distinguish undocumented reasoning from externally generated development, and no interviews were conducted, so a missing trail may reflect weak documentation as easily as weak planning.

## Citation

Sun, S., & Bai, S. (2026). [*Assessment of Pre-Service Teachers in Higher Education: Process-Product Evidence Under Generative AI*](https://arxiv.org/abs/2612.10710). arXiv preprint.
