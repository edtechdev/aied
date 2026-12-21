---
title: "Enhancing programming education with emotion-aware chatbot interfaces: a Wizard-of-Oz study among Arabic-speaking university students"
created: "2026-12-21T08:07:54-05:00"
updated: "2026-12-21T08:07:54-05:00"
published: "2026-05-27"
type: article
authors: ["Mamoun Nawahdah", "Hadeel Sawalha", "Hadeel Jabara"]
venue: "International Journal of Educational Technology in Higher Education"
doi: "10.1186/s41239-026-00600-1"
source_url: "https://doi.org/10.1186/s41239-026-00600-1"
evidence_context: educational
page_kind: [evaluation]
research_method: [experiment]
methods: [quantitative-research]
discipline: [cs education, learning sciences]
level: [higher ed, undergraduate]
audience: [instructors, instructional designers, educational technology developers, researchers]
pedagogy: [student-engagement]
technology: [affective-computing, speech-and-voice-technologies, ai-avatars-and-synthetic-instructors]
assessment: [self-report-measures]
sources: ["raw/papers/nawahdah-enhancing-programming-education-emotion-aware-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [affective-computing, ai-avatars-and-synthetic-instructors, anxiety-and-stress, conversational-ai, culturally-relevant-pedagogy, feedback, quantitative-research, scaffolding, self-report-measures, speech-and-voice-technologies, student-engagement]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Nawahdah, Sawalha and Jabara (2026) report a between-subjects [[quantitative-research|quantitative experiment]] on emotion-aware chatbot support in undergraduate programming, in which Arabic-speaking [[cs-education|computer science]] students at Birzeit [[higher-ed|University]] were randomly assigned to text chat, voice chat, voice with an animated avatar, or voice with a real teacher for the same timed Java task. A Wizard-of-Oz operator simulated the chatbot in the three chatbot conditions, holding response content and tone steady so that modality was the main difference. The avatar-supported voice condition was associated with the most positive and stable emotional trajectory, higher [[student-engagement|engagement]], and more readable and maintainable code than text-only support, while voice and real-teacher support produced the highest task completion. The avatar did not lead on completion, and [[self-report-measures|self-reported]] satisfaction and usability did not separate the conditions. The authors argue that [[speech-and-voice-technologies|voice interaction]] combined with [[ai-avatars-and-synthetic-instructors|an animated avatar]] can approximate elements of supportive teacher presence at classroom scale, a claim qualified by the simulated chatbot, the single institution, and affect inferred from facial expressions through [[affective-computing|affective computing]].

## Key Findings

1. Voice-based support produced higher engagement than text-only chat during the programming task.
2. The avatar-supported voice condition showed the most positive and steadily rising emotional valence.
3. Voice and real-teacher support reached the highest task completion rates.
4. Code written with voice and avatar support was more readable than code written with text-only support.
5. Voice and avatar support also produced more maintainable code, while code accuracy did not differ.
6. Satisfaction and usability ratings were similar across conditions, so self-reports failed to distinguish modalities.
7. Most participants preferred a hybrid of teacher and chatbot support.

## How the conditions were built

The experiment ran individual sessions in university computer laboratories. Participants were computer science students at Birzeit University; 56 were randomly assigned to four groups of 14. All worked on the same 60-minute Java task, a student records management project. Because help arrived as [[feedback]] while they coded, the exchange modality was the treatment.

The three chatbot conditions used a Wizard-of-Oz protocol: a trained operator generated replies in real time under predefined guidelines. MorphCast supplied real-time emotion indicators in all conditions, but only the real-teacher and avatar conditions used them to adapt pacing, explanation depth, and hints. Programming tasks like this one provoke confusion and [[anxiety-and-stress|anxiety]], so when signals rose the operator slowed the explanation and simplified the decomposition, the kind of [[scaffolding]] an emotion-aware tutor should provide. The avatar was rendered through Zoom's animation feature with synchronized lip movement and facial expressions. Satisfaction, usability, and engagement came from a five-point post-task questionnaire and logs; valence from expression counts.

## Evidence across measures

One-way ANOVA split the outcomes. Satisfaction and usability showed no significant differences (p = .471 and p = .302). Engagement differed (F(3, 52) = 4.75, p = .007, η² = 0.215), with Voice and Avatar above Text. Emotional valence carried the largest effect (F(3, 52) = 12.63, p < .001, η² = 0.421): Avatar (M = 4.70) and Voice (M = 4.18) sat well above Text (M = 3.21) and Real Teacher (M = 3.11), and the avatar trajectory rose from near-neutral to strongly positive while the teacher condition fluctuated nearer neutral.

Task completion differed (F(3, 52) = 4.52, p = .005, η² = 0.207), with Voice (M = 83.71%) and Real Teacher (M = 82.53%) ahead of Text (M = 63.54%) and Avatar (M = 67.28%). Readability (F(3, 52) = 3.68, p = .017, η² = 0.175) and maintainability (F(3, 52) = 3.92, p = .014, η² = 0.184) favored Voice and Avatar over Text; accuracy did not differ (F(3, 52) = 2.01, p = .120, η² = 0.104).

## Tensions and what the study adds

Two tensions organize the results. The condition that best supported emotional experience did not best support completion: Avatar produced the highest valence and structural quality scores but completed far less often than Voice or Real Teacher, a trade-off the authors note between efficiency and reflective work. The real-teacher baseline showed the weakest emotional outcomes, which the authors attribute to performance pressure from continuous observation.

The study adds a direct comparison of four modalities with affective and objective measures, showing that [[conversational-ai|conversational AI]] support can be studied at the level of interface design before an autonomous emotion-aware system exists, since the Wizard-of-Oz setup separates modality from model behavior. Most participants preferred hybrid teacher and chatbot help, which the authors read as a case for augmentation. Arabic-language delivery is presented as a contribution but was not varied experimentally, so it reads as a design feature supporting [[culturally-relevant-pedagogy|culturally responsive]] practice rather than a tested factor.

## What this means for practice

- **Instructors.** Prefer voice or voice-plus-avatar channels over text chat when support must sustain engagement through a difficult programming task.
- **Instructional designers.** Pair voice with an avatar when emotional comfort and code structure matter, but plan separate help for completion, since the avatar condition lagged behind voice and teacher.
- **Educational technology developers.** [[educational-technology-developers|Designers]] should treat pace and problem decomposition as behaviors an autonomous system must trigger when emotion signals rise.
- **Researchers.** Report subjective and objective outcomes together, and state how affect was inferred before claiming emotional gains.

## Limitations

- The sample was 56 students from one institution completing one 60-minute task, and retention and transfer were not measured.
- The chatbot was simulated by a trained operator, which holds response quality constant but does not show how an autonomous system would perform, and the operator could consult an external AI assistant.
- Affect came from facial expressions through MorphCast, which the authors note may miss internal states and cultural variation in expression.
- The same F, p, and η² values (4.52, .005, 0.207) appear for objective engagement and task completion, weakening the separability of those claims.

## Citation

Nawahdah, M., Sawalha, H., & Jabara, H. (2026). [Enhancing programming education with emotion-aware chatbot interfaces: a Wizard-of-Oz study among Arabic-speaking university students](https://doi.org/10.1186/s41239-026-00600-1). International Journal of Educational Technology in Higher Education, 23(1), 22.
