---
title: "Validity Architecture for AI Integrated Assessment (VAAI): A Conceptual Framework for Defensible Assessment Practice"
created: "2026-12-07T04:48:00-05:00"
updated: "2026-12-15T05:55:00-05:00"
type: article
authors: ["Woodworth, J.", "Kharbach, M.", "Doe, C."]
published: "2026-06"
venue: "Intersection: A Journal at the Intersection of Assessment and Learning, 7(3), 164–191"
source_url: "https://doi.org/10.61669/001c.164280"
doi: "10.61669/001c.164280"
technology: [generative-ai]
assessment: [assessment, assessment-validity, educational-measurement, automated-assessment]
research_method: [theoretical analysis]
level: [higher ed]
audience: [assessment professionals, administrators, faculty developers]
page_kind: [framework]
sources: ['raw/papers/woodworth-kharbach-doe-vaai-validity-architecture-2026.md']
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-07"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
evidence_context: educational
---

> **Synthesis:** Woodworth et al. (2026) argue that [[generative-ai|Generative AI]] weakens the link between a submitted artifact and a warranted claim about what a student knows or can do. They treat this as an **inference problem** before it is an integrity problem, and argue that [[ai-detection|detection]] and prohibition cannot repair a broken validity argument. Their Validity Architecture for AI Integrated Assessment (VAAI) asks three questions: what competence is being assessed, under what conditions and for what consequences; what evidence would justify that claim; and could a student satisfy the criteria without the intended competence? The framework combines an eight-dimension specification scale — from unspecified to audited and adaptive — with four provenance forms and a four-stage implementation sequence with explicit stop rules. It is a conceptual architecture for designing, testing and revising [[assessment|assessment]] under AI mediation, not a tested intervention. Its practical value is that it makes interpretive claims, assistance boundaries and evidentiary requirements explicit enough to contest before a grade is assigned.

## Key Findings

1. **The problem is an inference chain, not a detection failure.** VAAI is grounded in argument-based [[assessment-validity|validity]] and construct-validity theory. AI can contribute substantive conceptual and rhetorical work, so a polished artifact may no longer be credible evidence of the competence the assessor wants to infer. Detection addresses origin; VAAI addresses whether the interpretation and use of the evidence are warranted.
2. **Eight dimensions specify the assessment.** The dimensions are interpretive claim and intended use; construct model and representation; evidence model and provenance sufficiency; assistance boundaries and [[agency|agency]] allocation; scoring, interpretation and reporting; fairness, [[accessibility|accessibility]] and differential impact; [[feedback|feedback]], revision and [[transfer-of-learning|transfer]]; and monitoring, consequences and [[governance|governance]]. Each is described at five specification levels, from unspecified to audited and adaptive.
3. **The scale is consequence-calibrated, not a maturity ladder.** The highest level is not the goal for every task. Low-consequence feedback may be adequate at the lowest level, while certification, progression or public reporting typically require a higher one. The dimensions are read separately rather than collapsed into a single score, and the levels describe specification and defensibility rather than [[pedagogy|pedagogical]] sophistication.
4. **Provenance is evidence about response processes, not surveillance.** VAAI distinguishes process provenance (planning notes, revision histories), interactive provenance (engagement with prompts or oral questioning), contextual provenance (permitted resources, timing, collaboration rules) and system provenance (tool version, access conditions, affordances). The required provenance should be proportionate to the consequence level and [[privacy|privacy]] limits.
5. **Implementation has four stages and four stop rules.** The stages specify the claim, design evidence and performance conditions, align interpretation, fairness and feedback, then govern and revalidate; at each, a stop rule asks whether the claim still holds, and if not, sends the designer back to the claim rather than forward to a score.
6. **Adversarial testing is built in.** The framework treats rebuttal testing as a routine design activity: identify the most plausible alternative explanation for a performance, specify what evidence would rule it out, and decide whether the assessment can produce that evidence. This is how VAAI operationalizes Kane's inference chain for AI-mediated work.
7. **The framework is conceptual and untested.** The authors present VAAI as a structured validity architecture and propose an empirical research agenda rather than reporting implementation outcomes. Its eight dimensions were constructed deductively from validity theory, the Standards, evidence-centered design and assessment scholarship, not derived from a trial.

## Validity before integrity

The paper's most useful reframing is that [[academic-integrity|academic integrity]] is a subset of the problem. A student may follow the rules and still submit work that cannot support the intended inference; a student may break the rules and still produce evidence of competence. VAAI forces the prior question: what exactly is the claim, and what evidence would justify it under the conditions in which the work was produced? That is why the framework separates product, process, justification and supplementary evidence rather than treating the artifact as the whole evidentiary record.

The eight dimensions also prevent a common collapse. AI can threaten construct underrepresentation (the task no longer elicits the intended competence), construct-irrelevant variance (access, [[prompt-engineering|prompting]] skill, platform quality or language coverage shape performance), or score interpretation (the result no longer represents the attribute under the stated conditions). These are different validity failures and need different responses. VAAI's stop rules make the difference actionable: they specify when an assessment must be redesigned rather than merely documented more heavily.

For [[educational-measurement|measurement]] practice, the framework's contribution is a shared language for consequential decisions. It does not tell an [[teacher-role|instructor]] which AI use is permitted; it tells them what must be true for a permitted use to remain compatible with the claim. That is a more defensible starting point than a policy list, and it is why the authors describe VAAI as diagnostic rather than prescriptive.

## What this means for practice

- **Assessment professionals.** Write the interpretive claim before the task. If the claim is "the student can evaluate evidence independently," decide what product, process and justification evidence would warrant that claim when AI is available.
- **Instructors.** Use the four stop rules as a design review: does the construct remain represented, can the evidence support the inference, are scoring and fairness aligned, and is there a governance trigger for change?
- **Administrators.** Calibrate documentation to consequence. A low-stakes [[formative-assessment|formative]] task does not need the same provenance burden as a certification decision, but a high-consequence decision should not rest on an unexamined artifact.
- **Faculty developers.** Treat provenance as a [[learning-design|learning design]] question, not a policing requirement. Process logs, [[oral-assessment|oral defense]] samples and revision histories can support inference while also creating formative feedback opportunities.

## Limitations

- VAAI is a conceptual framework, not an implemented or validated intervention; the paper reports no empirical test of its dimensions, levels or stop rules.
- The eight dimensions were constructed deductively, and the authors do not claim that they are exhaustive, equally weighted or universally applicable.
- The specification scale uses ordinal descriptors, not interval measures; a Level 3 on one dimension is not psychometrically equivalent to a Level 3 on another.
- The framework's documentation and provenance requirements may be difficult to sustain at scale, particularly where staff capacity, privacy rules or vendor systems constrain evidence collection.
- The paper acknowledges risks of performative validity — producing documentation that satisfies the architecture without improving the underlying inference — and leaves those risks to governance and future research.

## Citation

Woodworth, J., Kharbach, M., & Doe, C. (2026). *[Validity Architecture for AI Integrated Assessment (VAAI): A Conceptual Framework for Defensible Assessment Practice](https://doi.org/10.61669/001c.164280)*. Intersection: A Journal at the Intersection of Assessment and Learning, 7(3), 164–191.
