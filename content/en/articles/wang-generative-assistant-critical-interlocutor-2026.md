---
title: "From generative assistant to critical interlocutor: how the role of generative AI shapes critical thinking disposition in higher arts education – a randomized controlled trial"
created: "2026-12-29T04:33:00-05:00"
updated: "2026-12-29T04:33:00-05:00"
published: "2026-12-28"
type: article
authors: ["Wang, X.", "Liu, H.", "Zhen, W."]
venue: "Frontiers in Psychology"
doi: "10.3389/fpsyg.2026.1926078"
source_url: "https://doi.org/10.3389/fpsyg.2026.1926078"
evidence_context: educational
page_kind: [evaluation]
research_method: [experiment]
methods: [rct, mixed-methods-research]
discipline: [arts education, design education]
level: [higher ed, undergraduate]
audience: [instructors, instructional designers, educational technology developers, researchers]
foundations: [critical-thinking, cognitive-offloading]
pedagogy: [socratic-method, reflection]
technology: [generative-ai, llm]
assessment: [self-report-measures, assessment]
sources: ["raw/papers/wang-generative-assistant-critical-interlocutor-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-29"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Wang, Liu, and Zhen (2026) tested whether the role a [[generative-ai|generative AI]] is configured to play matters more than access to it, in a [[rct|randomized trial]] with 71 undergraduate arts and design students in Beijing. Both groups used the same models for a two-week illustration workshop; the only difference was the system prompt. One group got a helpful generative assistant that fulfilled requests; the other got a critical interlocutor that asked for justifications, challenged assumptions, and offered alternatives. After controlling for baseline, the critical-interlocutor group scored higher on a self-report measure of [[critical-thinking|critical thinking disposition]] (about 3.5 points on a 75-point scale), with gains concentrated in open-mindedness and confidence in reasoning rather than analyticity or systematicity. Students described being made to defend choices and reconsider premises. The outcome is reported disposition, not demonstrated ability, and the authors note that the interrogating partner, effort, and time on task remain confounded.

## Key Findings

1. **Configuring the AI as a critical interlocutor changed dispositions more than access did.** With the same models and workshop, the critical-interlocutor group improved after baseline adjustment while the assistant group did not.
2. **The total disposition gain was moderate.** The critical-interlocutor group rose 3.97 points on the 75-point scale against 0.74 in the control; after baseline adjustment the difference was 3.53 points after baseline adjustment.
3. **Gains concentrated in open-mindedness and confidence.** Those two dimensions differed after Holm correction; cognitive maturity was marginal, and analyticity and systematicity showed no between-arm difference.
4. **Both arms improved on some dimensions.** The experimental arm improved on all five dimensions, while the control arm improved on analyticity only, showing that within-group change and between-group difference are not the same finding.
5. **Students described justification, reframing, and dialogic structuring.** Interviews with the critical-interlocutor students described defending choices, reconsidering premises, and organizing ideas through multi-turn dialogue.
6. **A manipulation audit confirmed the roles ran as designed, in two dyads.** One stage-one log per arm showed the assistant asked no probing questions while the interlocutor asked six, requested criteria three times, and offered four alternatives.
7. **The outcome is self-reported disposition.** The measure captures how students report their inclination to think critically, not observed ability, and a two-week post-test says nothing about durability.

## What the experiment compared

The trial enrolled 71 [[undergraduate-education|undergraduates]] from two art and design programs at a public [[higher-ed|university]] in Beijing and randomized them to a critical-interlocutor arm (36) or a generative-assistant arm (35). Both groups completed the same two-week workshop, "Memory and Place," in four roughly 90-minute sessions across four stages: concept exploration, idea development, iterative refinement, and critique. Both used GPT-4o (temperature 0.7) and DALL-E 3 through the same interaction page; prompts were deployed server-side so students could not see or edit them, instructors read scripted openings and reminders, and the platform logged every exchange. Only the system prompt and facilitation differed. The assistant prompt said to carry out requests directly and be efficient; the [[socratic-method|Socratic]] interlocutor prompt said not to do the work, to ask probing questions, challenge assumptions, request justifications, and offer at least one alternative, and to give execution help only after the student had stated a rationale.

## What changed on the disposition scale

The outcome was a Chinese-language arts-and-design adaptation of the Critical Thinking Disposition Inventory, 15 items across five dimensions — open-mindedness, analyticity, systematicity, confidence in reasoning, and cognitive maturity — scored from 15 to 75, with alpha of .83 at pre-test and .85 at post-test. The critical-interlocutor group rose from 53.28 to 57.25, a gain of 3.97 points, while the control group moved from 51.54 to 52.29, a gain of 0.74 that was not significant. In an analysis of covariance controlling for the pre-test, the group difference was 3.53 points, 95% CI [1.58, 5.49], with a partial η² of .161; the unadjusted post-test comparison gave t(69) = 3.03 and d = 0.72. Dimension-level models with Holm correction favored the critical-interlocutor arm on open-mindedness (1.14 points, p = .004) and confidence in reasoning (0.90 points, p = .035), left cognitive maturity marginal (p = .073), and found no difference on analyticity or systematicity. Within groups, the experimental arm improved on all five dimensions while the control arm improved on analyticity only; the authors note that unadjusted group-by-time interactions were less precise than the baseline-adjusted models.

## What students said and what the logs show

The [[qualitative-research|qualitative]] strand interviewed all 36 experimental students and 12 control students and identified three processes through which students described the interlocutor shaping their work: justification-driven deliberation, where being asked "why this rather than that" turned intuitive moves into examined decisions; assumption disruption and reframing, where alternatives prompted reconsideration of premises; and dialogic reflective structuring, where multi-turn exchanges helped organize fragmented ideas. The authors treat these as candidate mechanisms, not mediation: the interviews were retrospective, conducted once, and coded by researchers aware of condition. A separate manipulation audit coded the first stage-one log of one dyad per arm: the assistant dyad asked no probing questions and made an execution directive every turn, while the interlocutor dyad asked six questions, requested decision criteria three times, and offered four alternative interpretations. That audit covers two dyads in stage one only, coded by the first author, so consistency across stages is not established.

## Why the finding is about configuration, not AI access

Because both arms had identical AI access, the difference cannot be attributed to the novelty of using AI; it points to the interactional configuration instead. The authors connect the pattern to the debate between AI as a cognitive amplifier and AI as a source of [[cognitive-offloading|cognitive offloading]]: a frictionless assistant sits closer to dependent offloading, while a questioning partner reintroduces the justification and reconsideration associated with preserved reasoning. They also note that configuration is a controllable design variable, largely a matter of system prompts, task framing, and facilitation. Two qualifications stay open: the experimental arm met a novel social form of interaction, produced more verbal reasoning, and may have invested more effort in the same session time, and the outcome measures reported disposition rather than a blinded performance [[assessment|assessment]] of the final illustrations, which were archived but not scored.

## What this means for practice

- **Instructors.** Configure the course AI to ask for justifications and alternatives before giving execution help, and build the justification step into the assignment rather than leaving it optional.
- **Instructional designers.** Write prompt templates and critique routines that make the AI an interrogator, and require students to compare at least one alternative interpretation before they finalize a piece.
- **Educational technology developers.** Make role configuration a first-class setting rather than a buried system prompt, and log exchanges so an instructor can audit which role actually ran.
- **Researchers.** Add a blinded performance measure and time-on-task logging; this trial measured self-reported disposition over two weeks and could not separate [[desirable-difficulties|productive friction]] from extra effort.

## Limitations

- The outcome is self-reported disposition, not demonstrated critical thinking ability; no behavioral or performance measure was reported, and the process records and final illustrations were archived but not scored.
- A two-week workshop with an immediate post-test, 71 undergraduates in one discipline at one institution working on one open-ended illustration task; durability and transfer remain unknown.
- The comparison isolates access, not the interrogative mode: the experimental arm met a novel social form, produced more verbal reasoning, and may have invested more effort, and time-on-task and cognitive effort were not measured.
- Dimension-level analyses tested five dimensions in a sample sized for the total score; only effects above roughly d = 0.6 were detectable, so the null dimension results reflect the limits of power rather than evidence of equivalence.
- The manipulation audit covered one stage-one dyad per arm coded by the first author; the interviews covered all experimental students but only 12 control students, were retrospective, and were coded by researchers aware of condition.

## Citation

Wang, X., Liu, H., & Zhen, W. (2026). [*From generative assistant to critical interlocutor: how the role of generative AI shapes critical thinking disposition in higher arts education – a randomized controlled trial*](https://doi.org/10.3389/fpsyg.2026.1926078). *Frontiers in Psychology, 17*, 1926078. https://doi.org/10.3389/fpsyg.2026.1926078
