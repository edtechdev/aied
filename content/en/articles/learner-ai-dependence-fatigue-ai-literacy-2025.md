---
title: "Learners’ AI dependence and critical thinking: The psychological mechanism of fatigue and the social buffering role of AI literacy"
created: "2026-12-11T13:13:29-05:00"
updated: "2026-12-14T18:05:00-05:00"
type: article
doi: "10.1016/j.actpsy.2025.105725"
published: "2025"
sources: ['raw/papers/learner-ai-dependence-fatigue-ai-literacy-2025.md']
confidence: high
contributors: [editor]
foundations: [cognitive-offloading, reducing-ai-misuse]
pedagogy: [anxiety-and-stress, motivation]
ethics: [ai-misuse-learning-harm]
methods: [quantitative-research]
research_method: [survey]
level: [higher ed]
audience: [researchers, instructors]
page_kind: [evaluation]
evidence_context: educational
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-11"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-14"
    agent: hermes-agent

---

> **Synthesis:** Tian and Zhang (2025) surveyed 580 Chinese university students in one cross-sectional wave to test whether the link between AI dependence and weaker [[critical-thinking]] runs through cognitive fatigue, and whether information literacy changes that link's strength. Dependence predicted more fatigue, fatigue predicted weaker thinking, and the mediation was partial. Literacy flattened the fatigue path, so students relying on AI just as heavily but checking it more skillfully tired more slowly — evidence that [[cognitive-offloading]] is a family of habits with different costs, not a single act.

## Key Findings

1. More dependent students thought less critically. AI dependence correlated negatively with critical thinking, and the association held with gender and age controlled.
2. Dependence tracked fatigue, and fatigue tracked weaker thinking: AI dependence correlated strongly with cognitive fatigue, and fatigue correlated negatively with critical thinking.
3. Fatigue carried part of the effect, not all of it. The indirect path was significant, but the direct path stayed significant too, so the authors report partial mediation.
4. Literacy protected critical thinking on its own. It correlated positively with critical thinking, and the downward slope from dependence to critical thinking was steeper for students low in literacy.
5. Literacy also flattened the fatigue path. At low, medium, and high dependence, weaker-literacy students reported more fatigue, and their fatigue rose fastest as dependence increased.
6. Literacy and dependence were unrelated, so high literacy was not simply a marker of lighter AI use.

## Study Design & Method

The design is a one-shot classroom survey: enough to show these variables move together, not to order them in time. Recruitment began with 722 students and ended with 580 analyzed, after dropping 22 who never used AI, 43 with extreme z-scores, 51 who gave the same response on more than 80% of items, and 26 with missing data. Data were collected March 7 to March 14, 2025, on paper in class, with participants aged 18 to 24 (M = 19.22, SD = 1.96). Of the final sample, 57.5% used AI daily and 42.5% several times a week; 74% used it mainly for academic or work tasks.

All four constructs were self-reported. AI dependence used six items adapted from the Bergen Facebook Addiction Scale (α = 0.88) and written to capture compulsion rather than volume — "I have tried to reduce my use of ChatGPT but have not succeeded." Fatigue used four items from the MFI-20 cognitive fatigue subscale (α = 0.81). Information literacy used a fifteen-item self-assessment of information-technology application ability (α = 0.96). Critical thinking used a seventeen-item scale built for Chinese university students (α = 0.95).

PROCESS Model 4 tested the mediation and Model 8 the moderated mediation, with mean-centered predictors, HC3 standard errors, and 5,000 bootstrap resamples with bias-corrected 95% confidence intervals. Harman's single-factor test put the first unrotated factor at 32.89%.

## Deferring and supervising are two strains that arrive as one fatigue score

The mechanism expects fatigue from both directions. [[cognitive-load-theory]] says exhaustion follows excessive demand; offloading theory says it follows insufficient demand, since a mind that stops doing the work loses the stimulation that keeps it sharp. AI use delivers both at once: the student delegates the reasoning and gets underload, then supervises fast, dense, confident text and gets overload. Opposite in origin, identical in signature, both landing in the same four items.

The score is not a measure of hard work: a student who offloads everything and one who checks everything can reach the same exhaustion while doing opposite things. Fatigue then changes the decision rule, not only the effort — tired readers accept plausible output without verification, the [[automation-bias]] pattern, and fall back on heuristics where analysis is needed.

The path estimates support the first half. Dependence predicted fatigue at β = 0.51 (t = 14.15) and fatigue predicted critical thinking at β = −0.33 (t = −7.56). The total effect was β = −0.35; with fatigue in the model the direct effect fell to β = −0.19 and the bootstrapped indirect effect was −0.14, 95% CI [−0.22, −0.11]. The indirect path is real but smaller than the direct one, so fatigue is a channel, not the channel; the authors add a second route through reduced self-initiated processing.

The moderation is the hard-to-read part. On the critical-thinking path the dependence-by-literacy interaction was β = 0.11 (t = 3.01), the negative slope steepest at low literacy. On the fatigue path the interaction was β = −0.06 (t = −2.25); with mean-centered predictors the fatigue slope falls as literacy rises. Literacy also carried a small positive main effect on fatigue (β = 0.15, t = 2.00, p = 0.046): literate students were slightly more tired at every level of dependence, but their fatigue grew more slowly — a higher starting point, not an amplification.

The abstract and conclusion contradict that. Both say literacy "amplified" fatigue when reliance was high, while the results say it "attenuates" and the discussion states that "the data do not suggest that higher literacy exacerbates fatigue; rather, it mitigates it" — then section 4.3 reverts to amplification. The coefficient and the simple slopes support attenuation; the amplification sentence is the hypothesis surviving into the summary. The two tables also disagree (β = −0.19 against β = −0.45 for the direct path).

## Connection to the broader knowledge base

This adds an affective channel to a literature that usually treats over-reliance as a judgment failure. The standard [[automation-bias]] account says people accept machine output because it is fluent and authoritative; here acceptance is also state-dependent, so the same student verifies more when rested. That makes [[trust-calibration]] drift within a week rather than sit as a stable disposition, and gives [[metacognition]] a concrete job: noticing depletion before it moves the threshold for accepting an answer.

It complicates [[deskilling]] without settling it, since a cross-sectional survey cannot show ability eroding across a term, but the fatigue path does supply a within-session mechanism by which performance degrades before competence does. It also recasts literacy as a [[human-ai-collaboration]] skill, since delegating a computation and declining to hold an opinion are not the same act.

## What this means for practice

- **Instructors.** Separate two things teaching usually bundles: teaching students to evaluate AI output, and teaching them to notice when they are too depleted to evaluate. This model implies the second is missing.
- **Instructors.** Schedule demanding verification early rather than late, teach selective rather than exhaustive checking, and let students apply a good-enough standard to low-stakes output so vigilance is spent where it pays.
- **Assessment designers.** For [[assessment]], prefer a dependence scale to a usage measure: it asks whether a student has tried to cut down and failed, not how many hours the tool was open, so a course can distinguish compulsion from volume.
- **Instructors.** Treat failed attempts plus exhaustion as a different case from long deliberate sessions; the claim about identical usage turning out differently lives in that gap.

## Limitations

- The sample is university students in one country at one time point, so generalization to professional learning is untested and causal order is unestablished; the authors call for longitudinal and experimental work. Every measure is self-report, and no confirmatory factor analysis or structural equation model was run, so measurement structure went untested. GPA, task accuracy, and retention were not collected, leaving practical significance inferred. A scenario-based demonstration preceded the questionnaires, which the authors flag as possible priming. Workload, task complexity, intrinsic [[motivation]], digital [[self-efficacy]], and cognitive reflection went unmeasured.
- The moderator needs caution. Information literacy was a fifteen-item self-assessment of information-technology application ability written for pre-service teachers, so the title's "AI literacy" names a broader construct than the instrument reaches, and self-rated confidence in judging reliability is not demonstrated skill at judging it.
- A published corrigendum (Acta Psychologica 267, 2026, 107179) replaced two background citations whose DOIs were matched to the wrong records, substituting Gerlich (2025) for Mun (2023) and Park (2025) for Paul et al. (2023). It states the corrections do not affect the design, data, analyses, results, interpretation, or conclusions, and no finding above changes; the original reference list should not be trusted for those two entries.

## Citation

Tian, J., & Zhang, R. (2025). [*Learners’ AI dependence and critical thinking: The psychological mechanism of fatigue and the social buffering role of AI literacy*](https://doi.org/10.1016/j.actpsy.2025.105725). *Acta Psychologica, 260*, 105725.
