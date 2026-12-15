---
title: "Engaging with generative AI-generated feedback in L2 writing: An interactive, constructive, active, passive (ICAP) perspective"
created: "2026-11-30T02:43:01-05:00"
updated: "2026-12-15T17:42:00-05:00"
type: article
authors: ["Zhang, Z.", "Guo, Z.", "Liu, Y.", "Chiu, T. K. F."]
published: "2027"
venue: "System, 144, 104201"
source_url: https://doi.org/10.1016/j.system.2026.104201
doi: "10.1016/j.system.2026.104201"
sources: ['raw/papers/zhang-genai-feedback-l2-writing-icap-2027.md']
source_depth: full text
confidence: high
evidence_context: educational
research_method: [longitudinal study, process-outcome modeling]
page_kind: [evaluation]
level: [adult learning]
audience: [instructors, curriculum designers, educational technology developers, administrators, researchers]
discipline: [language learning, english education]
technology: [generative-ai, conversational-ai, learning-analytics]
assessment: [feedback, ai-feedback-quality, automated-essay-scoring, learning-gains, feedback-literacy]
methods: [quantitative-research, latent-profile-analysis]
foundations: [cognitive-offloading]
ethics: [ai-misuse-learning-harm]
connected_concepts: [icap-framework, student-engagement, feedback, feedback-literacy, writing-education, language-learning, cognitive-offloading]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-11-30"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
---

> **Synthesis:** Zhang and colleagues followed L1 Chinese learners preparing for IELTS over a long course on a GenAI writing platform, coded feedback-revision episodes for [[icap-framework|ICAP mode]] from dialogue logs and revision traces, clustered learners into engagement profiles, and modeled growth in scores on unassisted first drafts. Passive engagement was the most common mode and interactive co-construction was rare even though most learners used the [[conversational-ai|chatbot]] at least once. Profiles containing learner-generated constructive or interactive work gained more band points per week than the passive-dominant reference, while the High Interactive profile grew no faster than the Active-Constructive one. That null contrast complicates the graded ICAP claim that interaction must add value beyond construction. Whether the learner or the tool performs the generative work of revision is what predicts improvement.

Feedback does not teach anyone until the learner does something with it, and automated versions of [[feedback|feedback]] have always been suspected of buying revision without the processing behind it. [[generative-ai|GenAI]] sharpens both sides of that problem at once: it can explain a comment, take a challenge and argue back, and it can also hand over a rewritten paragraph that is easier to accept than to reconstruct. Research on [[student-engagement|engagement]] with these tools has stayed at self-report or the single case, leaving [[writing-education|L2 writing instruction]] without an answer to the question that decides adoption: which forms of engagement travel into the learner's next essay.

## Key Findings

- **Passivity was the modal response, and it took the form of not revising.** Of 2,077 coded episodes, 48.68% were Passive, 33.46% Active, 13.24% Constructive and 4.62% Interactive; only 1,066 of the 2,077 initial drafts were revised at all.
- **Dialogue was available to every learner and rarely became co-construction.** 278 of the 347 learners opened the chatbot at least once, averaging 7.44 turns, yet only 4.62% of episodes met the interactive criterion.
- **The same feedback package produced different trajectories.** Every draft received the same feedback package, and the Time × Profile interaction still held at the macro level: Multi-Modal Engaged gained 0.107 band points per week against 0.02 for the Passive-Dominant reference.
- **Construction beat interaction.** At the micro level High Interactive grew fastest at 0.152 band points per week, Active-Constructive at 0.131 and Multi-Modal High-Volume at 0.122, but the High Interactive minus Active-Constructive contrast was 0.021 points per week and did not reach significance.
- **Volume of activity did not substitute for the kind of processing.** Multi-Modal High-Volume had the highest interaction volume of any cluster (12.5) and still grew no faster than the lower-volume profiles that included constructive or interactive work.
- **Purely passive learners barely moved.** Near-Pure Passive grew 0.002 band points per week, 0.036 below the Pure-Active reference, and that gap fell short of significance.
- **Revisions improved drafts whether or not learning followed.** 85.4% of the 1,192 revisions raised the score of the draft being revised, for a mean gain of +0.60 bands, while growth on new prompts diverged by profile.

## Why an available dialogue produced so little co-construction

The platform was not a blank chat window. Pasting was disabled, so an AI rewrite had to be retyped; every draft returned a feedback package carrying argument-level comments; and the chatbot was unlimited but optional. Under those conditions passivity showed up as non-uptake rather than as wholesale adoption of machine text. Half of all episodes involved no qualifying revision at all, and closing one route to passive engagement did not create a route to deeper engagement.

The dialogue that did happen was mostly instrumental. Learner Y, the case chosen to illustrate the Active-Constructive profile, produced seven episodes over 20 weeks and 19 follow-up queries, every one surface-level, and still rebuilt the argument: the written feedback had already named the unclear stance, the vague topic sentences and the causal claim left unlinked to a mechanism, so the comments alone were enough. The platform's prompts pushed the same way, instructing the model to decline rewrite requests and answer with Socratic questions, and argument-level exchange stayed rare anyway. An affordance becomes a resource only when learners have the [[feedback-literacy|feedback literacy]] to take it up.

## A threshold between active and constructive work

The macro Time × Profile interaction was χ2(2) = 109.99, p < .001 and the micro profile comparison χ2(5) = 132.75, p < .001. The contrast that decides the reading is the direct High Interactive minus Active-Constructive difference: Δ = 0.021 points per week, 95% CI [−0.018, 0.060], Holm-adjusted p = .85.

The graded [[icap-framework|ICAP]] hypothesis predicts that learning rises with each step from passive to active to constructive to interactive. This dataset supports the first jump and not the second. Passive and purely active profiles grew slowest; those with learner-generated construction or co-construction grew faster by margins that survived adjustment. But High Interactive (0.152 band points per week) and Active-Constructive (0.131) were statistically indistinguishable, Δ = 0.021, 95% CI [−0.018, 0.060], Holm-adjusted p = .85. Interactive co-construction bought nothing over learner-generated construction.

Three explanations remain open. The High Interactive profile held 21 learners, and its confidence interval does not exclude a difference that would matter in practice. The AI partner may also do too much: ICAP defines interaction as dialogue in which both parties contribute constructively, and a model that supplies explanations, formulations and counterarguments on demand absorbs the generative effort that makes co-construction valuable. And the feedback package already carried argument-level comments, so dialogue had less marginal work to do. What separates the two sides of the threshold, on any of these readings, is not how hard the learner worked but who produced the new argument, a [[cognitive-offloading|division of cognitive labor]] that effort measures cannot see.

What survives adjustment is the direction of the split. Adding a Baseline × Time interaction left the Time × Profile interaction significant at both levels, and adding active weeks and Active Weeks × Time attenuated the profile slopes by no more than 6%, so the faster growth of constructive and interactive profiles is not an artifact of starting lower or of persisting longer. The proficiency story runs against expectation: High Interactive learners had a mean baseline of 4.83 against a sample mean of 5.65, so lower-proficiency learners can co-construct, at least when they choose to.

## What a revision gain does not show

The outcome was the band score of initial drafts only, first submissions to new prompts, with each learner's first draft removed as the baseline covariate, which left 1,730 observations. Revised drafts were excluded because every non-passive mode requires a revision, so scoring them would have built the engagement difference into the outcome. That decision makes visible a distinction [[language-learning|second language research]] has drawn for decades between correction, revision and learning. 85.4% of revisions raised the score of the essay in front of the learner, and yet the profiles that produced them diverged sharply in growth on new prompts. A learner can repair a text without acquiring what repairs it.

The longitudinal frame is also shorter than the study's 24 weeks suggests. Most post-baseline drafts, 71%, were submitted within 9 weeks of a learner's baseline, so the linear rates should not be read beyond that window; inside it, they imply roughly 1.1 bands of growth for Multi-Modal Engaged against 0.2 for the passive-dominant reference among learners who stayed active. With no delayed post-test, nothing here shows whether the gains held after platform use stopped.

## What this means for practice

- **Instructors.** Ask learners to state what is wrong with a passage before they revise it, and to explain why a correction is right rather than whether to accept it; the fastest-growing profiles were the ones where the learner produced the new argument.
- **Curriculum designers.** Attach a follow-up question to each argument-level comment and require a written response before the revision is submitted, instead of leaving the chatbot as an option most learners ignore.
- **Educational technology developers.** Withhold ready-made argument-level rewrites and keep the generative step with the learner; a rewrite button moves an episode from constructive to passive by design.
- **Administrators.** Judge a writing course by unassisted drafts on new prompts rather than by revision uptake; nearly every revision improved its own draft, which says nothing about transfer.
- **Researchers.** Code engagement from dialogue logs and revision traces together at the episode level, because turn counts and revision counts each mislead on their own, and log-based profiles are the most plausible early warning for learners stuck in passive use.

## Limitations

- The design was naturalistic and correlational, with self-directed use and learners joining at different points, so associations between profiles and growth cannot be read causally.
- All conclusions are profile-level; claims about individual modes need episode-level or experimental designs, and the High Interactive profile's 21 learners leave its contrast with Active-Constructive underpowered rather than shown to be null.
- ICAP modes were inferred from overt behavior in dialogue logs and revision traces, which only approximates cognitive processing, and the affective dimension of engagement was not measured.
- 71% of post-baseline drafts fell within 9 weeks of baseline and there was no delayed post-test, so retention beyond platform use is unknown.
- The sample was 347 self-selected L1 Chinese IELTS candidates writing a single genre, Task 2 argumentative essays, and scores came from an automated system whose validation sample of Band 5.0–8.0 did not cover the lowest baseline scores.
- Platform features such as disabled pasting, argument-level feedback on every draft and the model configuration may have shaped engagement, and concurrent use of other AI tools or private tutoring could not be ruled out.

## Citation

Zhang, Z., Guo, Z., Liu, Y., & Chiu, T. K. F. (2027). [*Engaging with generative AI-generated feedback in L2 writing: An interactive, constructive, active, passive (ICAP) perspective*](https://doi.org/10.1016/j.system.2026.104201). *System*, 144, 104201.
