---
title: "From explainability to contestability: student agency and the validity of automated assessment in higher education"
created: "2026-12-13T08:08:00-05:00"
updated: "2026-12-13T08:08:00-05:00"
type: article
authors: ["Martina Ragusa", "Giancarlo Masi", "Alberto Nico"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.2000790"
published: "2026-12-11"
evidence_context: educational
assessment: [automated-assessment, assessment-validity]
ethics: [explainable-ai]
foundations: [agency]
institutions: [governance, regulation]
research_method: [theoretical analysis]
level: [higher ed]
audience: [administrators, instructors, researchers, policymakers]
page_kind: [commentary, framework]
sources: ['raw/papers/ragusa-explainability-contestability-automated-assessment-2026.md']
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-13"
    agent: hermes-agent
---

> **Synthesis:** An explanation tells a student why a system produced a score; it does not give anyone the power to change that score, and Ragusa, Masi and Nico argue that universities have mistaken the first for the second. Their conceptual analysis treats [[explainable-ai|explainability]] as an informational property and defines contestability in [[automated-assessment]] as three cumulative conditions: an intelligible account, a recognized route of objection, and review by a competent human with authority to revise the judgment. Locating that procedure inside the argument for [[assessment-validity]] is the paper's central move. Rebuttal evidence about individual cases can enter the validity argument only through a challenge route, and where students differ in their capacity to use one, the same initial score yields different final decisions, which the authors name construct-irrelevant variance at the score-use inference. Their explanation of why policy leaves this unspecified is structural: AI guidance protects the student from the system, assessment regulations give the student a right to challenge an examiner, and a judgment an examiner adopted from a system falls outside both. The remedy is a nine-cell framework and a route through [[governance|assessment governance]] that any university could adopt without changing its models, aimed at restoring the [[agency]] of the person the judgment is about.

## Key Findings

1. **Explanation without recourse is the default, not a safeguard.** When an institution treats explainability as the whole obligation, a student receives an account that can be read but not used to obtain a response, a condition the authors call explanation without recourse.
2. **Machine first readings move the warrant to someone who cannot defend it.** In the warrant transfer problem, an examiner adopts an output whose justification they cannot reconstruct, so the appeal procedure keeps a formal recipient who may be unable to supply reasons.
3. **Contestation is the route by which rebuttal evidence enters the validity argument.** Conditions of rebuttal concern individual cases, such as a misread argument or an unconventional format, and the student is usually best placed to raise them; without a procedure, the presumption in favor of a score cannot be defeated in practice.
4. **Unequal capacity to contest is construct-irrelevant variance.** Of two students with judgments of equivalent quality, the one able to activate an effective correction ends with a different decision, so a factor extraneous to the construct enters after scoring even when the model applied one standard.
5. **Contestation capital is unevenly distributed.** The dispositions, knowledge and resources needed to [[evaluative-judgment|recognize, formulate and pursue an objection]] are socially acquired, which makes contestability a fairness problem and a design problem at once.
6. **Policy genres explain the silence.** Instruments written for AI developers frame the affected person as a subject to be protected, regulations written for assessment assume the examiner and the person who can be questioned are the same individual.
7. **The proposed remedy is nine scoreable cells.** Three layers of contestability crossed with three moments produce a design space whose cells can be rewritten as audit items, with formal availability and effective accessibility scored separately.

## Why explainability is not enough

The paper separates an informational object from a person's act. A system can generate explanations indefinitely without any provision for contestation, and the peer-grading evidence it cites suggests the relevant property is relational: students whose grade expectations were violated trusted a system more when given a procedural explanation than none, and trust fell when the explanation became more detailed.

The deeper problem is who can be questioned. In conventional assessment the examiner formed the judgment and can be asked to justify it. Once a system produces the first reading and an examiner adopts it, responsibility attaches to a person for a judgment whose warrant may not be available to that person. The authors offer warrant reconstruction, where the examiner relates the output to the standard until it can be defended, and de novo human review, where a competent human assesses the work afresh, as the two ends of the available response.

## Where contestation sits in validity theory

On a narrow view, a challenge procedure is an external check on error. On the argument-based view the paper adopts, it belongs inside the argument. Validation supplies backing for a population of students and tasks while conditions of rebuttal concern particular cases, so the exceptions a scoring model cannot detect enter only if someone can raise them. Where no procedure exists, the score-use inference rests on a warrant whose exceptions have never been examined.

The second move concerns consequences. If two students receive judgments of equivalent quality and only one can contest effectively, the decisions based on those judgments diverge because of differential access to correction. The authors call this construct-irrelevant variance at the score-use inference and set out five conditions for it, each of which must hold for the variance to arise, together with the pattern of evidence that would test it: a systematic difference in final outcomes between comparable judgments as a function of access to contestation.

## Contestation capital and the fairness problem

The capacity to contest is named contestation capital and broken into three components with distinct expected effects. The dispositional component decides whether a challenge is initiated, the epistemic component decides whether the objection is substantive, and the procedural and resource component decides whether an initiated challenge is completed.

The construct is assembled from research on class and institutional interaction, on how injuries become claims, and on [[feedback-literacy|feedback literacy]], which it extends from taking up a judgment to disputing one. The authors present it as a hypothesis, since the supporting evidence is qualitative and comes from five studies not designed for the purpose. Its consequence is practical: a procedure that requires an unaided written appeal in academic register within a short deadline presupposes one set of resources, while one that invites a conversation, models a reasonable objection and permits assistance presupposes another. Contestation design can therefore reproduce or reduce the inequality it inherits.

## The framework and what a university would do

The framework crosses the informational, procedural and dialogic layers with the moments before, during and after a decision. Some cells, such as disclosure, an identifiable route of challenge and review by a competent human, are minimum conditions; others, like real-time visibility or interactive querying, are context-dependent enhancements whose appropriateness depends on how much the interaction could alter the construct being assessed.

Implementation runs through existing assessment [[governance|governance]]: inventory the points where an output contributes to a judgment, classify them by consequence, amend the appeal procedure with an AI-specific ground, a named reviewer, a time frame and access to fresh human assessment, and support it with procurement terms that secure logs, staff development in warrant reconstruction, and teaching about the standard through exemplars. Evaluation indicators follow the layers, from awareness of the route to the rate of completed challenges by student group.

## What this means for practice

- **Assessment leads and administrators.** Amend the appeal procedure rather than publishing another principle: name an AI-specific ground of challenge, a reviewer with authority to revise, a time frame and a record of reasons, because a route students cannot find is not a route.
- **Instructors adopting an AI verdict.** Reconstruct the warrant before signing it, relating the output to the standard and the submission, or send the work to [[human-in-the-loop-ai|fresh human assessment]] where that cannot be done.
- **Faculty developers.** Teach the standard through exemplars and model a substantive objection in class, since formulating one requires the same evaluative judgment a challenge demands.
- **Procurement and IT staff.** Contract for the logs and documentation a reviewer would need, because a review that cannot see what the system produced cannot revise the judgment.

## Limitations

- **This is a conceptual analysis.** The variance claim is argued and specified with testable conditions, but no magnitude is estimated and no student data are reported.
- **Contestation capital rests on borrowed qualitative evidence.** Its three components come from five studies not designed for the construct, so the distribution and the effect of procedure design remain hypotheses.
- **The policy reading is schematic.** About a dozen national contexts are read into two genre descriptions that real documents mix, and the framework derived from that reading has not been tested.
- **The nine audit items are provisional.** Their scoring is proposed, formal availability and effective accessibility have not been measured in practice, and the legal status of each cell is left open.

## Citation

Ragusa, M., Masi, G., & Nico, A. (2026). [From explainability to contestability: student agency and the validity of automated assessment in higher education](https://doi.org/10.3389/feduc.2026.2000790). *Frontiers in Education*, 11, 2000790. https://doi.org/10.3389/feduc.2026.2000790
