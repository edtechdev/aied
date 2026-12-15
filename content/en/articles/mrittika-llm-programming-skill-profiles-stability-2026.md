---
title: "Agreement and Run-to-Run Stability of LLM-Generated Programming Skill Profiles: An Exploratory Study"
created: "2026-12-10T09:10:07-05:00"
updated: "2026-12-15T05:55:00-05:00"
type: article
authors: ["Mrittika, R. T.", "Mahamud, M. S.", "Tabassum, A.", "Abid, M. B.", "Arefin, M. F."]
published: "2026"
venue: "arXiv preprint (cs.CY; LAK27)"
source_url: "https://arxiv.org/abs/2612.13930"
sources: ['raw/papers/mrittika-llm-programming-skill-profiles-stability-2026.md']
confidence: medium
page_kind: [evaluation]
research_method: [secondary analysis]
discipline: [cs education]
level: [undergraduate]
audience: [instructors, researchers, learning analytics designers]
assessment: [assessment-validity, educational-measurement]
technology: [llm, cognitive-diagnosis, learning-analytics]
methods: [quantitative-research]
evidence_context: educational
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-10"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers, links]
---

> **Synthesis:** Mrittika et al. (2026) ask whether an [[llm|LLM]] can produce fine-grained skill profiles from [[assessment|assessment]] data cheaply enough for [[learning-analytics|learning analytics]] to act on, and what would show that the profiles are sound. They prompted three models to estimate mastery on a set of programming skills for a class of students, then compared the profiles with a [[cognitive-diagnosis|cognitive diagnosis]] model and with themselves across repeated sessions of the same prompt. Agreement was limited: the models' errors were larger than a simple constant baseline that predicted the median DINA profile for every student. Repeating the prompt changed a tenth to a third of mastery decisions, and no model emerged as consistently best. The result is a caution for systems that would act on generated profiles: a plausible-looking mastery estimate can be less accurate than a baseline that ignores the student entirely, and needs independent [[assessment-validity|accuracy evidence]] before it guides support. The models were prompted through public web interfaces rather than a controlled API, and the study did not link profile accuracy to learning outcomes.

## Key Findings

1. **Agreement with the reference was weak.** LLM mastery estimates showed only weak agreement with the DINA reference, with errors of more than a dozen percentage points for all three models.
2. **A constant baseline beat every model.** A baseline that assigned the DINA median to every student had a lower mean error than any of the three LLMs.
3. **Repeating the prompt moved mastery decisions.** Across five repeated runs, a tenth to a third of student-skill pairs crossed the mastery threshold, changing the categorical decision.
4. **Single-run [[educational-measurement|reliability]] was low.** Intraclass correlations were weak, and stability varied by model: one model was the most stable and another the least, with no clear overall winner.
5. **Models agreed with each other more than with the reference.** Two models agreed strongly with each other but both showed ceiling effects, assigning complete mastery to a large share of pairs.
6. **The reference itself was not verified ground truth.** DINA and G-DINA were statistically indistinguishable on these data, so DINA served as a comparison reference rather than verified ground truth.
7. **No model reliably beat the simple baselines.** The authors conclude that generated profiles need independent [[assessment-validity|accuracy evidence]] before they guide learner support or trigger an intervention.

## The comparison problem

The study starts from a practical need. Overall programming scores hide which specific skills a student has or lacks, and cognitive diagnostic models can estimate mastery across a Q-matrix of skills from item responses. A Q-matrix maps each problem to the skills it requires; the DINA model then estimates whether a student has each skill, allowing for guessing and slipping. If an LLM could reproduce that profile from the same response matrix, it might provide learner-state information more cheaply or from richer data. The question is not whether an LLM can produce a mastery table, but whether the table agrees with a model-based reference and whether it stays stable when the same prompt is run again. The authors treat DINA as a comparator, not as truth, because DINA itself depends on the Q-matrix, model fit, and a small sample.

## How the profiles were generated

The data came from seven voluntary programming contests with 69 [[undergraduate-education|undergraduate]] [[cs-education|computer science]] students and 64 problems. First-attempt verdicts were coded as solved or attempted-but-not-solved, and unattempted problems were treated as missing. A 12-skill Q-matrix was built and validated by programming [[teacher-role|instructors]]. DINA and G-DINA were fitted contest by contest, and the resulting mastery probabilities were aggregated across contests with a skill-specific weight. GPT-5.5, Claude Opus 5.5, and Gemini 3.6 Flash each received the full Q-matrix and response matrices and produced a mastery profile for all 69 students across 12 skills. Each model was prompted five times in separate web-interface sessions between 23 and 25 September 2026, with no shared outputs or feedback between runs. The median of the five runs became the model's profile, and scores of 50 percent or higher counted as mastery.

## What agreement looked like

At the student-skill level, the models reproduced DINA only weakly. Mean absolute error ranged from 13.18 to 14.58 percentage points, and Lin's concordance correlation ranged from 0.277 to 0.354. Cohen's kappa for the mastery classification ranged from 0.04 to 0.22, which is slight to fair agreement. Claude Opus 5.5 had the lowest error, the highest concordance, and the smallest bias, but the differences among models were small and did not survive correction for multiple comparisons. GPT-5.5 and Gemini 3.6 Flash both overestimated mastery and produced exact 100 percent scores for a large share of pairs, a ceiling effect that makes their profiles look confident without being calibrated. The models also agreed with each other more than they agreed with DINA: GPT-5.5 and Gemini 3.6 Flash reached a concordance of 0.889 and a mean error of 3.1 points against each other, suggesting shared response tendencies rather than convergence on the reference.

## Why a constant baseline matters

The most damaging result is the baseline comparison. Because mastery was imbalanced, with 41.4 percent of cells above 90 percent mastery, a constant prediction of the DINA median achieved a mean error of 9.01 points. That beat every LLM. The models did beat a response-rate baseline of 25.86 points and had higher concordance than that baseline, so they were learning something, but they did not clear the low bar set by ignoring the student. The stability analysis was equally sobering. A single run's intraclass correlation was 0.26 to 0.52, and repeated runs moved 10 to 34 percent of mastery decisions across the threshold. Gemini 3.6 Flash was the most stable, with a standard deviation of 9.2 and 10 percent decision changes, while Claude Opus 5.5 changed 34 percent of decisions despite having the closest average agreement with DINA.

## What this means for practice

- **Learning analytics designers.** Do not surface LLM-generated mastery profiles as if they were diagnostic results; compare them against a simple baseline and report their uncertainty first.
- **Instructors.** Inspect the assessment evidence behind a generated skill estimate, and treat a single run as one noisy observation rather than a stable learner state.
- **Researchers.** Use a constant or response-rate baseline in any evaluation of generated profiles; without it, a model that predicts the majority class can look accurate.
- **Educational technology developers.** Build repeated runs and threshold-stability checks into any pipeline that turns LLM output into a mastery decision, especially before triggering support.

## Limitations

- The sample was 69 students in seven voluntary contests, and not every student attempted every contest, so the response matrices were sparse.
- DINA served as a comparison reference, not verified ground truth, and sparse or overlapping skill coverage limits the interpretation of both DINA and the LLM profiles.
- The Q-matrix was built and validated by instructors, so the skill definitions carry expert judgment that the models inherit.
- The models were accessed through public web interfaces with default settings, and the five runs used one [[prompt-engineering|prompting]] protocol rather than a systematic prompt search.
- The study does not link profile accuracy to learning outcomes, so it cannot say whether a better profile would improve support.

## Citation

Mrittika, R. T., Mahamud, M. S., Tabassum, A., Abid, M. B., & Arefin, M. F. (2026). [*Agreement and Run-to-Run Stability of LLM-Generated Programming Skill Profiles: An Exploratory Study*](https://arxiv.org/abs/2612.13930). arXiv preprint.
