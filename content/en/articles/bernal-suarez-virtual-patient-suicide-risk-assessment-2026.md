---
title: "Elicitation, disclosure, and scoring errors in the assessment of suicidal thoughts and behaviors: transcript analysis of undergraduate psychology students interviewing an LLM-based virtual patient"
created: "2026-12-04T09:13:27-05:00"
updated: "2026-12-15T15:30:00-05:00"
type: article
published: "2026"
doi: "10.3389/fpsyg.2026.1973816"
sources: ['raw/papers/bernal-suarez-virtual-patient-suicide-risk-assessment-2026.md']
confidence: medium
evidence_context: educational
page_kind: [evaluation]
research_method: [design and evaluation study]
discipline: [psychology education]
level: [undergraduate, higher ed]
audience: [instructors, assessment professionals, researchers]
pedagogy: [professional-training]
technology: [simulation, conversational-ai, llm]
assessment: [assessment, assessment-validity]
methods: [qualitative-research]
institutions: []
ethics: []
foundations: []
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-04"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Bernal-Suárez and González-Martín (2026) had final-year [[undergraduate-education|undergraduate]] psychology students interview an LLM-based [[simulation|virtual patient]] with a predefined suicide-risk profile, then complete the Columbia Suicide Severity Rating Scale Screen Version. Scores were often wrong in ways an overall accuracy figure hides: only a little over half correctly scored the item establishing ideation with intent, and more than a third placed the patient below the high-risk category. Transcript analysis of 20 interviews located nine errors on that item, some before any disclosure and some after intent had been disclosed, and students who administered the screen in a structured sequence scored it correctly in 9 of 10 cases against 2 of 10 who explored conversationally. Perceived [[self-efficacy]] rose across the session without any demonstrated relation to accuracy.

## Key Findings

1. **More than a third underestimated risk.** Only 57.1% correctly scored the item on ideation with intent, and 38.1% placed the patient in the moderate rather than high-risk category.
2. **Errors arose at two different stages.** Of nine errors across 20 transcribed interviews, four came without disclosure (three omissions and one deterred by the question's wording) and five came after intent had been disclosed (three scoring errors and two retractions that overrode it).
3. **Structured administration made a large difference.** Participants who used the screen to organize the interview scored the intent item correctly in 9 of 10 cases, compared with 2 of 10 who explored suicidal thoughts conversationally.
4. **Confidence rose without accuracy.** Self-efficacy increased from 6.22 to 7.10 on a ten-point scale after a single session, but the study found no demonstrable association between confidence and scoring accuracy.
5. **Retraction exposed a competence in integration.** Two interviews recorded a false negative after scoring the patient's final denial, while one that integrated the earlier disclosure assigned the correct category, the same patient behavior producing opposite outcomes.

## What the simulation logged

The virtual patient was a [[llm|language model]] given a predefined profile, including a disclosure rule tied to how questions were phrased. Interviews averaged 20.3 interviewer turns (SD = 7.3) and 360 words (SD = 129.5), and each transcript was assigned to one of eight mutually exclusive pathways defined by whether intent was asked, whether it was disclosed, whether a later retraction occurred, and how the item was scored.

That coding scheme is the study's main methodological contribution. A final score cannot distinguish a student who never asked the critical question from one who heard the answer and scored it wrongly, and those failures call for different [[feedback]]. Because the platform recorded the interview, the authors could place each error at a stage rather than infer it from the outcome.

## Two failure points: elicitation and integration

The elicitation half is familiar from clinical communication research. All 12 transcripts in which the intent item was asked with a neutral question contained a disclosure, 11 of them in direct response to that question; the three who used wording anticipating a denial often met one. Omissions occurred even though the item was on the screen in front of every participant, which is why the authors read the structured-administration contrast as a difference in how the instrument organized the interview rather than in access to it.

The integration half is less often measured. When a patient discloses intent and later retracts or downgrades it, the correct score depends on the earlier answer. Students who scored the latest response recorded a false negative; the one who integrated the disclosure reached the right category. The paper argues that this is a distinct competency, invisible to any assessment that records only the final score, and that training should say so.

## Confidence is not competence

The self-efficacy gain is large for a single session, which is exactly why the null association with accuracy matters. Confidence cannot reveal a question that was never asked, and a student can leave a simulation feeling prepared while having missed the item that determines triage.

The authors are careful about the small sample and do not claim that confidence is harmful. The practical reading is narrower: self-efficacy should not stand in for competence in a [[curriculum-design|curriculum]], and a debrief that only asks students how confident they feel will miss both error types the transcript analysis found.

## What transcript-level assessment adds

Most evaluation of virtual patients reports satisfaction, confidence, or a global score. This study shows that adding a structured pathway coding can locate where performance breaks down and can compare administration styles on a specific item. That is a model other simulation programs could copy without new technology: record the interaction, define the decision points, and code where the decision went wrong.

The cost is manual coding, and with 21 participants and one scenario the estimates are preliminary. The pathway scheme itself is a design choice, and the authors present the eight categories as an instrument to be reused and tested rather than a finished taxonomy.

## What this means for practice

- **Psychology educators.** Teach students to administer the screen as a structured sequence, and debrief the wording of gateway questions rather than only the final score.
- **Simulation designers.** Log the full interview and score the decision points, so feedback can distinguish an omission from a scoring error.
- **Assessment designers.** Do not use post-session confidence as a proxy for competence in risk assessment; measure the scored item directly.
- **Clinical supervisors.** Train integration explicitly: when a patient retracts an earlier disclosure, the earlier answer still counts.

## Limitations

- The sample is 21 final-year students in one cohort, and the analyses that require both a posttest and a transcript use 19 or 20 cases.
- One scenario with one patient profile limits generalization; the disclosure contingency was written into the character specification, so its sensitivity to wording partly reflects implementation fidelity.
- Perceived self-efficacy was [[self-report-measures|self-reported]], and accuracy compares scores with either the predefined profile or the disclosure actually elicited, two standards that can differ.
- The study is a brief research report with no control group and no follow-up, so it cannot show whether the simulation improved later performance with real patients.

## Citation

Bernal-Suárez, A., & González-Martín, A. M. (2026). [*Elicitation, disclosure, and scoring errors in the assessment of suicidal thoughts and behaviors: transcript analysis of undergraduate psychology students interviewing an LLM-based virtual patient*](https://doi.org/10.3389/fpsyg.2026.1973816). Frontiers in Psychology, 17, 1973816.
