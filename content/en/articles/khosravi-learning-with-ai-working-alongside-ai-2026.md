---
title: "Learning with AI to prepare for working alongside AI"
created: "2026-11-29T06:49:31-05:00"
updated: "2026-12-15T15:30:00-05:00"
type: article
authors: ["Khosravi, H."]
published: "2026"
venue: "Proceedings of ASCILITE 2026"
source_url: https://doi.org/10.65106/apubs.2026.3247
doi: "10.65106/apubs.2026.3247"
sources: ['raw/papers/khosravi-learning-with-ai-working-alongside-ai-2026.md']
source_depth: full text
confidence: medium
evidence_context: educational
research_method: [system development]
page_kind: [design case]
level: [higher ed]
audience: [instructors, instructional designers, educational technology developers, administrators]
technology: [adaptive-learning, pedagogical-agent, student-modeling, generative-ai]
pedagogy: [desirable-difficulties, metacognition, retrieval-spacing-interleaving, distributed-cognition]
assessment: [peer-assessment, evaluative-judgment, feedback]
foundations: [agency, human-ai-collaboration, learning-environments-as-systems]
ethics: [guardrails]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-11-29"
    agent: hermes-agent
---

> **Synthesis:** Khosravi treats two pressures as one design problem: [[generative-ai|generative AI]] inflates performance while eroding the processes durable learning depends on, and graduates still need the capabilities that working alongside AI demands. His answer is a design framework in which [[pedagogical-agent|AI learning companions]] sit inside an authentic learning environment, illustrated by RiPPLE, a co-creation platform used by more than 100,000 students. Three companions support creating, evaluating and practicing. The author reports strong reception ratings and calls this design evidence rather than outcome evidence.

Generative AI was built for productivity, and by that brief it works: output improves and effort falls. Education inverts every element of that brief, because learning requires effort, treats errors as diagnostic rather than defective, and measures success by what a learner can do later without help.

## Key Findings

- **Judge a tool by withdrawal, not by output.** The standard is what learners can still do once the AI is removed, which separates a learning tool from a task-completion tool.
- **Prompt-level retrofits cannot repair an architectural mismatch.** Guardrails leave the tutor reactive, stateless about the learner and bound to one task.
- **The unit of design is the environment, not the chatbot.** Companions draw their value from activities chosen because they generate learning.
- **One activity, one capability.** Creating resources exercises innovation, evaluating peers' work exercises judgment, and spaced practice consolidates disciplinary mastery.
- **Companions critique, never write.** The question, the rating and the wording stay with the student, and practice help asks for recall before hints.
- **Oversight is built into the mechanics.** Publication stays human-gated and flagged reviews are queued for an educator, because oversight by vigilance alone fails in a busy semester.
- **Reception is strong, learning is unmeasured.** Creation feedback was rated 4.26 out of five across more than 70,000 instances, a measure of welcome, not effect.

## Why general-purpose AI falls short

Performance during instruction is an unreliable guide to durable learning, and the conditions that inflate one often depress the other. In high school mathematics, students with an unrestricted assistant solved more practice problems while they had it, then scored below unassisted peers once it was removed. Essay quality rises while learners hand over the monitoring of their own understanding, a pattern labeled metacognitive laziness, and sustained assistance can breed dependence. Writing time falls by 40% while output quality rises, both productivity results rather than learning results.

Regulatory pressure points the same way. Australia's [[higher-ed|Tertiary]] Education Quality and Standards Agency asks providers to show both that learning occurred despite ubiquitous AI and that students are developing four adaptive capabilities: digital literacy, distributed cognition, hybrid metacognition and life-long learning, underpinned by [[agency|learner agency]] and disciplinary knowledge. Those are what careless use erodes.

## Three companions in a create, evaluate, practice cycle

RiPPLE is an adaptive co-creation platform, developed at a large public research university and used by more than 100,000 students in higher education and schools. It runs inside existing course structures, with the learner at the center of a cycle of creating bite-sized resources, evaluating peers' resources and practicing with recommended ones, and three companions around it.

Crea supports creation, checking distractor plausibility, stem clarity and alignment while a student drafts a question, then returning structured feedback naming strengths and concrete improvements. An analysis of more than 1,000 student-created questions found the feedback broad in scope, well received and acted on.

Modi supports evaluation. Each resource is reviewed by multiple peers, who assess correctness, clarity and pedagogical value and articulate reasoning the author can use. Modi analyzes draft feedback, surfaces missing rationale and suggests more specific comments, without writing the evaluation, so students practice judging content of uncertain quality.

Praxie supports practice, organized as spaced [[retrieval-spacing-interleaving|retrieval]] driven by learner models built from performance, contribution history and peer evaluations. An open learner model estimates ability on every topic and shows those estimates to the student, so practice is explainable and can revisit a misconception from an earlier week.

## What the educators and the data add

Educators configure activities, align them to weekly topics and assessment, moderate publication, and keep visibility into learner models. When reviewer disagreement runs well above the course average, the case is queued, an AI review examines the resource, the flags and the peer feedback, and the educator confirms, amends or overrides. Expert judgment stays at the decision point.

Creation feedback was rated 4.26 out of five on average across more than 70,000 instances, and peer review feedback 4.24 across more than 300,000 instances. A randomized controlled trial found blended directive and metacognitive feedback prompted the most revision. The author is explicit that the reception data are design evidence, not outcome evidence.

## What this means for practice

- **Institutions.** Ask whether a tool is designed for learning or task completion, and evaluate it by what learners can do once support is withdrawn rather than by satisfaction ratings taken while the scaffold is up.
- **Educational technology developers.** Build the companion into the environment, with a persistent learner model, educator oversight and agency-preserving support, instead of another chatbot.
- **Instructors.** Shape activities around create, evaluate and practice, so authoring a question, appraising a peer's resource and spaced retrieval each carry a distinct capability.
- **Instructional designers.** Write the constraints into the interface: the companion critiques but never writes, and the judgment, rating and wording stay with the student.
- **Administrators.** Because the platform records how students create, review and practice, it yields the process evidence quality agencies ask for.

## Limitations

- This is a design case, not an outcome study: whether the capabilities durably develop needs delayed, unaided measures of retention, transfer and judgment.
- The 4.26 and 4.24 ratings measure how students received feedback, not what they learned.
- A study on the platform found sustained AI assistance can reduce independent engagement once support is withdrawn, so the design answers a documented risk, not a demonstrated fix.
- The evidence comes from one platform in one institutional context; inclusive design across language, ability and prior opportunity remains ongoing.

## Citation

Khosravi, H. (2026). [*Learning with AI to prepare for working alongside AI*](https://doi.org/10.65106/apubs.2026.3247). In *Proceedings of ASCILITE 2026: The Future is Connection* (pp. 261–271).
