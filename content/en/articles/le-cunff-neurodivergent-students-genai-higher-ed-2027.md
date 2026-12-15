---
title: "Neurodiversity and generative AI in higher education: A sequential multi-method qualitative study of students’ interactions, motivations, and strategies"
created: "2026-12-04T18:10:00-05:00"
updated: "2026-12-15T17:06:00-05:00"
type: article
sources: ['raw/papers/le-cunff-neurodivergent-students-genai-higher-ed-2027.md']
source_url: "https://doi.org/10.1016/j.ijer.2026.103135"
doi: "10.1016/j.ijer.2026.103135"
published: "2027"
confidence: medium
evidence_context: educational
audience: [instructors, administrators, instructional designers, researchers, learners]
level: [higher ed, undergraduate]
page_kind: [evaluation]
research_method: [thematic analysis, user study]
foundations: [cognitive-offloading, framing-ai-use-for-students, human-ai-collaboration]
pedagogy: [metacognition, self-efficacy, student-engagement, motivation, executive-function, student-ai-interaction, well-being]
technology: [generative-ai, llm, conversational-ai]
assessment: [ai-detection, feedback, academic-integrity]
ethics: [neurodiversity, accessibility, equity-in-ai-education, inclusive-learning, universal-design-for-learning, differential-effects-across-learner-groups, trust-calibration]
methods: [qualitative-research, mixed-methods-research]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-04"
    agent: Hermes-Agent
---

> **Synthesis:** Le Cunff, Dommett, and Compton ran a sequential qualitative study of how students use [[generative-ai|generative AI]] in [[higher-ed|higher education]]: 24 students (12 neurodivergent, 12 neurotypical) completed a 20-minute summarizing task in Microsoft Copilot and then narrated a replay of their own screen recording, followed by focus groups with 14 participants (7 and 7). Both groups used the tool strategically — summarizing, sourcing, rephrasing, checking — and both reasoned about [[academic-integrity|integrity]]. The asymmetry lay in the reasons. Neurodivergent participants explicitly named their cognitive processing needs, used the tool to conserve energy and manage [[executive-function|executive function]] demands, and humanized some interactions, while neurotypical accounts leaned on time and convenience. The authors present these as sample-specific patterns, not group differences.

## Key Findings
1. **Both groups used GenAI strategically, and gave different reasons for the same moves.** Students summarized sources, found a third source, listed gaps, compared articles and refined phrasing; time saving dominated neurotypical talk, cognitive load and fatigue neurodivergent talk.
2. **[[neurodiversity|Neurodivergent]] students named their processing needs and asked the tool to meet them.** P12 (NDS) asked Copilot to explain things "in an autistic-friendly way", and P2 (NDS) drew a line between using the tool for phrasing main points and using it to derive those points.
3. **Energy, not only time, was the resource being managed.** P16 (NDS) said "I do find readings tiring, so that’s the benefit of AI"; explicit references to conserving energy appeared only in neurodivergent accounts.
4. **Some neurodivergent participants humanized the interaction, and the authors read that as strategy.** P1 (NDS) always said please, P6 (NDS) described still feeling they were talking to a person, and P2 (NDS) wanted the tool in the correct headspace. The paper reads this as deliberate prompt structuring, not atypical cognition.
5. **Deliberate non-use appeared only among neurodivergent participants.** Two judged the tool unnecessary and used no AI at all, while no neurotypical participant forwent it.
6. **Trust was calibrated in both groups, sometimes against the stereotype.** Talk of cheating appeared in both groups, and both described verification, yet some neurotypical students accepted summaries they had not read while neurodivergent accounts carried the more detailed quality checks.

## Why a virtual revisit, and what the two phases buy
The study uses a virtual revisit think-aloud rather than the concurrent form because narrating a task while doing it competes with the task, and rather than delayed retrospection because recall fades. Participants watch a recording of their own session and talk through it, which lowers the reporting load without losing the reasoning. For a study built to include students with processing differences, that is a substantive design decision: the method is itself the accommodation.

The phases carry different weight. The task — summarize two supplied texts on digital well-being, find a third, write a reflection and three action points — supplied the core evidence of what students did. The focus groups supplied what a task cannot: motives, ethics, and the meaning students attach to their own use. Integration stays at the level of themes because only 3 of the 35 participants took part in both phases, all of them neurotypical; for the neurodivergent group, agreement across phases rests on two independent samples.

## The three task themes
The task produced three themes in sequence. Approaching the task efficiently covers understanding (clarification, simpler explanations), researching (finding a third source, asking what the supplied texts left out), writing (rephrasing, editing, developmental feedback) and saving time and energy. Evaluating and refining output covers prompt optimization, [[trust-calibration|trust calibration]] and quality judgment, and it is the strongest evidence against a passive-user picture: students split prompts into steps, assigned roles, compared outputs and returned to sources. Maintaining academic integrity covers boundary testing, preserving autonomy and deliberate non-use.

Distribution matters more than labels. Both groups did all three. What differed was the accounting: neurotypical students described shortcuts in the currency of time, neurodivergent students in the currency of cognitive effort. Two neurodivergent participants declined the tool altogether; no neurotypical participant did. The authors describe strategies rather than grade them, which makes the contrast one of need, not diligence.

## What the focus groups added
The focus groups reframed task behaviors as answers to three questions. How should I leverage GenAI — as [[scaffolding|scaffolding]] for planning and overwhelm, for turning scattered thinking into linear prose, for spelling and syntax, for a starting point when nobody in the family has been to university. When should I trust it — never fully. Students reported fabricated citations, wrong arithmetic and confident misreading, then built protocols, from cross-checking across platforms to uploading a PDF and forbidding the model to read outside it. Why should I not use it — because the work stops feeling like theirs, and because [[help-seeking|asking a tutor or a friend]] can feel like being a burden.

The payoff is the tension the phases produce together: the students who got the most practical relief from the tool were also the most uneasy about the legitimacy of using it. The authors read that unease as partly institutional — when support is framed as an unfair advantage, receiving it feels like an imposition even when it works.

## Where the design, not the student, is the problem
The clearest [[accessibility|accessibility]] finding is not about capability. It is about a chat window. One neurodivergent participant described losing track of a long session — "Then I’m in a scrolling nightmare" — and the same account names the cost of several prompt threads with no record of what each contained. Nothing in that failure is specific to neurodivergence. It is a mismatch between how commercial interfaces organize conversation and what some users need to keep their place.

The authors draw the consequence carefully. [[universal-design-for-learning|Universal design]] would fix much of this at the source, but platform design sits largely outside institutional control, so universities are left with what they do control: teaching students to work around the interface and building GenAI literacy and accessibility training into support services. They also treat the laboratory's own friction — unfamiliar keyboards, a different operating system — as evidence that environment, not disposition, shapes measured performance.

## What this means for practice

- **Instructors.** Ask what a use of GenAI is doing for the student, not only whether it happened. Identical moves carried different meanings here, and a rule that reads every shortcut as misconduct penalizes students using the tool as support. Build the verification habits students already invent into task instructions.
- **Instructional designers.** Treat chat-window architecture as an accessibility variable. Where a platform cannot show prompt history, teach the workaround — one task per conversation, uploaded sources rather than open search — and avoid tasks that require several open threads.
- **Administrators.** Audit GenAI policy against disability support rather than alongside it, since for some students the tool functioned as accommodation, and write that policy with neurodivergent students, as this study's advisory board did for its procedures.
- **Researchers.** Pair task-based with reflective data, as here, and sample purposively for language background, which this design left to surface in the transcripts.

## Limitations

- Neurodivergent status was self-reported formal diagnosis, and the authors note that access to diagnosis is itself socially patterned, so students who identify as neurodivergent without a diagnosis were not represented.
- Phase 1 used a single tool, a fresh-boot Microsoft Copilot, while focus-group participants mostly discussed ChatGPT; findings may not travel across platforms or hold as those platforms change.
- The sample is small and heterogeneous — ADHD, autism, dyslexia and dyscalculia pooled into one group, with one focus group per neurotype — and cannot establish between-neurotype differences.
- Phase 1 ran in a laboratory under a time limit on unfamiliar equipment, which may have pushed participants toward the tool and added load naturalistic use would not.
- Fluency in English was a recruitment requirement and language background was not recorded, so the English-as-additional-language observation is exploratory and cannot be tied to neurotype.

## Citation
Le Cunff, A.-L., Dommett, E. J., & Compton, M. (2027). [Neurodiversity and generative AI in higher education: A sequential multi-method qualitative study of students’ interactions, motivations, and strategies](https://doi.org/10.1016/j.ijer.2026.103135). *International Journal of Educational Research, 141*, 103135.
