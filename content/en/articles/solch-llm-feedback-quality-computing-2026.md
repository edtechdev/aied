---
title: "Can LLMs match human tutors? An empirical evaluation of feedback quality for text exercises in computing education"
created: "2026-12-27T05:35:00-05:00"
updated: "2026-12-27T05:35:00-05:00"
published: "2026"
type: article
sources: ["raw/papers/solch-llm-feedback-quality-computing-2026.md"]
authors: ["Maximilian Sölch", "Dominik Remo", "Lara Dvorsek", "Maximilian Anzinger", "Stephan Krusche"]
venue: "Computers and Education: Artificial Intelligence"
doi: "10.1016/j.caeai.2026.100708"
source_url: "https://doi.org/10.1016/j.caeai.2026.100708"
evidence_context: educational
page_kind: [evaluation]
research_method: [case study]
methods: [quantitative-research]
discipline: [cs education]
level: [higher ed]
audience: [instructors, researchers]
foundations: [human-ai-collaboration]
pedagogy: []
technology: [llm, generative-ai, human-in-the-loop-ai]
assessment: [ai-feedback-quality, feedback, formative-assessment, automated-assessment, rubrics]
ethics: []
institutions: []
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-27"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Sölch and colleagues (2026) compared expert-rated [[ai-feedback-quality|feedback quality]] from human tutors, an [[llm|LLM]] (GPT-4o), and CoFee, a reuse system that assigns earlier tutor comments to similar answers, on 100 student submissions from four conceptual software engineering exercises. Two instructors rated the [[feedback|feedback]] from the three sources, masked and in randomized column order, on correctness, actionability, tone, and completeness. Both the LLM and the tutors were rated well above CoFee on every metric, and the LLM was rated above the tutors on tone, actionability, and completeness. On correctness the advantage was small and inconsistent across the two raters. The authors present the LLM as a drafter whose output tutors check for accuracy, and stress that the study measured expert-rated quality, not student learning.

## Key Findings

1. Both LLM and tutor feedback were rated higher than CoFee on all four quality metrics.
2. LLM feedback received higher ratings than tutor feedback on tone, actionability, and completeness.
3. Correctness was the narrowest contrast: the LLM's pooled advantage appeared for only one rater and two of four exercises.
4. LLM feedback bundles were far longer than tutor and CoFee bundles, and the length analyses tied the actionability and completeness advantages partly to that extra length.
5. Tone was the one advantage that survived both length adjustment and a comparison restricted to bundles of comparable length.
6. In the pooled analysis, LLM feedback was non-inferior to tutor feedback on all four metrics, though that exploratory test failed for one rater on correctness.
7. Both raters said the LLM column was sometimes recognizable from its length and structure, so the source masking was imperfect.

## Three sources, one masked rating session

The authors sampled 100 submissions from four conceptual software engineering exercises at a large European technical university. The 103 candidate exercises were filtered to 29 individually graded ones and then narrowed to the lowest-scoring, so submissions would contain errors. Tutor comments came from 43 tutors across two course offerings. GPT-4o, a [[generative-ai|generative AI]] model at a pinned snapshot, answered every submission once, zero-shot, from a prompt carrying the problem statement, example solution, grading instructions, and style guidance. CoFee, trained on 15 prior submissions per exercise, suggested feedback for 75 of the 100, and tutor feedback was displayed in its place for the other 25. Two instructors rated every bundle from all three sources, setting [[automated-assessment|automated assessment]] against a human baseline, giving 2400 observations collected over several months.

## Where the LLM was rated higher

The four metrics are the functions that the [[formative-assessment|formative assessment]] literature assigns to feedback. Mean ratings ranked the LLM first on all four metrics, from 3.54 on correctness to 4.34 on tone, with tutors in the middle and CoFee lowest. Cumulative link mixed models found all twelve pairwise contrasts significant. The LLM–tutor odds ratios were largest for tone and actionability, moderate for completeness, and smallest for correctness at 1.61. Rater agreement was moderate for correctness and substantial for tone, and the models fit worst on correctness, where source explained only a small share of rating variance. The pooled non-inferiority test, whose margin and testing order were set during analysis rather than preregistered, held on all four metrics. That verdict rested on one rater for correctness. The other rater's contrast favored the tutor, and non-inferiority failed for that rater at a lower bound of 0.51.

## Length, prompt overlap, and the shape of the gap

LLM bundles averaged 99.6 words against 16.8 for tutors and 8.7 for CoFee, and every LLM item carried a comment where tutors commented on about half the passages they marked. Adding length as a covariate removed the significance of the LLM advantage on actionability, completeness, and correctness. Restricting the comparison to overlapping bundles of 26 to 94 words left only tone significant. Within each source, longer feedback earned higher actionability and completeness ratings for tutors and CoFee, while correctness was unrelated to length; inside the LLM's longer output, extra length slightly lowered tone. The prompt also shared vocabulary with the [[rubrics|grading rubric]], telling the model to be actionable, specific, constructive, and balanced, though no criterion addressed correctness and a per-item word limit worked against completeness. CoFee's ratings were also flattered by the 25 tutor substitutions; refitting on the 75 genuine suggestions lowered its means further.

## What expert ratings do not establish

The outcome is expert-rated quality, not learning, uptake, or revision quality, and the authors repeatedly mark the difference. Correctness bundled factual accuracy with the plausibility of the points a feedback item awarded, so the design cannot separate scoring behavior from textual advice. Correctness ratings of 1 or 2 were given to 23.5% of LLM bundles and 36% of tutor bundles, so pooled non-inferiority does not mean the explanations were sound throughout. The authors raise an eloquence-bias concern: the LLM's advantage concentrated on metrics that reward fluent structure, and its weakest showing was where errors matter most. Their reading is a [[human-ai-collaboration|division of labor]] rather than replacement, with [[human-in-the-loop-ai|human oversight]] reserved for correctness and high-stakes [[assessment|assessment]].

## What this means for practice

- **Instructors.** Treat an LLM draft as a prompt for your own judgment: check factual claims and allocated points before students see them, and use the model's structure as a model for the feedback you write.
- **Instructional designers.** Build the checking step into the workflow and keep a human to verify accuracy, because the measured gains sit on explanation and tone rather than on correctness.
- **Educational technology developers.** Benchmark against reuse-based baselines and report feedback length separately, since longer output partly explains the perceived quality gain.
- **Faculty developers.** Consider model output as tutor-training material for turning a grade into guidance, while noting that this use was proposed rather than tested.

## Limitations

- One institution, four software engineering exercises chosen for low scores, and 100 submissions rated by two instructors, so transfer to other disciplines and exercise types is untested.
- Both raters belonged to the research group that built the tool and feedback pipeline, and correctness agreement between them was only moderate.
- Source masking was not verified: both raters recognized LLM text by its length and structure, and the prompt's style criteria overlapped the rubric.
- No student learning, uptake, or revision outcome was measured, and correctness ratings mixed textual accuracy with point allocation.
- The article is an in-press journal pre-proof; volume, issue, and final pagination were not assigned at the time of writing, and the text may differ from the typeset version.

## Citation

Sölch, M., Remo, D., Dvorsek, L., Anzinger, M., & Krusche, S. (2026). [*Can LLMs match human tutors? An empirical evaluation of feedback quality for text exercises in computing education*](https://doi.org/10.1016/j.caeai.2026.100708). *Computers and Education: Artificial Intelligence*, 100708. https://doi.org/10.1016/j.caeai.2026.100708
