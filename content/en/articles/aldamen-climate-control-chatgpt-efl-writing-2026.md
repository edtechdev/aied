---
title: "Climate-control ChatGPT for EFL writing and AI literacy"
created: "2026-12-20T17:31:33-05:00"
updated: "2026-12-20T17:31:33-05:00"
published: "2026-07-22"
type: article
authors: ["Hesham Aldamen", "Salwa Mohammad Alawneh", "Mohamad Almashour", "Mutasim Al-Deaibes", "Rami Alsharefeen"]
venue: "Frontiers in Artificial Intelligence"
doi: "10.3389/frai.2026.1869343"
source_url: "https://doi.org/10.3389/frai.2026.1869343"
evidence_context: educational
page_kind: [evaluation]
research_method: [quasi-experiment]
methods: [quantitative-research, mixed-methods-research]
discipline: [language learning, writing education]
level: [undergraduate, higher ed]
audience: [instructors, researchers]
foundations: [ai-literacy]
pedagogy: [scaffolding]
technology: [generative-ai]
sources: ["raw/papers/aldamen-climate-control-chatgpt-efl-writing-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [ai-literacy, generative-ai, higher-ed, language-learning, mixed-methods-research, scaffolding, socratic-method, transfer-of-learning, undergraduate-education, writing-education]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Aldamen et al. (2026) tested whether a constrained form of [[generative-ai|generative AI]] can build harm-sensitive [[ai-literacy|AI literacy]] and argumentative writing quality in English as a foreign language rather than only fluent prose. Their intervention, climate-control ChatGPT, is a prompted interactional design that requires learners to state a claim, supply warrants, consider counterexamples, distinguish intelligence from consciousness, and write the final wording themselves. It treats the model as a reasoning [[scaffolding|scaffold]] rather than an answer source. In a quasi-experimental [[mixed-methods-research|mixed-methods]] study, 120 [[undergraduate-education|undergraduate]] EFL learners in six intact second-year academic writing sections at a public [[higher-ed|university]] in Jordan were assigned to no-ChatGPT instruction, standard ChatGPT, or climate-control ChatGPT. The climate-control group showed the largest gains in harm-sensitive AI literacy and argumentative quality, and the advantage held on a delayed no-AI transfer essay written four weeks later, with far less direct uptake of model wording. The qualification is design-related: assignment was by intact section, one platform and prompt design were used, and classifier results are archived outputs.

## Key Findings

1. A constrained ChatGPT prompt produced larger gains in harm-sensitive AI literacy and argumentative writing quality than either standard ChatGPT use or no-ChatGPT instruction.
2. The climate-control advantage remained on a delayed writing task completed without AI access, which the authors read as evidence of transferable reasoning.
3. Climate-control dialogue contained more learner turns, warrant markers, counterexample markers, and self-repair than standard ChatGPT dialogue.
4. Standard ChatGPT improved immediate writing quality, yet its delayed harm-literacy advantage over the control condition was not statistically reliable after adjustment.
5. Climate-control learners took up model wording directly far less often and re-authored ideas independently far more often.
6. HARM-CAL, the authors' annotation and classification framework, distinguished harm-sensitive reasoning and anthropomorphism calibration states in learner language with strong human agreement.

## A reasoning environment rather than an answer source

Climate-control was a standardized system prompt. ChatGPT was told to act as a reasoning tutor, ask one question at a time, require a claim before suggestions, request warrants and counterexamples, and refuse full answers, model essays, paragraph replacements, or moral verdicts. Both ChatGPT groups used the same platform in supervised lab sessions with memory disabled, so the comparison isolates the interactional rules.

Process data track the design. Climate-control learners produced more turns per session (7.02 against 5.93), more warrant markers (2.79 against 2.05), more counterexample markers (3.88 against 3.03), and more self-repair markers (5.84 against 2.39). Hedge counts (3.18 against 3.19) and intelligence-consciousness distinctions (2.85 against 2.78) were nearly identical, arguing against a vocabulary explanation. The pattern resembles [[socratic-method|Socratic questioning]] in [[language-learning|second language learning]], where the tutor withholds answers. In [[writing-education|writing education]] terms, learners found the friction productive: several were annoyed at being asked for a claim first, then said the question about who is harmed led them to find the reason themselves.

## Transfer, uptake, and authorial control

The delayed task is the strongest evidence: it was completed without AI access four weeks after the intervention, the usual test of [[transfer-of-learning|transfer]]. On harm-sensitive AI literacy, scored from 0 to 16, climate-control learners moved from 6.08 at pretest to 9.83 at posttest and 9.55 at delayed transfer. Standard ChatGPT learners moved from 5.88 to 7.65 and then to 7.18 on the same scale, while the control group moved from 5.98 to 6.90 at posttest and 6.70 at delayed transfer. On argumentative writing quality, scored from 0 to 20, the climate-control mean rose from 10.38 to 13.83 and stood at 13.55 at delayed transfer.

Adjusted gain contrasts favored climate control over both alternatives. Its posttest harm-literacy gain was 1.88 points above control and 1.31 above standard ChatGPT, and delayed gains were 1.78 and 1.50 points. Uptake coding explains this: direct uptake of model wording accounted for 52.5% of traceable uptake under standard ChatGPT and 2.5% under climate control, while independently re-authored uptake accounted for 36.5% and 3.9%.

## HARM-CAL and the measurement of reasoning states

HARM-CAL classifies argument-relevant language units into six multi-label states: naïve relativism, moral imposition, harm-sensitive reasoning, AI anthropomorphism, calibrated AI literacy, and reflective uncertainty. Across 9,113 units, with 2,278 double-coded, human agreement met the prespecified thresholds, with Krippendorff's alpha of 0.854 across all six binary decisions. An archived transformer-family classifier reached its strongest F1 on AI anthropomorphism (0.961) and harm-sensitive reasoning (0.918), while a fully specified TF-IDF baseline reached a macro-F1 of 0.565 against 0.835 for the transformer outputs.

That gap is bounded evidence: the exported record did not retain the exact pretrained checkpoint or training script, so transformer results are archived benchmarks, while the sparse baseline is reproducible. Essay-level rates moved with the scores: harm-sensitive reasoning rose from 0.315 to 0.550 at posttest in the climate-control group, while moral imposition fell from 0.140 to 0.035.

## What this means for practice

- **Instructors.** Put the claim, warrant, and counterexample demands into the prompt, and refuse full paragraph replacements; the climate-control script is a usable template.
- **Curriculum designers.** Treat harm-sensitive AI literacy as part of writing instruction, since ethical distinctions are carried by argument structure and word choice.
- **Assessment designers.** Include a delayed no-AI writing task so gains from fluent phrasing are not mistaken for durable reasoning development.
- **Learners.** Track which AI-supported ideas you revised, rejected, or re-authored; perceived ownership was lower under standard ChatGPT (2.85 against 3.42).

## Limitations

- The study ran at one public university in Jordan with second-year English majors at CEFR B1+ to B2, so generalization is untested.
- Conditions were assigned to six intact sections rather than individuals, and early reasoning profiles differed across conditions at baseline, so unmeasured section-level effects cannot be ruled out.
- One platform and one prompt design were used, so the contribution of each ingredient remains untested.
- HARM-CAL labels depend on discourse context, and reflective uncertainty and naïve relativism performed weakest; the transformer checkpoint and training script were not retained.
- Uptake records carry adjudicated trace categories rather than two independent coder fields, so uptake has no separate reliability estimate.

## Citation

Aldamen, H., Alawneh, S. M., Almashour, M., Al-Deaibes, M., & Alsharefeen, R. (2026). [Climate-control ChatGPT for EFL writing and AI literacy](https://doi.org/10.3389/frai.2026.1869343). Frontiers in Artificial Intelligence, 9, 1869343.
