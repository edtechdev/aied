---
title: "AI-assisted piano practice feedback and skill acquisition among Chinese beginning learners: a randomized controlled trial"
created: "2026-12-24T09:09:54-05:00"
updated: "2026-12-24T09:09:54-05:00"
published: "2026-12-23"
type: article
authors: ["Shuang Hao"]
venue: "Frontiers in Psychology"
doi: "10.3389/fpsyg.2026.2028696"
source_url: "https://doi.org/10.3389/fpsyg.2026.2028696"
evidence_context: educational
page_kind: [evaluation]
research_method: [experiment]
methods: [rct]
discipline: [music education]
level: [adult learning, higher ed]
audience: [instructors, curriculum designers, educational technology developers, researchers]
pedagogy: [self-efficacy, motivation, self-determination-theory]
technology: [machine-learning]
assessment: [feedback, self-report-measures]
sources: ["raw/papers/hao-ai-piano-practice-feedback-rct-2026.md"]
confidence: high
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-24"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Hao (2026) randomized 216 adult beginners to 12 weeks of identical weekly piano lessons that differed only in between-lesson practice support: real-time [[feedback|feedback]] from an AI piano-practice application, written feedback from the lesson teacher, or a practice journal alone. The AI group gained the most skill by week 12, the teacher-feedback group came second, and [[self-directed-learning|self-directed practice]] came last; the AI advantage over self-directed practice was still present five weeks after the program ended. The AI–teacher gap was smaller and not statistically significant. Part of the AI advantage traced through higher [[self-efficacy|practice self-efficacy]] at mid-program, while [[motivation|intrinsic motivation]] pointed the same way without a significant indirect path.

## Key Findings

1. **Immediate AI feedback accelerated skill growth.** After 12 weeks of identical lessons, adults using an AI piano-practice app outscored self-directed practitioners by 0.77 scale points on a 1–5 performance rubric.
2. **Teacher feedback helped, but less.** Written teacher feedback outperformed journal-only practice, yet the AI group's edge over the teacher group was smaller and not statistically significant.
3. **The advantage partly persisted.** Five weeks after the program ended and support stopped, the AI group still outscored self-directed practice, though the gaps had narrowed.
4. **Practice time did not explain it.** Weekly practice minutes and lesson attendance were statistically indistinguishable across the three arms, which differed only in between-lesson feedback.
5. **Confidence carried part of the effect.** Practice self-efficacy measured mid-program was higher in the AI arm and predicted later skill; intrinsic motivation moved in the same direction without a significant indirect path.
6. **The design was a genuine randomized trial.** Two blinded raters scored video performances, and the result held under multiple imputation and per-protocol analyses.
7. **The tool analyzed audio; it was not a chatbot.** The application scored pitch, timing, and expression against a reference score and did not generate music or written commentary.

## Identical lessons, different practice feedback

The [[rct|randomized controlled trial]] ran in a community [[music-education|piano program]] at a public [[higher-ed|university]] in Shijiazhuang, China. Of 262 adults assessed, 216 with no prior formal piano training were randomized equally to three arms. Participants averaged 22.8 years old, 63.4% were women, and the sample included undergraduates, graduate students, university staff, and community adults. Every arm received one 45-minute small-group lesson per week for 12 weeks from the same curriculum, and four instructors taught across arms so that contact time and teaching were held constant.

The arms differed only between lessons. The AI arm practiced with the Xiaoyezi AI piano-practice application, which listens through the device microphone and uses [[machine-learning|machine-learning]] audio analysis to highlight correct notes, flag errors in real time, and produce end-of-session scores for pitch accuracy, timing, and expression. The teacher arm uploaded two recordings weekly and received written feedback within 24 hours. The self-directed arm kept a structured practice journal. The primary outcome was a 16-item Piano Performance Test covering pitch, rhythm, articulation, and technical fluency, scored from video on a 1–5 scale by two raters blind to arm and occasion, at baseline, week 12, and week 17.

## AI first, teacher second, self-directed last

At week 12, the adjusted treatment effect was significant, with a partial eta-squared of 0.140. The AI arm exceeded the self-directed arm by 0.768 adjusted scale points (95% CI 0.474 to 1.063; standardized d = 0.78), and the teacher arm exceeded self-directed practice by 0.495 points (95% CI 0.202 to 0.788; d = 0.49). The AI arm led the teacher arm by 0.273 points, but the interval crossed zero (p = 0.068; d = 0.29). All three arms improved over the 12 weeks, and the AI and teacher arms grew fastest early. The estimates were nearly unchanged under multiple imputation and per-protocol analyses.

By week 17, five weeks after lessons and condition-specific support ended, the ordering survived in attenuated form: standardized differences were 0.59 for AI versus self-directed practice, 0.33 for teacher versus self-directed, and 0.26 for AI versus teacher. The authors interpret this as learning rather than a performance crutch, because a purely supportive effect should have collapsed when the app and feedback stopped. The retention test repeated the same two pieces, so it shows maintenance of familiar repertoire, not [[transfer-of-learning|transfer]] to new music.

## Why frequency, not just attention, may matter

Practice self-efficacy measured at week 6 was highest in the AI arm (3.43), intermediate in the teacher arm (3.19), and lowest in the self-directed arm (3.02); intrinsic motivation followed the same order. In a parallel mediation model, the indirect path through practice self-efficacy was 0.125 (95% CI 0.041 to 0.259), about 15% of the AI arm's total effect, while the intrinsic-motivation path was positive but imprecise. The authors argue that real-time feedback raises the number of corrective cycles per session, whereas weekly written commentary is diagnostically richer but far less frequent. The same authors note that teacher feedback consumes roughly 12 minutes of instructor time per learner per week, while an application license scales at near-zero marginal cost. The application was a bundled commercial product, so the trial cannot separate immediate correction, session scoring, and progress charts from one another.

## What this means for practice

- **Instructors.** Add a responsive practice companion between lessons, whether an app or a structured recording routine, and reserve lesson time for interpretation, musical goals, and motivation rather than routine error correction.
- **Program leaders.** Treat AI practice feedback as infrastructure around human teaching: budget for the app and keep teacher feedback focused on weekly priorities and the musical work a machine cannot do.
- **Educational technology developers.** Design practice feedback around visible, graded mastery information that builds the learner's confidence, and evaluate feedback on its motivational effect as well as its detection accuracy.
- **Researchers.** Test blended arrangements that combine real-time machine feedback with teacher commentary, and use randomized designs in sensorimotor skill domains where evidence remains thin.

## Limitations

- The trial ran in one city and one university-hosted community program with volunteer adult beginners, not children, advanced players, or other instruments.
- Follow-up lasted five weeks, and the retention test used the same two pieces; transfer to new repertoire is untested.
- Participants and instructors knew the condition, though outcome raters were blind and the outcome was video-rated performance.
- The AI condition was one commercial application on participants' own devices, so bundled features and device or microphone quality cannot be separated.
- The trial was not prospectively registered, and the practice self-efficacy scale was developed for this study and needs independent validation.

## Citation

Hao, S. (2026). [*AI-assisted piano practice feedback and skill acquisition among Chinese beginning learners: a randomized controlled trial*](https://doi.org/10.3389/fpsyg.2026.2028696). *Frontiers in Psychology*, 17, 2028696.
