---
title: "Encouraging the use of generative AI for closed-book test preparation: effects on student assessment performance and perceptions"
created: "2026-11-30T07:14:43-05:00"
updated: "2026-12-15T15:30:00-05:00"
type: article
authors: ["Zhang, L.", "Ling, G. C.", "Liu, F."]
published: "2026"
venue: "Microbiology Australia, 47(4), 351–357"
source_url: https://doi.org/10.1071/MA26042
doi: "10.1071/MA26042"
sources: ['raw/papers/zhang-closed-book-test-preparation-genai-2026.md']
source_depth: full text
confidence: high
evidence_context: educational
research_method: [quasi-experiment, survey]
page_kind: [evaluation]
level: [undergraduate, higher ed]
audience: [instructors, curriculum designers, researchers]
discipline: [biology education]
technology: [generative-ai, llm]
assessment: [summative-assessment, learning-gains, self-report-measures, academic-integrity]
pedagogy: [retrieval-spacing-interleaving, self-regulated-learning]
methods: [quantitative-research]
foundations: [ai-literacy]
ethics: [trust-calibration]
connected_concepts: [generative-ai, summative-assessment, retrieval-spacing-interleaving, self-regulated-learning, assessment-validity, student-experience, trust-calibration, biology-education]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-11-30"
    agent: hermes-agent
---

> **Synthesis:** Zhang et al. (2026) compared two consecutive cohorts of a third-year [[undergraduate-education|undergraduate]] immunology course that sat closed-book tests of identical format; before the second test the later cohort was encouraged to work through structured review questions with Microsoft Copilot while the earlier cohort was not. Test 2 marks were similar in the two years, with no statistically significant difference, and Test 1, sat before any encouragement, already favored the later cohort. In the follow-up survey, most respondents agreed that GenAI can support learning of complex scientific concepts but only a minority said it improved their recall. The design is a year-on-year cohort comparison, not a trial, and it finds no detectable performance gain from encouraging the tool.

A closed-book test measures retrieval with the prompt removed, which is close to the support a conversational assistant supplies on demand. Institutions therefore have to decide whether [[generative-ai|generative AI]] belongs in revision, and most published studies in the area report perceptions, use patterns and attitudes rather than what happens to marks. [[biology-education|Immunology]] is a hard test case for the optimistic reading: the material is mechanism-heavy, and answering a question means holding several interacting pathways in mind at once.

## Key Findings

- **Encouraging Copilot did not change Test 2 marks.** Mean 14.31 in 2025 (n = 98) against 14.60 in 2026 (n = 96), medians 14.13 and 14.88, compared by two-tailed unpaired t-test with Welch's correction; the difference was not statistically significant at P < 0.05.
- **This is a cohort comparison, not a controlled trial.** Students were not randomly assigned: the 2025 and 2026 classes are different groups taught a year apart. The authors' statement that encouragement was the only planned difference records what the teaching team intended to vary, not everything that did, and no design feature separates Copilot's influence from cohort ability, item differences, or the wider availability of GenAI by 2026. The result describes two cohorts; it does not estimate what Copilot did.
- **Test 1 already favored the later cohort.** Mean 14.19 in 2025 (n = 98) against 15.12 in 2026 (n = 97), medians 14.50 and 15.50, again not significant, with the 2026 class already shifted toward Distinction and High Distinction before Copilot was introduced.
- **Grade distributions moved without reaching significance, in both tests.** Test 2 showed fewer Pass grades and more Credit and High Distinction in 2026; Test 1 showed more High Distinction and Distinction; Fisher's exact test found the proportion of students in each grade category not significantly different between years in either test.
- **Students endorsed GenAI in general more than they credited it with their own learning.** 78% agreed or strongly agreed that GenAI tools can be useful for learning complex scientific concepts if used properly (5% disagreed, 17% neutral), but 53% said Copilot helped them understand the module's immunology concepts and 39% said it improved their recall or application of key mechanisms.
- **Caution, not confidence, characterized their use of the tool.** 34% agreed they generally trusted Copilot's explanations, 71% were concerned it could provide incorrect or misleading information, and 49% felt confident [[trust-calibration|recognizing when it might be wrong]].

## What the design can and cannot attribute

Both cohorts got the same structure: 24 lectures and 8 practical classes or tutorials, two closed-book tests each marked out of 20 and worth 20% of the final mark, Test 1 covering lectures 1–6 and Test 2 covering lectures 7–12. The test papers followed one blueprint in both years, 10 multiple choice plus 3 short answer questions for Test 1 and 5 multiple choice plus 3 short answer questions for Test 2, and the authors describe the questions as identical in format and similar in difficulty.

Test 1 does the most work here, because it is a pre-intervention measurement on the same population that later sat Test 2. Had the 2026 class entered at the same level, with Copilot the only thing separating their revision, the Test 2 gap should have exceeded the Test 1 gap. It did not: the earlier test showed the wider mean difference, and the grade shift ran in the same direction. The authors reach the same conclusion, noting that higher grades were already appearing before the intervention and that Test 2's movement into Credit and High Distinction cannot be attributed to Copilot alone.

The comparison also rests on assumptions the paper does not test. Different questions were used each year, so [[assessment-validity|comparability]] is a judgment about format and intended difficulty rather than demonstrated equivalence, and no item-level equating analysis is reported. Participation was voluntary and Copilot use was neither required nor logged, so the group is defined by permission rather than behavior. With 96 to 98 students per test per cohort, only a fairly large difference would reach significance: the null rules out a substantial improvement, not any improvement.

## A perception–performance gap

The survey, the study's only window on [[student-experience|student experience]], asked about a general proposition and about each student's own use, and the 78% against 53% against 39% sequence is the most informative result in the paper. Endorsement of GenAI as a category survives contact with the course; the claim that it helped with *these* concepts, and more sharply that it helped recall and apply mechanisms, does not. The authors read the first figure as the tool's capacity to give instant feedback and the later ones as students' recognition that instant explanation is not the same as reproducing a pathway under exam conditions.

That matches what a [[summative-assessment|closed-book assessment]] demands: a student answering a short-answer question on complement activation or T-cell signaling must select, sequence, and articulate mechanisms without prompting. The trust items point the same way, with a third trusting the explanations while nearly three-quarters worried about accuracy and only half feeling able to catch an error. Students were using a tool they did not fully trust and did not fully credit.

The survey cannot support more than this. Responses were anonymous and perceptions were never linked to marks, so the study cannot say whether the students who found Copilot most useful were the ones whose marks rose. The gap is between two aggregate pictures, not a measured relationship.

## Why encouragement is a weak intervention

What the 2026 cohort received was a set of review questions it already had in 2025 plus an encouragement to bring Copilot to them. That leaves the mechanism of any benefit to student choice, and the mechanism of any harm there too. [[retrieval-spacing-interleaving|Retrieval practice]] works because the attempt to produce an answer from memory is the learning event; an assistant consulted at the point of confusion can supply the answer in place of that attempt. Nothing records which use occurred, and the authors list untracked frequency and extent of use as a plausible reason for the null result.

There is also a mismatch between where the tool helps and where the mark is earned. Copilot is most useful at the moment a student is stuck, which is exactly when the struggle the exam will later test is available. A student can finish a review set feeling each question was understood while having practiced reading explanations rather than generating them. The survey pattern, strong general endorsement with weaker claims about understanding and weakest about recall, is consistent with that use, though the study does not observe study behavior. [[self-regulated-learning|Self-regulation]] is the variable the intervention assumed and never measured.

The result is therefore not evidence that GenAI cannot support learning. It is evidence that a permission attached to an existing worksheet does not restructure what students do with it.

## What this means for practice

- **Instructors.** If the aim is exam performance rather than reassurance, attach the tool to a defined step: students write an unaided answer, then use Copilot to check it, with the unaided attempt visible. Encouragement alone leaves the retrieval attempt optional.
- **Curriculum designers.** Sequence review sets so the AI-facing moment comes after recall rather than instead of it, and specify which use is expected, since these students were encouraged to use the tool but never told how to use it.
- **Assessment designers.** Measure the cohort before the intervention before attributing a grade shift to any teaching change. This study ran that check and it failed, which is what made the Test 2 grade movement uninterpretable.
- **Administrators.** Treat year-on-year grade improvement as weak evidence for an AI initiative: here the later cohort was already ahead on a test written before the intervention, and every grade-category comparison came back non-significant.

## Limitations

- The design compares two consecutive cohorts with no random assignment, so cohort-related differences cannot be excluded.
- Copilot use was encouraged rather than required and was not tracked, so variation in individual use may explain why no difference appeared.
- The survey was anonymous, so perceptions could not be matched to performance and the study cannot say whether positive perceptions tracked better marks.
- Only 59 of 96 students responded (61%), and students who used Copilot less may have been less likely to complete it, leaving representativeness uncertain.
- Different questions were used each year, so comparable difficulty rests on the authors' judgment of format and content coverage rather than a reported equating analysis.
- The evidence comes from one third-year course at one [[higher-ed|university]] using one tool, and the authors suggest the picture may differ in earlier courses where students are less able to judge the tool's accuracy.

## Citation

Zhang, L., Ling, G. C., & Liu, F. (2026). [*Encouraging the use of generative AI for closed-book test preparation: effects on student assessment performance and perceptions*](https://doi.org/10.1071/MA26042). *Microbiology Australia*, 47(4), 351–357.
