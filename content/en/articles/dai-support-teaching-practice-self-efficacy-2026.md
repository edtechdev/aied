---
title: "Model-based support for teaching practice and self-efficacy in artificial intelligence-enhanced virtual reality teaching simulation"
created: "2026-12-21T18:29:21-05:00"
updated: "2026-12-21T18:29:21-05:00"
published: "2026-02-17"
type: article
authors: ["Chih-Pu Dai", "Fengfeng Ke"]
venue: "Educational technology research and development"
doi: "10.1007/s11423-026-10592-4"
source_url: "https://doi.org/10.1007/s11423-026-10592-4"
evidence_context: educational
page_kind: [evaluation]
research_method: [experiment]
methods: [quantitative-research]
discipline: [teacher education]
level: [higher ed]
audience: [instructors, instructional designers, researchers]
foundations: [learning-design]
pedagogy: [self-efficacy, scaffolding]
technology: [generative-ai, virtual-and-augmented-reality, simulating-students]
assessment: [self-report-measures]
sources: ["raw/papers/dai-support-teaching-practice-self-efficacy-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [experiential-learning, generative-ai, learning-design, llm, pedagogical-agent, reflection, scaffolding, self-efficacy, self-report-measures, simulating-students, simulation, virtual-and-augmented-reality]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Dai and Ke (2026) designed and tested model-based support, delivered as on-screen widgets at three points in a lesson, for [[teacher-education|preservice teachers]] practicing in an AI-enhanced [[virtual-and-augmented-reality|virtual reality]] teaching simulation. Learners taught a [[generative-ai|generative AI]] agent that [[simulating-students|simulates a student]], while a staged [[scaffolding|scaffolding]] system supplied prompts, modeling, and reflection guidance before, during, and after the simulated lesson. The authors frame that support as a [[learning-design|learning design]] that draws on ambitious teaching practice and pedagogical reasoning. In an experiment with 57 preservice teachers assigned to three conditions (support plus agent, agent only, and a no-treatment control), the supported group recorded the largest gain in teaching knowledge and skills, a significant between-group difference. [[self-efficacy]] rose within the supported group but not significantly between groups. The authors call the study exploratory, citing short exposure and a [[self-report-measures|self-report]] belief measure, and the paper reports both the design framework and an initial test of it.

## Key Findings
1. **A staged support layer raised teaching knowledge and skills.** Preservice teachers who used model-based support with the AI-powered virtual student agent scored highest on the scenario-based teaching test, ahead of both other groups.
2. **The agent alone also outperformed no treatment.** Teachers who practiced with the AI-powered virtual student agent without the support layer still gained more than the no-treatment control.
3. **The support group held a numerical edge over the agent-only group.** The adjusted posttest mean was highest in the supported condition, though the study's headline contrast is with the control group.
4. **Between-group differences in teaching self-efficacy were not significant.** Neither experimental group differed significantly from the control on the teaching self-efficacy scale at posttest.
5. **The supported group improved its own self-efficacy.** Only the model-based support group showed a statistically significant pre-to-post rise; the agent-only and control groups did not.
6. **The knowledge test was only moderately reliable.** Internal consistency was acceptable at pretest and lower at posttest, which the authors flag as a reason for caution.

## A support layer built for three moments of practice

Model-based support means widgets integrated into the simulation that carry prompts, hints, modeling, and [[reflection]] across three stages. Before practice, learners get orientation videos, a lesson plan template, mini-modules, discussion prompts, and a sample agent. During practice, they get pedagogical dilemmas, reflection-in-action prompts, modeling videos, and questioning support with sentence starters. After practice, they get reflection-on-action prompts and metacognitive checklists. The widgets, built in Articulate, sit inside EVETeach, a [[simulation|simulation]] environment on OpenSimulator. The framework combines Grossman et al.'s (2009) representations, approximations, and decompositions of practice with Kavanagh et al.'s (2020) pedagogical reasoning model and Kolb's (1984) [[experiential-learning|experiential learning]] theory. The agent, Evelyn, refines a generative model on transcripts from ambitious teaching classroom videos and TIMSS clips, giving the [[llm|large language model]]-driven [[pedagogical-agent|virtual agent]] domain-specific responses.

## What the experiment found for knowledge

The trial recruited 65 preservice teachers and analyzed 57 after seven did not attend and one dropped; a power analysis had called for 57, at 19 per group, for a medium-to-large effect at 0.80 power and an alpha of 0.05. Assignment to conditions was random. The knowledge measure was a ten-question scenario-based test scored out of 20, with coefficient alpha of .70 at pretest and .61 at posttest. Controlling for the pretest, the ANCOVA found a significant difference among groups, F (2, 57) = 11.59, p < .001, η² = .30, R² = .47, with adjusted posttest means of 14.76 for the supported group, 13.23 for the agent-only group, and 10.53 for the control. Levene's test reports F (2, 54) while the ANCOVA prints (2, 57) degrees of freedom, a mismatch readers should note.

## Self-efficacy: a within-group signal and null contrasts

Self-efficacy used a scale adapted from Klassen et al. (2009) covering instructional strategies, student engagement, and classroom management, with reliability of .92 before and .93 after. Because normality was violated in two groups, the authors ran both an ANCOVA and a Kruskal-Wallis test. The ANCOVA found no significant between-group difference, F (2, 57) = 2.42, p = .09, η² = .08, R² = .52, and the nonparametric test agreed, χ² (2) = 5.48, p = .065, with Bonferroni comparisons all nonsignificant. Within groups, only the model-based support group rose significantly, from 4.27 to 4.58, t (18) = −3.03, p = .007, while the others did not. Baseline means sat above four on a five-point scale, leaving little room to move, and the authors note that exposure time and task-specific self-efficacy may matter.

## What this means for practice

- **Instructors.** Save time for the framing: the supported condition was the only one whose self-efficacy rose and its knowledge gains were largest, so orientation, in-simulation prompts, and a facilitated debrief belong in the session plan.
- **Faculty developers.** Treat teaching self-efficacy as its own target: the agent alone moved knowledge but not confidence, so plan repeated sessions with a structured debrief and longer exposure.
- **Educational technology developers.** Keep the simulated student responsive and domain-specific; Evelyn's tuning on classroom transcripts and TIMSS clips is what the support layer assumes.
- **Researchers.** Compare the supported simulation with an active control, measure self-efficacy repeatedly, and add observation or logs alongside self-report.

## Limitations

- **Online delivery over Zoom.** Differences in internet speed and computer performance delayed interactions in some remote sessions, which may have affected the VR experience and self-efficacy.
- **A modest knowledge test.** The test was short, with posttest reliability of .61, and the authors say the items may not have consistently captured the construct.
- **Self-efficacy measured only twice.** The measure is self-report, taken at two time points, with baseline scores near the top of the range; the authors call for repeated measures and objective evidence.
- **A no-treatment control.** Without an active comparison, the design cannot separate the simulation from attention or novelty.
- **Small, network-recruited sample.** 57 participants met the power requirement for the assumed effect, but smaller effects raise Type II risk, and network recruitment narrows the pool.

## Citation

Dai, C., & Ke, F. (2026). [Model-based support for teaching practice and self-efficacy in artificial intelligence-enhanced virtual reality teaching simulation](https://doi.org/10.1007/s11423-026-10592-4). Educational technology research and development, 74(3), 1525-1548.
