---
title: "Artificial Intelligence in Control Engineering Education: A Critical Review of Learning Support, Assessment, and Intelligent Control Competence"
created: "2026-12-05T10:40:00-05:00"
updated: "2026-12-05T20:30:00-05:00"
type: article
evidence_context: educational
page_kind: [synthesis]
research_method: [literature review]
discipline: [engineering education]
level: [higher ed]
audience: [instructors, researchers, curriculum designers]
technology: [intelligent-tutoring, adaptive-learning, generative-ai]
assessment: [assessment, assessment-validity]
confidence: medium
sources: ['raw/papers/carvalho-ai-control-engineering-education-review-2026.md']
source_url: "https://doi.org/10.3390/mti10120132"
doi: "10.3390/mti10120132"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-05"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers, links]
---

> **Synthesis:** Carvalho and colleagues (2026) review what AI has been shown to do for control [[engineering-education|engineering education]], sorting 24 empirical reports by mechanism rather than by tool: symbolic [[intelligent-tutoring|tutors]] that make controller-design reasoning visible, [[adaptive-learning|adaptive systems]] that adjust practice, and generative tools that explain and write code. Eleven of the 24 compared assessed performance across groups or assistance conditions, three measured change within a cohort, one described graded assisted work and nine examined [[student-experience|learner experience]]. The review's headline is a negative: no included report documented individual, unaided performance on a meaningfully changed control task after a stated delay, so almost nothing in the corpus shows that assistance transferred into competence. The authors turn that gap into a proposed [[assessment|assessment]] pathway linking prediction, engineering verification and justified revision to independent explanation and [[transfer-of-learning|transfer]].

## Key Findings

1. **The evidence is thin on transfer.** No included report documented individual, unaided performance on a meaningfully changed control task after a stated delay, and only one examined controller-design reasoning a month after instruction, without specifying what resources were permitted.
2. **Most comparisons are indirect.** Eleven of 24 reports compared assessed performance across groups or conditions, three measured within-cohort change, one described graded assisted work, and nine studied learner experience or practice rather than performance.
3. **Each mechanism supports a different opportunity to practice.** Symbolic tutors expose intermediate design decisions, reactive programs change timing or difficulty, and conversational tools can supply both a solution and its rationale.
4. **Attribution is weak by construction.** Historical comparators, repeated tasks and bundled course reforms mean several studies cannot attribute the measured outcome to the AI rather than to the other changes shipped with it.
5. **The assessment question is whether the learner can tell when the supplied step fails.** That is the review's organizing test, and it is what an assessment has to make visible.
6. **The proposed pathway records prediction, verification and revision.** A learner states what the controller will do, names the engineering observation that tests it, and justifies a revision when the observation disagrees.
7. **A worked example runs the same reasoning twice.** Actuator saturation is assessed in simulation and then tested later with an unfamiliar motor, which is how the pathway separates assisted performance from transfer.

## What the review covers

The scope is publications available through November 2026 with no lower date limit, identified through a structured search and appraised with the Mixed Methods Appraisal Tool, reported qualitatively rather than pooled. The protocol was not preregistered, which the authors acknowledge. Studies are grouped by the form of assistance, because the form determines what a learner has an opportunity to practice: an ontology-based explanation system such as OntoCELE exposes the intermediate decisions in a controller design, an adaptive program changes when and how hard the practice is, and a generative assistant can produce both the solution and its justification.

That framing avoids the usual tool inventory. A review organized by model family tells a reader which products exist; a review organized by mechanism tells a teacher what each design lets a student do.

## Why the negative finding matters

Control engineering is a domain where a working artifact is easy to mistake for understanding. A tuned controller or a passing simulation demonstrates something about the file, not about whether the student can diagnose an unfamiliar plant or recognize when a suggested gain will destabilize a loop. The review's contribution is to show that the field's assessments have mostly not been designed to distinguish those things, which is why the evidence stops where it does.

The proposed pathway is a concrete fix. It asks for a prediction before the simulation, an engineering observation that can contradict the prediction, and a justified revision when it does, then repeats the reasoning on a changed task after a delay. That structure makes [[assessment-validity|validity]] the design constraint rather than an afterthought, and it is the kind of task that a [[generative-ai|generative]] assistant cannot complete on the student's behalf without the student's prediction being visibly wrong.

## What it cannot settle

The review is a narrative synthesis of 24 heterogeneous reports, appraised but not pooled, with no preregistration, so its claims are about the shape and limits of a literature rather than about effect sizes. Its proposed pathway is a design proposal illustrated with one worked example, not a validated instrument. The gap it identifies is real, but closing it requires studies the review can only specify.

For a [[engineering-education|discipline]] with strong traditions of simulation and laboratory work, that specification is the useful artifact: a template for an assessment that would actually answer the question everyone keeps asking about AI and competence.

## What this means for practice

- **Instructors.** Ask for a prediction before the tool runs: a learner who cannot say what the controller will do has not been assessed by a working simulation.
- **Curriculum designers.** Build the delayed, changed task into the course rather than bolting it on at the end, since transfer is what the evidence is missing.
- **Researchers.** Report what resources were permitted during any delayed assessment; without that, a retention claim cannot be interpreted.
- **Administrators.** Treat a vendor's in-tool performance data as artifact evidence, not competence evidence, when reviewing engineering programs.

## Limitations

- A narrative synthesis of 24 heterogeneous reports, appraised with MMAT but not pooled, and not preregistered.
- Nine of the 24 reports studied learner experience rather than performance, limiting what can be inferred about learning.
- The assessment pathway is a proposal illustrated by a single worked example, not a validated instrument.
- Several included studies bundled AI with other course reforms, so attribution to AI is limited.
- Search coverage ends in November 2026 and the identification process is reported narratively rather than as a reproducible protocol.

## Citation

Carvalho, V., Soares, F., Oliveira, P. M., & Machado, J. (2026). [Artificial Intelligence in Control Engineering Education: A Critical Review of Learning Support, Assessment, and Intelligent Control Competence](https://doi.org/10.3390/mti10120132). *Multimodal Technologies and Interaction, 10*, 132. https://doi.org/10.3390/mti10120132
