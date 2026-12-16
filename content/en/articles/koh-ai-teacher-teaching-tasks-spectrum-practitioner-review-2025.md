---
title: "Evaluation of the AI-Teacher Teaching Tasks Spectrum via Practitioner Review"
created: "2026-11-30T08:14:08-05:00"
updated: "2026-12-16T03:20:22-05:00"
type: article
authors: ["Koh, J.", "Cowling, M.", "Jha, M.", "Sim, K. N."]
published: "2025"
venue: "Intelligent Technologies in Education, advanced online publication"
sources: ['raw/papers/koh-ai-teacher-teaching-tasks-spectrum-practitioner-review-2025.md']
source_depth: full text
confidence: medium
evidence_context: educational
research_method: [literature review, survey]
page_kind: [evaluation, framework]
level: [higher ed]
audience: [instructors, faculty developers, administrators, researchers]
discipline: [teacher education]
technology: [generative-ai, llm]
assessment: [evaluative-judgment]
methods: [mixed-methods-research, quantitative-research]
foundations: [teacher-role, human-ai-collaboration, theory-development-aied]
pedagogy: [bloom-taxonomy]
connected_concepts: [teacher-role, human-ai-collaboration, pedagogical-agent, bloom-taxonomy, technology-acceptance-model, ai-ed-evaluation, theory-development-aied]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-11-30"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-16"
    agent: hermes-agent
---

> **Synthesis:** Koh and colleagues tested whether their own framework, the AI-Teacher Teaching Tasks Spectrum, reads correctly to the people who would have to use it. The spectrum sorts teaching work from procedural duties up to pastoral care and marks where AI can take over and where a [[teacher-role|teacher]] must lead. Three academic staff at one New Zealand vocational and [[higher-ed|tertiary]] institution rated its classifications on a 5-point scale after a systematic review of 86 records. Their ratings returned substantial agreement, 0.73 on Fleiss' kappa. Because the evidence is practitioners judging a categorization scheme rather than students learning under one, the figure says the spectrum is legible and plausible to a small expert panel; it says nothing yet about whether delegating tasks along it improves teaching.

Frameworks that tell teachers which parts of their work to hand to AI are now plentiful, and most arrive with no check beyond their authors' reading of the literature. They are then cited in policy, procurement and professional development as though the categorization had been tested. This study takes a more careful route: it asks working practitioners whether its placements match their experience, and it reports where they would not commit.

## Key Findings

- **The lower rungs of the spectrum were endorsed without dissent.** All three practitioners strongly agreed that procedural tasks belong with AI and agreed on the same for knowledge recall and knowledge explanation, a verdict on the framework's classifications rather than evidence that AI performs those tasks well.
- **Its middle went unvalidated.** Application and evaluative tasks drew "neither agree nor disagree" from all three raters, so the framework's account of where AI support gives way to teacher leadership attracted no judgment in either direction.
- **The human end split where the framework claims to be most distinctive.** Pastoral care drew agreement from all three raters, but creative tasks drew two abstentions and one "strongly agree," and inspirational tasks one abstention and two agreements — a panel judging a scheme, not a measured effect on students.
- **The headline agreement is substantial on the authors' own benchmark.** Overall agreement was 83.33%, with a fixed-marginal Fleiss' kappa of 0.73, which the paper reads as substantial, though the 95% interval runs from 0.41 to 1.00.
- **One rater's view carried the disagreement.** The authors report that a single practitioner strongly believed AI could foster creativity while the others withheld judgment, and they concede that the agreement statistic cannot show why any rater placed a task where they did.
- **The qualitative material converged on training as the binding constraint.** Three themes came out of the open responses: AI suits procedural work and saves time, creative and relational work resists it for lack of emotional intelligence and context sensitivity, and teachers need training before either holds.

## Where the spectrum sits among rival typologies

The review behind the framework searched Scopus for publications between 2016 and 2024, returned 86 records, and narrowed them to 49 on publication type and language before settling on fourteen studies and discussing three in detail. Those three are the ones that allocate work between AI and teachers rather than describing AI capability in general: Ouyang and Jiao's paradigms of AI-directed, AI-supported and AI-empowered instruction; Humble and Mozelius's AI-supported teacher, teacher-supported AI, and teacher-compatible AI; and Lodge and colleagues' research agenda for generative AI in tertiary education.

The spectrum's departure is to hang the allocation on the task rather than on the paradigm. A teacher moves along it as the work changes — grading deadlines at the procedural end, [[bloom-taxonomy|Bloom's]] recall and explanation in the middle, pastoral care at the top — instead of adopting one stance toward [[human-ai-collaboration|AI-teacher collaboration]] and applying it everywhere. The authors also adapt the [[technology-acceptance-model|technology acceptance model]] to talk about perceived usefulness, which is what makes practitioner judgment the relevant test: a taxonomy nobody finds usable fails on its own terms.

## What the panel endorsed, and what it abstained on

The response table carries more than the single statistic. The panel was three academic staff from one vocational and tertiary institution in New Zealand, with 10, 10+, and 12 years of teaching respectively, all male, two of them already using AI in their teaching and the third using it only in research. They rated eight task classifications.

Procedural tasks drew three "strongly agree" ratings; knowledge recall, knowledge explanation and pastoral care drew three "agree" each. The abstentions are the instructive part: application and evaluative tasks each drew three "neither agree nor disagree" ratings. Those are the tasks the framework describes as shared, where AI supplies data or a first-pass analysis and the teacher directs interpretation, and on exactly those tasks the panel declined to say whether the split was right. A framework can be most fragile at its hinge, and the hinge here is the move from work an [[intelligent-tutoring|AI tutor]] can carry alone to work that needs a teacher steering. Creative and inspirational tasks produced the only scattered responses, and the authors are candid that one rater thought AI could foster creativity while the others did not.

## What a kappa of 0.73 can and cannot certify

Fleiss' kappa on a fixed marginal, computed in RStudio, came to 0.73 against 83.33% overall agreement, and the authors place it in the substantial band of the Landis and Koch scale they print beside the result. Two things qualify that reading. The 95% interval runs from 0.41 to 1.00, and its lower bound sits at the edge of the band the same table calls moderate, so the estimate is compatible with considerably weaker consensus than the point value suggests. More fundamentally, the statistic counts "neither agree nor disagree" as a shared response: a panel that abstains together scores the same as a panel that endorses together.

The authors accept most of this. They describe the work as a pilot and the first step in an iterative agenda, note that [[ai-ed-evaluation|framework evaluation]] of this kind is not a one-time event, and say the kappa did not capture the reasons behind the differences. What the study offers, then, is a [[theory-development-aied|theory-development]] move of a modest kind: a categorization scheme that three informed practitioners could read the same way, with its contested zone identified rather than resolved.

## What this means for practice

- **Instructors.** Sort a week of your own work onto the spectrum before adopting anyone's allocation, and treat the middle rungs — application and evaluative tasks — as your own call, since the panel that reviewed the framework would not endorse a split there.
- **Faculty developers.** Run the classification as an exercise rather than presenting it as a finding: the value in this study came from where experienced teachers diverged on creative and inspirational tasks, and that divergence is the discussion worth having in professional learning.
- **Administrators.** Do not cite practitioner agreement as evidence that delegating a task to AI works; it records that three experts found a categorization plausible, so pair any delegation decision with your own evidence about what the tool does in that task.
- **Researchers.** Treat the spectrum as a hypothesis about task allocation and test it against learner outcomes and against panels drawn from more than one institution and country, because a three-rater agreement statistic from a single New Zealand provider cannot carry a policy claim.

## Limitations

- Three raters, purposively sampled from one vocational and tertiary institution in New Zealand and all male, are the entire evidence base; the 95% interval from 0.41 to 1.00 shows how little the agreement figure narrows.
- One of the three had used AI in research only and not in teaching, so the panel's classroom experience with AI rested on two members.
- The fixed-marginal kappa over eight classifications cannot separate shared abstention from shared endorsement, and the authors note it did not capture the reasoning behind individual placements.
- The qualitative strand was thin by the authors' own account — they call it underrepresented, and the manuscript still carries a placeholder where participant quotations were meant to sit — so the three themes rest on little illustration.
- The literature review was run in late 2023 over 2016 to 2024 publications and discusses three of fourteen included studies in detail, so the framework's fit with post-2023 work is untested.
- No learner outcome is measured: nothing in the design can show whether moving a task along the spectrum helps students.

## Citation

Koh, J., Cowling, M., Jha, M., & Sim, K. N. (2025). *Evaluation of the AI-Teacher Teaching Tasks Spectrum via Practitioner Review*. *Intelligent Technologies in Education*, advanced online publication.
