---
title: "Evaluating AI Tutoring at the Speed of Innovation: Practitioner-Led Micro-Randomised Trials of an AI Tutoring Platform in GCSE Science"
created: "2026-09-15T10:30:00-04:00"
updated: "2026-12-15T17:42:00-05:00"
type: article
technology: [intelligent-tutoring, edtech-platform]
assessment: [assessment, learning-gains]
sources: ['raw/papers/ai-tutoring-micro-rct-gcse-science-2026.md']
confidence: high
discipline: [science education, biology education, chemistry education, physics education]
audience: [instructors, researchers]
level: [secondary, k 12]
page_kind: [evaluation]
methods: [ai-ed-evaluation, rct, mixed-methods-research]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
---

> **Synthesis:** Harrison et al. (2026) report that this four-week multisite [[rct|randomized controlled evaluation]] tested Medly, an AI-powered [[intelligent-tutoring|intelligent tutoring]] platform for GCSE [[science-education|science education]] revision, against business-as-usual [[self-directed-learning|self-directed]] revision in English secondary schools. Of 929 students completing baseline [[assessment|assessment]], 644 completed post-testing, and allocation to the platform raised attainment on [[curriculum-design|curriculum]]-aligned questions by a modest but reliable margin, with positive estimates in [[physics-education|Physics]], [[chemistry-education|Chemistry]] and [[biology-education|Biology]]. The authors read this as a provisional causal signal rather than a definitive effect, given 30.7% attrition and curriculum-aligned rather than standardized outcomes. Their wider argument is that practitioner-led micro-RCTs matter for [[ai-ed-evaluation|AI ed evaluation]] not because they are small, but because they make causal estimation repeatable as the technology itself changes.

## Key Findings

1. Across three parallel [[discipline-specific-aied|subject-specific]] trials, tutored students outscored the control group by 2.56 marks out of 35 in the primary intention-to-treat analysis, finishing on 13.95 against 11.39 — a modest but reliable gain.
2. The effect was positive in all three sciences, similar in Physics and Chemistry and somewhat larger in Biology, and a formal test found no evidence that it varied by subject.
3. There was no clear evidence that the program worked differently for disadvantaged students: Pupil Premium and non-Pupil Premium students gained by broadly similar amounts.
4. Within the tutored group, each additional question answered went with about 0.18 more post-test marks, but because engagement was measured only after randomization the authors treat this as associational rather than causal.
5. Attrition was substantial at 30.7% overall and higher in the control arm (33.2%) than the intervention arm (27.7%), a differential loss the authors flag as a potential source of bias.
6. The counterfactual was active rather than empty: teachers described business-as-usual revision built on Tassomai, Sparx Science, BBC Bitesize and printed materials, so the estimate concerns added value over an already technology-rich revision environment.
7. Measurement and process evidence were thin: outcomes were five curriculum-aligned questions per subject with pre- and post-tests using different items, and only 6 of 39 [[teacher-role|teacher]] trials returned a process survey.

## The Temporal Problem of Evaluating Educational AI

The paper's organizing problem is that educational AI develops on timescales that sit uneasily with conventional evaluation. The authors distinguish evaluation lag from *intervention drift*: while a large trial is designed, delivered, analyzed and published, the underlying models, interfaces, feedback routines, curriculum content and safeguards may all change, so an internally valid estimate can describe a configuration schools no longer encounter. Their proposed framing is that the intervention is best understood not as a fixed product but as a versioned configuration of technological capabilities, [[pedagogy|pedagogical]] functions and implementation practices at a particular moment. The distinction they draw is between technological implementation (which moves fast), instructional features such as adaptive practice, diagnostic [[feedback|feedback]] and [[scaffolding|scaffolding]] (which move more slowly), and pedagogical intention (slower still).

The [[research-methods-aied|methodological]] response they examine is rapid randomization as a cumulative architecture rather than a substitution of speed for rigor. Practitioner-led micro-RCTs are valued for repeatability — focused randomized comparisons embedded in routine practice, completed quickly, and repeated across teachers, schools, topics, cohorts and successive product versions. The authors sketch a progression from signal to replication to accumulation, in which successive trials test whether an estimate recurs under changed populations, contexts or versions, and cumulative synthesis retains individual estimates rather than letting a pooled mean obscure heterogeneity.

## Design, Comparator and Outcome Measurement

Medly links multiple layers of [[llm|large language models]] to an exam-curriculum-specific knowledge base, combining structured lessons and practice of extended written answers, adaptive identification of weaknesses, real-time difficulty adjustment, and marking against examination-board criteria. Control students received 30 minutes per week of self-directed revision on the same focal topic using resources of their choosing other than Medly. The focal content had already been taught, so the study examined revision support rather than replacement of classroom instruction, and the platform's randomization, data entry and automated class-level ANCOVA reporting were intended to remove allocation and analysis from teacher judgment.

The primary analysis modeled post-test attainment on treatment allocation and pre-test score in a mixed-effects framework accounting for school-level clustering, reporting Hedges' g with 95% confidence intervals across and within subjects. Pupil Premium status, proxied by free-school-meal eligibility, entered as a binary covariate and as a treatment-by-status interaction. Engagement was measured from platform logs as questions answered. The authors are explicit that threshold-based estimates among increasingly engaged participants should not be interpreted as complier average causal effects, because conditioning on post-randomization engagement does not by itself identify a causal effect of compliance.

## Results and Their Interpretation

The randomized contrast is modest in absolute marks and moderate in standardized terms: roughly one third of a standard deviation, which the authors call educationally meaningful *if replicated*. Their caution rests on four features of the evidence rather than on the point estimate. Attrition was substantial and mildly differential between arms; the assessments were not independently standardized; follow-up was only four weeks and captured short-term topic learning rather than persistence, transfer or examination performance; and process-evaluation data came from a small minority of participating teachers.

The engagement results illustrate the paper's discipline about inference. The positive association between questions answered and attainment is compatible with a treatment mechanism, but may equally reflect motivation, prior capability or access, so the authors keep the randomized intention-to-treat contrast as "the causal center of the evidence" and treat usage data as hypothesis-generating. Implementation findings identify technical friction — mobile-device access and login above all — and variation in how schools positioned the tool, which in a rapid cumulative model become features to modify and retest in the next randomized cycle rather than terminal findings.

## Research agenda

The paper's constructive claim is that the study's limits do not make an initial estimate uninformative; they define what the next evaluation cycle must test more securely. The mature question shifts from "what is the effect of this platform?" to "what distribution of effects is produced when this evolving AI-supported pedagogical approach is implemented across pupils, teachers, contexts and technological versions?" For developers the proposal makes evaluation part of responsible product development rather than a certification exercise conducted after the fact; for schools it offers a way to contribute to a shared evidence base while testing questions in authentic settings; for evaluators it requires common protocols, secure randomization, transparent reporting, consistent core outcomes and explicit version documentation.

## What this means for practice

- **Teachers.** Position the platform as revision support on content already taught, at the tested dose of roughly 30 minutes of activity per week across four weeks in Years 9 and 10 — not as a replacement for instruction.
- **Teachers.** Judge the payoff against your own topic assessments: the adjusted gain was 2.56 marks on a five-question, 35-mark GCSE-aligned test (Hedges' g = 0.33), so plan for a modest improvement rather than a step change.
- **Educators.** Expect similar effects for disadvantaged pupils, not a closing gap: the treatment-by-status interaction was 0.57 marks (95% CI -2.25 to 3.39), with g = 0.28 among Pupil Premium and g = 0.35 among non-Pupil Premium students.
- **Educators.** Clear device-access and login friction before scaling out, and use a platform that randomizes allocation itself so that assignment stays out of teacher and researcher hands.
- **Researchers.** Document the configuration evaluated — model version, prompts, content, safeguards — because the estimate describes one versioned configuration of one platform at one point in its development.

## Limitations

- **Substantial and differential attrition.** Only 644 of 929 randomized students completed post-testing (30.7% missing), and loss to follow-up was higher in the control arm (33.2%) than in the intervention arm (27.7%), which the authors flag as a potential source of bias.
- **Non-standardized, teacher-checked outcomes.** Attainment was five curriculum-aligned questions per subject out of 35 marks, with different items at pre- and post-test, and AI marking was checked and amendable by the class teacher rather than replaced by independent blinded assessment.
- **Four-week follow-up.** The trial captured short-term learning on a topic that had already been taught, not persistence, transfer, or examination performance.
- **Thin process evidence, post-randomization engagement, and funding provenance.** Only 6 of 39 teacher trials returned a process survey, and the 0.18-marks-per-additional-question association conditions on engagement observed after randomization, so it cannot be read as a causal dose-response. Funding came from Medly, which commissioned the evaluation; the authors report no other competing interests.

## Citation

Harrison, W., Khowaja, R., Dobson, E., Uwimpuhwe, G., & Higgins, S. (2026). [*Evaluating AI Tutoring at the Speed of Innovation: Practitioner-Led Micro-Randomised Trials of an AI Tutoring Platform in GCSE Science*](https://arxiv.org/abs/2609.14789). arXiv preprint.
