---
title: "Feedback engagement and perceived ideation support in generative AI-assisted writing: observational evidence for adaptive educational feedback"
created: "2026-12-09T12:00:00-05:00"
updated: "2026-12-09T12:00:00-05:00"
type: article
authors: ["Jin, X.", "Li, L."]
published: "2026"
venue: "Frontiers in Psychology, 17, 1851452"
source_url: "https://doi.org/10.3389/fpsyg.2026.1851452"
doi: "10.3389/fpsyg.2026.1851452"
technology: [generative-ai, llm]
foundations: [human-ai-collaboration]
pedagogy: [self-regulated-learning, student-engagement, creativity]
assessment: [feedback, formative-assessment]
methods: [quantitative-research]
level: [higher ed]
discipline: [writing education]
audience: [researchers, instructors]
research_method: [secondary analysis]
page_kind: [evaluation]
sources: ['raw/papers/jin-feedback-engagement-ideation-support-2026.md']
confidence: medium
evidence_context: educational
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-09"
    agent: hermes-agent
source_depth: full text
---

> **Synthesis:** Jin and Li (2026) ask what interaction records can tell a writing assistant about the next response to offer, and they answer with exploratory secondary analyses of two released corpora rather than a new study. From RECIPE4U, 1,913 utterances from 130 university English learners in South Korean writing courses yielded 1,095 adjacent essay pairs from 115 learners once verified response continuity was required; from CoAuthor, 582 argumentative-writing sessions came from 47 writers. Repeated dialogue intents occurred in 32.3 percent of adjacent pairs against a within-session permutation mean of 26.8 percent, but text changed in only 22.6 percent of eligible pairs (248 of 1,095), and none of three planned request-type contrasts survived Holm adjustment. Of 893 exchanges rated 4–5, 664 (74.4 percent) produced no immediate textual change. In CoAuthor, a 10-percentage-point higher suggestion uptake was associated with more perceived ideation support (0.167) and less text ownership (−0.107). For [[feedback-literacy]] and [[self-regulated-learning]], the evidence argues for asking learners what they intend to do next rather than inferring it from a rating or an edit.

## Key Findings

1. **Dialogue intents repeated more than chance within sessions.** Identical intents appeared in 454 of 1,405 adjacent dialogue pairs (32.3 percent), against a permutation mean of 375.8 pairs (26.8 percent), with a two-sided permutation test at 0.00050.
2. **Most classroom exchanges left the essay unchanged.** Text changed in 248 of 1,095 adjacent essay pairs, or 22.6 percent, and changed pairs came from 56 learners, with course proportions ranging from 9.3 percent to 37.9 percent.
3. **Request type did not predict the next change after correction.** Against language-use requests, the odds ratios were 0.958 for revision requests, 0.577 for evaluation requests, and 0.478 for information requests, with Holm-adjusted p-values of 0.889, 0.247, and 0.093.
4. **A favorable rating usually accompanied an unchanged draft.** Of 893 exchanges rated 4–5, 664 (74.4 percent) showed no immediate textual change, with a learner-bootstrap interval of 68.4 to 80.0 percent, and changes were more frequent at ratings 4–5 than at 1–3 (25.6 percent against 9.4 percent, a descriptive difference of 16.2 points).
5. **Uptake tracked ideation support and ownership in opposite directions.** Per 10-percentage-point higher suggestion uptake, perceived ideation support was 0.167 points higher and text ownership 0.107 points lower on seven-point scales, alongside confidence at 0.100 and satisfaction at 0.084; all four associations survived Holm adjustment.
6. **Equal-writer weighting kept two of the four associations.** The ideation estimate was 0.160 and the ownership estimate −0.134, while confidence (0.067) and satisfaction (0.056) had intervals that included zero.
7. **The ideation and ownership slopes differed within the same sessions.** The ideation-minus-ownership contrast was 0.274 points per 10-percentage-point uptake increase, with an interval of 0.130 to 0.418.

## Two corpora that answer different questions

The structure is unusual and the authors are careful about it. RECIPE4U supplies classroom [[student-ai-interaction|interaction records]]: utterances with released intent labels, the intervening AI response, a satisfaction rating, and two essay states. CoAuthor supplies session-level counts of [[human-ai-collaboration|collaboration]] events, queries and selections, plus four questionnaire items about the writer's experience.

That separation is the honest part. It also means the paper cannot say that the learners whose drafts stayed the same are the same people whose ownership fell; it can only say that in one setting favorable appraisals coexisted with unchanged text, and in another uptake coexisted with feeling helped on ideas and less like the author.

Two design features deserve credit. The continuity check verifies that the AI response stored with one record matches the preceding response in the next, so a pair cannot span an unobserved turn. And the intent labels are used as records of what was asked, not as validated psychological types, since a single label may miss the several purposes of a mixed request.

## Why a favorable rating does not identify the next action

The appraisal result is the most practically useful finding. Higher ratings did accompany more change, but nearly three quarters of favorably rated exchanges ended with the same essay state. The authors list what a single observation cannot distinguish: the learner may have understood the explanation and not yet edited, may still be struggling, or may have decided to keep the wording.

That is a limit on inference from ratings, and it is also a design brief. A rating records how [[feedback|a response]] was received; an edit records a textual event whose educational value is unknown, since a small correction and a substantial rewrite both count as change. Neither identifies intent, and [[formative-assessment]] practice that reads one as a proxy for the other will misroute support. The proposed remedy is to ask: whether the learner wants another explanation, wants to try a change, or wants to keep the wording.

The request-type results point the same way but weakly. The information-request estimate sat below one before adjustment (0.478, interval 0.245 to 0.934) and failed the Holm threshold, while a learner fixed-effects specification put the same contrast at a 0.137 lower probability of immediate change, significant at 0.014. The authors read that divergence as a warning that the ordering of [[help-seeking|help-seeking strategies]] depends on the model. Repetition of intents likewise shows that successive turns stay on the same task; it does not distinguish persistence from being stuck on one obstacle.

## Ownership as the cost side of ideation support

The CoAuthor associations are small and consistent: more uptake went with feeling helped on ideas and with feeling less like the text's author. Both directions persist under equal-writer weighting and after conditioning on the human-written share of the text, while confidence and satisfaction weaken under equal weighting. The two robust associations are an experience of help and a cost in authorship.

What follows for design is not a prohibition. The proposal is to offer alternatives that writers can compare, combine, reject, or rewrite, then ask how the chosen text expresses the intended argument. That is assistance with the [[creativity|idea space]] rather than with the wording, and the paper is explicit that perceived ideation support is not a measure of creative performance; judging originality or usefulness would need a separate assessment of the text.

There is a boundary worth noting for anyone applying this. The CoAuthor writers were qualified US crowd workers, mostly reporting English as a first language (553 of 582 sessions), not university EFL students, and the authors decline to transfer the ownership pattern to the classroom population.

## What this means for practice

- **Instructors.** Do not read a student's favorable rating of AI feedback, or an unchanged draft, as evidence that the feedback worked; ask what the student intends to do next before deciding whether to explain again, suggest an edit, or leave the text alone.
- **Educational technology developers.** Build the learner check into the loop. Recording the options offered, the option selected, the response delivered, and the subsequent action would let a system distinguish an unused option from [[ai-feedback-quality|feedback]] that was delivered and missed the goal.
- **Administrators.** When evaluating AI writing tools, ask whether the product elicits the writer's intended next action and how it reports authorship experience, since uptake alone rises with both perceived ideation help and reduced ownership.
- **Researchers.** Pair interaction logs with independently scored revision quality and a later unaided writing task; neither dataset can show that an observed change improved the writing, and the intent labels were never validated as routing rules.

## Limitations

- Both analyses are observational and exploratory, the study was not preregistered, and the appraisal-alignment, token-change, weighting, human-share, and item-contrast analyses were added after the primary results were known.
- RECIPE4U supplies no individual proficiency scores, no individual first-language records, and no independent ratings of revision quality, and its single-label intents may omit mixed purposes.
- Essay change is a binary any-non-whitespace-change indicator, so a punctuation fix and a rewritten paragraph count the same and neither is scored for quality.
- The CoAuthor items are single task-specific reports with upper-end concentration, analyzed separately rather than as validated multi-item scales.
- CoAuthor contributes 47 independent writer clusters, so its 582 sessions do not represent 582 independent participants, and the population of US crowd workers differs from the university EFL setting of the classroom data.

## Citation

Jin, X., & Li, L. (2026). [Feedback engagement and perceived ideation support in generative AI-assisted writing: observational evidence for adaptive educational feedback](https://doi.org/10.3389/fpsyg.2026.1851452). Frontiers in Psychology, 17, 1851452.
