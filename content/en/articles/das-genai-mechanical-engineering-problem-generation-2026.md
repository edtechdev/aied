---
title: "Exploring Enhancement of Student Learning Outcomes by Redefining Problem Generation in Mechanical Engineering Using Generative AI"
created: "2026-12-08T04:41:49-05:00"
updated: "2026-12-15T02:10:00-05:00"
type: article
pedagogy: [problem-solving]
technology: [generative-ai]
audience: [instructors, instructional designers]
level: [higher ed]
research_method: [design and evaluation study]
page_kind: [evaluation]
evidence_context: educational
sources: ['raw/papers/das-genai-mechanical-engineering-problem-generation-2026.md']
source_url: "https://doi.org/10.1007/s41979-026-00189-0"
doi: "10.1007/s41979-026-00189-0"
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-08"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
source_depth: full text
---

> **Synthesis:** Das and colleagues rewrote four textbook problems in manufacturing engineering with [[generative-ai|generative AI]] and compared them with the originals in a within-subject study of 14 mechanical [[engineering-education|engineering]] students. Students scored higher on the AI-generated problems but preferred the textbook versions, and problem type shaped mental demand more than problem source did. The sample is small and exploratory, so the performance difference is a signal to test at scale, not a settled effect.

## Key Findings

1. **AI-generated problems produced higher [[rubrics|rubric]] scores.** Mean performance was 6.62 for AI-generated problems, 4.44 for textbook-plus-AI versions, and 3.31 for the original textbook problems; the source difference was significant in both the ANOVA and the nonparametric test.
2. **Students still preferred the textbook problems.** Preference ratings were 0.92 for textbook, 0.13 for textbook-plus-AI, and −0.23 for AI-generated problems on a −2 to +2 scale, but the nonparametric test reduced the source difference to a nonsignificant trend.
3. **Problem type mattered more than source for workload.** Mental demand did not differ by problem source, but it differed sharply by topic: forging problems averaged 15.13 on the 0–20 scale against 7.11 for bending problems.
4. **Effort followed the same pattern.** Problem source did not significantly affect effort, while forging and machining produced higher effort than bending and extrusion.
5. **Emotion measures found nothing.** The facial-expression analysis found no significant relationship between the seven basic emotions and either problem source or problem type.
6. **The [[qualitative-research|qualitative]] strand supported the performance result but not a simple replacement story.** Knowledge generation was the most frequent coding category, and the authors argue that richer problem representations may reduce procedural and interpretation errors.
7. **The study is exploratory.** Fourteen volunteers, a fixed problem order, single-answer problems, and one model version limit what the results can support.

## What the study did

The setting was a mechanical engineering program at the [[higher-ed|University of Georgia]]. Fourteen students who had completed or were taking at least one manufacturing course solved three of four problems in a fixed sequence: bending, extrusion, forging, and machining. Each problem appeared in one of three versions: the original textbook problem from *Manufacturing Engineering and Technology*, an AI-generated version with a personalized context, or a textbook-plus-AI version with a more detailed background. The AI versions were created with GPT-3.5 in February 2024 by [[prompt-engineering|prompting]] it to preserve the underlying principles and numerical values while making the problem more engaging and realistic. [[teacher-role|Faculty]] reviewed the outputs for clarity and comparable difficulty.

Each session lasted about 45 minutes and combined a demographic survey, problem solving on paper, a post-task preference rating, the NASA Task Load Index, webcam recording, and a short interview. Students were not told which source produced each problem until the interview. The performance rubric scored the final answer and the solution process; two coders achieved a Cohen's kappa of 0.71. Interview coding reached 0.99.

## Performance, preference, and workload

The performance result is the strongest [[quantitative-research|quantitative]] finding. AI-generated problems averaged 6.62 against 3.31 for textbook problems, with the combined version in between at 4.44. The ANOVA reported p = .003 and the Kruskal-Wallis test p = .021. The paper cautions that the combined condition should be read as descriptively intermediate rather than statistically distinct from both other conditions. Bending problems also produced higher scores than the other three topics, but the problem-type result was marginal in the nonparametric test.

Preference ran the other way. Students rated textbook problems highest (0.92), combined problems in the middle (0.13), and AI-generated problems lowest (−0.23). The ANOVA reported p = .03, but the Kruskal-Wallis test reported p = .06, so the authors treat the preference pattern as a trend rather than a confirmed difference. That gap between performance and preference is the paper's most useful tension: a problem can produce better work without being the version students want to practice on.

Mental demand did not differ by source (p = .66), but it differed by topic: forging averaged 15.13, machining 12.58, extrusion 9.46, and bending 7.11 (p = .0005). Effort showed the same topic pattern (p = .005) and no significant source effect (p = .35). Physical demand and the emotion measures added little. The authors conclude that problem design, especially the complexity of the topic, may matter more for workload than whether the problem came from a textbook or a model.

## What this means for practice

- **Instructors.** Do not replace textbook problems wholesale. The AI versions produced higher scores in this study, but students preferred the originals, and the sample is too small to settle the trade-off.
- **Instructional designers.** Treat problem generation as part of [[problem-solving|problem-solving]] instruction, not as content production. A richer scenario changes what students must interpret before they can calculate.
- **Instructors.** Pair generated problems with [[scaffolding|scaffolds]]: explicit assumptions, diagrams, intermediate prompts, or [[reflection|reflection]] questions. The paper's own interpretation is that richer framing helps only when students can parse it.
- **Researchers.** Replicate with a larger, balanced sample, randomize problem order, use open-ended problems, and report the model version and prompts. The prompts in this study are guides, not reproducible templates.

## Limitations

- The sample is 14 volunteers, ten male and four female, from one institution; statistical power and generalizability are limited.
- Problems were administered in a fixed order, so fatigue, practice, or carryover may explain some topic differences.
- All problems had a single correct solution, which limits claims about authentic, open-ended engineering problem solving.
- The study used one GPT-3.5 version and a single webcam for [[affective-computing|emotion detection]]; model drift, camera angle, and partial faces constrain reproducibility.
- The performance advantage for AI-generated problems may reflect problem representation and familiarity with the format, not deeper learning; the study did not test [[transfer-of-learning|transfer]] or retention.

## Citation

Das, R. P., Moratti, T., Gasper, S., Singh, A., Baby, M., & Morkos, B. (2026). [*Exploring Enhancement of Student Learning Outcomes by Redefining Problem Generation in Mechanical Engineering Using Generative AI*](https://doi.org/10.1007/s41979-026-00189-0). Journal for STEM Education Research, 9, 1305–1345.
