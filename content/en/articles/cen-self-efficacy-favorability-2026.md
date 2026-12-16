---
title: Self-efficacy and favorability shape learning from tutoring systems and paper practice
created: "2026-10-10T19:04:00-04:00"
updated: "2026-12-15T20:30:00-05:00"
type: article
pedagogy: [learning-theories, self-regulated-learning]
technology: [intelligent-tutoring, personalized-learning]
assessment: [formative-assessment]
audience: [researchers, instructional designers, learners]
level: [k 12, higher ed]
sources: ['raw/papers/cen-self-efficacy-favorability-2026.md']
confidence: high
research_method: [experiment]
contributors: [editor]
ai_assist:
  - model: stepfun/step-5-preview:free
    role: drafting
    date: "2026-10-10"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
discipline: [math education]
page_kind: [evaluation]
---

> **Synthesis:** Cen et al. (2026) report that Do [[motivation|motivational]] profiles decide whether students learn more from [[intelligent-tutoring|ITS]]-based or paper-based practice? In a counterbalanced within-subject study (97 ninth-graders; graph interpretation and graph construction units, content-matched across formats), tutor practice beat paper overall. Counterintuitively, students with **lower baseline [[self-efficacy|self-efficacy]] gained more** whatever the format, the usual pattern of more headroom for lower starters. The interesting interaction: among low-self-efficacy students, **favorability toward the tutor predicts larger gains in tutor practice specifically** — those who like the tutor benefit most from it — while paper practice differs. And a sobering null: ITS practice did **not** improve [[llm-training-and-fine-tuning|post-training]] self-efficacy relative to paper, despite the theory that step-level success feedback builds mastery experiences. The authors blame the short intervention, two 40-minute sessions, but it stands against the assumption that tutor practice is motivationally self-reinforcing.

The design strength is content-matching: both formats practiced the same skills with matched problem sets, so the format effect isn't confounded by difficulty differences, and counterbalancing controls order. The practical upshot is format-tailoring: a student's baseline self-efficacy and attitude toward the technology are actionable signals for format assignment — low-self-efficacy students who are favorable toward the tutor are the highest-leverage group for tutor-based practice, and the null self-efficacy result warns against expecting tutor practice to *build* motivation in the short run; it capitalizes on existing favorability rather than creating it. The honest limits: n = 97 in one suburban school, two math units, two short sessions — the self-efficacy-change null could easily be a dose problem rather than a real absence, and the three-way interaction is the kind of higher-order effect that small samples render fragile.

## Key findings

- **Tutor-based practice beats paper overall.** The learning-gain difference was significant, with matched content and counterbalanced order.
- **Lower baseline self-efficacy meant greater gains, in both formats.** Students who started less confident improved more, consistent with more headroom for lower starters.
- **The three-way interaction is the contribution.** Among low-self-efficacy students, tutor favorability predicts larger tutor-practice gains specifically.
- **No self-efficacy improvement from ITS practice.** Post-training self-efficacy did not significantly differ by format; short duration (two ~40-min sessions) is the authors' leading explanation.
- **Favorability alone does not predict gains.** It matters *conditionally*, interacting with self-efficacy and format.

## What this means for practice

- **Instructors.** Baseline self-efficacy and technology favorability are cheap, measurable signals — students low in self-efficacy but favorable toward the tutor are the strongest candidates for tutor-based practice.
- **Instructors.** Don't count on short tutor interventions to build self-efficacy; expect them to leverage existing favorability. Motivation-building needs a longer arc.
- **Researchers.** The content-matched counterbalanced format comparison is the right [[research-methods-aied|research design]] for format-effect questions; the three-way interaction shows why main-effect-only analyses of motivational moderators will miss the structure.

## Limitations

- Small single-site sample (97 students, one suburban school, three teachers); two math units only.
- Short intervention (two ~40-minute sessions per student) — the self-efficacy null may be a dose artifact rather than a real absence.
- Higher-order three-way interaction on n = 97 — directionally interesting but fragile; the paper itself frames it as groundwork.
- Counterbalancing controls order but can't rule out carryover between the two topics.
- Self-efficacy measured as a trait-like baseline plus post-training change; no process measures of engagement or help use to explain the interaction.

## Citation

Cen, X., Aleven, V., Koedinger, K. R., Borchers, C., & Carvalho, P. F. (2026). [*Self-efficacy and favorability shape learning from tutoring systems and paper practice*](https://arxiv.org/abs/2606.17470). *arXiv:2606.17470v1* [cs.CY, cs.HC].
