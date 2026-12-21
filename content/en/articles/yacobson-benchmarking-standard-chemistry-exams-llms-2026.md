---
title: "Benchmarking AI on Standard Chemistry Exams: LLMs Still Underperform Compared to High School Students"
created: "2026-12-21T13:45:20-05:00"
updated: "2026-12-21T13:45:20-05:00"
published: "2026-03-28"
type: article
authors: ["Elad Yacobson", "Yael Schleifer", "Ziva Bar-Dov", "Shelley Rap", "Ron Blonder", "Giora Alexandron"]
venue: "Journal of Science Education and Technology"
doi: "10.1007/s10956-026-10310-y"
source_url: "https://doi.org/10.1007/s10956-026-10310-y"
evidence_context: educational
page_kind: [evaluation]
research_method: [design and evaluation study, secondary analysis]
methods: [benchmark]
discipline: [chemistry education, science education]
level: [secondary]
audience: [instructors, researchers, assessment designers]
foundations: [misconceptions]
pedagogy: [problem-solving]
technology: [llm]
assessment: [assessment-validity]
ethics: [multilingual-learning]
sources: ["raw/papers/yacobson-benchmarking-standard-chemistry-exams-llms-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [academic-integrity, assessment-validity, benchmark, bloom-taxonomy, chemistry-education, llm, misconceptions, multilingual-learning, problem-solving, prompt-engineering]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Yacobson et al. (2026) ask how well large language models handle a national chemistry examination written in Hebrew, relative to the high school students who actually sat it. They assemble a [[benchmark]] of 120 multiple-choice items drawn from fifteen years of the Israeli matriculation exam, test three commercial [[llm|large language models]] under two prompting conditions, and set the results against item-level records from the students who took the same exams. Every model scored below the student average, even with worked examples and step-by-step prompting, and model scores swung across exam years while student scores stayed stable. A regression on item features links lower accuracy to visual elements and to multi-step [[problem-solving]], with [[bloom-taxonomy|Bloom level]] and human item difficulty failing to predict model success. Expert review of the hardest items classified the errors, several of which echoed familiar student [[misconceptions]]. The authors frame the results as a case for [[assessment-validity]] and for attention to non-English contexts in [[multilingual-learning]] research.

## Key Findings
1. All three models scored below the high school student average under both prompting conditions.
2. Few-shot examples with step-by-step solutions improved ChatGPT and Claude but not Gemini.
3. Model accuracy varied widely across exam years and did not track the years in which students did well or poorly.
4. Questions containing a visual element were less likely to be answered correctly.
5. Questions requiring a multi-stage solution were the strongest negative predictor of model accuracy.
6. Expert review found errors of chemistry content knowledge, ignored constraints, internal contradictions, and incomplete reasoning.

## Constructing the benchmark and the comparison

The authors treat the national matriculation exam as an accepted operational definition of what [[chemistry-education]] expects of a [[secondary-education|secondary school]] graduate. The exam runs once a year with eight multiple-choice and six open-ended questions; the benchmark keeps only the multiple-choice items for automatic scoring, giving 120 items from the fifteen administrations between 2009-2023. Annual reports from the National Chemistry Teacher Center supplied item-level success rates and common mistakes for the 139,473 students who took the exam.

Prompting was kept simple. The three models (ChatGPT 4o, Claude 3.5 Sonnet, Gemini 1.5 Pro) saw all 120 questions with instructions in English. One condition was zero-shot; the other added eight worked examples outside the benchmark and a request for step-by-step solutions. Each model ran five times per condition and the majority answer counted; 73% of responses were unanimous. The authors avoided more advanced [[prompt-engineering|prompt engineering]] to approximate what ordinary users do.

## Where the models fell short

Across the 120 items the student average was 80.5% (SD = 12.01). ChatGPT answered 58% correctly zero-shot and 68% with worked examples; Claude 63% and 76%; Gemini 62% in both conditions. The strongest result (Claude with examples) still sat 0.37 standard deviations below the student mean, and the weakest (ChatGPT zero-shot) 1.87 below.

Student success was broadly consistent across exam years, while model success ranged from near or above 90% in some years to below 50% in others, with no discernible correlation between the two. A mixed-effects logistic regression on the better-performing answers, with the chatbot as a random intercept, confirmed part of this: a visual element (OR = 0.48, p = .008) and a multi-stage solution (OR = 0.23, p = .004) both lowered the odds of a correct answer, while item difficulty and [[bloom-taxonomy]] level were not significant. The model was significant overall (χ2 (6) = 25.94, p < .001) but explained little, with a McFadden pseudo R2 of .062.

## Reading the errors

The authors chose 17 items that every model failed in both conditions and where the gap to students was large; these averaged 80% student success. ChatGPT, the middle-performing model, produced solutions that two chemistry experts read together and coded bottom-up. Four patterns emerged: overlooking details in the question or answering a different question (47% of the reviewed items), reasoning that contradicted the final answer (41%), errors in chemistry content knowledge (29%), and partial solutions with missing steps (23.5%).

The content errors were domain-specific. One solution named water as a base because a reaction produced hydroxide ions, which the experts trace to the simplification that an acid is an H+ donor and a base an H+ acceptor; another repeatedly swapped oxidation and reduction. The authors note that these mistakes match misconceptions documented in chemistry education research and suggest that training corpora may contain student-written explanations.

## What the study adds

The study makes three contributions: a non-English benchmark in a morphologically rich language, a direct human comparison rather than a model leaderboard, and a mixed-methods account pairing regression with expert reading. The authors attribute the gap to weaker non-English training data, the demands of chemistry, and exam distractors built to catch student misconceptions. If a tutor cannot construct a coherent expert solution, cognitive apprenticeship assumptions about tutoring break down, and a grader who cannot solve an item should not be trusted to score it; yet the same weakness lowers the payoff to using a model for [[academic-integrity|cheating]].

## What this means for practice

- **Instructors.** Do not treat model accuracy as evidence of student-level mastery in chemistry, particularly on diagram-based or multi-step items; check a solution before learners see it.
- **Assessment designers.** Items with a visual representation and more than one reasoning stage remain hardest for current models, so concentrate there when writing tasks that demand genuine reasoning.
- **Researchers.** Compare models against item-level human performance and report year-to-year variation; an average hides swings that reverse the comparison in some years.

## Limitations

- Only the closed-form items were used, so the open-ended questions and the reasoning they reward are absent.
- The expert error analysis examined ChatGPT alone, on 17 items every model failed, so other error patterns may be missed.
- Prompts were in English while items were in Hebrew, only standard prompting strategies were tried, and the item-selection threshold was set manually.
- The benchmark covers one national exam in one language; only 29 items included a visual element, and model versions change quickly.

## Citation

Yacobson, E., Schleifer, Y., Bar-Dov, Z., Rap, S., Blonder, R., & Alexandron, G. (2026). [Benchmarking AI on Standard Chemistry Exams: LLMs Still Underperform Compared to High School Students](https://doi.org/10.1007/s10956-026-10310-y). Journal of Science Education and Technology, 35(5), 1261-1278.
