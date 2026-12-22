---
title: "AI-assisted design synthesis and human creativity in engineering education"
created: "2026-12-21T19:54:27-05:00"
updated: "2026-12-21T19:54:27-05:00"
published: "2026-01-20"
type: article
authors: ["Mariza Tsakalerou", "Saltanat Akhmadi", "Aruzhan Balgynbayeva", "Yerdaulet Kumisbek"]
venue: "Frontiers in Artificial Intelligence"
doi: "10.3389/frai.2026.1714523"
source_url: "https://doi.org/10.3389/frai.2026.1714523"
evidence_context: educational
page_kind: [evaluation]
research_method: [quasi-experiment]
methods: [quantitative-research]
discipline: [engineering education]
level: [higher ed, graduate]
audience: [instructors, researchers]
foundations: [human-ai-collaboration, cognitive-offloading]
pedagogy: [creativity, self-efficacy]
technology: [generative-ai, prompt-engineering]
assessment: [academic-integrity, self-report-measures]
sources: ["raw/papers/tsakalerou-assisted-design-synthesis-human-creativity-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [academic-integrity, assessment-validity, cognitive-offloading, collaborative-learning, creativity, engineering-education, generative-ai, human-ai-collaboration, problem-solving, prompt-engineering, quantitative-research, self-efficacy, self-report-measures, student-ai-interaction]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Tsakalerou et al. (2026) report an exploratory [[quantitative-research|quasi-experimental study]] of [[human-ai-collaboration|human-AI collaboration]] in a short [[engineering-education|engineering design workshop]], asking whether a [[generative-ai|generative AI]] assistant changes [[creativity|creative]] output and whether participants notice the change. Teams built a tabletop catapult under time and material limits; some worked with a standardized [[prompt-engineering|prompt sheet]] and others worked without large language models. Across fluency, flexibility, originality, and elaboration, the human-only teams explored more options and built more functional designs, but no comparison reached statistical significance. Participants' [[self-efficacy|creative self-efficacy]] and related [[self-report-measures|self-ratings]] hardly moved in either condition, leaving a gap between confidence and demonstrated performance. The authors read this pattern as premature convergence and possible [[cognitive-offloading]], while noting that offloading was not measured directly. They argue for process-aware teaching that protects [[academic-integrity|integrity]] and human agency when students co-create designs with AI, while treating results as directional rather than causal. By pairing a build task with self-ratings, the study adds a process-oriented case alongside a literature often centered on divergent-thinking tests.

## Key Findings
1. Human-only teams produced designs of higher functional quality than AI-assisted teams, the largest difference observed.
2. AI-assisted teams considered fewer design alternatives and converged on initial concepts earlier than teams without AI.
3. AI assistance did not widen the range of mechanical principles explored, and variety differences were modest.
4. Human-only teams rated their final designs as more unique, though this gap was smaller than the quality difference.
5. Participants' creative self-efficacy and related self-ratings changed little in either condition.
6. AI-assisted teams spent substantial time on prompts and interpreting suggestions, reducing hands-on testing and refinement.

## How the study was run
The study was an exploratory quasi-experiment in a 90-minute workshop on creative engineering practices using Seelig's Catapult Challenge. Eight self-organized [[collaborative-learning|teams]] of two to three members ([[graduate-education|postgraduate]] students, early-career lecturers, and industry mentors) drew sealed envelopes before the task. The chair prepared 12 shuffled, opaque envelopes, seven designated AI group and five designated non-AI group. Teams had 45 minutes to build a tabletop catapult that could launch a marble at least 50 centimeters. The AI condition had browser access to ChatGPT-4 (web version 2025-03-13) and a standardized prompt sheet asking for three distinct concepts; the control condition could sketch and use non-LLM resources but not large language models. Designs were rated on Quantity (5-point scale), Variety and Uniqueness (3-point scales), and Quality (3-point scale from failed to worked well). Two independent raters coded responses (κ = 0.94); analyses used R 4.3, Mann-Whitney U tests, and Wilcoxon signed-rank tests at α = 0.05.

## What the teams produced
Across every dimension, non-AI teams outperformed AI-assisted teams, but no Mann-Whitney comparison reached statistical significance (effect sizes from r = 0.26 to r = 0.56). Design breadth differed: 60% of non-AI teams (3 out of 5) considered three or more variants, compared with 0% of AI-assisted teams (U = 6, p = 0.073, r = −0.52). Mechanical variety was closer, with 40% of human-only teams and 29% of AI-assisted teams reaching distinct principles (U = 11.5, p = 0.373, r = −0.26). For originality, 40% of non-AI teams rated their final design as "very unique" compared with 14% (1 out of 7) of AI-assisted teams (U = 8.5, p = 0.168, r = −0.40). Functional quality separated the groups most: 100% of non-AI teams built catapults that "worked well," while 29% (2 out of 7) of AI-assisted teams did (U = 5.0, p = 0.051, r = −0.56). Pre-to-post shifts in creative self-efficacy, divergent-thinking confidence, problem-solving efficacy, and innovative-thinking ratings were minimal in both conditions (Wilcoxon |z| < 1.2, p > 0.20 for all comparisons).

## Premature convergence and the perception gap
Two explanations organize the discussion. The first is premature convergence: AI-assisted teams spent time composing prompts, reading suggestions, and translating concepts into materials, leaving less time for the physical prototyping and testing that drives refinement. Workshop observations support this reading: non-AI teams went straight to building and ran more improvement cycles, while AI teams struggled to convert guidance into a working catapult. The second is cognitive offloading: reliance on an external system may reduce genuine [[problem-solving]] engagement while confidence stays intact, a pattern the authors link to the Memory Paradox and to Lockhart's human-centered account of creativity. Neither mechanism was measured with process data, so both remain interpretations, not demonstrated pathways. The contribution is to hold optimism and caution together: generative AI can speed access to ideas, yet [[student-ai-interaction|student-AI interaction]] that substitutes for trial and error may narrow exploration and weaken durable creative capacity.

## What this means for practice
- **Instructors.** Protect time for prototyping and iteration when AI tools enter a design task, because AI teams here lost testing time to prompt writing and interpretation.
- **Curriculum designers.** In [[engineering-education|engineering education]], teach prompt use alongside design synthesis so teams record which suggestions they discarded and why, keeping AI support from narrowing the search.
- **Assessment designers.** Grade the design process and final artifact rather than self-reported confidence, since self-ratings stayed stable when designs performed worse.
- **Researchers.** Replicate the challenge with randomized teams and process tracing so premature convergence and cognitive offloading can be measured rather than inferred.

## Limitations
- The quasi-experimental design assigned conditions at the team level after teams self-organized, so the results do not establish a causal effect.
- The sample is very small (AI = 7 teams; non-AI = 5 teams), and the paper elsewhere describes eight teams and 12 envelopes, an inconsistency left unresolved.
- Creativity was measured through self-reported team ratings rather than blind expert or peer evaluation, raising [[assessment-validity|validity]] concerns.
- Premature convergence and cognitive offloading were interpretive mechanisms, not measured variables; the authors call for think-aloud protocols, process tracing, or interaction logs.
- The task, materials, and 45-min limit form one constrained workshop, and the AI condition used ChatGPT-4, so findings may not generalize to other tasks or systems.

## Citation

Tsakalerou, M., Akhmadi, S., Balgynbayeva, A., & Kumisbek, Y. (2026). [AI-assisted design synthesis and human creativity in engineering education](https://doi.org/10.3389/frai.2026.1714523). Frontiers in Artificial Intelligence, 9, 1714523.
