---
title: "GenAIT: an objective generative AI literacy test for high school students and its associations with LLM use and perceptions"
created: "2026-12-13T08:10:00-05:00"
updated: "2026-12-15T05:55:00-05:00"
type: article
authors: ["Brett Puppart", "Kristjan-Julius Laak", "Jaan Aru"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.2014414"
published: "2026-12-10"
evidence_context: educational
foundations: [ai-literacy]
technology: [generative-ai, llm, technology-acceptance-model]
assessment: [educational-measurement, assessment-validity, item-response-theory]
methods: [quantitative-research]
research_method: [instrument development, survey]
level: [secondary, k 12]
audience: [researchers, curriculum designers, instructors, administrators]
page_kind: [evaluation]
sources: ['raw/papers/puppart-genait-ai-literacy-test-high-school-2026.md']
confidence: high
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-13"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-14"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
---

> **Synthesis:** Puppart et al. (2026) argue that most checks of [[ai-literacy|AI literacy]] ask students how confident they feel, which measures a belief rather than knowledge, and so they built an 18-item multiple-choice test of conceptual knowledge about [[generative-ai|generative AI]]. The items cover technical, practical and human-impact content, and were tried on a large sample of Estonian [[secondary-education|high school]] students. The test measures one dominant scale and is reliable enough to compare classes or programs, though it is weak at telling apart students who score low. The striking result is how knowledge related to use. Students who reported using [[llm|chatbots]] more often, including for schoolwork, scored lower on the test, and favorable views of the tools said almost nothing about demonstrated understanding. The authors read frequent use with weak grasp of how the technology works as a risk of misplaced [[trust|trust]], and they warn that the test covers only the knowledge component of literacy, not skill or attitudes.

## Key Findings

1. **A short test can measure conceptual AI knowledge.** Eighteen scenario-based items on technical, practical and human-impact content separated students along one dominant scale.
2. **More use went with less understanding.** Students who reported using [[conversational-ai|chatbots]] more often, including for schoolwork, scored lower on the test.
3. **Favorable views said little about knowledge.** [[technology-acceptance-model|Perceived usefulness]] was barely associated with scores, and perceived ease of use said nothing at all.
4. **Technical content was the hardest.** Questions about how generative models produce output drew far fewer correct answers than practical or [[ethics|ethical]] questions.
5. **The test suits group comparisons, not individual labels.** It separates students around the middle of the scale and loses precision with low scorers.
6. **Prompt skill is not the same as understanding.** Getting a tool to produce output does not require knowing how it works, which is what the test captures.
7. **Adoption figures are not evidence of learning.** The authors argue a literacy program should be judged by demonstrated knowledge, not by how many students use the tools.

## How the test was built

The blueprint divided generative AI literacy into three content areas — how the technology works, how to use it, and how it affects people and society — and the items were written to probe documented [[misconceptions]] rather than a tool's interface. Most items are scenarios that ask a student to apply a concept, not recall a definition. Expert review checked relevance, clarity and coverage, and a small pilot preceded the main survey.

After screening out incomplete responses and students who failed attention checks or rushed the test, the authors kept a sample of more than seven thousand for [[assessment-validity|validation]]. The sample was split: half chose items, half tested the final 18-item form. Two items were dropped after review, and a handful of others were kept despite weak statistics because they covered content the authors wanted.

## What the scores show

The items behaved like a single scale, and a model that allows for guessing fit the data well. Reliability was adequate for comparing groups, but the test was built to measure most sharply around the middle of the range: a high score is a strong statement, while a low score is a weaker one. The authors recommend adding easier items before the test is used to make decisions about an individual student.

The content pattern was uneven. Technical questions about training data, tokens and how a model generates a response were answered correctly far less often than practical questions about prompting or human-impact questions about bias and authorship. Some wrong answers attracted more students than the correct one, which leaves open whether the wording misled them or a common misconception drew them.

The associations with use were small but consistent: more frequent use of chatbots, general or school-related, went with lower scores, and the pattern held after accounting for reasoning style and attention.

## What the pattern means for teaching

The paper's practical claim is about [[curriculum-design|curriculum]]. Operating a tool and [[prompt-engineering|writing a prompt]] are procedural skills a student can acquire without learning how output is produced, why it must be checked, or what its limits are. This sample appears to have picked up the procedures without the concepts, which argues for teaching foundational content — how models learn from data, why they produce confident errors, what data they are trained on — rather than tool operation alone.

The finding also complicates how a school reads its own adoption figures. Wide use and positive attitudes are not evidence that a literacy curriculum worked, and they may even be a warning flag when they travel with weak conceptual knowledge. A survey of confidence, or a count of accounts, will not catch that; a short knowledge test can. For [[educational-measurement|measurement]], the lesson is to match the instrument to the decision: a test of this kind supports comparisons between classes, [[k-12|schools]] or programs, and it does not support labeling an individual student, especially at the lower end.

## What this means for practice

- **Curriculum designers.** Build the technical strand around how models generate output, not around tool operation. Prompt technique can be learned without the mental model this test measures.
- **Instructors.** Treat confident, frequent use as a reason to check understanding, not as evidence of it. Ask students to explain how a model produces an answer before trusting their judgment of its output.
- **School leaders.** Judge an AI literacy initiative by demonstrated knowledge rather than adoption counts. A short pre- and post-test on conceptual items tells you more than sign-up numbers.
- **Researchers.** Use GenAIT for group comparisons and add easier items if a study needs to separate low scorers; precision below the middle is the instrument's known limit.
- **Policymakers.** Fund AI literacy as subject knowledge, including the technical strand, rather than as software training. The students in this sample could use the tools without understanding them.

## Limitations

- The test measures knowledge only. Skills, application in real tasks and the rest of the construct are outside its scope, so a score is one component of literacy.
- Attitudes may have leaked into items about ethics and society, and the authors cannot rule that out.
- The sample is one country's high school students from a single survey, so results may not generalize to other systems or age groups.
- The associations are correlational: the survey cannot say whether weak understanding leads to heavy use, whether heavy use displaces learning, or whether another factor drives both.
- Several items showed weak discrimination or misfit, and some students' reasoning was not probed, so wrong answers may reflect wording as much as misconception.

## Citation

Puppart, B., Laak, K.-J., & Aru, J. (2026). [GenAIT: an objective generative AI literacy test for high school students and its associations with LLM use and perceptions](https://doi.org/10.3389/feduc.2026.2014414). *Frontiers in Education*, 11, 2014414. https://doi.org/10.3389/feduc.2026.2014414
