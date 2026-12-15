---
title: "Do AI Learning Modes Improve Learning Outcomes? An Empirical Study in AI Education"
created: "2026-12-15T09:33:29-05:00"
updated: "2026-12-15T15:30:00-05:00"
type: article
published: "2026-12-14"
authors: ["Lyu, W.", "Chung, T. R.", "Zhang, Y."]
venue: "arXiv preprint (cs.HC)"
source_url: "https://arxiv.org/abs/2612.22620"
sources: ['raw/papers/lyu-ai-learning-modes-gemini-2026.md']
confidence: medium
evidence_context: educational
page_kind: [evaluation]
research_method: [quasi-experiment]
audience: [instructors, instructional designers, researchers]
level: [graduate, higher ed]
discipline: [business education]
technology: [generative-ai, llm, conversational-ai, intelligent-tutoring]
pedagogy: [scaffolding, self-regulated-learning]
assessment: [assessment, learning-gains]
methods: [quantitative-research]
foundations: [ai-literacy, human-ai-collaboration]
ethics: []
institutions: []
contributors: [editor]
source_depth: full text
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-15"
    agent: hermes-agent
---

> **Synthesis:** Lyu et al. (2026) examined Gemini’s Guided Learning in two classroom studies with graduate business students learning neural-network concepts. In both studies, students who used the mode completed more of a shared worksheet while the tool was available, but scored lower on an immediate individual post-test taken without it — below instructor-led teaching in the first study and below Gemini’s general mode in the second. The authors frame this as a gap between supported task performance and independent understanding: a mode that asks questions and explains in stages does not provide [[scaffolding|scaffolding]] unless it is calibrated to prior knowledge and faded before independent [[assessment|assessment]]. Students valued the questioning and personalized explanations for review and self-assessment, but reported verbose exchanges, missing prerequisites, and diagrams and calculations they could not verify. Because conditions were assigned to intact cohorts in one course, the results are exploratory classroom comparisons rather than causal estimates. The practical message is that commercial learning modes need a bounded instructional role and an AI-free check on what students can do alone.

## Key Findings

1. **Supported work rose while independent work fell.** In both studies, Guided Learning students did more of the shared worksheet with the tool but scored lower on the unaided post-test.
2. **The reversal held against teaching and a plain AI mode.** Guided Learning trailed instructor-led teaching in the first study and Gemini’s general mode in the second, so the pattern is not simply about using AI.
3. **The gap widened on questions requiring application.** In the first study, Guided Learning students fell further behind on new-context questions than on items repeated from the pretest.
4. **Students valued questioning and on-demand explanations for review.** Teams said the mode pushed them to articulate answers, but described it as useful after concepts were introduced, not as first instruction.
5. **Verbosity and missing prerequisites consumed fixed time.** Teams described overexplained answers that delayed access to needed material and explanations that assumed knowledge students lacked.
6. **Unverifiable diagrams and calculations undermined trust.** Students reported diagrams that would not render, calculations that changed across queries, and lost context, leaving them unable to check the session’s material.
7. **After instructor-led teaching, no polled student preferred the tool.** In a follow-up poll of 46 students, none chose Gemini over the instructor; most preferred the instructor, the rest called it complementary or were neutral.

## What the study did

Both studies ran in Spring 2026 in a graduate business analytics course at a public U.S. [[higher-ed|university]], with 54 student records in each study across two intact cohorts. Most students came from non-technical undergraduate backgrounds; in a screening survey of 55, 19 had tried a built-in learning mode.

Each 80-minute session had a paper pretest, a 40-minute worksheet and an immediate paper post-test without external support. Pretests allowed “I don’t know,” and pretest and worksheet earned participation credit; post-tests repeated pretest items and added new-context questions. The authors call worksheet performance supported and immediate post-test performance independent, not delayed retention.

In Study 1, one cohort used Gemini’s Guided Learning on neural-network fundamentals while the other received instructor-led teaching on the same objectives without AI or web search. Study 2 rotated the cohorts and compared Guided Learning with Gemini’s General Mode on recurrent architectures. Both used the same worksheet, objectives and time; students used university Gemini accounts in “Fast” mode, with no extra prompting protocol, and grading was blind to condition with Welch’s t tests, Hedges’ g and pretest-adjusted models.

## What the studies found

In Study 1 (26 Guided Learning, 28 instructor-led), pretest scores were similar (48.6% vs. 41.9%). With support, Guided Learning scored 65.4% on the worksheet against 52.1% for instructor-led teaching, a 13.2-point advantage. On the independent post-test the ordering reversed: 67.4% against 80.5%, a 13.0-point deficit that stayed at 13.5 points after adjustment for pretest scores. The new-context gap was larger (61.1% vs. 82.1%) than the repeated-item gap, which was not statistically significant. Both cohorts gained on repeated items, by 23.4 and 37.3 percentage points, so Guided Learning students did learn; their gain was 13.9 points smaller.

In Study 2 (27 per condition), Guided Learning scored higher on the worksheet (84.7% vs. 70.4%) and lower on the post-test (35.4% vs. 51.9%). The 16.5-point post-test deficit was unchanged after pretest adjustment, despite a 19.3-point pretest advantage for the Guided Learning cohort. Absolute post-test scores were low in both cohorts. The same pattern appeared in both studies, with post-test effect sizes of −0.86 and −1.01.

## What students experienced

Fourteen teams discussed their experience in group reflections, supplemented by individual surveys and a poll. Five valued being questioned before getting an answer; one said the mode “makes you think about what the answer is instead of just giving it to you.” Teams also valued alternative explanations for review and exam preparation, which they associated with [[self-regulated-learning|self-regulated learning]].

Four teams called the interaction overexplained or verbose; one said “the knowledge per sentence metric was low.” In a fixed session, those turns delayed the worksheet. Two teams reported prerequisite mismatches, such as an explanation that skipped what the vanishing gradient does; another noted how hard it is to ask a good question on an unfamiliar topic. Teams also reported diagrams that would not render, calculations that changed across queries and lost context, failures they could not verify without knowledge they were still acquiring. Three teams said Guided Learning did not feel meaningfully different from the general mode.

Verdicts tracked the topic recalled. Of seven teams recalling Guided Learning on the introductory topic, four said it supported deeper learning and six would recommend it; of seven teams that had just used it on recurrent architectures, none reported deeper learning and one would recommend it. After the instructor later taught that topic conventionally, 30 of 46 polled students preferred the instructor, eight called Gemini complementary, eight were neutral and none preferred Gemini. Students converged on a division of labor: Guided Learning for study and self-assessment, the general mode for lookup, debugging and familiar problems.

## Why the gap matters

The pattern is not evidence that Guided Learning students learned nothing. Both Study 1 cohorts improved on repeated items, and the authors stress that supported and independent assessments are different tasks, not a measure of knowledge lost when AI is removed. The issue is scaffolding: support must be calibrated to prior knowledge and fade before assessment. Gemini’s mode could not see the course sequence or prior instruction, so it sometimes missed the right level.

The results echo prior evidence that [[generative-ai|generative AI]] can raise practice performance without improving unaided work, while a purpose-built [[intelligent-tutoring|AI tutor]] with instructor-authored content and planned fading produced stronger learning in a physics course. The difference is instructional structure: sequencing, prompting students to generate reasoning, and removing support before assessment. Because these students were learning AI concepts, judging an explanation’s trustworthiness is also part of [[ai-literacy|AI literacy]], yet the session asked them to evaluate diagrams and calculations using knowledge still being acquired. The authors propose a bounded role for commercial learning modes—preview or reinforcement within a shared task—followed by an AI-free chance to retrieve or apply the material.

## What this means for practice

- **Instructors.** Use a commercial learning mode for review or self-assessment after a concept has been introduced, then follow it with an AI-free task in which students explain or apply the idea. Keep the worksheet shared.
- **Instructional designers.** Build the activity around a common worksheet and a planned AI-off checkpoint, and supply instructor-checked references or worked solutions so students can verify diagrams and calculations.
- **Administrators.** Treat campus-wide access as a supplement to teaching, not a substitute, and fund course time for prerequisite refreshers and verification materials.
- **Faculty developers.** Coach instructors to brief prerequisites before the activity and to set expectations for concise answers, since verbosity consumes fixed class time.
- **Researchers.** Measure supported and independent performance separately, report both, and record cohort composition and prior condition exposure before treating comparisons as causal.

## Limitations

- The evidence comes from two classroom deployments in one graduate business analytics course at one U.S. public university, using one version of Gemini’s Guided Learning.
- Conditions were assigned to intact cohorts rather than randomized; condition effects are inseparable from cohort differences, and in Study 2 assignment coincided with students’ prior condition exposure.
- The studies used different topics and comparison conditions, so they cannot isolate which factor produced the recurring pattern.
- Outcomes were instructor-developed assessments given immediately after one fixed activity; delayed retention was not measured.
- The qualitative comparison confounds topic difficulty with recency; the evidence rests on student self-report in team reflections and surveys.
- Each condition had roughly 27 students; the authors present results as exploratory descriptive comparisons, not causal estimates.

## Citation

Lyu, W., Chung, T. R., & Zhang, Y. (2026). [*Do AI Learning Modes Improve Learning Outcomes? An Empirical Study in AI Education*](https://arxiv.org/abs/2612.22620). arXiv preprint (cs.HC).
