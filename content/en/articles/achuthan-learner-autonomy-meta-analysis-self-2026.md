---
title: "Artificial intelligence and learner autonomy: a meta-analysis of self-regulated and self-directed learning"
created: "2026-12-21T20:31:44-05:00"
updated: "2026-12-21T20:31:44-05:00"
published: "2025-12-29"
type: article
authors: ["Krishnashree Achuthan"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2025.1738751"
source_url: "https://doi.org/10.3389/feduc.2025.1738751"
evidence_context: educational
page_kind: [synthesis]
research_method: [literature review]
methods: [meta-analysis-systematic-review]
discipline: [learning sciences]
level: [higher ed, undergraduate, graduate]
audience: [administrators, educational technology developers, instructional designers, instructors, researchers]
foundations: [agency]
pedagogy: [self-regulated-learning, self-directed-learning, metacognition]
technology: [generative-ai, adaptive-learning]
assessment: [feedback]
ethics: [automation-bias]
sources: ["raw/papers/achuthan-learner-autonomy-meta-analysis-self-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [adaptive-learning, agency, automation-bias, cognitive-offloading, feedback, generative-ai, intelligent-tutoring, meta-analysis-systematic-review, metacognition, motivation, scaffolding, self-directed-learning, self-regulated-learning]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Achuthan (2025) synthesized experimental evidence on how artificial intelligence tools shape [[self-regulated-learning]] and [[self-directed-learning]], the two constructs that underpin learner [[agency]] in AI-rich classrooms. The [[meta-analysis-systematic-review|meta-analysis]] pooled studies with control groups and coded effects to the dimensions and phases of self-regulation instead of a single total score. Across the sample, AI interventions produced large positive effects on overall self-regulation and self-direction, consistent moderate gains in [[metacognition]] and motivational regulation, and only modest improvement in achievement. Behavioral regulation, including time management and effort control, did not improve reliably. The analysis treats AI as adaptive [[scaffolding]]: [[generative-ai]] tutors, [[adaptive-learning]] platforms and [[feedback]] systems that strengthen planning and reflection more reliably than they reshape study habits, while proactive prompts risk [[automation-bias]]. Qualifications matter: heterogeneity was very high in several pools, tool design and subject domain moderated results, and prescriptive or opaque systems can substitute for autonomy. The practical reading is differentiated support aligned to the phases learners struggle through.

## Key Findings
1. AI-based interventions produced large positive effects on overall self-regulated learning and on self-directed learning.
2. Cognitive and metacognitive regulation improved consistently, and motivational and affective regulation improved moderately.
3. Behavioral regulation did not improve reliably, with outcomes varying widely across studies.
4. Planning and goal setting in the forethought phase showed the most dependable gains of any phase.
5. Support during the performance phase was inconsistent, and self-reflection improved only modestly.
6. Achievement gains were smaller than the regulatory gains that accompanied them.
7. Effects were stronger for older learners, longer interventions, language learning contexts, and conversational systems.

## What the study pooled
The review followed PRISMA guidance and searched Scopus and Google Scholar for articles combining AI terms with self-regulation or self-direction terms, returning 427 documents. Requiring a control group, quantitative designs and extractable statistics narrowed the set to 32 studies, 92 effect sizes and 3,029 participants, mostly [[undergraduate-education|undergraduates]] and early postgraduates aged 18 to 37 years. Effects were standardized as Hedges' g and pooled with random-effects models, using robust variance estimation where a study reported several outcomes. Meta-regressions tested learner age, gender composition, study duration, subject domain and AI intervention type.

## Where AI support lands, and where it does not
Overall self-regulated learning rose substantially (g = 1.613, p = 0.032), as did self-directed learning (g = 1.111, p = 0.043), though both pools carried very high heterogeneity (I2 = 98.85% and I2 = 91.14%). Cognitive and metacognitive regulation improved with low heterogeneity (g = 0.377, p = 0.0004, I2 = 30.98%), and motivational and affective regulation improved moderately (g = 0.505, p = 0.013). Behavioral regulation pointed in the same direction but was not significant and varied widely (g = 0.914, p = 0.284, I2 = 98.32%). Phase results mirror that pattern: forethought was moderate and steady (g = 0.4739), self-reflection was small and significant (g = 0.2774), and the performance phase showed a large mean effect that did not reach significance (g = 0.78, I2 = 97%). Learning outcomes gained modestly (g = 0.350, p = 0.034, I2 = 69.04%).

The authors explain the split through [[metacognition]] and task boundaries. Tools such as [[intelligent-tutoring]] systems, dashboards and planners can observe prompts, answers and progress inside a digital task, so they can prompt goal setting, monitoring and evaluation. They cannot see a learner's study environment, routine or competing demands, which is where time management and effort regulation live. The paper also warns that assistance can invite [[cognitive-offloading]] and that learner-initiated help preserves [[motivation]] better than unsolicited prompts.

## What moderates the effect
Age significantly moderated overall self-regulation (estimate 0.4053, p = 0.0471), and duration did too (estimate 0.4143, p = 0.0157), suggesting internalizing a strategy takes repeated cycles. Gender composition was not a meaningful moderator. Domain mattered: language learning showed the broadest and strongest moderation, medical education showed significant effects for several dimensions and phases, and STEM effects were narrower. Tool type mattered: conversational and interactive systems produced significant effects across nearly every outcome, while instructional and adaptive systems did not.

## What the study adds and what remains open
Previous syntheses treated self-regulation as the intervention; this one treats AI as the intervention, codes effects onto regulatory constructs, and gives SDL equal standing. High heterogeneity in behavioral and performance pools makes those means fragile; sensitivity checks held (leave-one-out overall estimates ranged from g = 0.914 to 1.746), but the variability is tied to context. Publication bias tests were mixed: standard Egger's and Begg's tests flagged overall self-regulation, while the RVE-adjusted test did not. Mediation was inferred from achievement gains rather than tested directly.

## What this means for practice
- **Instructors.** Front-load goal setting and planning prompts, then add post-task reflection prompts; do not expect a tutor to fix time management or persistence alone.
- **Instructional designers.** Sequence scaffolds across the cycle, fade them deliberately, and pair tool use with explicit instruction in monitoring and strategy revision.
- **Educational technology developers.** Favor dialogic, learner-initiated help, make recommendations inspectable, and build supports that sense effort and pacing rather than only content accuracy, which [[educational-technology-developers|teams building educational tools]] can log.
- **Administrators.** Treat AI as a complementary scaffold and fund sustained, semester-length deployments with staff training in interpreting analytics.
- **Researchers.** Test mediation with behavioral traces, follow learners after support is withdrawn, and compare interactive with adaptive designs across domains.

## Limitations
- Most included studies measured self-regulation through self-report scales, so common-method bias and weak sensitivity to short interventions limit estimates.
- The search covered only Scopus and Google Scholar on a single date and was limited to English-language articles; publication bias was also detected for overall self-regulation on standard tests.
- Participants ranged from 18 to 37 years, leaving primary and secondary learners unexamined despite the relevance of self-regulation to K-12.
- Behavioral regulation and performance-phase pools were highly heterogeneous, so those null or unstable results should not be treated as firm evidence of no effect.
- Mediation was inferred from outcome improvement rather than formally modeled, so the claim that regulation drives achievement remains untested here.

## Citation

Achuthan, K. (2025). [Artificial intelligence and learner autonomy: a meta-analysis of self-regulated and self-directed learning](https://doi.org/10.3389/feduc.2025.1738751). Frontiers in Education, 10, 1738751.
