---
title: "Human–AI collaborative patterns in GenAI-supported instructional design among pre-service teachers: an analysis of interaction sequences and cognitive load"
doi: "10.1186/s41239-026-00628-3"
created: "2026-10-16T20:13:06-04:00"
updated: "2026-12-16T03:20:22-05:00"
type: article
sources: ['raw/papers/10.1186_s41239-026-00628-3.md']
confidence: high
page_kind: [evaluation, framework]
research_method: [process-outcome modeling]
audience: [instructors, faculty developers, instructional designers, educational technology developers]
discipline: [teacher education]
level: [undergraduate]
foundations: [human-ai-collaboration, critical-thinking, ai-literacy, cognitive-offloading]
pedagogy: [metacognition, cognitive-psychology, student-ai-interaction, professional-training]
technology: [generative-ai, llm, prompt-engineering, conversational-ai]
assessment: [evaluative-judgment, assessment-validity]
methods: [quantitative-research, mixed-methods-research]
ai_assist:
  - model: "deepseek/deepseek-v4.1-flash"
    role: drafting
    date: "2026-10-16"
    agent: hermes
  - model: "deepseek/deepseek-v4.1-flash-1017"
    role: revision
    date: "2026-12-10"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-16"
    agent: hermes-agent
contributors: [editor]
source_depth: full text
verified: [citation, numbers, links]
---

> **Synthesis:** Fang, Feng, Yan, and Zhou (2026) recorded what 67 pre-service teachers did with [[generative-ai|generative AI]] while designing lesson plans — two rounds, two weeks apart, on DeepSeek-V2.5 with no prompt training — then split each round at the median of plan quality. The better plans did not come from the students who asked more, planned more or said more: those counts were statistically indistinguishable. They came from students who evaluated the AI's output and acted on that judgment — who named what was wrong and revised immediately — and who kept revising instead of jumping to the next task. The weaker half cycled instead through clarification attempts that never resolved anything. With comparable [[self-report-measures|self-reported]] effort, the more effective group reported less [[cognitive-psychology|cognitive]] strain and far less frustration, a "doing more with less" pattern the authors attribute to where attention was aimed rather than how much was spent.

## Key Findings

1. **Interaction volume did not predict quality.** The two groups were statistically indistinguishable in how often they planned, generated content, compared options or expressed themselves socially, and they rated their effort alike. The weaker group was not lazier; it worked as hard in ways that did not accumulate.
2. **The better group evaluated out loud, and the weaker group barely did at all.** Explicit judgments about AI output averaged fewer than one per participant in the high-quality group and dropped to none in the low-quality group. The authors flag the caveat that matters for reading that zero: a student who silently rejects bad text and rewrites it would never have been counted.
3. **Revision was the sharpest behavioral difference.** The high-quality group revised roughly four times as often. Twenty-seven of the 34 participants in the low-quality group never revised once, while revision counts in the high-quality group ranged from zero to nine.
4. **The low-quality signature was a clarification loop that goes nowhere.** Repeated, unresolved attempts to clarify a request were several times more common in that group, and the cycle was the one behavior sequence unique to it: each failed clarification made the next more likely instead of prompting a different move.
5. **The effective pattern is a loop, not a linear march.** In the high-quality group, evaluation and revision fed each other in both directions, and revision repeated on itself. That structure kept two failure modes out at once — changing text without having judged it, and abandoning a revision halfway to jump elsewhere.
6. **The same effort cost less when it went somewhere.** With effort comparable, the high-quality group reported lower mental demand, lower total load and far lower frustration, the largest gap in the study. The authors argue that load tracks the direction and effectiveness of effort, not its quantity.
7. **The pattern reproduced in a second task.** Two weeks later, with groups re-formed by the same median split, evaluation, revision and clarification loops again separated the groups while planning, generation, selecting and social expression stayed equivalent.

## The difference is how the work is organized, not how much of it happens

Because the two groups matched on interaction volume, the authors locate the mechanism in how behavior was sequenced rather than how often it occurred. Lag sequential analysis — which asks what tends to follow what — produced 17 significant transitions in the high-quality group and 10 in the low-quality group, and the two networks differ in shape more than in size. In the high-quality group revision is the most densely connected behavior: it is pulled forward by evaluation, sustains itself, and is significantly suppressed after planning, decision-making or social expression. The authors call this "focused iteration" and argue that it closes two failure modes at once — revising without having judged, and abandoning a revision halfway in order to jump elsewhere. The low-quality group's network centers on planning and generation, with planning the most negatively associated behavior: after a clarification loop or a revision, participants struggled to find the main thread again. Social expression played a double and unstable role there, both restarting planning and predicting confusion.

## Ineffective cycling consumes attention and emotion, not just time

The paper reads the ineffective cycle through [[cognitive-load-theory|cognitive load]] theory as self-inflicted extraneous load: clarification attempts that serve no learning goal while occupying working memory. Its more distinctive claim is emotional. Effort was statistically comparable across groups while frustration showed the largest difference in the study, which leads the authors to argue that load depends on the direction and effectiveness of effort, not merely its amount: effort consumed by obstacles in the interaction cannot buy quality. Drawing on goal-activation accounts of task switching, they describe the low-quality group's repeated failure to resume the main thread as a loss of the sense of control, and connect sustained unproductive loops to learned helplessness. They add a methodological point for the field: the persistence of the clarification self-loop, rather than overall dialogue length, is the behavioral indicator that load and frustration are accumulating.

## A quality rubric built for this study, with limited validity evidence

Lesson-plan quality was scored with a [[rubrics|rubric]] developed for the research context and applied by two raters, who reached an average-measure intraclass correlation above 0.85 — excellent inter-rater consistency, the authors say, while stating plainly that construct and criterion-related validity were not examined and that the rubric has not been validated on other samples, tasks or settings. Coding of interaction behavior reached Cohen's kappa of 0.86, with disagreements mediated by the lead researcher, a procedure that raises reliability while concentrating interpretive authority in one person. The behavioral scheme is diagnostic rather than neutral: evaluation counts only explicitly articulated judgments, so the low-quality group's zero may reflect silent evaluation the coding could not see — which matters for anyone tempted to read it as "never evaluated".

## What this means for practice

- **Instructors.** Grade and teach the loop, not the prompt count: require students to name what is wrong with AI output before changing it, and to revise immediately after judging, since those two adjacencies separated high-quality work from the rest. Asking students to log each iteration — problem, change, rationale — makes the evaluation–revision cycle visible and gives you something assessable beyond the finished plan.
- **Faculty developers.** Teach prompt precision and process awareness as separate skills, because they address different failures: ambiguous prompts generate the clarification loops that produced the frustration here, while missing process structure left the low-quality group unable to resume the main thread. Workflow modeling (flowcharts of intent, prompt, output, next action) and pre-set [[prompt-engineering|stage gates]] are the interventions the paper recommends.
- **Instructional designers and tool developers.** Clarification loops are visible in dialogue data before frustration sets in, so an interface that detects repeated rephrasings of the same request without new information has a concrete trigger for intervention — rather than waiting for overall conversation length to look suspicious.

## Limitations

- Groups were formed by a median split on outcome quality, so the analysis compares categories rather than estimating a continuous relationship and differences near the boundary are invisible. The design identifies association, not causation: students with stronger design skill may simply have iterated more.
- The study could detect only fairly large effects, and the authors state that the non-significant differences — planning, generation, selecting, social expression, effort — are inconclusive rather than evidence of equivalence.
- Cognitive load was an adapted NASA-TLX using four of six dimensions, each a single item, so internal consistency could not be computed and the omitted physical-demand and performance dimensions may matter.
- The sample was 67 second-year pre-service teachers at one university, using [[generative-ai|GenAI]] under default settings on DeepSeek-V2.5 in Chinese; the authors note that in-service teachers, with more settled design routines, may collaborate differently.
- Seven of the 75 recruited students were lost, two to scheduling and five to corrupted or unrecorded dialogue logs — a non-random attrition path, given that dialogue capture was the study's core measure.

## Citation

Fang, X., Feng, J., Yan, B., & Zhou, B. (2026). [*Human–AI collaborative patterns in GenAI-supported instructional design among pre-service teachers: an analysis of interaction sequences and cognitive load*](https://doi.org/10.1186/s41239-026-00628-3). *International Journal of Educational Technology in Higher Education, 23*(1), Article 52.
