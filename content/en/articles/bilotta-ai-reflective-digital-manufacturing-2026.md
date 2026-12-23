---
title: "A pilot educational framework for AI-enhanced digital manufacturing and reflective skill development"
created: "2026-12-23T07:23:48-05:00"
updated: "2026-12-23T07:23:48-05:00"
type: article
sources: ['raw/papers/bilotta-ai-reflective-digital-manufacturing-2026.md']
authors: ["Eleonora Bilotta", "Francesco Demarco", "Alessandro Soranzo", "Pietro Pantano", "Francesca Bertacchini"]
venue: "Computers and Education Open"
published: "2026-12"
doi: "10.1016/j.caeo.2026.100342"
source_url: "https://doi.org/10.1016/j.caeo.2026.100342"
source_depth: full text
evidence_context: educational
page_kind: [framework, evaluation]
research_method: [design and evaluation study]
audience: [instructors, curriculum designers, researchers]
level: [higher ed]
discipline: [design education]
pedagogy: [scaffolding, reflection, creativity]
foundations: [design-thinking]
technology: [generative-ai, conversational-ai]
assessment: [rubrics, self-report-measures]
methods: [mixed-methods-research, qualitative-research]
confidence: low
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-23"
    agent: hermes-agent
verified: [citation, numbers, links]
---

> **Synthesis:** Bilotta et al. (2026) piloted an AI-Enhanced Reflective Design Framework with fifty undergraduates in a two-week digital manufacturing studio at the University of Calabria. Students worked through three iterative cycles of chaotic-attractor modeling and tessellation algorithms, with AI-generated feedback on their artifacts, guided [[reflection|reflective journaling]], peer critique and a final exhibition. The framework uses [[scaffolding|scaffolded]], staged tasks and a fixed chatbot system prompt, and treats [[creativity|creativity]] and [[design-thinking|design thinking]] as outcomes alongside technical skill. Artifact quality ratings rose on a five-point scale, with reported design fluency and originality up by about a quarter to a third. Self-reported improvement categories and reflective challenges both diversified sharply between the first and second weeks, and an ordinal analysis showed a shift toward higher-order areas. This was a [[mixed-methods-research|mixed-methods]] pilot with no control group: outcomes rest on [[rubrics|rubric ratings]] and [[self-report-measures|self-reported]] journals, [[qualitative-research|qualitative]] coding was not checked for reliability, and the study cannot attribute gains to [[generative-ai|generative AI]] feedback or [[conversational-ai|chatbot]] comparisons rather than the overall program.

*A two-week, single-group pilot with 50 undergraduates; no control condition and no formally validated instruments.*

## Key Findings

1. **Artifact quality ratings improved over the two weeks.** Mean ratings rose from 3.2 to 3.9 on a five-point scale, described by the authors as a 22% improvement. The study had no control group, so the gain cannot be credited to the framework.
2. **Design fluency and originality rose, and instruction informed personalization.** The authors report a 30% rise in design variants and a 25% increase in originality. Personalization scores correlated with the share of peer suggestions incorporated.
3. **Reported improvements widened from a few general areas to many specific ones.** In the first week, students named three broad areas: design quality, problem-solving and creativity. By the second week they named eighteen categories, with design innovation the largest.
4. **Reflective challenges became more differentiated.** First-week challenges clustered into four broad categories: articulating thoughts, limited peer feedback, lack of time and unclear evaluation criteria. By the second week students named eighteen distinct challenges.
5. **An ordinal shift toward higher-order areas was reported.** Mapping improvement categories to a four-level scale, the authors found a statistically significant shift from the first week to the second. The test uses students' own improvement reports.
6. **Reported effectiveness tracked the number of scaffolds, but scaffold conditions did not differ significantly.** Self-reported effectiveness rose with the number of scaffolds in the first week and more steeply across both weeks; a direct comparison of scaffolding conditions was not significant. The authors read the pattern as cumulative rather than additive effects.
7. **Tool preferences were stable across the two weeks and varied by age.** Students aged 18 to 20 mostly used 3D printing, CAD and AI tools; those aged 21 to 22 more often explored tessellation algorithms or named no specific tool.

## What the pilot involved

Fifty undergraduate volunteers, 30 men and 20 women aged 18 to 24 (mean 20.1 years), were recruited from the University of Calabria's Faculty of Engineering and Design. All were novices in digital manufacturing. The program ran for two weeks in four phases: chaotic object creation (days 1–4), tessellation process development (days 5–8), AI-assisted creative expansion (days 9–11), and synthesis and reflection (days 12–14). Students used Mathematica and Grasshopper, 3D printers, CNC milling and UV printing, and kept guided reflective journals. The protocol was approved by the University of Calabria's institutional review board.

The AI component used a conversational assistant with a fixed system prompt that asked it to act as a supportive design assistant: it was to ask clarifying questions, point to structural and aesthetic properties, and suggest parameter explorations, while avoiding final design solutions. Students wrote the artifact-specific prompts. The paper says the AI returned parameter-to-output mappings, variant plans, manufacturability checks and journaling prompts. Assessment combined [[rubrics|rubric]] scores for artifact quality and originality, journal analysis, teacher observations and a post-program survey. The authors state that formal psychometric validation and inter-rater reliability were not conducted, and that they relied on triangulation and consistent coding instead.

## What the pilot reported

Results are presented as patterns across the whole cohort. Tool preferences changed little between week 1 and week 2, which the authors interpret as stable technology comfort zones. Reported improvements shifted from a small number of broad domains to a long list of specific categories, and the authors read this diversification as evidence that students developed a more granular vocabulary for their learning. Reflective challenges followed a similar path: from four general barriers to 18 specific ones. The authors also report age differences. Participants aged 20 to 22 showed the widest spread of improvements, while younger participants' gains stayed concentrated in areas such as functionality, user experience and project clarity.

Analyses of individual pathways used transition diagrams, not statistical path models. The authors describe three common trajectories: problem-solving gains leading to design and efficiency gains, design-quality gains leading to clarity of design intent, and creativity gains leading to output flexibility. A Wilcoxon signed-rank test on an ordinal scale of improvement domains ran from Design Basics to Team and Process Skills and gave a significant upward shift (W = 161.5, p = .0019, mean difference 0.70, r = 0.65). A regression of self-reported effectiveness on the number of scaffolds had a slope of 0.413 in Week 1 (R² = 0.207) and 0.612 across both weeks (R² = 0.923). A separate comparison of scaffolding conditions was not significant (p = .92), which the authors interpret as the value lying in cumulative layers of support rather than in any single added scaffold. They also report that personalization scores correlated with the share of peer suggestions incorporated (r = 0.62).

## What the framework claims, and the cautions inside it

The paper proposes an AI-Enhanced Reflective Design Framework in which AI feedback is one layer in a multi-stage, [[scaffolding|scaffolded]] cycle alongside parametric modeling, physical fabrication, peer review and [[reflection|structured journaling]]. The authors argue that this integrated setting gives AI feedback a different role from a standalone chatbot tutor, and they call their framework the first documented integration of chaotic-attractor fabrication with AI-driven feedback. They also offer the scripts and notebooks for replication and suggest the reported effect sizes can inform a future randomized controlled trial.

The discussion also lists the main threats to its own claims. Observed gains may come from the novelty of the setting, extra instructor attention or intensive peer collaboration rather than AI. The same instructors who ran the course also evaluated outcomes, which could introduce a halo effect. The AI feedback tools were not validated for consistency or quality. The paper treats the findings as "statistically suggestive trends" and calls for controlled, longer and larger studies with independent scorers and delayed tests.

## What this means for practice

- **Instructors in design and making studios.** Consider placing AI feedback inside a staged cycle of making, peer critique and guided reflection rather than as a separate tutoring step. Budget structured prompts and journaling prompts, and expect simpler reported challenges in the first week to give way to more specific ones.
- **Curriculum designers.** A two-week intensive can produce a reported shift in the kinds of challenges students notice; the paper offers phases, prompt templates and journal prompts as a concrete starting point.
- **Educational technology developers.** The study gives an example of constraining an AI assistant to questions and analysis of properties without offering final design solutions; treat prompt constraints as part of the pedagogy.
- **Researchers.** The pilot supplies preliminary metrics and a framework but no causal test. Fund a controlled trial with independent scoring, validated AI feedback and delayed follow-up before adopting claims of a 22% quality gain.

## Limitations

- **No control group and a short duration.** Fifty students over two weeks in one institution cannot separate the framework's effects from novelty, instructor attention or peer collaboration.
- **Outcomes rely on self-report and instructor scoring.** Improvement categories, challenge counts and perceived effectiveness come from students' own reports; the same instructors facilitated and evaluated the program.
- **Instruments were not validated.** The authors report no formal psychometric validation, no inter-rater reliability, and an AI feedback system they did not check for consistency or pedagogical quality.
- **Results are partly descriptive and post hoc.** Several analyses are regression fits on self-reported effectiveness with no independent manipulation, and the direct scaffold comparison was not significant.
- **One cohort, no follow-up.** Participants were a homogeneous group of 18- to 24-year-old undergraduates at one university, and the study did not test whether reported gains persisted or transferred to later design work.

## Citation

Bilotta, E., Demarco, F., Soranzo, A., Pantano, P., & Bertacchini, F. (2026). [*A pilot educational framework for AI-enhanced digital manufacturing and reflective skill development*](https://doi.org/10.1016/j.caeo.2026.100342). *Computers and Education Open, 11*, 100342. https://doi.org/10.1016/j.caeo.2026.100342
