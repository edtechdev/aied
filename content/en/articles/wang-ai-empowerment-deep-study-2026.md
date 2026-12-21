---
title: "Perceived learning empowerment in generative AI–supported study and deep study strategies among university students: the roles of extraneous cognitive load, intrinsic motivation, and achievement goals"
created: "2026-12-18T09:20:15-05:00"
updated: "2026-12-21T01:39:46-05:00"
type: article
authors: ["Wang, C."]
venue: "Frontiers in Psychology"
published: "2026-12-15"
doi: "10.3389/fpsyg.2026.2022868"
source_url: "https://doi.org/10.3389/fpsyg.2026.2022868"
evidence_context: educational
foundations: [cognitive-offloading]
pedagogy: [motivation, self-determination-theory, cognitive-load-theory, self-regulated-learning, achievement-goal-theory]
technology: [generative-ai, llm]
methods: [quantitative-research]
discipline: [learning sciences]
level: [higher ed, undergraduate]
audience: [instructors, researchers]
page_kind: [evaluation]
research_method: [survey]
sources: ["raw/papers/wang-ai-empowerment-deep-study-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-18"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-18"
    agent: hermes-agent
  - model: "openai/gpt-6"
    role: revision
    date: "2026-12-21"
    agent: "Codex"
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Wang (2026) surveyed 568 Chinese [[higher-ed|university]] students who used [[generative-ai|generative AI]] for study, twice, to test whether feeling empowered by these tools is associated with deeper study strategies. Using partial least squares structural equation modeling, the study found that perceived learning empowerment was positively associated with deep study strategies both directly and through a sequence in which lower extraneous [[cognitive-load-theory|cognitive load]] went with stronger intrinsic [[motivation|motivation]]. [[achievement-goal-theory|Mastery-approach goals]] strengthened the link between empowerment and lower load, while [[achievement-goal-theory|performance-approach goals]] weakened it. Because the mediators and the outcome were measured in the same wave, and reversing their order also produced a significant indirect effect, the author presents the chain as a pattern of associations rather than an established sequence. The findings position empowerment as an appraisal whose consequences depend on the processes and goals that accompany it, not as a fixed good.

## Key Findings

1. **Empowerment relates to deeper studying.** Feeling that GenAI helps one understand and organize study was associated with greater use of deep study strategies, both directly and through the mediators.
2. **Lower extraneous load is the strongest link.** Empowerment was strongly negatively associated with extraneous cognitive load, the largest path in the model.
3. **Load and motivation run in sequence.** Lower extraneous load was associated with stronger intrinsic motivation, which in turn was associated with deeper study strategies.
4. **Mastery goals amplify the benefit.** At high mastery-approach orientation the negative association between empowerment and extraneous load was more than twice as strong as at low.
5. **Performance goals weaken it.** At high performance-approach orientation the same negative association was weaker, though the indirect path remained significant at every level.
6. **Order is not established.** Reversing the mediators produced a smaller but significant serial effect, and all three variables came from the second wave of a two-wave survey.
7. **Empowerment cuts both ways.** The author argues the appraisal can accompany both deep study and dependence, depending on the processes around it.

## What the study measured and how

Data came from 568 students at Chinese universities who used GenAI for study, with a follow-up wave about a year later; students who dropped out did not differ from retained students on the first-wave variables. Perceived learning empowerment was modeled as a higher-order construct with four dimensions: meaning, competence, self-determination, and impact. Extraneous load, intrinsic motivation, deep study strategies (the deep strategy items of the R-SPQ-2F), and mastery- and [[achievement-goal-theory|performance-approach goals]] followed, with standard reliability and validity checks passing. The analysis used partial least squares structural equation modeling with bootstrapping, and tested a moderated serial mediation: empowerment to load to motivation to strategies, with the first link conditional on [[achievement-goal-theory|achievement goals]]. Common method bias checks were reported, including Harman's single-factor test at 37.5% and VIF ranges below common thresholds. The design is correlational and [[self-report-measures|self-reported]], with no behavioral or achievement outcome.

## What the path model showed

The model explained 56.3% of variance in extraneous load, 55.7% in intrinsic motivation, and 60.0% in deep study strategies. Empowerment was positively associated with deep study strategies and strongly negatively associated with extraneous load; load was negatively associated with intrinsic motivation, and motivation positively with deep strategies. The serial indirect effect was significant, and the direct effect remained, indicating complementary partial mediation. Moderation ran in opposite directions: the slide from high to low [[achievement-goal-theory|mastery-approach goals]] roughly halved the empowerment–load association, while high performance-approach orientation weakened it. The conditional serial effect tripled from low to high [[achievement-goal-theory|mastery-approach goals]] and fell by about two fifths from low to high [[achievement-goal-theory|performance-approach goals]], yet stayed significant at all levels. A reversed-mediator model was also significant at about half the size, which the author reports honestly to cancel any claim of temporal order.

## Why this matters for how we read "empowerment"

Recent work on Chinese students has linked perceived empowerment to greater [[trust-calibration|trust]] and dependence on GenAI, which could imply that feeling capable invites delegating thinking. This study offers a counterweight: the same self-appraisal was associated with deeper strategies, but only alongside lower extraneous load and intrinsic motivation, and most strongly for students oriented to mastery. The author's interpretation is that empowerment is best treated as an appraisal whose correlates depend on accompanying processes, not as an outcome that is desirable in itself. The load-first route is consistent with [[cognitive-offloading|cognitive offloading]] accounts only if load reflects demands that do not aid schema construction; support that removes busywork frees capacity, while support that replaces the student's [[self-regulated-learning|regulation]] lowers [[agency|agency]]. Since use patterns were not measured, the study cannot tell which of the two a given student experienced.

## What this means for practice

- **Instructors.** Reduce extraneous demands directly: clear task instructions, organized materials, and guidance on where to find reliable explanations.
- **Instructors.** Cultivate mastery goal structures with [[formative-assessment|formative feedback]], revision opportunities, and tasks that reward explanation over comparison.
- **Course designers.** Add process documentation or oral explanation of submitted work so that performance-oriented students use GenAI within their own processing rather than to settle a task in advance.
- **Administrators.** Teach GenAI literacy around clarifying concepts and structuring ideas, not producing finished answers, since empowerment is malleable through training.
- **Researchers.** Use three-wave or cross-lagged designs with behavioral measures to test whether load precedes motivation or the reverse.

## Limitations

- The two mediators and the outcome were measured in the same wave, and the reversed ordering also produced a significant serial effect.
- Deep study strategies were not measured at Time 1, so the reverse direction (deep strategists feeling more empowered) cannot be excluded.
- All constructs are self-reported, which may inflate associations among appraisals of empowerment, clarity, and motivation.
- The sample was conveniently recruited in China, and about 30% of first-wave respondents were not retained.
- The outcome measured only the strategy items of the R-SPQ-2F, not the full deep approach or an achievement measure.
- The explanation for the goal moderation assumes differences in GenAI use that were not measured.

## Citation

Wang, C. (2026). [*Perceived learning empowerment in generative AI–supported study and deep study strategies among university students: the roles of extraneous cognitive load, intrinsic motivation, and achievement goals*](https://doi.org/10.3389/fpsyg.2026.2022868). *Frontiers in Psychology, 17*, 2022868.
