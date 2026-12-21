---
title: "A comparison of lessons planned by different publicly available large language models in the context of physical education: an expert survey"
created: "2026-12-21T13:55:32-05:00"
updated: "2026-12-21T13:55:32-05:00"
published: "2026-03-19"
type: article
authors: ["Benedikt Meixner", "Clara Tristram", "Maritta Schranner", "Alessandra Kenner", "Esther Serwe-Pandrick", "Billy Sperlich", "Peter Düking"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1765699"
source_url: "https://doi.org/10.3389/feduc.2026.1765699"
evidence_context: educational
page_kind: [evaluation]
research_method: [survey]
methods: [quantitative-research]
level: [higher ed]
audience: [instructors, researchers]
foundations: [learning-design, teacher-role]
technology: [generative-ai, llm, prompt-engineering]
assessment: [rubrics]
sources: ["raw/papers/meixner-comparison-planned-different-publicly-available-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [ai-ed-evaluation, assessment-validity, generative-ai, human-in-the-loop-ai, learning-design, llm, prompt-engineering, quantitative-research, rubrics, samr-model, teacher-role]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Meixner et al. (2026) asked whether publicly available [[generative-ai|generative AI]] systems can draft usable physical education lessons, and whether the choice of model matters. The team sent one standardized prompt, built around a 90 min basketball layup lesson for [[higher-ed|university]] students, to three [[llm|large language models]]: GPT-4o, Claude Sonnet and Google Gemini. A total of 16 raters scored each plan on a 28 item [[rubrics|rating rubric]] with a 1 to 5 scale, and rank-based tests compared the plans. Across all plans the most common rating was acceptable, and for 26 out of 28 criteria the models did not differ significantly. The few significant differences favored GPT-4o on level of detail and exercise description quality. The authors treat these as [[prompt-engineering|single-pass prompting]] results, and they argue that plans are credible starting points for [[learning-design|lesson design]] only when an experienced teacher applies [[teacher-role|professional judgment]] to progressions, differentiation and safety. Low agreement among raters tempers the criterion level comparisons.

## Key Findings
1. Expert raters judged the generated lesson plans acceptable more often than good or poor.
2. Ratings of the three plans were statistically indistinguishable on almost every criterion.
3. Significant differences clustered on the quality of exercise descriptions and the level of detail.
4. Where the models diverged, GPT-4o was rated above Claude Sonnet on supplementary materials and teaching aids, and above Google Gemini on cited literature.
5. Agreement between raters was low once chance was removed, even though most judgments sat within one scale point of each other.
6. The authors treat acceptable plans as first drafts that still depend on expert review before classroom use.

## How the comparison was built
The prompt, submitted once to each model on May 15th, 2024, described a university level session of 90 min for up to 20 sport students, named the equipment and the group's prior skills, and asked for a table formatted plan with objectives, warmup, exercises, reflection and cooldown. Three authors piloted the prompt across models so each response covered role, task, context and output format. The 16 raters, university lecturers and practicing physical education teachers recruited through the authors' contacts, scored the plans.

The 28 criteria were compiled a priori from lesson planning and instructional design guidance, covering objectives, exercise quality, structure, safety, inclusion, time management and the sources cited. Differences were tested with the Skillings-Mack test, a Friedman type rank test for incomplete block designs, then Wilcoxon signed-rank pairs with Holm correction. Data collection ran from 21st of July to 30th of September 2024 under a [[quantitative-research|quantitative]] design.

## What the ratings showed
Across all 84 ratings the median was 3, acceptable, in 64 cases. Median rating distributions per plan point the same way: Claude Sonnet had 4 criteria with a median below 3, 23 at 3 and 1 above; Google Gemini 2, 23 and 3; GPT-4o 0, 18 and 10. Overall lesson quality drew medians of 3, 3 and 3.5 with no significant difference.

Only two criteria showed significant group differences: quality of exercise descriptions, where Claude Sonnet's median of 2 trailed Google Gemini at 3.5 and GPT-4o at 3, and level of detail, where GPT-4o reached 4 against 2 for Claude Sonnet. Post hoc tests added pairwise contrasts: GPT-4o above Claude Sonnet for supplementary material and teaching aids, and above Google Gemini for cited literature. The authors call these slight differences with unclear practical significance.

## Why the differences resist interpretation
Because the algorithms and training data are undisclosed, the authors cannot explain what produced the few differences. Models are also non-stationary and stochastic, so a single prompt at one timepoint captures baseline first-pass performance rather than multi-turn refinement gains. Reliability results reinforce caution: Gwet's AC2 was 0.04, within one category agreement 0.74, exact agreement 0.29, and Fleiss' Kappa 0.087, 0.127 and 0.151 for the three plans. Raters thus agreed on bands rather than exact scores, and comparable studies report low values too.

Framed through the [[samr-model|SAMR model]], LLM assistance sits at the augmentation and/or modification level: the model supplies structure and adaptable scaffolds while educators retain responsibility for curricular alignment, learner characteristics, inclusion and risk management, a [[human-in-the-loop-ai|human in the loop]] arrangement by design. The rating instrument had no formal content validation and raters received no calibration or re-rating, which the authors name as a threat to the [[assessment-validity|validity of the ratings]].

## What the study adds
To the authors' knowledge this is the first comparison of LLM-generated physical education lessons, within a wider if thin body of [[ai-ed-evaluation|evaluations of AI generated instructional artifacts]]. Findings echo training plan studies where outputs were acceptable but not optimal and improved with more input information, and diverge from a hypertrophy study that favored GPT-4 over Google Gemini. The authors attribute the gap to task type, versions or prompt wording, and conclude that model choice among the three is secondary to prompt quality and oversight.

## What this means for practice
- **Instructors.** Use these tools for first drafts of activity sequences, then check exercise descriptions, supplementary materials and cited sources, which rated weakest.
- **Faculty developers.** Run brief calibration sessions around a shared rating rubric, since experienced teachers diverged on exact scores.
- **Instructional designers.** Put context in the prompt, including space, equipment, group size and prior skills, because richer input is linked to better output.
- **Researchers.** Repeat the comparison with multi-turn prompt refinement and newer model versions before treating first-pass results as durable.
- **Administrators.** Pair adoption with guidance on ethical use, data protection and information security, which the authors flag as outside their study.

## Limitations
- The 16 raters were recruited through the authors' professional contacts, which limits generalizability.
- One standardized prompt went to model versions available on May 15th, 2024, and models are stochastic and non-stationary.
- The task covered one skill, the basketball layup, in one sport context.
- The 28 criteria were not formally validated, and raters received no calibration or re-rating.

## Citation

Meixner, B., Tristram, C., Schranner, M., Kenner, A., Serwe-Pandrick, E., Sperlich, B., & Düking, P. (2026). [A comparison of lessons planned by different publicly available large language models in the context of physical education: an expert survey](https://doi.org/10.3389/feduc.2026.1765699). Frontiers in Education, 11, 1765699.
