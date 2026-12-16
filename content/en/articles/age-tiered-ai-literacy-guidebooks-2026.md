---
title: "Measuring Acceptance of Age-Tiered AI Literacy Guidebooks: A Developmentally Informed Study of K-12 Students and Teachers"
doi: "10.1016/j.caeai.2026.100661"
created: "2026-09-13T11:05:00-04:00"
updated: "2026-12-16T03:20:22-05:00"
type: article
foundations: [ai-literacy, curriculum-design, teacher-role]
technology: [adaptive-learning, generative-ai, technology-acceptance-model]
assessment: [educational-measurement]
methods: [quantitative-research, mixed-methods-research]
ethics: [equity-in-ai-education]
research_method: [instrument development, survey]
discipline: [stem education, teacher education]
audience: [instructors, curriculum designers, researchers, policymakers, instructional designers]
level: [primary education, secondary, k 12]
page_kind: [framework]
sources: ['raw/papers/age-tiered-ai-literacy-guidebooks-2026.md']
confidence: high
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-16"
    agent: hermes-agent
---

> **Synthesis:** Wang, Chuang, and Wu (2026) evaluate the reception of an age-tiered AI literacy resource, the AI Learning Application Guidebook, built for Taiwan's school system in two editions: an Elementary edition for younger learners with scaffolded, platform-based, non-generative activities, and an Advanced edition for older learners with authentic applications, ethical reasoning, and supervised [[generative-ai|generative AI]] use. In a single post-exposure survey of 831 participants (students and teachers), split-sample factor analysis supports a four-factor [[technology-acceptance-model|acceptance]] structure of Performance Expectancy, Effort Expectancy, Perceived Playfulness, and Behavioral Intention, with measurement invariance holding across the two student editions while [[teacher-role|teacher]] data remain exploratory. The Elementary cohort reported significantly higher levels on all four constructs than the Advanced cohort, and perceived playfulness was the strongest correlate of behavioral intention in both groups. The authors are unusually blunt about the limits: the study measures short-term acceptance of [[ai-literacy|AI literacy]] materials after roughly 30 minutes of exposure, not [[learning-gains|learning gains]], ethical competence or actual use.

## Key Findings

1. **A four-factor acceptance structure holds across two age-tiered student editions.** Performance expectancy, effort expectancy, perceived playfulness and behavioral intention survived split-half exploratory and confirmatory analysis, with items loading on their intended factors and about two-thirds of the variance explained.
2. **Reliability and convergent validity were strong, but playfulness and intention overlap.** Composite reliability and average variance extracted were strong in both student and teacher samples, yet the playfulness–intention correlation was high enough that the two constructs may not be fully distinct.
3. **The overlap is partly an item-wording artifact.** Dropping two broader playfulness items that referenced perceived helpfulness and learning-with-AI support reduced that overlap, but the full 18-item instrument stayed the primary model because it was theoretically specified.
4. **Younger learners rated the materials higher on every construct.** The Advanced group scored significantly lower than the Elementary group on performance expectancy, effort expectancy, perceived playfulness and behavioral intention alike.
5. **Perceived playfulness carried the largest association with intention, and the coefficients are inflated.** Playfulness was the strongest predictor of intention, but the authors caution that an implausibly large path estimate in the younger group reflects overlapping predictors and suppression, not an effect size.
6. **Usefulness mattered for older learners only.** Performance expectancy predicted intention in the Advanced cohort but had no detectable effect among Elementary students, while effort expectancy predicted intention in neither group even though both expectancy constructs fed playfulness.
7. **[[qualitative-research|Qualitative]] feedback asks for age-sensitive, bilingual, [[multimodal|multimodal]] and more explicit ethics.** Teachers and students wanted materials aligned with age level, consistent bilingual terminology, ethics content made explicit through reflection questions and real-world scenarios, and visual, interactive formats such as animations and [[self-assessment|self-assessment]] quizzes.

## What the Study Actually Built and Measured

The guidebook translates UNESCO's guidance on generative [[ai-education|AI in education]] into classroom materials for Taiwan's K-12 context, aligned with the Ministry of Education's AI Education Action Plan and Digital Learning Enhancement Program and with the structure of the national [[adaptive-learning|Adaptive Learning]] Platform. An editorial committee of in-service teachers from multiple subject areas worked with educational technology and AI education experts over an iterative cycle of expert review, classroom piloting and revision. The Elementary edition introduces human-centered mindsets, digital citizenship and AI ethics through age-appropriate texts and activities that stress safe use, fact-checking, [[bias-mitigation|fairness]] and copyright awareness; the Advanced edition adds critique of data and algorithms, ethical reasoning on real or hypothetical cases, and inquiry or design tasks linking technical understanding with social responsibility.

Implementation followed the policy age threshold rather than random assignment. Elementary students (Grades 3 to 6; 274 participants, 34.5% of the student sample) read the guidebook collectively under teacher guidance, while secondary students (Grades 7 to 12; 520 participants, 65.5%) read individually in computer labs. Each session lasted about 30 minutes and was immediately followed by an online [[self-report-measures|questionnaire]], so the data capture first-exposure perceptions rather than perceptions formed through sustained use. The 37 teachers, spread across elementary, [[secondary-education|junior high]] and senior high levels, completed the same instrument after facilitating or preparing with the materials, providing an educator perspective and preliminary cross-role checks rather than a fully powered invariance test.

## Interpreting Edition-Linked Differences

Because student age, guidebook edition and facilitation mode were systematically aligned, the authors read the latent-mean pattern as edition-linked cohort differences rather than as developmental change or isolated material effects. Their tentative interpretation is that the Elementary cohort responds well to narrative, visual and curiosity-oriented design, whereas the Advanced cohort evaluates materials more critically against task relevance, cognitive challenge and transparent discussion of AI applications and risks. Supplementary checks found negligible substantive differential item functioning across age groups, with the largest total pseudo-R-squared change at .008, but invariant or low-variation response patterns were more common among Elementary students, and the PE difference weakened once those respondents were excluded.

The high explained variance is treated as a caution rather than a headline. Common method variance could not be ruled out, no marker variable was available, all items were positively keyed, and the PP to BI path is entangled with the construct overlap described above. On the qualitative side, the authors are explicit that participants perceiving ethical themes as visible and discussable is not evidence of gains in [[ethics|ethical]] understanding or reasoning.

## Implications and Limits

Two implications are drawn. First, age-tiered [[ai-literacy|AI literacy]] materials should pair explicit ethical content with developmentally appropriate presentation: concrete scenarios, visual supports and guided prompts for younger learners; complex cases foregrounding task relevance, ethical trade-offs and [[critical-thinking|critical evaluation]] for older ones. Second, acceptance constructs can supply design-relevant feedback for early-stage refinement of materials, but they must not be used to infer [[learning-gains|learning effectiveness]] or implementation success. Suggested refinement priorities are consistent bilingual terminology, age-appropriate ethical scenarios and lightweight multimodal elements that do not add to teachers' instructional burden.

The limitations are substantial and stated plainly: results are embedded in Taiwan's centralized digital learning infrastructure and age-tiered policy context and may not generalize across curricula, [[governance|governance]] arrangements, languages or levels of teacher [[agency|autonomy]]; a single post-exposure questionnaire invites common method and response-style effects; the 37-teacher sample limits cross-role analysis to exploratory checks; and the study measured neither [[ai-literacy|AI literacy]] achievement, learning gains, actual adoption nor sustained use. The authors call for longitudinal and multilevel designs with repeated use, classroom-level variation, validated assessments of ethical reasoning and multiple data sources, including observations, performance tasks, teacher ratings, platform logs and adoption records.

## What this means for practice

- **Instructors.** Build the AI literacy lesson around playful, story-driven activity, because perceived playfulness was the strongest correlate of behavioral intention in both cohorts (Elementary beta = 1.090, Advanced beta = .894, both p < .001). Use narrative, character-based tasks with Grades 3 to 6 and shift secondary lessons toward analytical inquiry and case discussion.
- **Instructors.** Sell the materials differently at each level: performance expectancy predicted intention in the Advanced cohort only (beta = .159, p = .004), so for Grades 7 to 12 foreground task relevance and critical evaluation of real AI applications and risks, while elementary learners respond to [[scaffolding|scaffolding]] and ease of use instead.
- **Designers.** Write ethical content into the materials as explicit reflection questions and real-world scenarios rather than leaving teachers to improvise it, since participants across both editions asked for ethics, fairness and copyright material to be made visible and discussable.
- **Curriculum designers.** Standardize bilingual terminology and keep multimodal additions lightweight — the guidebook maps onto [[curriculum-design|curriculum]] and [[ai-literacy|literacy]] goals, but inconsistent terminology and formatting were the concrete complaints, and anything that adds to teachers' preparation burden will not survive regular classroom constraints.
- **Researchers.** Do not read acceptance scores as learning evidence: treat a 30-minute post-exposure instrument as early-stage design feedback, and pair it with [[educational-measurement|performance or observation measures]] before claiming that a guidebook improved [[ai-literacy|AI literacy]] or ethical reasoning.

## Limitations

- Each session lasted about 30 minutes and was immediately followed by the questionnaire, with no repeated-exposure or delayed post-use assessment. The study therefore captures first-exposure perceptions, not sustained use, developmental change or [[learning-gains|learning]] outcomes.
- Student age, guidebook edition and facilitation mode were systematically aligned (Elementary students read collectively under teacher guidance; secondary students read individually in computer labs), so the observed cohort differences cannot be attributed uniquely to developmental stage or to material design.
- Common method variance could not be ruled out: Harman's single-factor diagnostic returned a first component accounting for 57.8% of the variance (eigenvalue 10.404), no theoretically unrelated marker variable was included, and all 18 items were positively keyed.
- The 37 teachers (13 elementary, 24 junior and senior high) supported only descriptive and exploratory cross-role checks, not confirmatory comparison, and the questionnaire contained no objective knowledge test or pre-post achievement measure.

## Citation

Wang, L.-J., Chuang, T.-Y., & Wu, Y.-T. (2026). [Measuring Acceptance of Age-Tiered AI Literacy Guidebooks: A Developmentally Informed Study of K-12 Students and Teachers](https://doi.org/10.1016/j.caeai.2026.100661). *Computers and Education: Artificial Intelligence*, 100661.
