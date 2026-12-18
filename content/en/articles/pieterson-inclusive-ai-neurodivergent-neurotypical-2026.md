---
title: "Exploring inclusive AI in education: perceptions of neurodivergent and neurotypical students"
created: "2026-12-17T08:59:00-05:00"
updated: "2026-12-18T04:12:50-05:00"
type: article
authors: ["Berber Pieterson", "Bo Sichterman", "Supraja Sankaran", "Robert-Jan Korteland", "Bart Wagemakers", "Stan Van Ginkel"]
venue: "Frontiers in Computer Science"
published: "2026"
source_url: "https://doi.org/10.3389/fcomp.2026.1855908"
doi: "10.3389/fcomp.2026.1855908"
sources: ["raw/papers/pieterson-inclusive-ai-neurodivergent-neurotypical-2026.md"]
source_depth: full text
confidence: medium
evidence_context: educational
page_kind: [evaluation]
research_method: [interviews, thematic analysis]
level: [higher ed]
audience: [instructors, instructional designers, software developers, researchers]
pedagogy: [scaffolding, student-ai-interaction]
technology: [sensor-and-gaze-analytics, learning-analytics]
assessment: [oral-assessment, feedback, ai-feedback-quality]
foundations: [human-ai-collaboration, agency]
ethics: [inclusive-learning, accessibility, neurodiversity, universal-design-for-learning, bias-mitigation, equity-in-ai-education]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-17"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-18"
    agent: hermes-agent
verified: [citation, numbers]
---

> **Synthesis:** Pieterson and colleagues (2026) explored how neurodivergent and neurotypical undergraduates experienced an AI presentation tool called Honest Mirror that gives [[feedback|feedback]] on posture and gestures. In a qualitative study of 18 students, nine who self-identified as [[neurodiversity|neurodivergent]] and nine as neurotypical, participants recorded a short presentation, reviewed the tool's feedback, and discussed the experience in semi-structured interviews. The analysis used an inclusive AI learning design framework organized around engagement, representation, and action and expression. Neurodivergent students more often stressed the missing human warmth in AI feedback and preferred visually minimal, calm interfaces, while both groups found the tool intuitive but wanted clearer explanations of what the AI detected and why it mattered. Students valued independent practice and saw [[ai-feedback-quality|AI feedback]] as more objective and less socially confrontational than feedback from teachers or peers, yet many found the reflection prompts hard to use. The study is small and exploratory; it reports interpretative patterns, not proof of differences between groups.

## Key Findings

1. **Human warmth mattered, especially to neurodivergent students.** Several participants preferred human feedback because it felt warmer, more expert, and more credible, even when they valued the AI feedback as accurate and constructive.
2. **Neurodivergent students wanted more control over representation.** They more often asked for customizable fonts, text sizes, color settings, and multimodal explanations; in the representation table, 6 neurodivergent students mentioned customizable interfaces against 1 neurotypical student.
3. **Explainability was unclear in both groups.** Students could see the traffic-light rating and the feedback text, but did not understand how the system reached its conclusions. They asked for explanations of what was detected, why it mattered, and how to improve.
4. **Independent practice was valuable.** Students appreciated being able to rehearse without a teacher or peer watching. AI feedback was described as more objective and less likely to trigger negative self-evaluation, though some still felt self-conscious about recording.
5. **Reflection needed more scaffolding.** Several students found the reflection prompts vague. Neurodivergent students more often discussed the difficulty of knowing what to reflect on and asked for clearer guiding questions.
6. **Intuitive navigation was not enough for learning.** Most students found the application clear and easy to use, but they wanted explanatory cues between steps, a clearer overall progress view, and more support for using feedback across sessions.

## The prototype and the study

Honest Mirror is an open-source desktop application for practicing oral presentations. Students record or upload a video; a pose model tracks body points, and a classifier labels postures and gestures as effective, somewhat less effective, or ineffective. The interface uses a traffic-light display and provides feedback messages with current performance, a target, and a concrete tip. It also lets students write reflections, export a report, adjust which gestures receive feedback, and choose an interface language. All data are stored locally.

The study used a value-sensitive design orientation and an inclusive AI learning design framework adapted from Universal Design for Learning, with three principles: engagement, representation, and action and expression. Eighteen undergraduates from Dutch higher-education programs took part, including 9 who self-identified as neurodivergent and 9 as neurotypical. They ranged from 19 to 30 years old and included four males. Participants prepared a five-minute presentation, used the application in an individual session of about 45 minutes, and were interviewed immediately afterward. Self-identification was used to avoid collecting diagnostic details that could compromise privacy; the authors note that this choice limits how precisely the findings can speak to particular neurodivergent profiles.

## Warmth, representation, and explainability

The strongest pattern concerned the source of feedback. Neurodivergent students more often emphasized the corrective, constructive, and comprehensive quality of the feedback, while neurotypical students more often emphasized accuracy and consistency. Across both groups, however, human feedback was more appreciated and seen as more credible when it felt personalized, expert, and warm. Neurodivergent students were especially likely to mention the absence of human warmth in AI feedback. This did not make the tool useless: several students described AI feedback as objective and less socially distressing than feedback from a person.

The representation findings echoed the neurodiversity literature. Neurodivergent students more often reflected on visual features, critiqued the current format, and asked for customizable interface options and multiple ways to understand the feedback. Both groups liked the calm, visually minimal design, which they said supported concentration. The traffic-light system was generally helpful, but students wanted symbols and text alongside color, and some wondered why certain colors disappeared when a behavior was not detected. They also asked for explanations of how the AI reached its conclusion, including a structured introduction page and scientific justification for the posture and gesture criteria.

Action and expression findings were more practical. Students found navigation fast and intuitive, but wanted explanations between steps and a clearer ending. Many struggled to reflect meaningfully on the feedback without more structured prompts. Some suggested that the tool works better as a complement to teacher feedback than as a replacement, a conclusion that fits the mixed evidence on [[ai-feedback-quality|AI feedback]] and [[human-ai-collaboration|human-AI collaboration]]. The study also points toward a broader lesson for [[inclusive-learning|inclusive learning]]: a tool can be usable and still fail to be inclusive if its feedback feels cold, its visual design assumes a particular attention profile, or its explanation is opaque.

## What this means for practice

- **Instructors.** Use AI presentation feedback as a rehearsal aid and a prompt for human feedback, not as a substitute for it. Ask students what the AI said, what they think it missed, and what they want to work on with a person.
- **Instructional designers.** Build in clear explanations of what the AI detects and why the criterion matters, plus a structured introduction and reflection prompts that tell students what to reflect on.
- **Software developers.** Make visual settings adjustable, use text and symbols alongside color, and avoid treating a single interface as neutral. Involving neurodivergent students in the next design iteration is likely to surface more of these mismatches.
- **Researchers.** Report subgroup patterns cautiously in small exploratory studies, distinguish self-identification from diagnosis, and avoid treating a small difference in mention counts as a population effect.

## Limitations

The sample is small and drawn from one higher-education context, and the authors describe the findings as interpretative patterns rather than statistical comparisons. Participants self-identified as neurodivergent or neurotypical without diagnostic information, so the neurodivergent group may include different profiles with different needs. The study tested one application, in a first-time use, with a researcher present; novelty, observation, and self-selection may all have shaped the responses. It examined perceptions, not learning gains, and did not follow students over time.

## Scope and open questions

Honest Mirror is a presentation-feedback tool, not a general model of inclusive AI. The study does not test whether its design changes learning or whether the reported preferences hold across cultures, disciplines, or disability profiles. It leaves open how to operationalize “human warmth” in AI feedback, how to design explanations that are useful without being overwhelming, and whether the framework for inclusive AI learning design adequately captures variation within neurodivergent populations.

## Citation

Pieterson, B., Sichterman, B., Sankaran, S., Korteland, R.-J., Wagemakers, B., & Van Ginkel, S. (2026). [*Exploring inclusive AI in education: perceptions of neurodivergent and neurotypical students*](https://doi.org/10.3389/fcomp.2026.1855908). *Frontiers in Computer Science, 8*, 1855908.
