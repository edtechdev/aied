---
title: "Evaluating the impact of an AI-integrated learning platform on student performance: a quasi-experimental study"
created: "2026-12-21T14:19:29-05:00"
updated: "2026-12-21T14:19:29-05:00"
published: "2026-03-16"
type: article
authors: ["Madina Yermaganbetova", "Arailym Ashimbekova", "Dinara Kaibassova", "Riza Akhitova", "Elmira Dyussembina"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1792353"
source_url: "https://doi.org/10.3389/feduc.2026.1792353"
evidence_context: educational
page_kind: [evaluation]
research_method: [quasi-experiment]
methods: [mixed-methods-research, quantitative-research]
discipline: [design education]
level: [higher ed, undergraduate]
audience: [instructors, instructional designers, researchers]
pedagogy: [self-regulated-learning]
technology: [generative-ai, adaptive-learning]
assessment: [automated-assessment]
ethics: [privacy]
sources: ["raw/papers/yermaganbetova-evaluating-impact-integrated-learning-platform-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [adaptive-learning, automated-assessment, cognitive-load-theory, differential-effects-across-learner-groups, generative-ai, human-in-the-loop-ai, metacognition, mixed-methods-research, privacy, quantitative-research, self-regulated-learning]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Yermaganbetova et al. (2026) tested whether an AI-integrated course platform improved student learning in a practice-oriented digital skills course in [[higher-ed|higher education]]. The study was a non-randomized pretest-posttest [[mixed-methods-research|mixed-methods]] comparison of 120 [[undergraduate-education|undergraduates]] at one Kazakhstani university, with an experimental group working in the platform and a control group following the standard curriculum for one academic module. The platform combined [[generative-ai|generative AI]] question generation with hints, rubric-based [[automated-assessment]] of practical work, and [[adaptive-learning|adaptive]] task recommendations, while instructors approved final grades. Knowledge-level distributions shifted upward in the experimental group, and a Bowker test rejected symmetry between the before-and-after classifications; students also rated usability, adaptivity, and support for [[self-regulated-learning|self-regulation]] positively. The [[quantitative-research|quantitative]] test compares one group's distribution over time rather than the two groups directly, and the arms differed in practice time, so the gain cannot be attributed cleanly to the platform. Platform [[privacy]] protections are described in a single sentence rather than tested.

## Key Findings

1. **Post-course knowledge levels were more favorable in the platform group.** Its students were more often classified in the top two bands and less often in the bottom two than control students.
2. **The experimental group's own before-and-after table changed asymmetrically.** A Bowker test on the five-band transition matrix rejected symmetry, which the authors read as systematic improvement.
3. **Students rated usability and adaptivity highly.** Most respondents called the interface intuitive, the materials clear, and the task recommendations helpful at their level.
4. **Prompt automated feedback was valued.** Students said automated comments and quick grading let them correct mistakes promptly.
5. **Self-regulation is reported as a perception rather than measured.** The paper describes dashboards and feedback supporting planning and monitoring, but presents no pre-post self-regulation instrument data.
6. **Gains were uneven for the lowest prior-knowledge students.** The authors report limited progress among students who began in the low and very low bands.
7. **The comparison is against baseline teaching alone.** Control students received no additional practice, so the finding concerns the module relative to standard instruction.

## What the platform did, and how it was tested

Two intact cohorts of second-year undergraduates took the "3D modeling" course in the "Media Technologies" program at Astana IT University: 62 used the platform and 58 followed the standard curriculum of lectures, practical exercises, and a final LMS-based test. The intervention ran 8 weeks, with a 90-min lecture and a 120-min practical session each week, plus two or three AI-enhanced tasks for the experimental group. ChatGPT (GPT-3.5 and GPT-4) generated randomized questions with hints and adaptive feedback, and Gemini scored practical assignments against analytic rubrics and graded final tests, with instructors approving grades. Outcomes were 40 questions on Blender skills, rubric-scored practical work, final grades, and a questionnaire reported at Cronbach's α = 0.87. The plan named paired t-tests, a Bowker test, effect sizes with 95% confidence intervals, and thematic analysis.

## What the results show

Both groups began low: no student was classified as high, and the experimental group was 40.32% very low and 33.87% low. Afterwards, 8.06% of experimental students were high and 27.42% above average, against 3.45% and 12.07% of controls, while 6.45% of the experimental group remained very low against 17.24% of controls. The Bowker statistic on the experimental transition matrix reached 43.77 with 10 degrees of freedom and p ≈ 0.0000036, rejecting symmetry. All 62 experimental students answered the survey: 87% called the interface intuitive, 82% found the materials clear, 76% credited the adjustment to their individual level, 79% valued automated comments and prompt grading, 74% reported more active engagement, and 85% were satisfied and would recommend it. The authors treat scores and ratings as mutually supporting while noting that no correlation was tested.

## Why the gain is hard to attribute

The paper is candid that the arms differ in more than the platform: the control group completed no additional applied or scenario-based assignments, so extra practice time as well as adaptive support separates them. The reported test is within the experimental group, not a comparison of posttest distributions, and the planned t-tests, effect sizes, and intervals never appear as numbers. [[cognitive-load-theory|Cognitive load]] serves as an interpretive lens, with no load measure taken. The self-regulation claims lean on the survey and on the authors' reading of dashboards. [[human-in-the-loop-ai|Instructor oversight]] applied to both arms: control final tests also used Gemini, so the comparison isolates the practice layer rather than AI grading. The [[metacognition|metacognitive]] account fits cognitive load theory but cannot be separated from extra rehearsal, and uneven gains at the low end hint at [[differential-effects-across-learner-groups|differential effects]] the authors tie to weaker self-regulation.

## What this means for practice

- **Instructors.** Treat the platform as an extra practice layer with a human approval step, not a substitute for teaching; students in the control arm did no extra work.
- **Instructional designers.** Pair automated rubric scoring with named instructor sign-off and tell students who holds the final say, as this workflow did.
- **Administrators.** Cost the added practice time and the instructor hours for grade verification before scaling; both were part of the effect measured.
- **Researchers.** Publish the between-group posttest comparison and the effect sizes the analysis plan promised; a single-arm symmetry test cannot carry the causal claim.
- **Educational technology developers.** Instrument the lowest prior-knowledge users first and design for the self-direction the platform assumes, since that is where gains thinned.

## Limitations

- Intact cohorts without randomization; equivalence was argued from pretest scores, age, and gender.
- One university, one cohort, one course, and 8 weeks, which limits external validity.
- The control group received no additional practice, so time on task is confounded with platform use.
- Reported statistics stop at the Bowker test; no t values, effect sizes, or intervals are given.
- Motivation and self-regulation rest on self-reported satisfaction items rather than a validated scale.
- Data were collected anonymously under a waiver of ethics approval, and privacy safeguards are described only as encryption and secure access protocols.

## Citation

Yermaganbetova, M., Ashimbekova, A., Kaibassova, D., Akhitova, R., & Dyussembina, E. (2026). [Evaluating the impact of an AI-integrated learning platform on student performance: a quasi-experimental study](https://doi.org/10.3389/feduc.2026.1792353). Frontiers in Education, 11, 1792353.
