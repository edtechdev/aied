---
title: "Game-based and gamified robotics education: A comparative systematic review and design guidelines"
doi: "10.1145/3772318.3791338"
created: "2026-08-13T18:49:42-04:00"
updated: "2026-12-15T17:42:00-05:00"
type: article
foundations: [computational-thinking]
pedagogy: [game-based-learning]
technology: [educational-robotics]
level: [k 12, higher ed]
sources: ['raw/papers/mubarrat-game-based-gamified-robotics-review-2026.md']
confidence: high
discipline: [cs education, stem education]
audience: [instructors, instructional designers]
page_kind: [synthesis]
methods: [meta-analysis-systematic-review]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
---

> **Synthesis:** Mubarrat, Shao, and Min (2026) present the first PRISMA-aligned [[meta-analysis-systematic-review|systematic review]] and comparative synthesis of [[game-based-learning|game-based learning]] (GBL) and gamification in robotics education. Analyzing 95 studies from a large multi-database search, they coded each study's approach, learning context, skill level, modality, [[pedagogy|pedagogy]], and outcomes with high inter-rater agreement. Three patterns emerged: (1) approach–context–pedagogy coupling (GBL more prevalent in informal settings while gamification dominated formal classrooms and favored project-based learning); (2) an emphasis on [[cs-education|introductory programming]] and modular kits with limited adoption of advanced software; and (3) a comparative synthesis of outcomes leading to design guidelines. For instructors, the design guidelines connect approach and pedagogy choices to learning context, and the authors note that advanced software and higher-level skills remain under-studied.

## Key Findings

- Robotics education fosters **[[computational-thinking|computational thinking]], [[creativity|creativity]], and [[problem-solving|problem solving]]** but remains challenging due to technical complexity; GBL and gamification offer [[student-engagement|engagement]] benefits, yet their comparative impact was previously unclear.
- This is the **first PRISMA-aligned systematic review** comparing GBL and gamification in robotics education, analyzing **95 studies from 12,485 records** across four databases (2014–2025).
- **Pattern 1 — approach–context–pedagogy coupling:** GBL is more prevalent in informal settings, while **gamification dominated formal classrooms** and favored **project-based learning**.
- **Pattern 2 — emphasis on introductory programming and modular kits**, with limited adoption of advanced software (~17%) and advanced hardware.
- The review produced **comparative design guidelines** for applying GBL vs. gamification in robotics education based on context and pedagogy.

## Study Design & Method

This is a **PRISMA-aligned systematic literature review** with a comparative synthesis. The authors screened 12,485 records across four databases (2014–2025) and analyzed 95 studies of game-based learning and gamification in robotics education. Each study was coded for approach (GBL vs. gamification), learning context, skill level, modality, pedagogy, and outcomes, with high inter-coder reliability (Cohen's κ = .918). Statistical comparisons examined the coupling between approach, context, and pedagogy, and the relative emphasis on skill levels and tool adoption.

## What this means for practice

- **Instructors.** Match the engagement strategy to the setting: use game-based learning for informal, club-style contexts and gamification for formal classrooms, since across the 95 reviewed studies GBL prevailed in informal settings while gamification dominated formal ones.
- **Instructors.** Pair gamification with [[project-based-learning|project-based learning]], the [[pedagogy|pedagogy]] it favored in formal classrooms, when designing robotics units.
- **Curriculum designers.** Plan for introductory programming and modular kits, where most of the reviewed studies sit, and budget deliberate support if you intend to adopt advanced software, which only about 17% used.
- **Program designers.** Use the review's comparative design guidelines to choose between GBL and gamification for a given context and skill level rather than defaulting to the more familiar option.
- **Program designers.** Treat the approach–context–pedagogy coupling as a constraint: fix the learning context and the pedagogy it must support first, then choose the engagement strategy that fits both.

## Limitations

- **Evidence base.** As a systematic review, its conclusions depend on the quality and reporting of the 95 included studies; heterogeneous methods and outcome measures across those studies complicate direct comparison.
- **Search window.** The 2014–2025 scope predates some recent advances in [[llm|LLM]]-powered robotics education.
- **Scope.** The review focuses on GBL and gamification, so robotics education outside those approaches is not covered.

## Citation

Mubarrat, S. T., Shao, T., & Min, B.-C. (2026). [*Game-based and gamified robotics education: A comparative systematic review and design guidelines*](https://doi.org/10.1145/3772318.3791338).
