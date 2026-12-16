---
title: "Where Coders Disagree: Locating the Active–Constructive Boundary in the Requested Cognitive Demand of AI Writing Feedback"
created: "2026-12-16T09:05:58-05:00"
updated: "2026-12-16T09:05:58-05:00"
type: article
published: "2026-12-14"
authors: ["Tian, Z.", "Xiao, M.", "Liu, A.", "Sun, M."]
venue: "arXiv preprint (cs.AI); accepted at Journal of Learning Analytics (LAK27 Research Track)"
source_url: "https://arxiv.org/abs/2612.23360"
sources: ['raw/papers/tian-coders-disagree-icap-feedback-2026.md']
confidence: medium
evidence_context: educational
page_kind: [evaluation]
research_method: [secondary analysis]
audience: [instructors, assessment designers, educational technology developers, researchers]
level: [middle school, secondary, k 12]
discipline: [writing education]
technology: [generative-ai, llm, learning-analytics]
pedagogy: [icap-framework, active-learning]
assessment: [feedback, formative-assessment, ai-feedback-quality, automated-assessment]
methods: [quantitative-research]
foundations: [human-ai-collaboration]
ethics: []
contributors: [editor]
source_depth: full text
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-16"
    agent: hermes-agent
---

> **Synthesis:** Tian et al. (2026) ask whether the [[icap-framework|ICAP framework]] can be used to code the cognitive demand that AI-written [[feedback|feedback]] asks a student to do next. Two coders rated the final request in 100 AI-generated feedback messages on grade 6–12 [[writing-education|writing]] using a rubric adapted from ICAP's Active and Constructive modes. They agreed on about three-quarters of the messages, with nearly every disagreement falling at the boundary between Active and Constructive and most of those disputes concerning requests to add or develop examples. The authors trace the ambiguity to the rubric, which decides by the wording of a request while ICAP decides by whether the requested content is given or must be generated. Three [[llm|language models]] from one vendor were more often split on disputed messages than on agreed ones, but a model-disagreement flag caught fewer than half of the disputes. The study offers a concrete revision target for feedback audits and a warning that one agreement coefficient can hide where a coding scheme fails.

## Key Findings

1. **Human coders agreed only moderately on the demand of AI feedback.** Two coders assigned the same ICAP level to 73 of 100 messages, an agreement level below what the rubric itself sets as the minimum for use.
2. **Disagreement clustered at one boundary.** Nearly all of the 27 disputes separated Active from Constructive work, and almost all of those went in the same direction.
3. **Requests to add or explain examples caused most disputes.** They appeared mainly on independent writing tasks that supply no source text, where a rubric rule about adding material conflicts with signals about explaining it.
4. **The rubric decided by wording where ICAP decides by source.** ICAP separates Active from Constructive by whether the student selects or generates the content; the rubric instead matched phrases such as "add" and "explain."
5. **Coders disagreed without doubting their codes.** They rated their confidence high on most disputed items, so asking coders where they feel unsure would not have surfaced the ambiguity.
6. **Language-model disagreement flagged some disputes, not most.** Models split more often on items humans disputed, but the flag missed over half of them and cannot replace [[human-in-the-loop-ai|human review]].
7. **Model consensus is not evidence of validity.** Three models from one vendor agreed on most items, largely because two of them agreed closely with each other, not because the construct was clear.

## What the study coded

The authors drew 500 argumentative essays written by U.S. students in grades 6–12 from the public PERSUADE 2.0 corpus, stratified by grade level and by whether the task was independent or source-based. For each essay, one model wrote a feedback message in the "Two Stars and a Wish" format: two strengths followed by one request for improvement. They adapted the [[icap-framework|ICAP framework]] into a [[rubrics|rubric]] that codes the highest mode a request asks the student to perform, from Passive (naming no activity) through Active (executing a change on given material) and Constructive (explaining, reflecting, or generating new content) to Interactive (requiring dialogue).

Because every message ends with exactly one request, coding became a choice between Active and Constructive; Passive never occurred and Interactive was rare. Two coders, one an author and one a research assistant, independently coded a stratified subsample of 100 messages. They saw the feedback, grade, and task type but never the essay or its source texts. Three models from one vendor and a transparent rule-based classifier coded all 500 messages as comparisons of coding behavior.

## Where the human coders disagreed

The two coders agreed on 73 of 100 items (Cohen's κ = 0.479, 95% CI [0.331, 0.630]), a moderate level that falls below the rubric's own minimum of κ = 0.61 for operational use. Of 27 disagreements, 25 separated Active from Constructive and two separated Active from Interactive; 23 of the 25 went in one direction, with one coder assigning Constructive about half again as often as the other.

The dominant disputes took four forms. Most often the feedback asked the student to supply an example or scenario of their own, usually on a task with no source text. Others attached an explicit explanation or counterargument clause to a request to add evidence, asked for details from a [[secondary-education|secondary]] source in explanatory language, or asked the student to take a clearer position. The coders' confidence ratings did not mark these items: both gave high confidence on most disputed messages, about the same share as on agreed ones.

## What the models added, and what they missed

The three language models disagreed with one another on 11 of the 27 items the humans disputed, compared with 9 of the 73 they agreed on (odds ratio 4.79, 95% CI [1.52, 15.7]; Fisher's exact p = .004). The association was incomplete: the models were unanimous on the other 16 disputed items, including all seven disputes over an explicit explanation clause that the rubric's worked example settles. As a review flag, model disagreement would send one in five messages to review and surface about two-fifths of the human disputes (sensitivity 41%, precision 55% against a 27% base rate), roughly double the yield of random sampling.

Across all 500 items the models agreed on 402 of 500 (Fleiss' κ = 0.742), but that figure rests mainly on near-identical labels from two of the models; the model that generated the feedback differed from the other two on most non-unanimous items. Since all three share a vendor and the generating model also served as a coder, the agreement shows consistent coding behavior rather than validity.

## What a revised rubric would change

ICAP separates Active from Constructive by the relation between what the student produces and what the student is given. Under that criterion, a request to invent an example would be Constructive, while a request to retrieve details from a source text would be Active even when phrased as "explain." The rubric instead decided by wording, and the authors note that coders could not apply ICAP's criterion fully because they never saw the essays or sources.

The proposed revision codes requests to supply content by its source, states that an explanation clause attached to an addition is a separate demand, and gives coders the materials needed to judge availability. For [[learning-analytics|learning analytics]], the study argues that validation should report the confusion matrix and the text of disputed items, not only an overall coefficient, because a single kappa hides which boundary of a scheme is unreliable.

## What this means for practice

- **Instructors.** When AI feedback asks a student to add an example, separate that request from an explanation of how the example supports the claim; make clear whether the student must invent the content or can pull it from the text.
- **Assessment designers.** Write feedback requests that name the cognitive activity explicitly, such as "explain why this evidence supports your claim" or "select a quotation from the source," rather than leaving the demand to verbs like "add" or "consider."
- **Educational technology developers.** Use model disagreement as a triage signal for human review of AI feedback, not as an automatic verdict; it can roughly double the yield of random sampling but misses most disputes.
- **Researchers.** Report where coders disagree, with the confusion matrix and disputed texts, alongside any overall agreement statistic, and treat consistency among models from one vendor as behavior rather than validation.

## Limitations

- Human evidence rests on two coders and 100 items, with no adjudication, so no reference labels exist and agreement describes consistency rather than correctness.
- Coders saw the feedback only, not the essays or source texts, so the rubric's wording rules replaced a judgment about what content the student had available.
- All feedback came from one generator and one prompt in a single format that guarantees one request per message, so Passive and multi-request feedback were never tested.
- The three model coders come from one vendor, the model that generated the feedback also coded it, and each model coded each item once at default settings.
- The association between model and human disagreement was exploratory and not preregistered, resting on 20 flagged items; feedback was never delivered to students, so no student outcomes were measured.

## Citation

Tian, Z., Xiao, M., Liu, A., & Sun, M. (2026). [*Where Coders Disagree: Locating the Active–Constructive Boundary in the Requested Cognitive Demand of AI Writing Feedback*](https://arxiv.org/abs/2612.23360). arXiv preprint (cs.AI).
