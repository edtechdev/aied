---
title: "AI Attitudes and Academic Procrastination in University Students: The Serial Mediating Roles of Maladaptive Perfectionism and AI Dependence"
created: "2026-12-26T06:10:00-05:00"
updated: "2026-12-31T13:10:00-05:00"
published: "2026"
type: article
sources: ["raw/papers/li-ai-attitudes-academic-procrastination-2026.md"]
authors: ["Zimeng Li", "Xiquan Qin", "Te Ran", "Haibo Yang"]
venue: "Behavioral Sciences"
doi: "10.3390/bs16122379"
source_url: "https://www.mdpi.com/2076-328X/16/12/2379"
evidence_context: educational
page_kind: [evaluation]
research_method: [survey, structural equation modeling, latent profile analysis]
methods: [quantitative-research, latent-profile-analysis]
discipline: [learning sciences]
level: [higher ed]
audience: [instructors, researchers]
foundations: [cognitive-offloading]
pedagogy: [self-regulated-learning, anxiety-and-stress]
technology: [generative-ai]
assessment: [self-report-measures]
ethics: [ai-misuse-learning-harm]
institutions: []
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-26"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Li et al. (2026) surveyed 1,102 university students in China to test whether attitudes toward AI relate to academic procrastination through maladaptive perfectionism and [[ai-dependence|AI dependence]]. In a cross-sectional path model, positive attitudes toward [[generative-ai|generative AI]] were associated with more procrastination, while tolerance of AI-related risks was associated with less. [[cognitive-offloading|Cognitive offloading]] and dependence carried part of both links, and [[latent-profile-analysis|latent profile analysis]] identified a high-risk group of 16.3% of students who scored highest on perfectionism and AI dependence and reported the most severe procrastination. The authors conclude that concern over mistakes and doubts about actions, not the tool itself, are the likely source of risk.

## Key Findings

1. **The two attitude dimensions worked in opposite directions.** Students who endorsed the value of AI reported more academic procrastination, while students more tolerant of AI-related risks reported less.
2. **Maladaptive perfectionism carried part of the link.** Positive attitudes were associated with stronger concern over mistakes and doubts about actions, which in turn predicted more procrastination.
3. **AI dependence was the nearer mediator.** Positive attitudes toward AI related to higher AI dependence, which predicted procrastination independently of perfectionism.
4. **The full serial chain was significant but tiny.** The three-step path through perfectionism and then dependence reached statistical significance yet had almost no practical magnitude.
5. **Adaptive perfectionism was unrelated to procrastination.** Striving for excellence without fear of error showed no association, unlike the maladaptive components.
6. **Latent profile analysis found three groups.** Low, moderate, and high profiles differed in perfectionism and AI dependence, and the high profile, 16.3% of students, reported the most procrastination.

## Two attitude dimensions, opposite directions

The study measured attitudes with the General Attitudes towards Artificial Intelligence Scale, which separates positive evaluation of AI from concern about its risks. Positive attitudes were associated with more academic procrastination, while [[self-regulated-learning|self-regulated learning]] would predict the reverse for students who feel competent. The two dimensions also correlated negatively in this sample, so students who endorsed AI's value also expressed more concern about it. The authors call this "endorsement accompanied by concern" and note that it runs opposite to a United Kingdom adult sample. They attribute the gap to China's high-stakes academic environment, to differences between students and general adults, and to post-ChatGPT data collection.

The proposed mechanism is motivational. Comparing one's own work with fluent machine output may raise self-standards, and ready answers may make tasks feel easier than they are. Tolerance of AI risk appeared to mark a more instrumental stance: less emotional involvement, less fear-driven avoidance, and less delay.

## The chain runs through perfectionism and AI dependence

Positive attitudes predicted maladaptive perfectionism (standardized coefficient 0.31) and AI dependence (0.32), and perfectionism predicted dependence (0.29). Both mediators predicted procrastination, and the direct paths stayed significant. AI risk tolerance predicted lower maladaptive perfectionism (−0.23) but, once other variables were controlled, was not associated with AI dependence. Its link to procrastination was mostly direct; the positive-attitude link ran through both mediators.

The authors draw on trait activation theory. AI output that looks error-free is a situational cue that activates concern over mistakes. They then invoke [[cognitive-offloading|cognitive offloading]] as a safety behavior, in which repeated delegation erodes confidence and leaves the task avoided. This fits a broader worry about [[ai-misuse-learning-harm|how AI misuse can harm learning]].

The full serial path was statistically significant but very small (standardized 0.010), so the authors treat AI dependence as the proximal mediator rather than the serial chain as the main story. Dropping personal standards and parental expectations, splitting the adapted dependence scale into its two factors, and using only the frequency items left the pattern intact. The dependence factor that mattered was compulsive involvement and craving, not coping and negative consequences. A reverse model with perfectionism as the predictor also fit, which the authors take as evidence that cross-sectional data cannot settle direction.

## Three profiles, one high-risk group

Latent profile analysis used six indicators: the five perfectionism dimensions and AI dependence. A three-class solution was selected over two and four classes based on the BIC elbow, class sizes, classification quality, and interpretability. The low profile (20.0%) was low on concern over mistakes, doubts about actions, and AI dependence. The moderate profile (63.7%) sat in the middle on every indicator. The high profile (16.3%) scored highest on all six.

Profiles differed in academic procrastination. The high group's mean was 3.849 on the five-point scale, against 3.131 in the low group and 3.286 in the moderate group. The high-versus-low gap was large, while the low-versus-moderate gap, though statistically significant, was trivial in size, so the elevated risk sits almost entirely in the top group. In the corrected multinomial regression, each one-unit rise in positive attitudes multiplied the odds of belonging to the high rather than moderate profile by about 7.8, and risk tolerance reduced those odds. Risk tolerance did not distinguish the low from the moderate profile. The authors note that parental expectations discriminated the profiles most sharply, more than concern over mistakes.

## High standards are not the problem

Adaptive perfectionism, operationalized as organization, was unrelated to procrastination even though it correlated with positive attitudes toward AI. The authors read this as support for the classic distinction: striving for excellence is not itself a risk factor, while concern over mistakes and doubts about actions are. The result conflicts with a meta-analysis that found perfectionistic strivings negatively associated with procrastination. The authors attribute the discrepancy to measurement. The Chinese revision of the Frost scale assigns personal standards to maladaptive perfectionism, whereas Western work treats them as strivings; in this sample personal standards correlated positively with procrastination. They note that this classification choice may limit direct comparison with Western studies, though their sensitivity analysis suggested the main conclusions did not depend on it.

Parental expectations were the dimension that separated the three profiles most clearly, with a gap of two points between the high and low groups. The authors connect this to a competitive academic context in which family standards are internalized as strivings and also act as an external pressure. They suggest interventions may need to address family expectations alongside students' self-doubt.

## What this means for practice

- **Instructors.** Treat heavy AI use paired with fear of mistakes as a signal, and respond by reducing error anxiety rather than by banning tools; the high-risk profile combined both.
- **Instructional designers.** Design AI activities that keep the reasoning visible, such as comparing drafts or explaining why an AI answer is wrong, so use builds independence instead of replacing it.
- **Faculty developers.** Help staff recognize perfectionistic students and rehearse restraint: using AI for proofreading or idea checks, not for producing complete work.
- **Researchers.** Test the proposed ordering longitudinally and with dedicated AI-dependence instruments before the serial pathway is treated as established.

## Limitations

- Cross-sectional and single-country, so the temporal order is assumed from theory; a reverse model with perfectionism first also fit the data.
- All variables came from one online [[self-report-measures|self-report]] session, so shared method variance cannot be fully ruled out.
- AI dependence was measured with a six-item adaptation of a social media addiction scale, one item per component, and its confirmatory factor fit was poor.
- The risk-tolerance subscale had only modest reliability, and the attitudes scale fit this sample worse than in its original validation.
- The sample was mostly graduate students (55.9%) recruited by convenience and snowball sampling; profiles were data-driven, their stability is untested, and the study did not measure how students actually used AI.

## Citation

Li, Z., Qin, X., Ran, T., & Yang, H. (2026). [*AI Attitudes and Academic Procrastination in University Students: The Serial Mediating Roles of Maladaptive Perfectionism and AI Dependence*](https://www.mdpi.com/2076-328X/16/12/2379). *Behavioral Sciences, 16*(12), 2379. https://doi.org/10.3390/bs16122379
