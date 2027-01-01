---
title: "The Silicon Ceiling: Artificial Intelligence, Critical Thinking, and Skill Development in Cybersecurity Education"
created: "2027-01-01T07:00:00-05:00"
updated: "2027-01-01T07:00:00-05:00"
published: "2026-12-23"
type: article
authors: ["Gultekin, H.", "Yazar, I.", "Laforgia, Z.", "Kara, T."]
venue: "ISophos: International Journal of Information, Technology and Philosophy"
doi: "10.20897/isophos/20229"
source_url: "https://www.lectitopublishing.nl/download/the-silicon-ceiling-artificial-intelligence-critical-thinking-and-skill-development-in-cybersecurity-20229.pdf"
evidence_context: educational
page_kind: [framework]
research_method: [position paper]
methods: []
discipline: [cs education]
level: [higher ed]
audience: [instructors, instructional designers, researchers]
foundations: [critical-thinking, human-ai-collaboration]
pedagogy: []
technology: [generative-ai]
assessment: [assessment-validity]
ethics: []
sources: ["raw/papers/gultekin-silicon-ceiling-cybersecurity-critical-thinking-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2027-01-01"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Gultekin, Yazar, Laforgia, and Kara (2026) propose the Silicon Ceiling as a developmental limit in cybersecurity education: AI-assisted performance keeps improving while independent analytical competence grows more slowly, plateaus, or falls. The paper is conceptual. It draws on a narrative review of automation bias, cognitive offloading, AI-assisted learning, and security-operations research, sets out four mechanisms, an assessment gap measure, and a four-stage instructional model, and proposes a randomized three-group trial to test it. Evidence cited includes a field experiment in mathematics education where AI raised practice scores and lowered later exam scores, and survey work on analysts' trust in automated triage. No new data were collected. The main limit is that the framework, the gap measure, and the model are untested, and the supporting evidence comes from adjacent settings rather than cybersecurity classrooms.

## Key Findings

1. **Performance with AI is not evidence of expertise.** The framework separates operational performance — accuracy and speed with automated support — from the capacity to investigate, interpret, and justify conclusions without it.
2. **The ceiling describes a specific failure to develop.** It is not skill loss after learning but expertise that fails to form while task completion looks successful.
3. **Four mechanisms carry the hypothesized pathway.** Greater dependence on automation, fewer chances to investigate independently, changed cognitive engagement, and restricted knowledge transfer.
4. **The framework differs from neighboring constructs by tracking development over time.** Automation bias and offloading describe moments of reliance; the ceiling describes a gap between assisted and independent performance that persists or widens.
5. **The gap can be measured.** The authors propose PCG = A − I, the difference between assisted and independent scores on equivalent tasks. A positive value alone proves nothing; evidence would be a persistent gap with limited growth on delayed and unfamiliar tasks.
6. **Existing evidence is indirect and does not show harm.** Surveys associate trust in AI with lower self-reported critical thinking, and practitioner respondents support oversight while distrusting full autonomy, but no study shows that cybersecurity students lose once-acquired expertise.
7. **Instruction should alternate rather than replace.** The proposed model has students investigate first, then compare with AI findings, then verify against evidence, then transfer to an unfamiliar incident without assistance.

## Why a cybersecurity ceiling

The problem the paper names is structural. Security operations centers increasingly automate alert triage, event correlation, and preliminary investigation, and analysts are recast as validators of automated findings. Expertise in that work has been built by investigating ambiguous events, correlating logs, testing explanations, and deciding under uncertainty. If systems supply completed interpretations, learners meet fewer of those occasions. This echoes Bainbridge's observation that automation leaves operators accountable for hard cases while removing the practice that would have prepared them.

Three sources anchor the argument, and each is limited. Lee and colleagues surveyed 319 knowledge workers and found that confidence in AI went with lower self-reported [[critical-thinking|critical thinking]], while confidence in one's own ability went with higher engagement; verification itself, they note, is cognitive work. Tilbury and Flowerday's scoping review included 48 studies on automation bias and complacency in security operations. Falowo and Bou Abdo surveyed 194 cybersecurity professionals: 84% reported AI integration in incident response and 92% perceived faster detection, while 37% supported autonomous triage and 13% trusted fully autonomous decisions. The authors stress that these percentages answer separate questions and cannot be read as individual-level associations.

Cybersecurity adds stakes: analysts must act when systems are unavailable, wrong, or facing unfamiliar threats. The NICE Workforce Framework and the NIST AI risk framework anchor the claim that operating a platform is not the same as mastering the investigative principles behind its recommendations.

## The four proposed mechanisms

The framework names four processes through which heavy reliance could constrain learning. First, increasing dependence on automated systems changes whether AI supplements or replaces independent reasoning, which matters more than how often it is used. Second, reduced opportunities for independent investigation shrink the experiential loop of doing, reflecting, conceptualizing, and experimenting. Third, changes in cognitive engagement shift learners from generating explanations toward evaluating those the system produces — both demanding, but not the same achievement. Fourth, limited knowledge transfer means that strong assisted performance may not carry to unfamiliar incidents.

The authors are explicit that this is a hypothesized pathway: each step rests on reasoning about learning and on findings from other settings, and the paper states that existing evidence does not establish that AI use causes long-term deterioration of competence. The framework also sits alongside [[cognitive-offloading|offloading]] research: offloading describes delegating mental work to a tool, while the ceiling asks what the repeated delegation leaves unlearned over a term or a career.

## The proposed instructional model and test

The instructional model has four stages. Students spend about 30 minutes investigating a simulated incident without AI, documenting findings and justifications. They then spend 20 minutes comparing their conclusions with an AI-enabled security tool's classifications. Next comes 20 minutes of verification against the original evidence, with the instructor able to plant an incorrect automated classification so that students must accept, modify, or reject it. Finally, students conduct a 20-minute unfamiliar investigation alone and write a brief reflection, with an unassisted assessment four weeks later for retention and transfer. Assessment uses five criteria — technical accuracy, evidence interpretation, hypothesis development, critical verification, and justification of conclusions — each scored 0 to 4, for a maximum of 20 points converted to a percentage.

The proposed trial assigns [[higher-ed|undergraduate and graduate]] cybersecurity students to three conditions: manual investigation, AI-assisted investigation without mandatory verification, and structured [[human-ai-collaboration|human–AI]] investigation with verification. Instruction would run six weeks with one 90-minute session per week, with baseline tests, counterbalanced scenarios, blinded scoring, and analysis of covariance. Four hypotheses follow: AI speeds completion; structured verification improves error detection; unverified AI use produces a larger performance–competence gap and weaker delayed scores; and among unverified users, confidence in AI is associated with poorer detection of bad recommendations.

The measure that makes the argument checkable is [[assessment-validity|assessment]] design. If a program's grades come from tasks completed with AI, its students can score well while the gap widens, and nothing in the transcript shows it. The authors therefore recommend scoring assisted and unassisted performance on equivalent tasks with the same rubric and treating the gap itself as an outcome. They also concede that a three-group design cannot separate independent practice from mandatory verification; a factorial follow-up would be needed for that.

## What this means for practice

- **Instructors.** Run a short independent investigation before AI is switched on, then require evidence-based verification of the tool's output, and mark the reasoning rather than only the final classification.
- **Instructional designers.** Build scenarios with planted errors, score assisted and unassisted performance with the same rubric, and schedule an unfamiliar delayed task so that transfer is visible.
- **Program leaders.** Treat operational speed as one outcome among several; if graduates may face systems that are unavailable or wrong, independent incident investigation belongs in the assessed curriculum.
- **Researchers.** Test the four mechanisms with the proposed three-group design or a factorial alternative, and validate the performance–competence gap with delayed and unfamiliar tasks.

## Limitations

- No original data: the framework, the PCG measure, and the four-stage model are untested propositions, and the paper states that it does not establish that AI use causes long-term skill deterioration.
- The review is narrative rather than systematic or meta-analytic; the cited studies differ in population, method, and purpose, and their findings cannot be pooled.
- Supporting evidence comes from mathematics education, knowledge workers, and security-operations surveys rather than cybersecurity students, and the survey percentages are aggregate responses to separate questions.
- The framework sets no threshold at which assistance becomes harmful, and outcomes may vary with prior technical experience, task difficulty, and instructional context.
- The proposed three-group design cannot isolate independent practice from mandatory verification, and differences between the AI conditions would reflect several instructional features at once.

## Citation

Gultekin, H., Yazar, I., Laforgia, Z., & Kara, T. (2026). [*The Silicon Ceiling: Artificial Intelligence, Critical Thinking, and Skill Development in Cybersecurity Education*](https://doi.org/10.20897/isophos/20229). *ISophos: International Journal of Information, Technology and Philosophy*, 9(1), Article 4.
