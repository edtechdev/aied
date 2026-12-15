---
title: "Explanations Can Reduce Overreliance on AI Systems During Decision-Making"
created: "2026-12-11T12:51:54-05:00"
updated: "2026-12-15T02:10:00-05:00"
type: article
doi: "10.1145/3579605"
published: "2023"
sources: ['raw/papers/explanations-reduce-overreliance-decision-2023.md']
confidence: high
contributors: [editor]
foundations: [cognitive-offloading, human-ai-collaboration]
ethics: [explainable-ai, automation-bias]
technology: [human-in-the-loop-ai]
methods: [quantitative-research]
research_method: [experiment]
audience: [researchers, educational technology developers]
page_kind: [evaluation]
discipline: []
evidence_context: non_educational
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-11"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-14"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
---

> **Synthesis:** Vasconcelos et al. (2023) tested whether an [[explainable-ai|explanation]] helps people catch an AI's mistakes or merely lends the tool credibility. Across five experiments, volunteers chose the exit of a maze with a simulated AI that was right four times in five, seeing either its answer alone or its answer plus an explanation. Explanations reduced overreliance — accepting a wrong answer, the error [[automation-bias]] names — only when the maze was hard and the explanation was quick to check, such as a highlighted path rather than the same path written out. In an easy maze the explanation changed nothing, because checking cost almost nothing to begin with. When the AI's wrong step was made to stand out, acceptance of errors fell to almost nothing, and paying more for a correct answer lowered it too. The findings come from a low-stakes puzzle played by crowdworkers; the study cannot say how they carry to classrooms, where stakes and time pressure differ.

## Key Findings

1. **Harder tasks raise acceptance of wrong AI answers.** With the same flawed AI, overreliance grew as the maze grew larger, because checking the suggestion cost more effort.
2. **An explanation helps only where checking is expensive.** In easy mazes an explanation changed nothing: the answer was nearly as cheap to verify as to accept.
3. **How an explanation is presented matters as much as having one.** A path highlighted on the maze cut error acceptance more than the same path written out in words.
4. **Making the mistake visible works best.** Showing the exact illegal move removed nearly all acceptance of wrong answers, beating an ordinary explanation.
5. **Higher stakes reduce careless acceptance.** Paying more for a correct answer lowered overreliance, consistent with people weighing the reward for being right against the cost of checking.
6. **The mechanism is the cost of checking, not [[trust|trust]].** The AI's accuracy was fixed and no trust cues were shown, so what shifted behavior was verification effort.
7. **The lesson for tool design is to point at the error.** Explanations should surface the step that makes an answer wrong rather than narrate a plausible rationale.

## What was tested

Each maze had four exits, so a guess had a fixed chance of matching a wrong suggestion, which separates accepting errors from ordinary reliance. The simulated AI was correct four times in five, maze size set difficulty, and participants were US crowdworkers in a short paid session.

Explanations drew on the true path: a route painted on the grid, the same route written out as words, a route that stopped where the AI hit a wall, or one that continued past the wall in blue so the illegal step stood out. Trust cues — an accuracy figure, a named assistant, anthropomorphic framing — were removed, so only the cost of checking or the reward for being right varied.

## What they found

In the easy maze, the explanation was inert: both groups accepted wrong answers at about the same rate, since checking took almost no effort. In the hard maze the same explanation cut overreliance, though only by a point or two on a percentage scale.

Presentation did the work. In the medium and hard mazes, the highlighted path beat the written path by a similar margin, and in the hardest maze the written version was no better than no explanation at all. Study 3 pushed this further: against the incomplete explanation, the ordinary highlight added little, but the blue path that made the wall-crossing visible brought acceptance of wrong answers to roughly zero, below every other condition.

Reward moved behavior in the same direction. Raising the bonus for a correct maze answer — from a nominal amount to a much larger one — lowered overreliance, and the explanation still helped on top of that. A final study priced the conditions directly: participants gave up more credits for an AI whose explanation was easier to check and for the harder maze. That ordering matched the error-acceptance results, which is what a cost–benefit account predicts and a trust account does not.

## Why the cost of checking explains it

The paper reframes overreliance as a strategic choice rather than a cognitive flaw: a person weighs the effort of verifying a suggestion against the effort of just taking it. Fix the AI's accuracy and remove all trust cues, and reliance still swings with the price of checking. That is why an unreadable explanation is inert rather than a weak signal.

For classrooms this is a design rule for any tool that recommends, scores or drafts. It connects to [[cognitive-offloading]]: verifying is work, accepting is not. A teacher marking with an AI-suggested grade, or a student checking an AI-drafted paragraph, will read the suggestion more closely when the tool shows which line or claim drove it and when being right clearly matters. [[trust-calibration]] alone will not fix this, because calibration assumes people are trying to estimate the tool's accuracy rather than minimize effort.

## What this means for practice

- **Instructional designers.** Show the step behind the recommendation. A visible pointer to the line, claim or calculation that would make an answer wrong does more than a paragraph of rationale, especially on hard items.
- **Instructors.** Put explanations on the hard tasks, not every task. When students grade or check an AI draft, ask them to name the one claim they verified and how; that makes checking concrete rather than optional.
- **District leaders.** Weigh the time to check, not only the time saved. A tool that saves minutes on easy work and costs minutes of verification on hard work may not pay off in a busy classroom.
- **Policymakers.** Treat "explainable" as a design claim to test. Evidence that explanations help should show corrected errors by users, not just the presence of a rationale.
- **Researchers.** Report correction on error cases and acceptance on correct cases separately. A test that mixes them can miss a real effect or invent one.

## Limitations

- The task was a low-stakes, somewhat enjoyable puzzle, played in a single session. Stakes, time pressure and long-term use can change the balance the paper describes.
- The explanations were perfect and procedural: the path always showed the true route when the AI was right and the wall crossing when it was wrong. Real systems produce partial, imperfect explanations.
- Participants were US crowdworkers with no domain expertise and no relationship to the tool, so the findings say little about expert practitioners or repeated classroom use.
- The strongest result, the blue path that made an error obvious, came from a small exploratory study that was not pre-registered.

## Citation

Vasconcelos, H., Jörke, M., Grunde-McLaughlin, M., Gerstenberg, T., Bernstein, M. S., & Krishna, R. (2023). [*Explanations Can Reduce Overreliance on AI Systems During Decision-Making*](https://doi.org/10.1145/3579605). *Proceedings of the ACM on Human-Computer Interaction, 7*(CSCW1), 1-38.
