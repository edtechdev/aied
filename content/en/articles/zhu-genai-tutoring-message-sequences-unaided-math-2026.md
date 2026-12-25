---
title: "Generative AI tutoring design, lexically defined message sequences, and unaided mathematics performance: a secondary analysis of open classroom data"
created: "2026-12-25T09:06:58-05:00"
updated: "2026-12-25T09:06:58-05:00"
type: article
authors: ["Zhu, W.", "Zhang, Y."]
published: "2026-12-23"
venue: "Frontiers in Psychology"
doi: "10.3389/fpsyg.2026.2016954"
source_url: "https://doi.org/10.3389/fpsyg.2026.2016954"
sources: ['raw/papers/zhu-genai-tutoring-message-sequences-unaided-math-2026.md']
source_depth: full text
confidence: medium
evidence_context: educational
page_kind: [evaluation]
research_method: [secondary analysis]
discipline: [math education]
level: [secondary]
audience: [instructors, researchers, educational technology developers]
foundations: [critical-thinking]
pedagogy: [help-seeking, problem-solving]
technology: [generative-ai, intelligent-tutoring, llm]
assessment: [learning-gains, assessment]
methods: [quantitative-research]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-25"
    agent: hermes-agent
---

> **Synthesis:** Zhu and Zhang (2026) reanalyzed conversation logs from a [[secondary-education|secondary]] [[math-education|mathematics]] trial in Türkiye to ask whether two patterns in student messages during [[generative-ai|generative AI]] practice predicted scores on later problems solved without AI. Working from linked student-problem records for 505 students in 27 classes, lexical rules tagged student turns as [[help-seeking|help-seeking]], mathematical content, or answer-oriented. The GPT Tutor interface raised help-then-content sequences and lowered repeated answer requests compared with GPT Base, but after adjusting for how many messages students wrote and what they contained, the sequence rates added almost nothing to predicting unaided performance. The authors conclude that observable conversation patterns are not a proxy for learning, and that [[intelligent-tutoring|tutoring]] evaluations need matched unaided assessments before making claims about mechanisms.

## Key Findings
1. **The Tutor interface changed how students wrote.** Tutor students wrote nearly twice as many messages per problem and nearly three times as many containing mathematical content as Base students, with far fewer answer-oriented turns.
2. **Help followed by math was rare but more common in Tutor.** Help-then-content sequences appeared in about one in nine Tutor records against one in fifty Base records, though differing wording between arms may affect detection.
3. **Conversation patterns did not predict unaided scores.** Adding both sequence rates to a model that already held message counts and content shares changed explained variance by less than a tenth of a percent.
4. **Habitual math content tracked achievement; shifts within a student did not.** Students whose messages usually contained more mathematical content scored higher on unaided problems, but a student writing more content than usual on one problem was not.
5. **More help requests and longer chats went with lower scores.** After adjustment, students who asked for more help and wrote longer conversations scored lower, consistent with reaching for assistance on problems the covariates could not capture.
6. **Lexical categories are a measurement layer, not a mechanism.** About half of all student messages fell outside the defined categories, and the authors warn that a missing label does not mean the activity was absent.

## What the reanalysis did

The source data came from a 2023 study of two [[llm|GPT-4]]-based tutoring interfaces and a no-AI control, run in one Turkish high school across three grades for mathematics over four sessions in fall 2023. Zhu and Zhang linked practice conversations to the matched [[assessment|unaided examination items]] students solved later, yielding 4,265 records from 505 students in 27 classes. Deterministic English and Turkish lexical rules labeled each student message as help-related wording, mathematical content, answer-oriented wording, or other. The study then computed two [[help-seeking|help-seeking]] sequences, help followed by mathematical content and answer after answer, and added their rates to nested regression models that already controlled for baseline GPA, message quantity, message composition, and problem, teacher, and grader fixed effects, with class-clustered inference. An aggregate-score comparison retained the no-AI control group from the original trial.

## What the models showed

The Tutor arm averaged 6.18 student messages per analyzed problem against 3.40 in Base, and its messages contained more mathematical content (23.2% versus 8.0% of turns) and less answer-oriented language (9.7% versus 29.0%). Help-then-content appeared in 11.3% of Tutor records and 1.9% of Base records, but Base's sparse positive events came from only 25 students. In the nested models, adding both sequence rates raised R-squared from 0.3530 to 0.3536, and neither coefficient gave clear evidence of an association with unaided scores. At student level, the share of mathematical-content messages correlated at 0.167 with unaided scores; the within-student coefficient was 0.0015 with an interval spanning zero. Log message count and help-message share carried negative coefficients, which the authors read as students seeking more assistance on harder problems, not as evidence that help harms learning.

## Why the sequences fell short

The authors are careful about what a null sequence result means. It could reflect a weak underlying relationship, scarce events in Base, measurement error from lexical rules applied to conversational phrasing, or residual confounding by item difficulty. Because a transition needs both student turns labeled correctly, the measurement error is doubled, and a different lexical convention in one arm can shift the contrast without any change in behavior. Selection is a further concern: about 61.7% of matched Base records and 85.6% of matched Tutor records survived linkage and GPA exclusions, so the analyzed problems may differ in difficulty or in why a student stayed in conversation. The dataset also describes two GPT-4 interfaces as implemented in 2023, not contemporary systems, and the authors explicitly do not claim the original designs helped or harmed learning.

## What this means for practice

- **Instructors.** Evaluate what a student contributes in a tutoring chat, such as justifying a step, explaining an error, or comparing solutions, rather than counting messages or time spent with the tool.
- **Educational technology developers.** Instrument [[intelligent-tutoring|tutoring interfaces]] to capture reasoning moves and make the limits of any lexical or automated category visible wherever teachers see dashboards.
- **Researchers.** Pair conversation analytics with matched unaided assessments and pre-validated process measures before interpreting a pattern as a cognitive mechanism.
- **Institutional leaders.** Treat more chat activity as neither evidence of engagement nor evidence of learning when reviewing tutoring tools for adoption.

## Limitations

- The analysis is a secondary, unregistered exploratory study of one school's fall 2023 data in three grades and four sessions, covering two GPT-4-era interfaces rather than current systems.
- Lexical rules in English and Turkish left about half of student messages unclassified, and detection may differ between arms, so category counts cannot be read as behavior frequencies.
- Analysis was restricted to records with usable examination mappings and GPA, retaining about 61.7% of Base and 85.6% of Tutor matched records, which introduces behavior-based selection.
- Help-then-content events were sparse (11.3% of Tutor and 1.9% of Base records), and no coefficient survived multiplicity adjustment across the reported models.
- Inference clustered 27 classes, and the study did not measure the quality of the assistant's replies or validate the lexical categories against a semantic reference sample.

## Citation

Zhu, W., & Zhang, Y. (2026). [*Generative AI tutoring design, lexically defined message sequences, and unaided mathematics performance: a secondary analysis of open classroom data*](https://doi.org/10.3389/fpsyg.2026.2016954). *Frontiers in Psychology*, 17, 2016954.
