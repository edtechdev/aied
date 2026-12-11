---
title: "The effects of over-reliance on AI dialogue systems on students' cognitive abilities: a systematic review"
created: "2026-12-11T12:51:54-05:00"
updated: "2026-12-11T12:51:54-05:00"
type: article
doi: "10.1186/s40561-024-00316-7"
published: "2024"
sources: ['raw/papers/ai-dialogue-overreliance-cognitive-review-2024.md']
confidence: high
contributors: [editor]
evidence_context: educational
foundations: [cognitive-offloading, reducing-ai-misuse, critical-thinking]
pedagogy: [metacognition]
technology: [conversational-ai, generative-ai]
ethics: [ai-misuse-learning-harm]
methods: [meta-analysis-systematic-review]
research_method: [literature review]
level: [higher ed, secondary]
audience: [researchers, instructors]
page_kind: [synthesis]
discipline: []
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-11"
    agent: hermes-agent
---

> **Synthesis:** Zhai, Wibowo and Li ran a [[meta-analysis-systematic-review|PRISMA systematic review]] of 14 articles from four databases to ask how over-reliance on [[conversational-ai|generative dialogue systems]] affects students' decision-making, critical thinking and analytical reasoning. Their account puts the cause in the learner's judgment rather than in the tool: hallucinated, biased or unsourced output arrives in confident prose, and students who cannot judge reliability accept it. The authors then sort the harm by the capacity it touches, arguing that displaced effort erodes decision-making, uncritical acceptance erodes analytical reasoning, and both flatten [[critical-thinking|critical thinking]]. The evidence is mostly perceptual and drawn from higher education.

## Key Findings

1. **Over-reliance is defined as a failure of judgment about the tool.** The authors define it as accepting AI-generated recommendations without question until task performance suffers, tracing it to two linked difficulties: assessing how reliable the system is and deciding how much trust its suggestions deserve. The learner's estimate, not the model's capability, is what moves.
2. **Fluency hides the property students are supposed to check.** In the reviewed study that tested detection, 68% of chatbot-written abstracts were correctly identified, but 14% of genuine abstracts were also mistaken for machine-written, so even software-assisted judges misread the signal learners are told to watch.
3. **Fabricated references survive a search.** When references produced by dialogue systems were audited, 28 of 178 could not be located by search, so a citation that looks checkable often is not.
4. **Decision-making loses effort before it loses accuracy.** In one surveyed sample, 68.9% of students showed increased laziness and 27.7% a degradation in decision-making, a decline the authors describe as progressive over the study.
5. **Students expect a critical-thinking cost while still valuing the tool.** In a case study of Indonesian undergraduates, 75% expected reduced critical thinking and 73% expected excessive reliance, reported alongside gains in writing quality and confidence.
6. **Analytical reasoning fails at the point of acceptance.** Reviewed studies describe learners who cannot reconstruct the context behind an AI paraphrase or tell machine reasoning from human reasoning, leaving biased or invented content accepted as though analyzed.
7. **The direct cognitive evidence rests on small studies.** Two of the reviewed interaction studies enrolled 16 and 15 students; the larger samples report perceptions of harm rather than measured ability.

## Study Design & Method

The review follows PRISMA reporting and Macdonald's five-step procedure: define scope, search, select, analyze by content, report. Four databases — ProQuest, IEEE Xplore, ScienceDirect and Web of Science — were searched for English-language full-text journal articles published between 2017 and 2023, a window the authors justify by the arrival of transformer models. Inclusion required a generative dialogue system used in research or education and an explicit ethical focus; editorials, opinion pieces, dissertations and trade publications were excluded. Deduplication left 70 records, criteria screening left 35, and title-and-abstract review left the 14 analyzed. Two screeners applied the criteria, and coding ran through six steps to concept aggregation. Analysis used Kools and colleagues' dimensional analysis, which builds codes into dimensions, ranks them in an explanatory matrix, and organizes them under the dimension that explains the most. The output is a narrative synthesis: no effect size is pooled across studies, and no risk-of-bias instrument or inter-rater agreement statistic is reported.

## Why the harm begins with reliability judgment, not with the tool

The mechanism has three links, and only the first two are directly evidenced. Whether an answer is true is not visible in the text; what learners can see — fluency, confidence, the look of a citation — is at best weakly related to it. Gao and colleagues make the gap concrete: with detection software and assessors working on 50 abstracts from five journals, 68% of chatbot-written abstracts were caught and 14% of real ones were flagged — a weak instrument for a trained panel and none for a student reading at speed. The provenance check is the step the tool omits: 69 of 178 audited references lacked a DOI and 28 could not be found at all, and Kim and colleagues' paraphrase study supplied no explanation of context for a learner to verify the rewrite.

The second link is time. The review's own explanation for acceptance is that decision-making "tends toward fast and optimal solutions rather than slow ones constrained by practicality," while analytical scrutiny requires significant cognitive effort and time. Taking the answer is then not indolence but a load-allocation decision made under deadline, which is why its remedies make verification cheap and scheduled.

The third link is asserted rather than measured: expertise and confidence move in opposite directions. Li and Little find that users with less subject-matter expertise are the most likely to trust incorrect advice, especially early in training, while Malik and colleagues find the same tools raise confidence among 245 undergraduates at 25 institutions who also reported gains in writing quality. Confidence rising while verification skill does not is the calibration failure the review names in its definition, and it reports no study that tests this directly. The review's contribution is a division of the damage: decision-making absorbs displaced effort, with 27.7% of 285 students in Pakistan and China reporting decline; critical thinking absorbs the erosion of dispositions such as skepticism and truth-seeking, which eight reviewed studies examine; analytical reasoning absorbs uncritical acceptance of content whose reasoning the learner never reconstructs. The outcomes are listed as parallel, but the evidence is not — decision-making has the largest survey, critical thinking the most studies, analytical reasoning the thinnest support.

## Connection to the broader knowledge base

The review supplies the judgment side of a story usually told about tools. Its definition matches what [[automation-bias|automation bias]] describes behaviorally — the machine's output treated as correct by default — and its remedy matches [[trust-calibration|trust calibration]], since the authors want trust proportioned to demonstrated reliability, not fluency. Its account of acceptance under time pressure is a [[cognitive-load-theory|cognitive load]] story: the heuristic is chosen because the analytical route is expensive, not because the learner cannot take it. The harm it documents is the [[cognitive-offloading|offloading]] case where what gets outsourced is the check rather than the arithmetic, and the finding that students stop practicing independent analysis describes the path to [[deskilling|deskilling]]. The plagiarism strand, where detection tools caught less than 15% of cases in one reviewed study, bears directly on [[assessment|assessment]] design.

## What this means for practice

- **Instructors.** Grade the verification step, not only the product: require a source trace for every AI-supplied claim, since the citation is the part students are least able to check.
- **Instructional designers.** Put the slow step on the timetable: if scrutiny competes with a deadline it loses, so build a scheduled review pass into the task.
- **Assessment designers.** Do not lean on detection. One reviewed study found tools catching less than 15% of cases, so process evidence — drafts, prompts, revision logs — carries more weight than a similarity score.
- **Administrators.** Fund AI literacy as [[reducing-ai-misuse|misuse reduction]] rather than tool training: its recommendations concern judging reliability, bias and sourcing, not operating the interface.
- **Researchers.** Measure calibration instead of asking about it. The reviewed evidence is dominated by expectations of harm; the field needs pre/post ability measures with verification tasks built in.

## Limitations

- The authors state that the review covers only negative effects and only in research and education, which they say may skew the overall picture.
- The authors describe the search as covering "only 14 databases" and potentially missing relevant work; the article reports four, so the base is narrower than the limitation text implies.
- The scope is higher education: the authors state that cognitive developmental differences among teenagers and primary or secondary students are not considered.
- Fourteen included studies, many of them opinion or perception studies and several with samples of 15 to 16 students, cannot establish that over-reliance caused a decline rather than accompanied one.
- No risk-of-bias appraisal, quality rating, or inter-rater agreement statistic is reported, so each study's weight is left to the reader.
- The favored mechanism — reliability judgment failing first, capacity eroding after — is asserted rather than tested; no included study measures judgment accuracy against later cognitive performance.

## Citation

Zhai, C., Wibowo, S., & Li, L. D. (2024). [*The effects of over-reliance on AI dialogue systems on students' cognitive abilities: a systematic review*](https://doi.org/10.1186/s40561-024-00316-7). *Smart Learning Environments, 11*(1), article 28.
