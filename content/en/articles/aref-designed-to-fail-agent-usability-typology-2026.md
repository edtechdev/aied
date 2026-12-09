---
title: "Designed to Fail: A Sociotechnical Usability Typology of Educational AI Agent Failure in Higher Education"
created: "2026-12-05T05:40:09-05:00"
updated: "2026-12-05T20:30:00-05:00"
type: article
page_kind: [framework]
research_method: [position paper]
evidence_context: educational
level: [higher ed]
audience: [educational technology developers, instructional designers, faculty developers, instructors, administrators, researchers]
foundations: [theories-and-frameworks, learning-environments-as-systems, critiques-of-ai-in-education]
technology: [generative-ai, pedagogical-agent, conversational-ai]
pedagogy: [metacognition, self-regulated-learning, desirable-difficulties]
assessment: [process-oriented-assessment]
ethics: [automation-bias, hallucination-risk, ai-use-disclosure]
institutions: [governance]
confidence: low
sources: ['raw/papers/aref-designed-to-fail-agent-usability-typology-2026.md']
source_url: "https://doi.org/10.35542/osf.io/re9qc_v1"
doi: "10.35542/osf.io/re9qc_v1"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-05"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers, links]
---
> **Synthesis:** Aref (2026) argues that the documented failures of [[generative-ai|generative AI]] in [[higher-ed|higher education]], disengagement, [[cognitive-offloading|offloading]], [[automation-bias|over-trust]] and declining exam performance, are usually explained by student behavior or [[teacher-role|instructor]] [[pedagogy|pedagogy]], and that a third site is being ignored: the design of the agent itself. The paper offers a seven-type typology of design failure, five adapted from Nielsen's [[usability-research|usability]] attributes (learnability, efficiency, memorability, error and satisfaction) and two added from [[self-regulated-learning|self-regulated learning]] theory and traceability concerns ([[metacognition|metacognitive]] bypass and [[ethics|ethical]] failure). Each type names a design condition that makes a learning-defeating behavior the path of least resistance. The claim is analytic rather than empirical: the typology is offered as a diagnostic vocabulary, and its evidence comes from studies the author cites, not from a study of her own.

*This page summarizes a conceptual paper. It reports no primary data: there is no sample, instrument or analysis, and every empirical figure in it is borrowed from other work.*

## Key Findings

1. **The behavior belongs to the student; the conditions belong to the design.** A student who submits AI-generated work has behaved in a way that avoids learning, but a system with no friction, no scaffolding and no redirect toward reasoning has failed at the design level regardless of intent.
2. **Learnability failure is a designed absence of friction where friction was pedagogically necessary.** An agent that resolves queries directly, with no staged hints, no required reasoning steps and no statement of the learning goal, lets students exit before its pedagogical function activates.
3. **Efficiency failure is the cost of managing variability exceeding the learning benefit.** Generative output is unstable across runs even at deterministic settings, so a design that offers no stable interaction pattern pushes students toward faster answer extraction.
4. **Memorability failure is architectural, not adjustable.** A returning student cannot re-establish competence because there is no fixed action-outcome relation to remember; the author places this outside what any educator can fix.
5. **Error failure is fluent error with no signal attached.** A hallucinated citation arrives in the same register as a correct one, so [[automation-bias|automation bias]] is a predictable consequence of a design that gives the student no perceptual basis for withholding trust.
6. **Satisfaction failure is traceable to variability and representation.** Cross-platform inconsistency and content that does not reflect the learner's context make use costly; the same interface can feel responsive to one student and alienating to another.
7. **Metacognitive bypass is the type with no visible symptom.** The task completes, the student believes they learned, and the absence of learning surfaces only at unassisted assessment; the author cites a trial where independent performance fell 17% while confidence stayed high.
8. **Ethical failure is the absence of [[ai-use-disclosure|traceability]].** An agent blends its contribution with the student's into one undifferentiated stream, removing the precondition for honest representation of authorship.
9. **Accountability splits three ways.** Some failures are inherent to current architectures and can only be disclosed and planned around; some are adjustable through deployment design and belong to educators and designers; some are sociotechnical and addressed through [[ai-literacy|AI literacy]] and ethical-use instruction.

## The typology

The theoretical frame is sociotechnical systems theory, which holds that social and technical subsystems must be designed together, and the social construction of technology, which holds that an artifact is interpreted differently by students, instructors, administrators and developers. [[usability-research|Usability]] supplies the operational vocabulary, because a usability attribute can be checked without technical expertise, which is why the author addresses the philosophy professor as much as the computer scientist.

Each of Nielsen's five attributes is retargeted at pedagogical intent rather than interface simplicity. Learnability cannot mean "an answer arrives in seconds", because ease of retrieval and ease of instructional engagement are different outcomes; a system is learnable, in this account, when a student can reach the tutoring, scaffolding or hint-giving the agent was built to provide. Efficiency cannot assume a repeatable procedure, because the technology does not offer one. Memorability assumes an action-outcome relation that generative output breaks. Error tolerance assumes errors are visible when produced. Satisfaction assumes a uniform user, and the author reads dissatisfaction as a design trace rather than a feeling.

The two added types carry the argument beyond usability. Metacognitive bypass names the case where an agent confirms understanding without ever scaffolding self-assessment, so the student leaves with unearned confidence; it is treated as the most severe type precisely because nothing in the interaction announces it. Ethical failure names the case where the system makes the student's own contribution invisible, which the author argues is a structural property of conversational agents rather than a misuse of them.

The three-tier accountability split is the part with practical teeth. Inherent failures, memorability and the non-determinism behind efficiency and error, transfer to developers and institutions, and what is left for an educator is honest disclosure and not building activities that depend on a stability that does not exist. Deployment-adjustable failures stay with the educator: scaffolding around an open interaction, a stable pattern of use, process artifacts that reconstruct partial traceability, and a requirement that students verify output. Sociotechnical failures sit outside the system altogether. The author notes that no standard usability review exists for a custom educational AI agent before deployment, which is where she locates the accountability gap.

## Where the argument is strongest and weakest

The strongest move is the relocation itself. It converts an argument about student character into a question about the artifact, and it gives a teacher a vocabulary for what went wrong without requiring engineering knowledge. The three-tier split also does work that most AI-in-education commentary does not: it distinguishes failure that no one downstream can fix from failure that is an educator's decision, which is the difference between a complaint and a checklist.

The weakness is that nothing is measured. The typology is a classification, and a classification cannot fail a test it does not specify: no type has an indicator, a threshold or a case of a system diagnosed with it. The seven types are asserted to be distinct while the paper also says they co-occur, so a reader cannot tell whether a design that fails two types is diagnosed twice or once. The evidence for the mechanisms is cited from studies of secondary-school mathematics practice (Bastani and colleagues) and from the author's own prior work, and the transfer to higher education is argued rather than shown. The counter-case, a design whose alignment produces no failure, is described rather than named.

## What this means for practice

- **Instructors and instructional designers.** Before adopting or building an agent, ask what structural feature enforces the learning goal: staged hints, required reasoning before an answer is released, verification prompts, uncertainty signals. If the answer is nothing, expect answer extraction and design the surrounding task accordingly.
- **Educational technology developers.** Treat usability as a co-equal requirement with pedagogy, and test the attributes against learning intent rather than task speed. A quick answer is not a usable educational agent; it is a usable answer machine.
- **Faculty developers.** Use the seven types as a shared vocabulary in workshops and in conversations with vendors, and note that three tiers imply three different owners, so a complaint about memorability is a conversation with the developer, not a course evaluation issue.
- **Administrators.** The paper identifies a gap rather than a process: custom agents built by individual educators pass through no usability review. Requiring one, or at least a documented design check, is the deployment-level lever an institution holds.

## Limitations

- The paper is conceptual: no data collection, no sample, no instrument and no analysis, and the author states that the typology is not exhaustive and proposes no solutions.
- No failure type is operationalized. There is no indicator, cut-off or coding scheme, so the typology cannot yet be used to measure how often each type occurs or to compare systems.
- The empirical support is borrowed from secondary-school studies, chiefly Bastani and colleagues on unassisted exam performance after AI-assisted practice; the author argues the mechanism transfers to higher education rather than demonstrating it.
- The typology emerged from the author's own practitioner experience, which she states openly in a positionality statement but which means the categories were not derived from a coding process or validated by other practitioners.
- The preprint is not peer reviewed. The PDF cover states CC BY 4.0 while the OSF record lists a non-commercial license, so a reader reusing the text should check which terms apply.

## Citation

Aref, E. (2026). [Designed to Fail: A Sociotechnical Usability Typology of Educational AI Agent Failure in Higher Education](https://doi.org/10.35542/osf.io/re9qc_v1). *OSF Preprints* (EdArXiv). https://doi.org/10.35542/osf.io/re9qc_v1
