---
title: "Self-experienced empathetic behaviour patterns in medical students during virtual patient encounters: a comparison between an AI-enhanced social robot and a computer-based platform"
created: "2026-12-21T16:41:21-05:00"
updated: "2026-12-21T16:41:21-05:00"
published: "2026-03-04"
type: article
authors: ["Alexander Borg", "Benjamin Jobs", "Cidem Gentline", "Viking Huss", "Anna Hugelius", "Jonathan Schiött", "William Ivegren", "Fabricio Espinosa", "Mini Ruiz", "Samuel Edelbring", "Carina Georg", "Gabriel Skantze", "Ioannis Parodis"]
venue: "Frontiers in Artificial Intelligence"
doi: "10.3389/frai.2026.1795842"
source_url: "https://doi.org/10.3389/frai.2026.1795842"
evidence_context: educational
page_kind: [evaluation]
research_method: [thematic analysis, survey]
methods: [mixed-methods-research, qualitative-research, quantitative-research]
discipline: [medical education]
level: [higher ed, undergraduate]
audience: [medical educators, curriculum designers, researchers, educational technology developers]
pedagogy: [empathy, professional-training]
technology: [llm, educational-robotics, simulation, multimodal]
assessment: [self-report-measures]
sources: ["raw/papers/borg-self-experienced-empathetic-behaviour-patterns-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [educational-robotics, empathy, llm, medical-education, mixed-methods-research, multimodal, professional-training, qualitative-research, quantitative-research, self-report-measures, simulation, student-experience, transfer-of-learning]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Borg and colleagues (2026) asked whether an AI-enhanced social robotic [[simulation|virtual patient]] strengthens the [[empathy|empathetic]] engagement medical students experience during [[professional-training|clinical training]], compared with a conventional computer-based platform. At Karolinska Institutet, twenty-three sixth-semester students gave semi-structured interviews after practicing cases on both the Social AI-enhanced Robotic Interface (SARI), an [[llm|LLM]]-driven [[educational-robotics|social robot]] whose voice, facial expression and gaze made the encounter [[multimodal|multimodal]], and the text-based Virtual Interactive Case system (VIC); a larger cohort of students then rated the two platforms. Interviews were analyzed thematically and the preference data with exact and signed-rank tests, a [[mixed-methods-research|mixed-methods]] design. The themes described greater empathetic engagement with SARI through physical embodiment, responsiveness to emotional cues, cognitive immersion, empathetic interaction and the complementary learning value of the two designs. The authors read this as support for embodied dialogue as a supplement to clinical rotations, while conceding that the outcome is [[self-report-measures|self-reported preference]] rather than observed empathetic behavior.

## Key Findings
1. Students consistently described the robotic virtual patient as producing stronger empathetic engagement than the computer-based one.
2. Physical embodiment carried the effect: face, voice and gaze made emotional state harder to disregard than text.
3. Students felt compelled to answer the robot's worries with reassurance, mirroring and summarizing, as they did not with text.
4. Holding the conversational thread and forming questions in real time were experienced as immersion.
5. Preference for the robot held across sex, prior virtual patient experience and platform order.
6. The platforms were complements: the computer for standardized diagnostic reasoning, the robot for practicing empathy.

## Two platforms, one cohort

The comparison ran in the rheumatology placement of the "Clinical medicine 2" course at Karolinska Institutet. Ten cases were written in English, five per platform, one identical across both.

SARI was built on the Furhat robotic head, with an animated face and gaze behavior, driven by the OpenAI gpt-3.5 turbo model prompted with a patient description and the last 10 dialogue lines; expressions were selected at anchor points and an LED light signaled turn-taking. VIC is semi-linear: pre-written questions, fixed text, virtual examinations and test results.

The [[qualitative-research|qualitative]] arm interviewed n = 23 students of the 117 enrolled on the 2024 course; interviews ran 40 to 60 min and used the six-phase reflexive thematic analysis of Braun and Clarke. The [[quantitative-research|quantitative]] arm collected ratings from 178 students across spring 2024 and spring 2025 on a preference question and a visual analogue scale from 0 (robot) to 10 (computer platform), with Fisher's exact test (Monte Carlo simulation, 10,000 iterations) and the Wilcoxon signed-rank test against 5.

## Why embodiment changed the encounter

"Physical embodiment": voice, facial animation and interactive responses made the encounter more authentic, and SARI turned the virtual patient from an exercise into a quasi-person, where VIC felt game-like and abstract. "Responses to emotional cues": students felt responsible for the robot's worry, offered spontaneous reassurance, and adapted pace, tone and questioning through mirroring, summarizing and validating, absent from VIC accounts. "Cognitive immersion": students formulated questions live and carried earlier answers in working memory rather than re-reading a screen. "Empathetic interaction": perceived authenticity tracked stronger empathetic response, though neither platform fully replicated a real patient. "Complementary learning value": VIC supported systematic diagnostic reasoning with identical information, while SARI required dialogue that evoked empathy.

The authors read this through the dual-process distinction between cognitive and emotional empathy (Hojat, 2007; Sulzer et al., 2016): SARI exercised the first through active questioning, the second through multimodal expression. They position it within [[medical-education|medical education]] as a safe rehearsal space, drawing on [[student-experience|student experience]] rather than performance testing.

## What the preference data can and cannot show

Quantitatively the tilt was unambiguous. Against VIC, 78% versus 6% preferred SARI (OR: 190.4; 95% CI: 76.8-472.0; p < 0.001); against equal preference 78% versus 17% (OR: 21.2; 95% CI: 12.1-37.0; p < 0.001); against VIC combined with equal preference 78% versus 22% (OR: 11.9; 95% CI: 7.2-19.6; p < 0.001). The median was 2.0 (IQR: 1.0-4.0; W: 738.5; r: 0.70; p < 0.001) toward the robot, and the pattern held across the subgroups of interest.

The outcome ranks environments rather than measuring skill: one item and one scale, with no validated empathy instrument, observer rating or behavioral coding. The authors name the Jefferson Scale of Empathy and behavioral coding as missing triangulation, and note that transfer to real patients is untested, which makes [[transfer-of-learning|transfer]] the open question. Standardization is the other tension: VIC gave everyone identical information, while adaptive branches gave SARI groups different information, a variance valued in seminars but complicating comparable assessment.

## What this means for practice

- **Medical educators.** Use the embodied patient to rehearse empathetic communication before and alongside clinical rotations.
- **Curriculum designers.** Pair formats by purpose: the semi-linear platform for reproducible diagnostic reasoning, the robot for emotional responsiveness and adaptive questioning.
- **Educational technology developers.** The gain came as a bundle of voice, face, gaze, turn-taking signal and adaptive dialogue; turn-taking cues mitigated response delay, yet mechanical glitches and connection difficulties persisted, so [[educational-technology-developers|teams building educational tools]] should budget for reliability alongside embodiment.
- **Researchers.** Preference is not skill; add validated empathy scales, behavioral coding, and a longitudinal test of transfer.

## Limitations

- Self-report only: one preference item and a VAS, with no validated empathy scale, observer rating or behavioral coding.
- One site and one specialty confined the sample to sixth-semester Karolinska Institutet students; the authors say results might not translate.
- Cases were in English, a second language for most students, which the authors suggest may have dampened emotional resonance on both platforms and compressed the difference.
- SARI offered no physical examination options, which the authors link to touch as a route to empathetic immersion, and showed occasional mechanical responses and connection difficulties.
- Embodiment, open-ended dialogue and adaptivity varied together, so the preference cannot be attributed to one design element; one author is co-founder and Chief Scientist of the robot manufacturer, though the paper says this author did not influence the study.

## Citation

Borg, A., Jobs, B., Gentline, C., Huss, V., Hugelius, A., Schiött, J., Ivegren, W., Espinosa, F., Ruiz, M., Edelbring, S., Georg, C., Skantze, G., & Parodis, I. (2026). [Self-experienced empathetic behaviour patterns in medical students during virtual patient encounters: a comparison between an AI-enhanced social robot and a computer-based platform](https://doi.org/10.3389/frai.2026.1795842). Frontiers in Artificial Intelligence, 9, 1795842.
