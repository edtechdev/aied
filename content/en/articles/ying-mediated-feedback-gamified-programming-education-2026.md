---
title: "AI-mediated feedback in gamified programming education: effects on vocational students’ achievement and motivation"
created: "2026-12-21T08:07:54-05:00"
updated: "2026-12-21T08:07:54-05:00"
published: "2026-05-22"
type: article
authors: ["He Ying", "Wan Ahmad Jaafar Wan Yahaya"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1846699"
source_url: "https://doi.org/10.3389/feduc.2026.1846699"
evidence_context: educational
page_kind: [evaluation]
research_method: [quasi-experiment]
methods: [quantitative-research]
discipline: [cs education, vocational education]
level: [higher ed]
audience: [instructors, educational technology developers, instructional designers, researchers]
pedagogy: [game-based-learning, scaffolding, motivation]
technology: [generative-ai, adaptive-learning, llm]
assessment: [feedback, formative-assessment]
sources: ["raw/papers/ying-mediated-feedback-gamified-programming-education-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [adaptive-learning, cognitive-load-theory, constructivist, cs-education, feedback, formative-assessment, game-based-learning, generative-ai, llm, motivation, scaffolding, vocational-education]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Ying and Wan Yahaya (2026) tested whether real-time AI-mediated [[feedback]] raises programming achievement and [[motivation]] in [[game-based-learning|game-based learning]]. The platform followed the GAFCC instructional model and added a [[generative-ai|generative AI]] layer, a [[llm|large language model]] accessed through an API, that supplied error explanations and hints during Java programming tasks. In a quasi-experimental study, 90 first-year vocational students in intact class groups worked with the same gamified content for four weeks: the comparison group received fixed, non-adaptive feedback, and the experimental group received AI support. The AI group scored higher on a programming achievement test and reported stronger motivation on all four dimensions of the ARCS model, with the largest differences in attention and relevance and smaller ones in confidence and satisfaction. The authors attribute the gains to [[adaptive-learning|adaptive learning]] and [[scaffolding]] that reduce uncertainty while students code, though the two-week intervention, single institution, and outcome-only measures leave the mechanism inferred rather than directly tested.

## Key Findings
1. **AI-mediated feedback raised programming achievement**, with the AI-enhanced group outscoring the group that used the same gamified platform with fixed feedback after pre-test scores were controlled.
2. **Motivation was higher on all four ARCS dimensions**, as the AI group reported stronger attention, relevance, confidence, and satisfaction than the comparison group.
3. **Attention and relevance showed the largest motivational differences**, suggesting that immediate, context-sensitive feedback mattered most for sustained focus and perceived task value.
4. **Confidence and satisfaction improved less**, which the authors connect to learners' limited familiarity with AI-supported environments and the trial-and-error nature of programming tasks.
5. **The comparison isolates AI support from gamification**, because both conditions shared the same content, game elements, instructional sequence, and learning time.
6. **The proposed mechanism was not measured**, so adaptive scaffolding and reduced cognitive load remain interpretations of outcome patterns rather than tested processes.

## The platform and the comparison condition

Both groups took an introductory [[cs-education|programming]] course at one vocational [[higher-ed|college]] in Southeast China, inside the [[vocational-education|vocational education]] system; the materials followed China's 2025 Higher Vocational Software Technology Standards. The GAFCC model structured five stages: goal setting, attention focusing, feedback, challenge, and consolidation. A board-game interface presented videos, quizzes, and Java tasks that increased in difficulty.

Learners requested immediate support when they met an error. The AI layer combined rule-guided adaptation with generative responses, giving more explicit hints after repeated errors and concise feedback after correct or near-correct work. Prompts encoded task context, error type, and expected learning objectives, keeping responses consistent. These hints operated as [[formative-assessment|formative feedback]]; the platform recorded interaction data throughout, although the reported analyses use only the achievement test and the motivation survey. The comparison group used the same content, tasks, and fixed, non-adaptive feedback, while the experimental group could call on AI support.

## What the achievement and motivation results show

Programming achievement was measured with the 30-item Computer Programming Achievement Test (20 multiple-choice and 10 fill-in-the-blank items), reported with a KR-20 reliability of 0.78. Interaction-related motivation came from a 36-item Instructional Materials Motivation Survey on a five-point scale, with Cronbach's alpha between 0.85 and 0.90 across four dimensions.

On the pre-test the comparison group scored higher (24.71 against 20.18). After pre-test scores were controlled, the AI group's adjusted post-test mean was 85.96 against 73.62, with F(1, 87) = 40.31, p < .001, and a partial η² of 0.32.

All four ARCS dimensions favored the AI group. Attention averaged 3.85 against 3.39 (F(1, 87) = 52.04, p < .001, partial η² = 0.37); relevance averaged 3.93 against 3.39 (58.65, p < .001, partial η² = 0.40); confidence averaged 3.73 against 3.53 (8.95, p = .004, partial η² = 0.09); and satisfaction averaged 3.79 against 3.45 (23.56, p < .001, partial η² = 0.21). Item-level analyses were reported, but the authors treat construct-level comparisons as more robust.

## What the study adds, and what it cannot show

Most gamification trials compare gamified with conventional instruction, so they cannot separate the game from the feedback layered onto it. Here the game structure, content, and time were held constant, and only AI-mediated support differed. Pairing GAFCC with the ARCS dimensions lets the motivational effect be broken down. Attention and relevance changed most; confidence and satisfaction changed least, and the authors suggest these may need longer exposure and repeated success.

The explanation leans on [[constructivist|constructivism]] and [[cognitive-load-theory|cognitive load]] reduction: feedback during coding may direct attention to the problem rather than to syntax and debugging difficulties. That account is plausible, but the study did not measure interaction quality, cognitive load, or scaffolding directly. The authors call these claims inferential and recommend process data such as interaction logs, cognitive load measures, or learning analytics.

## What this means for practice

- **Instructors.** Place AI hints at the point of error and keep the game structure common to all learners, because the comparison isolates AI support from extra game elements.
- **Educational technology developers.** [[educational-technology-developers|Designers]] should pair fixed rules with a language model: route repeated errors to more explicit hints and near-correct work to brief feedback, and keep prompts tied to task context and objectives.
- **Instructional designers.** Use the GAFCC sequence to set goals, sustain attention, deliver feedback, calibrate challenge, and consolidate concepts.
- **Researchers.** Add process measures such as interaction logs and cognitive load, run longer interventions, and follow up beyond the final week to test persistence.

## Limitations

- The intervention lasted two weeks, so a novelty effect may inflate motivation and achievement; the authors recommend longer interventions.
- The sample came from one vocational college in Southeast China, with 90 first-year students in intact class groups and no random assignment.
- Digital literacy and prior technology experience were not controlled or tested as moderators, although they could shape how students read AI feedback.
- The study measured outcomes only; cognitive load, interaction quality, and scaffolding were not observed, so mechanism claims remain inferred.
- Motivation was self-reported and achievement came from a researcher-developed test (KR-20 of 0.78), measured once.

## Citation

Ying, H., & Wan Yahaya, W. A. J. (2026). [AI-mediated feedback in gamified programming education: effects on vocational students’ achievement and motivation](https://doi.org/10.3389/feduc.2026.1846699). Frontiers in Education, 11, 1846699.
