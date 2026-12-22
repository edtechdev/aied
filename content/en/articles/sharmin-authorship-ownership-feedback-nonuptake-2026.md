---
title: "“My Idea, AI’s Wording”: Authorship, Ownership, and Feedback Non-Uptake in LLM-Scaffolded Problem Posing"
created: "2026-12-22T09:06:04-05:00"
updated: "2026-12-22T09:12:30-05:00"
type: article
authors: ["Sharmin, S.", "Abrar, M. F.", "Al-Ratrout, M.", "Raikwar, A.", "Hohensee, C.", "Barmaki, R. L."]
published: "2026-12-20"
venue: "arXiv preprint"
source_url: "https://arxiv.org/abs/2612.33753"
doi: "10.48550/arXiv.2612.33753"
sources: ['raw/papers/sharmin-authorship-ownership-feedback-nonuptake-2026.md']
source_depth: full text
confidence: medium
evidence_context: educational
page_kind: [evaluation]
research_method: [experiment]
discipline: [learning sciences, math education]
level: [graduate]
audience: [instructors, instructional designers, researchers, educational technology developers]
foundations: [agency, cognitive-offloading]
pedagogy: [scaffolding, socratic-method, student-ai-interaction]
technology: [llm, generative-ai, conversational-ai]
assessment: [feedback, feedback-uptake]
methods: [mixed-methods-research, qualitative-research, quantitative-research]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-22"
    agent: hermes-agent
---

> **Synthesis:** Sharmin et al. (2026) compared two forms of [[scaffolding|LLM scaffolding]] for mathematical problem posing: Direct [[feedback|feedback]] that supplied two complete alternative revisions, and [[socratic-method|Socratic]] feedback that asked two guiding questions. Twenty graduate computing students wrote three problems under each condition in a within-subjects study. Both conditions triggered revisions at the same rate, but Direct feedback produced larger quality gains and faster revisions, with most new content coming from the model; under Socratic feedback most revised content was the participant's own. Post-session [[agency|ownership and agency]] ratings did not differ, and interviews suggested participants located ownership in the problem idea rather than its wording. A problem left unchanged also turned out to have at least six different reported reasons, so a zero-change log entry is not one behavior.

## Key Findings

1. **Both scaffolds produced revisions at the same rate.** Students revised 59% of trials, and neither the probability nor the degree of revision differed between Direct and Socratic feedback.
2. **Direct feedback improved problem quality more.** Quality scores rose more under Direct scaffolding, and most Direct revisions adopted the alternative wording the model supplied.
3. **Socratic feedback left the writing to the student.** Most revised content under Socratic scaffolding was participant-generated, against about a quarter of revised trials under Direct.
4. **Ownership ratings did not track who wrote the wording.** Participants rated ownership and agency nearly identically under the two conditions, and Direct was rated clearer and easier to act on.
5. **Participants placed ownership in the idea, not the wording.** In interviews most said the revised problem still felt like theirs even when the model supplied its wording, distinguishing the underlying problem idea from its expression.
6. **Not revising is not one behavior.** Across 49 unchanged trials, interviews identified six different reasons, including confusion, satisfaction, disagreement, protecting the idea, reassurance, and deferring the change.
7. **Revision activity declined across repeated questions.** Each further question cut the odds of any revision by about a third, and median revision time fell sharply from the first question to the last.

## How the two scaffolds were built

Twenty graduate computing students (15 men, 5 women) at one university completed both conditions in counterbalanced order, working on two mathematical scenarios: handshakes between nine friends (combinations) and making change from a register with half-dollars, dimes, and pennies (coin-change reasoning). In each of three trials per session they wrote a word problem, submitted it, and received one [[feedback|feedback]] message from GPT-4o. Quality criteria covered accuracy, clarity, challenge, and originality, and the model first judged the problem against accuracy, clarity, and a Bloom's-taxonomy band.

The manipulation was the content of the feedback. [[scaffolding|Direct scaffolding]] returned two alternative versions of the problem, aimed roughly one band higher; Socratic scaffolding returned two one-sentence questions intended to prompt reflection without supplying a revised problem. After each session participants rated the scaffold, ownership, agency, and workload, and after both sessions they completed a 12–15 minute semi-structured interview. The authors also logged the source of every revised passage: participant-generated, scaffold-prompted, or scaffold-provided.

## What improved, and whose content it was

Students revised in 71 of 120 trials (59%), and the conditions did not differ in whether or how much they revised. Problem quality climbed from 2.13 to 3.82 under Direct scaffolding (gain 1.68) and from 2.00 to 2.67 under Socratic scaffolding (gain 0.67); the gap between gains was 1.02 (dz = 0.58, p = .018). Quality was judged on a rubric whose dimensions the Direct feedback targeted, so a larger score gain is not by itself evidence of more learning.

The source of the revised text differed sharply. Of revised trials, 74% under Direct primarily adopted scaffold-provided content, while 75% under Socratic contained participant-generated content (31% self-generated, 44% scaffold-prompted); the odds of a participant-generated revision were 11.1 times higher under Socratic scaffolding (95% CI [3.3, 37.9]). Revisions also took twice as long under Socratic scaffolding (time ratio = 2.03, p = .0035). Across a session, revision activity decayed: each further question cut the odds of any revision (OR = 0.66, p = .02), and median time fell from 27 to 5 seconds for Socratic and from 11 to 3 seconds for Direct.

## Ownership, pressure, and the many meanings of no change

Post-session ratings of ownership (5.42 Direct vs 5.50 Socratic) and [[agency|agency]] (5.60 vs 5.68) showed no significant difference, while Direct scored higher for clarity, ease, and excitement. The interview accounts explain why: seventeen of twenty participants said the final problems still felt like their own, and ten drew a distinction between owning the problem idea and owning its wording — "The question was mine, the wording was AI" (P15). Six participants said some revised problems felt more like the AI's, usually when the model changed the underlying idea rather than rephrased it. Six also reported feeling pressure to follow feedback, and three ignored feedback deliberately to keep control of their own idea.

The 49 unchanged trials carried six different reasons: confusion at the Socratic questions, satisfaction with the existing problem, disagreement with the revision, protecting the original idea, using feedback as reassurance, or saving a suggestion for later. The authors argue that revision tools should show who contributed which part of a revision and offer lightweight ways to say why a suggestion was not taken up, because a log that records only "no change" cannot tell these cases apart. [[feedback-uptake|Feedback uptake]] measured from logs alone therefore hides why a suggestion was left unused.

## What this means for practice

- **Instructors.** If the goal is the student's own problem-posing, ask for a revision in the student's words rather than accepting a model-supplied rewrite, because a better final problem can hide who generated the new content.
- **Instructional designers.** Display which parts of a revision came from the model, and let students mark a suggestion as unclear, unnecessary, or saved for later instead of leaving an unchanged problem as the only signal.
- **Researchers.** Pair artifact scores with revision-source coding and with a measure of ownership at the level of each revision; this study measured ownership only once per condition.
- **Educational technology developers.** Treat a single-turn Socratic question as a prompt rather than contingent scaffolding: the questions did not adapt to the student's reply, and several students found them difficult to interpret.

## Limitations

- The sample was 20 graduate computing students at one university, most with substantial LLM experience (median 7 of 7 generally), so the findings may not generalize to less experienced or other disciplinary learners.
- Sensitivity was about 80% only for within-participant effects around |dz| = .66 or larger, so the non-significant ownership, agency, and workload results are not evidence of equivalence.
- Each participant met each scenario under only one condition, so condition effects may partly reflect scenario-specific responses to the scaffolds.
- There was no unassisted condition and no delayed measure, so the quality gain shows immediate artifact improvement, not learning, retention, or transfer.
- Both conditions used GPT-4o, and the Direct feedback targeted the same dimensions as the quality rubric.

## Citation

Sharmin, S., Abrar, M. F., Al-Ratrout, M., Raikwar, A., Hohensee, C., & Barmaki, R. L. (2026). [*“My Idea, AI’s Wording”: Authorship, Ownership, and Feedback Non-Uptake in LLM-Scaffolded Problem Posing*](https://arxiv.org/abs/2612.33753). arXiv preprint arXiv:2612.33753.
