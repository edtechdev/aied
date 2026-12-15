---
title: "A Meta-Analysis of Generative AI Tools’ Effects on Learning Outcomes in Online Learning Environments"
created: "2026-12-06T09:16:40-05:00"
updated: "2026-12-15T15:30:00-05:00"
type: article
pedagogy: [online-teaching-and-learning]
technology: [generative-ai]
methods: [meta-analysis-systematic-review]
research_method: [literature review]
level: [higher ed]
audience: [instructors, instructional designers, researchers]
page_kind: [synthesis]
published: "2026"
sources: ['raw/papers/riyana-generative-ai-online-learning-meta-analysis-2026.md']
source_url: "https://doi.org/10.24059/olj.v30i4.5280"
doi: "10.24059/olj.v30i4.5280"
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

> **Synthesis:** Riyana et al. (2026) pool seventeen quantitative studies of [[generative-ai|generative AI]] in [[online-teaching-and-learning|online learning]], finding a small positive effect on learning outcomes — about a third of a standard deviation — with between-study heterogeneity high enough that the average fits almost no individual course. The base is thin: 1,582 learners across the treatment and comparison arms of every study, 22 effect sizes, and outcome measures that run from achievement tests to motivation and anxiety scales under one label. The moderators the authors report are exploratory subgroup patterns — blended delivery above fully online, four-to-eight-week implementations above shorter and longer ones, humanities and engineering above social and health sciences, elaborative tools above assistive ones — several resting on a handful of estimates and none tested for a formal between-group difference. Read the paper as a defensible floor rather than a design recipe. Generative AI embedded in an online course tends to help a little; nothing here shows it helps on its own, and no configuration is established. Its real contribution is the population it isolates, not the size of the number.

## Key Findings

1. Adding generative AI to an online course tends to improve measured outcomes a little, not a lot: the pooled gain across 22 effects is small on the authors' own benchmarks — well under half a standard deviation.
2. That average hides most of the story — about three-quarters of the variation between estimates is between-study rather than sampling error — so the pooled figure describes a spread of contexts, not an expectation for any one course.
3. Blended courses and four-to-eight-week implementations produced the strongest subgroup estimates; fully online courses, interventions shorter than three weeks and interventions of nine weeks or more were not distinguishable from no effect.
4. The apparent subject split — humanities and engineering strong, social and health sciences null — is the least trustworthy pattern in the paper, because the null subgroups have intervals wide enough to contain large positive effects.
5. Elaborative tools that revise and extend learner input ("Reimaginators") show the largest estimate, but the authors report no significance test for that subgroup, so it stays exploratory; the more common content-generating tools were not reliably different from no effect either.
6. The usual publication-bias checks came out clean, though they are the weakest tests available and cannot rule out small studies systematically overstating the effect.
7. No moderator was formally tested against another, so the paper offers candidate conditions for success rather than established ones.

## What the review pooled

The authors searched Scopus, Web of Science, ERIC and ScienceDirect for English-language journal articles and conference papers published between 2020 and 2024. The Boolean string combined generative-AI terms (ChatGPT, large language model, AI tutor, chatbot) with online-learning terms (e-learning, distance education, blended, hybrid) and outcome terms (academic performance, student achievement). The search returned 276 records; 150 duplicates and 104 title-and-abstract exclusions left 22 full texts, and five further exclusions left 17 studies. Because several studies reported more than one eligible outcome or comparison, those 17 studies contribute 22 independent effect sizes to a random-effects [[meta-analysis-systematic-review|meta-analysis]] — a model the authors adopted after the heterogeneity test rather than by default.

Generative AI is defined operationally as a system that produces learning-related output — explanations, feedback, questions, summaries, multimodal content — from learner input or an instructional prompt. Studies had to use a quantitative design with statistics sufficient for an effect size, test an explicitly generative tool rather than a learning management system or a rule-based tutor, and run in a fully online, hybrid or blended setting.

Two consequences follow. "Online" is a pooled category here, with web-facilitated and blended courses counted alongside fully online courses. And "learning outcome" is a pooled category too, which matters more than the label suggests.

## What the numbers showed

Pooled across 22 effects, the random-effects estimate is Hedges' g = 0.357 (SE = 0.107), 95% CI [0.148, 0.566], p = 0.006 — small on the benchmarks the authors adopt, about a third of a standard deviation, with a lower bound above zero but far short of transformative. They are explicit that it is not a percentage improvement in achievement.

Heterogeneity is substantial: Q = 83.817, df = 21, p = 0.001, I² = 74.945%, tau² = 0.176. Three-quarters of the observed variance is between studies rather than sampling error, which is why the random-effects model is the right choice and why the pooled figure is the center of a distribution, not a prediction for one course.

Publication bias was checked twice. The funnel plot looked broadly symmetric, and Rosenthal's fail-safe N of 335 clears the conventional tolerance of 5k + 10 = 120 for 22 effects. Both are weak instruments: fail-safe N asks how many null results it would take to erase the effect, not whether small studies overstate it, and the authors call the funnel plot exploratory.

It is also the smallest of the cited syntheses — 0.392 overall (Zhu et al., 2025), 0.533 for [[higher-ed|university]] students (Sun & Zhou, 2024), 0.857 for achievement (Liu et al., 2025) — though those reviews also include online studies.

## What the moderators suggest, and what they cannot

The subgroup table gives estimates for five moderators, and the pattern is worth stating but thin. Higher education pooled at g = 0.405 (95% CI [0.134, 0.675]) against 0.273 for K-12 ([−0.072, 0.617]); only the higher-education estimate excludes zero. Duration split cleanly: four to eight weeks at 0.548 ([0.287, 0.809]), one to three weeks at 0.202 ([−0.196, 0.599]), nine weeks or more at 0.217 ([−0.27, 0.703]). Format ran blended 0.480 ([0.229, 0.732]), web-facilitated 0.323 ([0.029, 0.616]) and fully online 0.242 ([−0.141, 0.624]) — so the fully online subgroup, closest to the paper's stated population, is the only format not significantly different from zero.

Subjects produced the widest spread: humanities 0.559 and engineering and technology 0.533 at the top, science 0.093, social sciences −0.048 and health sciences −0.053 at the bottom. The negative estimates are not evidence of harm. Their intervals — [−1.181, 1.085] for social sciences — span nearly the whole plausible range, what a near-empty subgroup looks like.

For functional type, Reimaginator tools led at 1.357, Generators at 0.767 and Assistants at 0.252; only the Assistant estimate reaches significance, and the Reimaginator figure carries no p-value at all. Two coded types, Synthesizers and Enablers, never appear in the table. No between-group test is reported for any moderator, and the authors call the patterns exploratory for that reason.

## What this can and cannot say about online learning

It can say that within online and blended provision, conditions with generative AI support outperformed comparison conditions by a small margin. It cannot say the gain is specific to online learning: every included study ran online, hybrid or blended, and the format moderator contrasts three online variants rather than online against face-to-face delivery. The online-specific claim therefore rests on the sampling frame, not on a comparison.

It cannot say why the gains appear. Prompt [[feedback]], reduced extraneous load and scaffolding for [[self-regulated-learning|self-regulated learning]] are offered as plausible mechanisms from theory and individual studies; none is tested as a mediator here. A course that adds a tool without adding feedback, structure or follow-up gets no support from the pooled estimate — the authors' point is that the tool is supplementary to [[learning-design|instructional design]], not a substitute for it.

It cannot say much about durable learning. Outcomes appear to be post-test only: no delayed, retention or transfer measures are reported. The introduction's own review of negative findings — cognitive offloading, lower critical-thinking scores, weaker comprehension when the tool completes the writing — concerns precisely the long-horizon effects this design cannot see. Those studies are cited, not pooled. And "learning outcome" pools motivation and anxiety scales with achievement tests, so the figure is not a claim about [[assessment]] performance alone.

## What this means for practice

- **Instructors.** Plan for a modest gain and place the tool where the course is thin — revision, worked explanation, practice with immediate response — rather than adding it as an optional extra. The effect is about a third of a standard deviation; a session built around the tool will beat one that merely permits it, and neither will transform a course.
- **Instructional designers.** Favor a bounded, structured sequence of four to eight weeks with defined tasks and checkpoints. That subgroup had the largest duration estimate and the only one that excluded zero, but the contrast was never formally tested, so pilot it and keep your own pre and post measures.
- **Program leaders.** Do not assume fully online is where the return is. Blended courses pooled highest and fully online was the one format whose estimate was not significant, which argues for pairing the tool with scheduled human contact before deploying it at scale in asynchronous courses.
- **Researchers and evaluators.** Report subgroup counts and between-group moderator tests. The useful open question is not whether generative AI helps but which design conditions change the size of the help, and subgroup means alone cannot answer it.

## Limitations

- The base is 17 studies, 22 effect sizes and 1,582 participants, with several subgroups thin enough that one study could move them; the Reimaginator estimate has no p-value, the Generator interval crosses zero, and two of the five coded tool types never appear in the subgroup table.
- No formal between-group moderator tests are reported, so the heterogeneity (I² = 74.945%) is documented but unexplained and every moderator pattern describes subgroup means rather than a tested contrast.
- "Learning outcome" pools achievement tests with motivation, anxiety, self-efficacy and feedback measures, and several individual effects are negative, so the pooled value averages over constructs that respond differently to the same intervention.
- The search covers 2020–2024, four databases and English only, and excludes gray literature; the earliest included chatbot studies predate widely available generative models, which stretches the operational definition at the boundary.
- No delayed, retention or transfer outcomes are reported, and the publication-bias checks are the weakest available; the authors concede bias cannot be ruled out at this study count.

## Citation

Riyana, C., Rullyana, G., & Susilana, R. (2026). [*A Meta-Analysis of Generative AI Tools’ Effects on Learning Outcomes in Online Learning Environments*](https://doi.org/10.24059/olj.v30i4.5280). *Online Learning, 30*(4), e5280.
