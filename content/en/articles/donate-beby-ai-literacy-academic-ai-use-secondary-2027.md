---
title: "From AI literacy to academic AI use: Modeling AI practices and competencies among secondary education students"
created: "2026-12-06T09:16:40-05:00"
updated: "2026-12-06T09:16:40-05:00"
type: article
foundations: [ai-literacy, cognitive-offloading]
technology: [generative-ai]
methods: [quantitative-research]
research_method: [structural equation modeling]
level: [secondary]
audience: [instructors, researchers, curriculum designers]
page_kind: [evaluation]
published: "2027"
sources: ['raw/papers/donate-beby-ai-literacy-academic-ai-use-secondary-2027.md']
source_url: "https://doi.org/10.1016/j.actpsy.2026.108229"
doi: "10.1016/j.actpsy.2026.108229"
confidence: medium
evidence_context: educational
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-06"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Donate-Beby and colleagues ask a question that adoption studies cannot answer: once secondary students are already using [[generative-ai|generative AI]], which of their knowledge and practices track which kinds of academic use? Their answer comes from a cross-sectional survey of 3,415 [[secondary-education|secondary students]] in Catalonia, analyzed with PLS-SEM across three competing directional specifications and one refined model. The pattern is graded rather than uniform. [[cognitive-offloading|Cognitive offloading]] — the reported extent to which students hand task execution to the tool — carried the largest associations with content creation and problem solving, creative production, and prompting. Operational GenAI knowledge, by contrast, was most strongly associated with critical evaluation, with smaller associations elsewhere. The authors state plainly that these are directional specifications fitted to one cross-sectional dataset, not causal effects, and that offloading is a descriptive measure of delegation rather than evidence about learning. The contribution is a structural map of secondary students' AI practice, plus an unusually candid account of the model's predictive limits.

## Key Findings
1. Cognitive offloading, not operational knowledge, tracked the doing of tasks: it carried the largest associations with content creation and problem solving, creative production, and prompting, and the retained model explained more variance in content creation than in the other outcomes.
2. Operational GenAI knowledge sat closest to critical evaluation; the association was moderate, and knowledge also reached prompting and content creation at smaller strength.
3. The model is a map of reported practice, not a pipeline: knowledge and offloading were related but differently distributed, and the offloading–critical-evaluation path was positive though small.
4. The offloading–content-creation association weakened when either text-related indicator was removed, so its size depends on how the formative composites are composed.
5. The five retained paths survived a restricted sample, cluster-robust standard errors, and a holdout split, but measurement invariance held only partially.
6. PLS-SEM did not beat a linear benchmark out of sample: prediction error was higher on every indicator for RMSE and on almost all for MAE.
7. Lower-secondary students showed stronger offloading paths than upper-secondary students for creative production, critical evaluation and prompting.

## How the study is built
The sample is 3,415 students from 17 state-subsidized schools in a single Catalan educational network; 4,012 students completed the questionnaire, and cases were screened and multiply imputed (predictive mean matching) to the final analytic N. Roughly 60% were in lower secondary and 40% in upper secondary, with a near-even gender split. The instrument was a 25-item self-report questionnaire, with five-point scales for most sections and a 0–5 scale for the task items. Eight candidate constructs were specified — three reflectively (knowledge, prompting strategies, critical evaluation) and five formatively (cognitive offloading, content creation and problem solving, creative content production, social validation, multimodal production and strategic prompting) — on conceptual grounds rather than after inspecting the data. The analytic strategy is the paper's most distinctive feature: rather than fitting one model, the authors estimated a knowledge-driven specification (M1), a cognitive-offloading specification (M2), and a practice-driven specification (M3), then retained a parsimonious M4 containing only the relationships that recurred. They describe the resulting paths as "theoretically grounded directional specifications rather than causal effects," which is the correct reading of a single-time-point survey and should govern how the coefficients are quoted.

## Two profiles of engagement
The central result is a split pattern rather than a pipeline. [[ai-literacy|AI literacy]], operationalized narrowly as self-rated understanding of how GenAI works and ability to spot its errors, sat closest to critical evaluation: cross-checking sources, applying critical thinking, comparing outputs. Offloading sat closest to the doing of tasks — generating text, solving mathematics and science problems, producing poems and graphs, iterating prompts. Explained variance follows the same shape: 37.9% for content creation and problem solving, 17.9% for critical evaluation, 17.0% for creative production, 16.5% for prompting. The authors read this as evidence that "understanding GenAI and incorporating it into academic tasks represent related but differently distributed dimensions," and they resist the temptation to call one upstream of the other. Two details deserve emphasis. First, the offloading–critical evaluation path is positive (β = 0.202), small but not zero, which undercuts a simple "delegation versus critique" opposition. Second, the simultaneous specification showed knowledge reaching several practices at modest strength, so the clean knowledge/critical-evaluation pairing is a matter of relative magnitude, not exclusivity.

## Robustness and the prediction result
The paper is unusually thorough about its own fragility, and the robustness section is where that shows. Because two indicators both concern text (Q17_1, "Writing texts," inside offloading; Q16_1, "Generate text-based content," inside content creation), the authors re-estimated without each. The headline path survived but weakened — to 0.563 when Q17_1 was removed, and to 0.480 with explained variance falling from 0.379 to 0.230 when Q16_1 was removed — so the size of the association depends on how the formative composites are composed. A restricted-sample analysis (N = 2,490) excluding students who never do a task produced a larger coefficient (0.703). School clustering was negligible (ICCs 0.0125–0.0175) and cluster-robust standard errors reproduced the estimates. Measurement invariance held only partially, so between-level comparisons were limited to the four invariant constructs. The predictive test is the sobering one: Q²predict was positive everywhere, yet PLS-SEM lost to a linear model on RMSE for all 15 indicators and on CVPAT (Δloss = 0.042). The model explains and organizes; it does not forecast better than a regression.

## Offloading is delegation, not a learning verdict
The Q17 response scale runs from 0 ("Not applicable / I never do this task") through 1 ("I usually do the task without GenAI") to 5 ("GenAI does the whole task"). A high offloading score therefore means more of the task was handed over, and nothing more. The authors are emphatic that the construct "does not, by itself, indicate whether learning is improved or impaired"; its consequences depend on which cognitive processes are externalized and whether students keep monitoring and evaluating what comes back. This matters for how the findings travel. A strong offloading–content-creation association is compatible with students using GenAI as a drafting aid they revise, and equally compatible with students submitting unread output. The data cannot separate those cases, and the paper says so. The same caution applies to prompting, which the authors treat as a partly metacognitive practice — reformulating a request requires noticing that an output failed — without claiming that frequent prompting proves [[self-regulated-learning|self-regulated learning]]. Verification, split into individual critical evaluation and social validation, is framed as the practice that keeps epistemic agency with the student.

## What this means for practice

- **Instructors.** Design tasks so delegation does not remove the reasoning: require students to revise, contrast, justify, or extend AI-generated output rather than reproduce it, since offloading was most tightly coupled to task-completion uses.
- **Instructors.** Teach prompting as a reflective routine — specify the goal, inspect the response, reformulate — rather than as a formula for better outputs; the data link prompting to task engagement, not to critical judgment.
- **Curriculum designers.** Keep foundational AI literacy in the curriculum, because operational knowledge was the strongest correlate of critical evaluation, but do not treat it as a safeguard; the authors explicitly warn that knowledge alone does not prevent over-reliance.
- **Assessment designers.** Make AI use visible through short process accounts — what was delegated, what was rejected, what was checked — since the study measures reported practice and offers no evidence that frequency or extent of use indicates quality.

## Limitations

- Cross-sectional, single-time-point, self-reported data from one questionnaire: paths are associations, common-source bias cannot be excluded, and no learning outcome, performance measure, or observed behavior was collected.
- Non-probabilistic sampling from 17 state-subsidized schools in one Catalan network limits generalization to other regions, systems, and school types.
- The formative composites lacked an independent global criterion item, so redundancy analysis was impossible and criterion-based convergent validity remains unexamined.
- Measurement development, model comparison, and the retained M4 were all derived from the same sample; the 70/30 holdout was post hoc and is described by the authors as robustness, not confirmation.
- M4 omits social validation and multimodal production, and the offloading measure conflates not doing a task with not delegating it, which the restricted-sample check mitigates but does not resolve.

## Citation

Donate-Beby, B., López-Costa, M., Badia, A., & Becerril Balín, L. (2027). [*From AI literacy to academic AI use: Modeling AI practices and competencies among secondary education students*](https://doi.org/10.1016/j.actpsy.2026.108229). *Acta Psychologica, 272*, 108229.
