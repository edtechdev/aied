---
title: "Explanations Can Reduce Overreliance on AI Systems During Decision-Making"
created: "2026-12-11T12:51:54-05:00"
updated: "2026-12-11T12:51:54-05:00"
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
---

> **Synthesis:** Vasconcelos, Jörke, Grunde-McLaughlin, Gerstenberg, Bernstein and Krishna ran five experiments (N = 731) in which crowdworkers picked one of four maze exits with a simulated AI that was accurate 80% of the time. Participants saw the suggestion alone or the suggestion plus an [[explainable-ai|explanation]], while maze difficulty, explanation legibility and monetary reward varied. Explanations reduced overreliance — accepting a wrong suggestion, the error [[automation-bias]] names — only in the hardest mazes and only in their most checkable form, because people weigh the cost of verifying against the cost of accepting.

## Key Findings
1. **Harder mazes raised overreliance under prediction only.** Wrong answers were accepted more often in the 25×25 maze than in the 10×10 one, by an estimated 3.967 points.
2. **In the easy maze an explanation changed nothing.** The estimated prediction-versus-explanation difference was 0.164, not distinguishable from zero, because checking already cost almost nothing.
3. **In the hardest maze the highlight explanation cut overreliance.** The prediction-only group accepted wrong answers more often than the explanation group, by an estimated 1.74 points.
4. **Legibility mattered as much as presence.** Highlighting the path beat writing it out as words, by 1.63 points in the medium maze and 1.632 in the hard one.
5. **Making the error visible removed overreliance entirely.** When the path turned blue after crossing a wall, average overreliance in the hard task was 0%, below every other condition.
6. **Raising the reward also cut it.** Paying \$0.50 instead of \$0.01 per correct maze lowered overreliance by an estimated 0.93 points; the explanation still helped, by 2.47 points.
7. **People gave up money for easier checking.** They valued the medium-maze AI over the easy-maze one by 16.96 credits, and a highlight explanation over a written one by 18.61 credits.

## Study Design & Method

The task is a visual search with a measurable error branch: each maze has one start and four exits, so a blind guess coincides with a wrong prediction 25% of the time, which separates overreliance — the share of wrong predictions a person accepts — from chance. Grid size sets difficulty: 10×10 easy, 25×25 medium, 50×50 hard.

The AI is simulated and fixed at exactly 80% accuracy; human accuracy in pilot work was 83.5%, so blind acceptance loses on accuracy alone.

Explanations came in four forms, drawn from the ground-truth path: the route painted on the maze (highlight), spelled out as words (written), stopped at the wall the AI crossed (incomplete), or continued past it in blue (salient). Correct predictions got accurate paths; incorrect ones crossed a wall.

Each study ran a training phase with feedback, then a test block of questions that included AI errors in randomized positions. Trust cues were neutralized rather than manipulated — no anthropomorphizing, no accuracy figure, no feedback — so movement in overreliance would belong to the cost manipulations.

Participants were US Prolific workers with a 95% approval rating, paid \$4 for 20 minutes. The studies recruited 340, 340 (170 new), 286 (31 new), 114 and 76, reported as N = 731 because later studies reuse earlier participants. Analysis used Bayesian mixed models with random intercepts for participant and maze.

## Why a checkable error, not a trusted voice, is what makes an explanation work

The outcome counts only trials where the AI was wrong, so a low value marks correction of a specific mistake, not general docility. That is what makes the trust account testable. If an explanation worked by lending credibility, any explanation, legible or not, should raise acceptance. Study 2 found otherwise: in all three difficulty conditions the written explanation was indistinguishable from no explanation. An unreadable explanation is not a weak credential; it is inert.

What moves overreliance is the ratio between the price of checking and the price of not checking. The same highlight explanation bought 1.74 points of reduction in the hard condition and 0.164 in the easy one; only the cost of the task changed. Study 2 mirrored it, fixing the maze and varying only how expensive the explanation was to read: highlight beat written by 1.63 points. Two manipulations moving one quantity in opposite directions support one mechanism.

Study 3 pushes salience to its limit. Against the incomplete explanation, prediction-only overrelied by 3.336 points and written by 3.205; the ordinary highlight was indistinguishable from incomplete; the salient explanation, painting the illegal crossing in blue, overrelied less than any other condition, at a mean of 0%. As the cost of noticing the specific error nears zero, acceptance follows, with no floor above zero — what a cost account predicts and a trust account does not.

Study 5 prices it directly: participants gave up 16.96 more credits for the medium-task AI than the easy one and 18.61 more for highlight over written, matching the overreliance ordering.

Cognitive forcing functions fit the same ledger: they raise the price of accepting, suppress overreliance and appropriate acceptance alike, and leave accuracy unmoved — so acceptance rates cannot adjudicate.

## Connection to the broader knowledge base

Automation research usually treats this failure as a disposition, but Study 1 found no interaction with the tendency to enjoy effortful thinking in the hard task, only an exploratory one in the medium task, so the disposition is demoted.

The result presses on [[trust-calibration]]: calibration asks whether reliance tracks reliability, and the remedy is a better model of accuracy, yet accuracy was fixed at 80% and every cue removed while reliance varied widely by condition.

Read against [[cognitive-load-theory]], verifying is work and accepting is not, so effort goes where the return is highest; overreliance becomes [[cognitive-offloading]] under load and disappears when the load is removed. For [[reducing-ai-misuse]] the paper yields three levers — raise the cost of accepting, lower the cost of checking, raise the payoff for being right — of which only the second is specific to explanation design.

That changes what an [[explainable-ai]] evaluation should report: correction rate on error trials and acceptance on correct ones, separately. Clinicians under time pressure had no time for feature-based explanations and asked whether the tool had been validated.

## What this means for practice

- **Designers of decision support.** Design the error into the display, not the confidence score. The condition that eliminated overreliance showed the specific illegal move; surfacing the step that would make an answer wrong beats a fluent rationale.
- **Instructional designers.** Shorten verification instead of lengthening explanation. A written path cost more to check than the maze itself and bought nothing over no explanation.
- **Spend explanation effort on hard cases.** The same explanation did nothing in a 10×10 maze and worked in a 50×50 one; route aids where unaided checking is expensive.
- **Report correction and acceptance separately.** A two-condition test on easy items finds nothing and is then read as evidence that explanations do not work.
- **Teach the failure signature.** Knowing what a wrong output looks like lets a person check one claim instead of redoing the whole task.

## Limitations

- **Low-stakes and gamified.** The maze is a controlled puzzle some participants found enjoyable; enjoyment and stakes both enter the ledger, so transfer to consequential settings is untested, and prospect theory may change the cost of error where stakes are high.
- **Explanations were perfect and procedurally formatted.** The generator always drew an accurate path when right and a wall-crossing path when wrong; real systems do not, and degraded quality is hypothesized to act like degraded legibility but is not tested. Feature-attribution and contrastive explanations may not say whether a prediction is true.
- **Crowdworkers, one session.** US Prolific workers with no domain expertise and no long-term relationship to the tool; expert time pressure can inflate costs until explanations become unusable.
- **The salience result rests on small cells.** Study 3 was exploratory and not pre-registered, with 16 participants in the incomplete condition and 15 in the salient one, with no differences marked credible.
- **Scope and effect size.** One to two points on a percentage scale is modest, and pilot variations in progress bars, question counts, AI naming, feedback and stated accuracy each shifted results. Open-ended settings have no correct exit to check against, and trust was removed rather than studied, so nothing here says how trust and cost interact.

## Citation

Vasconcelos, H., Jörke, M., Grunde-McLaughlin, M., Gerstenberg, T., Bernstein, M. S., & Krishna, R. (2023). [*Explanations Can Reduce Overreliance on AI Systems During Decision-Making*](https://doi.org/10.1145/3579605). *Proceedings of the ACM on Human-Computer Interaction, 7*(CSCW1), 1-38.
