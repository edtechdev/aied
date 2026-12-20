---
title: "Effects of AI-supported reflection on metacognitive bias and learning performance across cognitive levels in a narrative educational game"
created: "2026-12-20T04:38:46-05:00"
updated: "2026-12-20T12:25:00-05:00"
published: "2026-12-17"
type: article
authors: ["Zhao, Y.", "Cao, Y.", "Gong, S.", "Tan, L.", "Huang, Z."]
venue: "International Journal of Educational Technology in Higher Education"
doi: "10.1186/s41239-026-00649-y"
source_url: "https://doi.org/10.1186/s41239-026-00649-y"
evidence_context: educational
page_kind: [evaluation]
research_method: [experiment]
methods: [quantitative-research]
discipline: [learning sciences]
level: [higher ed]
audience: [instructors, instructional designers, researchers]
pedagogy: [game-based-learning, reflection, metacognition, cognitive-load-theory]
sources: ["raw/papers/zhao-ai-reflection-metacognitive-bias-game-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [adaptive-learning, cognitive-load-theory, feedback, game-based-learning, higher-ed, icap-framework, learners, llm, metacognition, motivation, reflection, regulation, self-assessment, self-regulated-learning, transfer-of-learning]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Zhao et al. (2026) ask whether the fluency of a [[game-based-learning|narrative educational game]] misleads [[learners|learners]] about what they have learned, and whether [[reflection]] support, fixed or AI-driven, corrects that misjudgment. In a between-subjects experiment, 169 Chinese [[higher-ed|college students]] played a 30-minute emotion-[[regulation|regulation]] game and were randomly assigned to interactive reflection, static reflection or no reflection. Before each posttest section they rated their confidence; [[metacognition|metacognitive bias]] was the gap between that rating and actual score at the memory, understanding and transfer levels. All three groups overestimated memory; only the static group overestimated understanding; no group misjudged transfer. Interactive reflection, delivered through a [[llm|large language model]] that asked follow-up questions about written answers, reduced memory overestimation and raised memory scores relative to both other conditions, but its advantage at understanding was limited to the comparison with static reflection and it showed none at transfer. Flow, [[motivation|motivation]] and [[cognitive-load-theory|cognitive load]] did not differ. The authors caution that [[feedback|feedback]], [[adaptive-learning|adaptivity]] and time were bundled, so the active ingredient remains unidentified.

## Key Findings

1. **Game fluency inflated judgments of memory.** All three conditions overestimated how much they could recall, consistent with learners treating smooth progress as evidence of learning.
2. **Bias depended on the cognitive level being judged.** Overestimation concentrated at memory, appeared at understanding only under static prompts, and was absent at transfer.
3. **Static prompts made calibration worse at understanding.** The static group overestimated understanding more than either the AI-supported or the no-reflection group.
4. **Interactive, AI-supported reflection reduced memory overestimation.** It narrowed the gap relative to both other conditions but did not eliminate it.
5. **Interactive reflection improved memory performance over both comparisons.** At understanding it beat static reflection only and did not outperform no reflection.
6. **Nothing moved transfer.** No condition differed in transfer scores or transfer bias.
7. **The learning experience held steady.** Flow, intrinsic motivation and all three cognitive-load dimensions showed no condition differences.

## The game, the conditions and the bias measure

Participants were 169 students at a central China university (97 women, 72 men; mean age 18.45 years), none with prior coursework in emotion regulation. They played a narrative game built in RPG Maker MV as a trainee emotion regulator, across three levels on the components of emotion, the ABC model and Gross's process model; the game lasted about 30 minutes. At the end of each level the interactive group (55) answered three reflection prompts inside a dialogue with a large language model (DeepSeek V3.2) that gave response-contingent follow-up questions and feedback; the static group (56) answered the same three prompts in writing with no follow-up; the no-reflection group (58) proceeded straight on. Prompts asked learners to review key events, explain the knowledge, and consider other situations where it could apply. The design draws on [[self-regulated-learning|self-regulated learning]] and [[icap-framework|ICAP]]: fixed prompts invite active or constructive engagement, response-contingent dialogue adds interactive engagement.

Metacognitive bias was a calibration score: confidence in the upcoming section, rated from 0 to 100, minus the percentage score actually obtained. Positive values mean overestimation. Memory was tested by fill-in-the-blank items scored out of 11, understanding by four multiple-choice items out of 4, and transfer by three short-answer questions out of 15.

## Where the overestimation lived

On the memory test all three groups gave confidence ratings that exceeded their scores: the bias means were 13.54 for interactive, 28.54 for static and 27.89 for no reflection. At understanding the pattern broke: the static group was still positive at 16.20, while the interactive and no-reflection groups sat near zero at −0.09 and −3.22. At transfer none of the groups differed from zero, and the means spread around it (4.10, 1.37 and −5.10). The interaction between cognitive level and condition was significant, with no significant condition effect at transfer. In the authors' reading, storyline events and successful completion are diagnostic mostly of familiarity, so they support confidence at the memory level and lose value for explaining and applying knowledge.

## What the AI-supported reflection changed

Memory performance followed the bias result: interactive reflection scored 5.67 out of 11, against 3.48 for static and 2.74 for no reflection, which did not differ significantly. At understanding the ordering shifted: interactive scored 2.20 out of 4 against 1.64 for static and 1.88 for no reflection; only the gap to static reflection was significant; the authors suggest the game's contextualized tasks and Feedback already supported initial understanding. Transfer scores were nearly level, at 8.85, 8.71 and 8.66 out of 15. The authors attribute the flat [[transfer-of-learning|transfer]] result to reflection prompts that stayed tied to situations met in the game, leaving learners little practice reorganizing knowledge for new contexts.

The added dialogue did not cost the experience: flow means were 4.01, 4.14 and 4.12 on a five-point scale, intrinsic motivation 4.03, 4.10 and 3.96, and no cognitive-load dimension differed.

## What this means for practice

- **Instructors.** Do not read smooth game completion as mastery. Ask students to [[self-assessment|predict their score]] before an assessment; at the memory level familiarity with the story inflates the gap.
- **Instructional designers.** Put response-contingent questions at the end of levels when recall is the target. Fixed prompts alone left learners overconfident at understanding and did not raise memory scores above no reflection.
- **Educational technology developers.** Design reflection dialogue to name omissions and inaccuracies in the learner's own written answer, as the model here was instructed to do, and keep it bound to the level's content. Expect little from this design where transfer is the goal.
- **Researchers.** Separate the components the intervention bundled. Response contingency, feedback and time on task were not independently manipulated, so the comparison cannot say which produced the benefit.

## Limitations

- One university and one domain whose content overlaps everyday experience; the authors note this overlap may have made the transfer items easier and less sensitive to reflection.
- Transfer was assessed with one item per knowledge domain, limiting the range of situations sampled.
- Metacognitive bias is computed from the same performance score it is compared against, and the relationship between bias and performance was not tested directly.
- Interactive reflection bundled response contingency, feedback, elaboration and likely more time; the active ingredient cannot be isolated.
- The mechanisms offered, such as detecting omissions and revising understanding, were inferred rather than tracked in process data.

## Citation

Zhao, Y., Cao, Y., Gong, S., Tan, L., & Huang, Z. (2026). [Effects of AI-supported reflection on metacognitive bias and learning performance across cognitive levels in a narrative educational game](https://doi.org/10.1186/s41239-026-00649-y). *International Journal of Educational Technology in Higher Education, 23*(1), 73.
