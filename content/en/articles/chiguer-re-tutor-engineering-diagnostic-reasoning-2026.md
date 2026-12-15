---
title: "Regulating generative AI to scaffold diagnostic reasoning in engineering education"
created: "2026-12-03T09:16:00-05:00"
updated: "2026-12-15T17:06:00-05:00"
type: article
published: "2026-12-01"
doi: "10.1007/s44217-026-02525-3"
sources: ['raw/papers/chiguer-re-tutor-engineering-diagnostic-reasoning-2026.md']
confidence: medium
evidence_context: educational
page_kind: [design case]
research_method: [design and evaluation study]
discipline: [engineering education]
level: [higher ed, undergraduate]
audience: [instructors, instructional designers]
pedagogy: [scaffolding, socratic-method, problem-solving]
technology: [generative-ai, intelligent-tutoring, human-in-the-loop-ai]
assessment: []
methods: [design-based-research, qualitative-research]
institutions: []
ethics: [hallucination-risk]
foundations: [ai-literacy, critical-thinking]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-03"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Chiguer, Sadik, and Fail present RE-Tutor, a [[design-based-research|design-based]] framework that treats a student's dialogue with [[generative-ai|generative AI]] as a regulated system: a constrained system prompt keeps the model in a [[socratic-method|Socratic]] posture instead of answering. Eighteen final-year [[engineering-education|engineering students]] in Morocco worked through biogas, solar PV and wind-energy scenarios with GPT-5.2 in "Thinking" mode, and 16 of the 18 shifted from symptomatic fixes such as buffering pH toward mechanistic explanations such as kinetic inhibition. The design is a single arm with no comparison group, so the authors read the shift as in-session [[scaffolding|scaffolded]] [[critical-thinking|reasoning]] rather than a learning gain. The paper's larger contribution is the pattern: [[intelligent-tutoring|tutoring]] behavior can be imposed by prompt constraint, and the constraint can be tested against [[hallucination-risk|hallucination]] only through continued instructor oversight.

## Key Findings
1. **Most participants moved from symptoms to mechanisms.** Sixteen of eighteen students fully articulated the shift from symptomatic actions to root-cause reasoning across the three renewable-energy scenarios; two showed only partial shifts.
2. **The prompt, not the model, carried the [[pedagogy]].** RE-Tutor constrains a standard chat interface with a fixed system prompt, and the authors report the Socratic posture held through the sessions without changes to the prompt.
3. **Coding was reliable at the episode level only.** Double coding of seven randomly selected transcripts gave Cohen's κ = 0.78 for episode-level ICAP categories, but the shift classifications and session-level dominant category were not separately double coded.
4. **One student pushed back and eventually complied.** A single participant persistently requested direct numerical answers; the assistant decomposed the problem instead, and the authors treat this as an illustrative operational event rather than a frequency estimate.
5. **There was no control condition and no retention test.** The study compared one regulated condition against nothing, so the observed reasoning shifts cannot be attributed to the regulation rather than to practice, the scenarios or the students themselves.
6. **Access was the stated design motive.** The authors position the framework as a way to offer structured [[formative-assessment|formative]] dialogue where laboratory infrastructure and expert feedback are scarce, particularly in the MENA region.

## What the framework regulates

RE-Tutor borrows its vocabulary from control theory. Student and model form a closed loop, and the system prompt is the controller: it fixes the assistant's role, forbids finished answers, and requires the model to ask for the student's current hypothesis before offering the next question. The paper writes the prompt in French, the language of instruction, and reproduces it in an appendix so the regulation is inspectable rather than implied.

The tutoring target is diagnostic reasoning, the capacity to explain why a process failed rather than which knob to turn. In the biogas scenario, the symptomatic response is to raise or lower pH; the mechanistic response identifies kinetic inhibition of the microbial community. The same contrast is drawn for solar PV and wind-energy faults. This makes the framework a [[problem-solving|problem-solving]] scaffold rather than a content tutor, and it is why the authors use [[intelligent-tutoring|intelligent tutoring]] language while the mechanism is entirely conversational.

## What the dialogue showed

The evidence is [[qualitative-research|qualitative]] and process-level: recorded dialogue, think-aloud accounts and an [[icap-framework|ICAP]]-informed coding scheme. The reported trajectory moves from asking the model for a fix, through evidence gathering, to a candidate mechanism the student can defend. The authors describe the shift as recurring across the three domains rather than isolated to one scenario.

Two details keep the claim honest. First, the unit of coding is the episode, not the student, so a single session can contain both symptomatic and mechanistic stretches. Second, the only deliberation check is the episode-level kappa; the more consequential classification of a student as "full" or "partial" rests on rules the coders applied but did not independently re-rate. Read as a description of what constrained dialogue can elicit, the result is plausible; read as an effect of the framework, it is untested.

## Why the design claim stays modest

The authors are unusually explicit that the study measures in-session reasoning patterns, not durable learning. There is no unregulated comparison group, no delayed post-test and no transfer task, so the design cannot separate the prompt constraint from the novelty of talking to a model, the structure of the renewable-energy tasks, or the fact that every session had a researcher watching for factual errors.

That last point is a hidden treatment. The facilitating researcher monitored responses and flagged domain errors during the session, which means the [[human-in-the-loop-ai|human oversight]] the framework recommends was itself part of the intervention. The paper treats the model as fallible throughout and cites a vendor-reported hallucination reduction for GPT-5.2 without independent verification, so the safety argument rests on the instructor in the loop rather than on the model.

## What this means for practice

- **Engineering instructors.** Constrain the assistant before students meet it: name the role, forbid direct answers, and require a hypothesis before the next question.
- **Instructional designers.** Treat the system prompt as [[learning-design|instructional design]] that can be reviewed, versioned and shared, not as a [[conversational-ai|chatbot]] setting.
- **Program leaders in resource-limited settings.** A prompt-constrained chat interface can add structured formative dialogue where lab time and technician support are scarce, but it does not replace either.
- **Instructors using any regulated assistant.** Keep a human monitoring responses for domain errors, because the framework's safety claim depends on that oversight.

## Limitations

- Single arm with no comparison condition, so no causal or comparative-efficacy claim is supported.
- Eighteen final-year students from one group of one class at one Moroccan institution, a convenience sample with no power calculation.
- Prior AI experience and prior renewable-energy knowledge were not collected, leaving the two partial cases unexplained.
- Reliability was estimated only for episode-level ICAP coding; shift classification and session-level categories were not double coded.
- One observed attempt at constraint circumvention is an illustration, not a frequency estimate.

## Citation

Chiguer, A., Sadik, M., & Fail, A. (2026). [*Regulating generative AI to scaffold diagnostic reasoning in engineering education*](https://doi.org/10.1007/s44217-026-02525-3). *Discover Education, 5*, 1431.
