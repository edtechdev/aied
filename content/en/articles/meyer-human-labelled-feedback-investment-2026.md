---
title: "Human-Labeled Feedback Signals More Investment: Explaining Differential Perceptions of AI vs Human Instructor Feedback"
created: "2027-01-01T07:00:00-05:00"
updated: "2027-01-01T07:00:00-05:00"
published: "2026-01-30"
type: article
authors: ["Meyer, J.", "Keller, M. V.", "Schiller, R.", "Daumiller, M."]
venue: "PsyArXiv"
source_url: "https://www.psyarxiv.org/preprint/7m4ks/v1"
evidence_context: educational
page_kind: [evaluation]
research_method: [experiment]
methods: [quantitative-research]
discipline: [learning sciences]
level: [higher ed]
audience: [instructors, instructional designers, researchers]
foundations: [human-ai-collaboration]
pedagogy: [motivation]
technology: [generative-ai, llm]
assessment: [feedback]
ethics: []
sources: ["raw/papers/meyer-human-labeled-feedback-investment-2026.md"]
confidence: low
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2027-01-01"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Meyer, Keller, Schiller, and Daumiller (2026) ask why the same message lands differently when a machine rather than a teacher is said to have written it. In an online experiment, 282 US university students wrote a short argumentative essay and then received one standardized [[feedback|feedback]] message, randomly labeled as coming from an AI system or from a human instructor. Students told the instructor wrote it rated the feedback as more useful, more actionable and more personally relevant, and scored higher on a new measure of **perceived investment** — the sense that someone spent effort on them. Perceived social judgment did not differ, and revision logs showed no behavioral difference. The authors argue that perceived investment carries the label effect, because statistical control for it made the usefulness and actionability gaps disappear. The manuscript is a preprint and has not completed peer review.

## Key Findings

1. **The label changed the rating, not the text.** Students given identical feedback rated it higher on investment, relevance, usefulness and actionability when it was attributed to a human instructor than to an AI system.
2. **The expected social-judgment mechanism did not appear.** Students did not report feeling more personally evaluated when the feedback was human-labeled, and that measure did not predict feedback ratings.
3. **Harder work was not the result.** Edit distance on the revised essay, time spent on the feedback page and time spent revising did not differ significantly between conditions.
4. **Self-reported motivation to revise moved with the label.** Students in the instructor condition reported somewhat stronger feedback-related motivation, although the measured effort did not follow.
5. **Exploration of trust and fairness showed the same gap.** Human-labeled feedback was rated more trustworthy and fairer, and those ratings tracked investment perceptions closely.
6. **Investment perceptions absorbed the label effect.** Once perceived investment was entered as a predictor, the label no longer predicted usefulness or actionability; perceived judgment still did not.
7. **Attitudes toward AI did not explain the pattern.** Adding demographics, AI competence and trust beliefs, achievement goals, writing motivation and personality measures barely changed the condition effects.

## How the labels were tested

Participants were 364 US [[higher-ed|university students]] recruited through Prolific, of whom 282 remained after attention and manipulation checks (55% female). They spent about 20 minutes writing an argumentative essay, then saw a standardized, AI-generated feedback message that was identical in every condition. The only difference was the label: an AI system or a human instructor. The essay task existed so that students would read feedback on their own work. Afterwards they rated the feedback, and the survey tool logged edits and time.

Two things make the design unusually direct. First, because the message was fixed and [[generative-ai|generative AI]]-generated in both arms, the study separates the source label from the quality of the advice. Second, the authors built new scales for investment perceptions ("I feel that somebody has invested effort in me") and judgment perceptions, each with 10 items. Existing [[feedback|feedback]] research has mostly asked about credibility, usefulness and trust; this study adds relational appraisal, and asks whether learners read feedback as a sign of someone's investment in them.

## What the ratings and the logs showed

The pattern was consistent across the attitudinal measures. Investment perceptions averaged 3.69 under the AI label and 4.05 under the instructor label on a five-point scale, a difference the authors report as d = 0.42. Personal relevance was 3.66 against 4.03, perceived usefulness 3.57 against 3.92, and actionability 3.60 against 3.92. Trust, fairness and feedback-related revision motivation also favored the instructor label. Judgment perceptions sat below the midpoint in both conditions (2.79 and 2.83) with no reliable difference.

Behavior told a different story. Edit distance between first and revised draft averaged 467.43 characters in the AI condition and 474.54 in the instructor condition, and neither revision time nor time on the feedback page differed. The behavioral sample is not large, and the authors treat this null result as genuinely uncertain rather than as proof that behavior is unaffected.

The explanatory test is the part to watch. With condition alone in the regression, the label predicted usefulness (estimate .33) and actionability (.34). Adding investment perceptions alongside judgment perceptions reduced those estimates to .02 and .07, while investment perceptions carried large coefficients (.74 and .66). The authors read this as first evidence that perceived investment is the appraisal through which the provider label reaches judgments of usefulness — and they stress that the analysis is correlational within the experiment, so the causal chain is inferred, not manipulated. Covariates, including perceived competence and trustworthiness of AI as a provider, did not account for the condition differences, which argues against explaining the result as ordinary algorithm aversion.

## Why investment might matter more than judgment

The theoretical bet was drawn from work on belonging and social appraisal: feedback from a person may signal that someone cared enough to look at your work. That signal would raise perceived investment, while being seen and evaluated by a person would raise judgment concerns. Only the first half survived. The authors suggest that the second half may need a setting with real consequences and visible others; an anonymous online survey offers few social cues, and an AI-focused study may make the "who is watching" question less salient. Whether the investment effect appears when the stakes are higher is an open question for [[human-ai-collaboration|human–AI collaboration]] in assessment. The practical reading is narrower than "AI feedback does not work": identical advice is received as less of a gesture when a machine is named as its author, and that difference in reception, not in content, is the finding.

## What this means for practice

- **Instructors.** Expect students to take the same comment less seriously when it arrives from a tool, and say plainly what the tool did and what you checked, so the advice is not read as unattended output.
- **Instructional designers.** Treat provider labels as part of the design: where a system writes feedback, showing the instructor's role and the path from comment to grade may matter as much as rewording the comment.
- **Administrators.** Do not assume that swapping instructor comments for generated ones leaves the student experience unchanged; this study measured reception, and reception moved.
- **Researchers.** Replicate with stronger labels and higher stakes, and test whether investment perceptions can be raised by other means, such as visible review of drafts, before treating the mechanism as established.

## Limitations

- The paper is a PsyArXiv preprint. Peer review is not complete, and the reported analyses should be read as provisional.
- The setting was a low-stakes online survey with US Prolific participants and one generic feedback message; the authors themselves expect effects to differ, and probably grow, in authentic courses.
- The manipulation partly failed: 52 participants in the instructor condition did not notice the label, against 3 in the AI condition. The retained groups are therefore unequal (163 and 119) and reduced in power.
- Investment and judgment perceptions were measured for the first time with new scales, so their construct validity, and the causal ordering implied by the mediation-style analysis, need confirmation.
- Effects were small to moderate and behavioral outcomes were null, so claims about changed revision practice are not supported by these data.

## Citation

Meyer, J., Keller, M. V., Schiller, R., & Daumiller, M. (2026). [*Human-Labeled Feedback Signals More Investment: Explaining Differential Perceptions of AI vs Human Instructor Feedback*](https://www.psyarxiv.org/preprint/7m4ks/v1). PsyArXiv. https://www.psyarxiv.org/preprint/7m4ks/v1
