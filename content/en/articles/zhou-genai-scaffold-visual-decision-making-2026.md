---
title: "Personalized Generative AI as a Scaffold for Visual Decision-Making: A Mixed-Methods Study in Landscape Painting Education"
created: "2026-12-26T06:10:00-05:00"
updated: "2026-12-26T06:10:00-05:00"
published: "2026"
type: article
sources: ["raw/papers/zhou-genai-scaffold-visual-decision-making-2026.md"]
authors: ["Yan Zhou", "Yahui Yang", "Shihui Yang", "Yue Qi", "Zhiyuan Tian", "Xingchen Fan"]
venue: "Behavioral Sciences"
doi: "10.3390/bs16122438"
source_url: "https://www.mdpi.com/2076-328X/16/12/2438"
evidence_context: educational
page_kind: [evaluation]
research_method: [experiment]
methods: [mixed-methods-research]
discipline: [arts education]
level: [higher ed]
audience: [instructors, instructional designers, researchers]
foundations: []
pedagogy: [scaffolding, creativity, transfer-of-learning, self-efficacy]
technology: [generative-ai, personalized-learning]
assessment: []
ethics: [ai-use-disclosure]
institutions: []
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-26"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Zhou et al. (2026) tested whether a personalized [[generative-ai|generative AI]] [[scaffolding|scaffold]] improves visual decisions in an eight-session landscape oil painting course. Thirty-six non-art undergraduates were randomly assigned to a LoRA-supported workflow or conventional references, 18 per condition. Students generated planning images from a personal adapter, compared them, justified a selection, and reinterpreted it in paint. Personal adapters produced higher ratings for visual comparison, decision rationale, and perceived relevance than a shared adapter. Gains in creative adjustment and on a delayed task without AI references were weaker, so the authors call the evidence preliminary.

## Key Findings
1. **Personal references improved the quality of comparison.** Learners using their own adapter scored higher for visual comparison and the reasons behind their choices.
2. **Creative adjustment did not follow.** In the paired comparison, creative modification scores did not differ reliably between adapter conditions.
3. **The course as a whole did not shift painting scores.** Both conditions improved over eight sessions, and the difference was near zero.
4. **Delayed performance without AI was not clearly better.** Positive contrasts for painting quality and decision rationale faded after correction.
5. **Confidence and aesthetic experience moved in both groups.** Neither measure showed a condition-by-time interaction.
6. **Teacher time was slightly lower with personal adapters.** Active teacher minutes averaged 7.42 per task pair versus 8.92 for the shared adapter.

## A routine built around comparison, not image production
The intervention was a generate–compare–justify–reinterpret cycle, not a tool tutorial. Each learner supplied 20 permitted reference images, and an adapter was trained on them at a fixed configuration on Stable Diffusion v1.5. Students generated two to four candidate planning images, wrote an intention statement, recorded reasons for their choices, and painted the chosen idea by hand.

The authors name five decision points in the move to canvas: focal area, value grouping, color through pigment, edges and layering, and deliberate deviation. Poor generations became teaching material: students diagnosed why an unrealistically lit output could not be painted.

The control arm shared instructors, objectives, assignments, and criteria but not the comparison and justification routine, so course-level effects describe a bundled workflow rather than personalization alone.

## Personal references changed the quality of reasons
Comparison A was the cleanest test. Eighteen students rated their own adapter first and one teacher-selected "warm dusk" adapter second, using the same photographs, prompts, and settings. Own-adapter images scored higher for visual comparison (15.20 versus 13.39), decision rationale (14.59 versus 12.50), and perceived relevance (5.80 versus 4.60), and all three survived Holm correction. Creative adjustment (12.79 versus 11.60) and cognitive load did not differ clearly.

A separate operational evaluation of 24 task pairs from 18 learners replicated the direction with larger gaps: 1.96 points for visual comparison, 2.03 for decision rationale, and 1.01 for creative adjustment, all significant after correction. [[creativity|Creative]] adjustment is the one conflict, since it did not differ in Comparison A; those raters were unblinded and task order was not randomized.

The strongest claim concerns [[personalized-learning|personalized]] references helping students notice and articulate visual differences, which the authors treat as a learning outcome in its own right.

## What survived when the AI was removed
Assessment B tested whether the advantage carried over. All 36 students completed a supervised 90-minute painting task without AI references a month after the course. Baseline-adjusted contrasts favored the LoRA condition for painting quality (2.00 points) and decision rationale (1.50 points) at nominal levels, but none of the six outcomes remained significant after Holm correction. Independent composition, visual judgment, intentional transformation, and task-specific self-efficacy also showed no clear differences.

Course-level outcomes were muted. Painting totals rose in both conditions, with a between-condition difference in change of -0.43 points and a confidence interval spanning zero. Aesthetic experience and general self-efficacy each improved within at least one condition, but neither showed a condition-by-time interaction.

The authors frame supported evaluation, course growth, and unaided performance as related but distinct [[transfer-of-learning|transfer]] questions. They also name the [[cognitive-offloading|cognitive offloading]] risk: a fluent image can absorb the judgment a student was meant to practice.

## Workload, completion, and responsible use
Personal adapters recorded 178 total active teacher minutes against 214 for the shared adapter, with 23 of 24 tasks completed versus 21 of 24. Adapter training took about 15 minutes per learner, and instructors reported 5 to 8 minutes per learner per session on prompt diagnosis plus roughly 2 hours per week of portfolio review. The authors note that training time is machine time rather than staff labor.

Governance ran through the same routine. Students attached an [[ai-use-disclosure|AI use disclosure]] to major submissions and were barred from submitting generated images as painted work. The course recorded one corrected watermark-copying incident and a comprehension check in which ten learners explained the disclosure rule. The authors propose tiered options, from a shared style library to full adapters.

## What this means for practice
- **Instructors.** Grade the reasons students give for choosing an image as deliberately as the image.
- **Instructional designers.** Sequence the work as generate, compare, justify, then reinterpret, and keep generated output as a planning reference.
- **Administrators.** Budget for adapter training, prompt diagnosis, and portfolio review before scaling personalization.
- **Researchers.** Plan a delayed task without AI references, counterbalance adapter order, and score reasons with a retained rubric.

## Limitations
- Samples were 18 per condition from one course, with no a priori power analysis.
- The course contrast bundles personalization with the comparison routine, so it cannot isolate the adapter.
- Comparison A always ran the own adapter first and used one shared adapter, leaving sequence and style confounded.
- The operational evaluation was not randomized in order and used unblinded raters, making its contrasts exploratory.
- Adapters were trained on 20 examples without held-out validation, and AI use before the delayed task was not monitored.

## Citation

Zhou, Y., Yang, Y., Yang, S., Qi, Y., Tian, Z., & Fan, X. (2026). [*Personalized Generative AI as a Scaffold for Visual Decision-Making: A Mixed-Methods Study in Landscape Painting Education*](https://www.mdpi.com/2076-328X/16/12/2438). *Behavioral Sciences, 16*(12), 2438. https://doi.org/10.3390/bs16122438
