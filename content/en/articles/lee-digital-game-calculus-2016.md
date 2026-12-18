---
title: "Digital Game based Learning for Undergraduate Calculus Education: Immersion, Calculation, and Conceptual Understanding"
authors: ["Yu-Hao Lee", "Norah Dunbar", "Keri Kornelson", "Scott Wilson", "Ryan Ralston", "Milos Savic", "Sepideh Stewart", "Emily Lennox", "William Thompson", "Javier Elizondo"]
venue: "International Journal of Gaming and Computer-Mediated Simulations, 8(1)"
published: "2016"
doi: "10.4018/IJGCMS.2016010102"
source_url: "https://doi.org/10.4018/IJGCMS.2016010102"
created: "2026-12-18T06:05:00-05:00"
updated: "2026-12-18T06:05:00-05:00"
type: article
sources: ['raw/papers/lee-digital-game-calculus-2016.md']
source_depth: full text
confidence: medium
evidence_context: educational
page_kind: [evaluation]
research_method: [experiment]
level: [undergraduate, higher ed]
audience: [instructors, instructional designers, researchers]
discipline: [math education]
pedagogy: [game-based-learning, problem-solving]
technology: [simulation, visualization]
assessment: [feedback, learning-gains]
foundations: [learning-design]
methods: [quantitative-research]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-18"
    agent: hermes-agent
verified: [citation, numbers]
---

> **Synthesis:** Lee et al. (2016) tested whether a purpose-built digital game can teach undergraduate calculus concepts more effectively than a practice quiz or no treatment. In a one-hour laboratory experiment, 125 students from Calculus II courses were assigned at random to play Mission Prime, complete a practice quiz, or receive no instruction, testing rehearsal of previously learned material. The game group reported greater task immersion and scored higher on an open-ended test of conceptual understanding than either comparison group. Calculation skills did not differ, and the game did not raise students' sense of control. Because the game was built to emphasize modeling and function-setting over computation, the authors read these results as evidence that [[game-based-learning|game-based learning]] can support conceptual understanding in [[math-education|mathematics education]] without promising calculation gains. Server logs also showed that time spent manipulating [[visualization|visual representations]] helped only up to a point, and that more error [[feedback|feedback]] followed poorer performance rather than causing better understanding.

## Key Findings

1. **The game produced more immersion than practice or no treatment.** Students who played Mission Prime reported being more absorbed in the task than students who took the quiz or did nothing.
2. **Conceptual understanding improved.** On open-ended questions about optimization and the derivative, game players explained the ideas better than either comparison group.
3. **Calculation skills did not improve.** An hour of gameplay left students no better at computing answers than a practice quiz or no treatment.
4. **Practice quizzes alone did not help.** Students who worked through practice problems performed no better than the untreated control group on either outcome.
5. **Sense of control did not rise.** Despite the self-paced design, game players felt no more in control of their learning than students in the other conditions.
6. **Visual manipulation helped only in moderation.** Students who spent a short time rotating and adjusting representations scored higher, while longer time was associated with lower understanding.

## The experiment and the Mission Prime game

Participants were undergraduates recruited from Calculus II sections at a large Midwestern university; 125 completed all measures. Each worked alone in a laboratory for up to one hour: one group played Mission Prime, one solved a written practice quiz, and the control group received no treatment before testing. Mission Prime asks players to help site a space colony, with [[problem-solving|problem-solving]] scenarios such as maximizing the area of a pen built from a fixed length of fencing. Players choose formulas to assemble a function, test the result, and rotate objects or switch between two- and three-dimensional views. The team played down formula recall and calculation so players could focus on identifying, modeling, and setting up problems. Conceptual understanding came from two open-ended questions; calculation skill from two problems with four numeric answers. Immersion and control were self-reported.

## What the comparison showed

Random assignment left the conditions similar in sex, age, and prior calculus coursework. Immersion was the clearest experience difference: game players were more absorbed in the task than either comparison group, F(2, 122) = 4.77, p = .010. Sense of control showed no such pattern, F(2, 122) = 1.22, p = .300. On calculation, an analysis controlling for how many calculus courses students had taken found no difference, F(2, 113) = .20, p = .818. The one [[learning-gains|learning gain]] that separated the groups was conceptual: F(2, 113) = 5.22, p = .007, with the game group averaging 2.10 on the rubric against 1.57 for the practice quiz and 1.32 for the control. The quiz group again did not separate from the control.

## What the game logs add

Server logs let the team ask which affordances mattered. After dropping players who idled, 44 entered this analysis, which used only the first scenario because many did not finish. Players received performance and formative [[feedback|feedback]] after each submission and could [[visualization|manipulate a visual representation]] of each problem. Controlling for total time in the scenario, visual manipulation did not predict conceptual understanding, β = -.09, p = .607. The distribution mattered more than the linear term: understanding rose with manipulation time up to about 12.94 seconds and fell after that, while students who never manipulated at all varied most. Feedback messages predicted understanding negatively, β = -.40, p = .023, a result that disappeared once eight outlier players with more than 50 messages were removed. Because feedback appeared only after a wrong answer, the count recorded errors and attempts rather than the value of the guidance.

## Why concepts moved and computations did not

Mission Prime was built to reward modeling, not computation, and the authors treat the null calculation result as partly a design choice: adding arithmetic would interrupt the flow that kept players immersed. They also note that a practice quiz without guidance lets students see nothing about their errors, which may explain its null result. The broader reading is that an hour of [[game-based-learning|game-based learning]] can strengthen the conceptual frame around an optimization problem while leaving procedural fluency unchanged, which places such a game as support for rehearsal, not a replacement for worked practice. The authors are careful about that boundary: participants had already covered the material in a prior semester and were rehearsing it, so the study tested enhancement, not first exposure to calculus.

## What this means for practice

- **Instructors.** Use a calculus game for the conceptual work of setting up optimization problems, and keep worked practice for the calculation skill the game does not build.
- **Instructional designers.** Treat visual manipulation as a cue to prompt briefly, not a sandbox to explore at length; the benefit flattened and reversed after a short window.
- **Assessment designers.** Measure concepts and computation separately, since a game that lifts one can leave the other unchanged, and a bare practice quiz may move neither.
- **Researchers.** Log player actions instead of asking students what they did; the negative association with feedback counts would be invisible in self-report.

## Limitations

- Participants played once, for one hour, alone in a laboratory with no instructor or peers, so classroom conditions and repeated play remain untested.
- Students had already learned the material in the previous semester, so the study shows rehearsal and enhancement rather than first learning.
- The game was designed by the research team to emphasize concepts, so the null calculation finding does not generalize to computation-focused games.
- The behavioral analyses used one scenario and 44 players; the feedback result was sensitive to a few extreme cases.
- Immersion and control were self-reported, and the study came from one university, limiting comparison with other institutions and instructors.

## Citation

Lee, Y.-H., Dunbar, N., Kornelson, K., Wilson, S., Ralston, R., Savic, M., Stewart, S., Lennox, E., Thompson, W., & Elizondo, J. (2016). [*Digital game based learning for undergraduate calculus education: Immersion, calculation, and conceptual understanding*](https://doi.org/10.4018/IJGCMS.2016010102). *International Journal of Gaming and Computer-Mediated Simulations, 8*(1), 13–27.
