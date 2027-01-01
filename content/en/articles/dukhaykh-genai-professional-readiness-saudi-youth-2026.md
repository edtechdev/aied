---
title: "Generative artificial intelligence use and perceived professional readiness among Saudi youth in the Riyadh region: the roles of digital skills and AI literacy"
created: "2027-01-01T07:00:00-05:00"
updated: "2027-01-01T07:00:00-05:00"
published: "2026-12-23"
type: article
authors: ["Dukhaykh, S."]
venue: "Frontiers in Psychology"
doi: "10.3389/fpsyg.2026.1977169"
source_url: "https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2026.1977169/pdf"
evidence_context: educational
page_kind: [evaluation]
research_method: [survey]
methods: [quantitative-research]
discipline: [vocational education]
level: [higher ed]
audience: [instructors, administrators, researchers]
foundations: [ai-literacy, critical-thinking]
pedagogy: []
technology: [generative-ai, llm]
assessment: []
ethics: []
sources: ["raw/papers/dukhaykh-genai-professional-readiness-saudi-youth-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2027-01-01"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Dukhaykh (2026) asked whether using [[generative-ai|generative AI]] goes with feeling ready for work among young adults in Riyadh. A cross-sectional survey of 593 students, recent graduates, and early-career professionals found a positive raw correlation between GenAI use and perceived professional readiness that reversed sign once digital skills and [[ai-literacy|AI literacy]] were in the model. Digital skills carried a positive indirect path, which the author describes as competitive mediation: more frequent use went with stronger self-rated digital skills, and those skills went with greater readiness. AI literacy did not strengthen the direct link. Higher AI literacy instead flattened a negative conditional association, and the interaction added little explained variance. Every measure was self-reported at one point in time, and the study recruited only people who had already used GenAI, so the direction of influence remains open.

## Key Findings

1. **Use and readiness looked positively related at first glance.** Bivariate correlations between GenAI use and perceived professional readiness were positive, and so were all the other raw correlations among the four constructs.
2. **The direct association flipped once other variables entered.** With digital skills, AI literacy, and the interaction in the model, more GenAI use went with lower perceived readiness at average AI literacy.
3. **Digital skills carried the usable path.** Use was strongly associated with self-rated digital skills, and digital skills with readiness; the indirect route was larger than the direct one.
4. **AI literacy acted as a buffer, not a booster.** At low and average AI literacy the negative direct association was significant, while at high AI literacy it disappeared. The author calls this partial support because the interaction did not strengthen a positive relationship as hypothesized.
5. **The buffering effect was small.** Adding the interaction raised explained variance in readiness by about three points, and the author warns that this is too little to justify large-scale literacy programs on its own.
6. **The measures described practice, not capability.** Digital skills asked how often respondents did things like evaluating information, and readiness came from a work-readiness scale; both were self-rated, with no test of performance.
7. **Model fit and discriminant validity were acceptable.** The four-factor measurement model fit well, and the constructs were distinguishable, though the author notes overlap between digital skills and readiness items.

## How the sample and measures were assembled

The survey was distributed electronically to 1,232 potential participants through LinkedIn and other social platforms, mainly in Riyadh, and 593 completed it, a response rate of 48.13%. Eligibility required ages 20 to 35 and GenAI use in the previous six months, so every respondent had some experience with the tools. About 52% were women; 43.7% were 23 to 25 years old. Final-year undergraduates made up 39.8%, recent graduates 32.2%, master's students 13.8%, and early-career professionals 14.2%. ChatGPT was the most used tool at 53.6%, and 37.0% reported daily use.

The four constructs were measured with adapted, previously published scales: four items for GenAI use, six for [[ai-literacy|AI literacy]] from Nong and colleagues, nine for digital skills spanning information evaluation, [[critical-thinking|critical thinking]], and digital problem solving, and 12 for perceived professional readiness from the Work Readiness Scale, three items per domain. Items were translated into Arabic with forward and backward translation, and readiness and AI literacy responses used five-point agreement scales. No pilot study was run, and the author reports the psychometric properties were checked inside the study sample instead.

Analysis proceeded in two steps: confirmatory factor analysis in AMOS, then observed-variable path analysis on composite scores with bootstrapped confidence intervals for the indirect path and mean-centered interaction terms for moderation. The measurement model fit well (CFI = 0.972, RMSEA = 0.041, SRMR = 0.041), with composite reliability at 0.90 or above and average variance extracted around 0.67 to 0.69. Harman's single-factor test put the first unrotated factor at 41% of variance, below the usual threshold, and a common-latent-factor comparison suggested some method variance across items.

## What the path model showed

The structural model accounted for 31.5% of the variance in digital skills and 45.1% in perceived professional readiness. GenAI use predicted digital skills at 0.561, and digital skills predicted readiness at 0.608. The indirect association was 0.341 (95% CI 0.27 to 0.42). The conditional direct path at mean AI literacy was −0.163, and the interaction term with AI literacy was 0.173. Because the structural model was saturated with zero degrees of freedom, only these coefficients and explained variance carry information about fit.

Simple slopes made the moderation concrete. At low AI literacy the conditional association was −0.251; at average levels it was −0.131; at high levels it was −0.011 and not significant. Higher AI literacy therefore narrowed the negative association until it was flat rather than turning it positive. AI literacy also had a positive main association with readiness at 0.200. Including the interaction raised explained variance from 42.1% to 45.1%.

Two robustness models kept the story intact. Adding a path from AI literacy to digital skills cut the use-to-skills coefficient from 0.561 to 0.384 but left it significant, and adding gender, age, career stage, and field of study changed little.

## Reading a competitive mediation pattern

The author uses human capital and social cognitive theory to argue that technological engagement and transferable competence are different assets. Frequent prompts and revisions may build skills in evaluating information and solving problems with digital tools, and those skills are what respondents see as preparation for work. The negative direct association is harder to read. One guess is that heavy use involves [[cognitive-offloading|cognitive offloading]] or reliance on the tool in place of independent work, but offloading, self-regulation, and dependence were not measured. Reverse order, omitted variables, statistical suppression, and common method variance remain plausible instead, so the author explicitly says the negative coefficient should not be read as GenAI harming readiness.

The [[higher-ed|higher education]] advice follows the same logic. Since readiness tracked digital skills and rated ability to evaluate AI output more than raw frequency of use, the paper argues for assessments that test verification, error spotting, and unaided problem solving rather than adoption counts. Employers are urged to separate familiarity with tools from demonstrated competence in recruitment tasks. The moderation result is the weakest support for policy: higher AI literacy softened a negative conditional association but did not produce a positive one, and its incremental share of variance was small, so the author treats literacy programs as pilots to evaluate rather than a settled remedy.

## What this means for practice

- **Instructors.** Have students compare AI output against credible sources, name the errors, and justify a revision, since the positive path ran through skill and evaluation rather than use frequency.
- **Administrators.** Count what students can do without assistance when judging [[generative-ai|GenAI]] readiness programs; self-reported frequency of use is weakly related to readiness on its own.
- **Career services.** Use scenario tasks that require detecting errors in AI-generated information, because self-rated familiarity does not distinguish readiness in this study.
- **Researchers.** Model AI literacy and digital skills jointly as predictors rather than only as moderator and mediator, and test direction with longitudinal or experimental designs.

## Limitations

- The design is cross-sectional and single-source, so no causal order can be established, and common method variance may inflate the paths and interaction.
- Sampling was purposive through social media, concentrated in Riyadh, and limited to people with prior GenAI use, which introduces selection bias and range restriction.
- All measures were adapted, some items were dropped, response formats changed, and no pilot study was conducted, so content coverage and comparability with earlier work are uncertain.
- Structural analysis used composite scores, which do not correct for measurement error, and the interaction effect was small enough to be sensitive to that error.
- The sample covered students, recent graduates, and early-career professionals together; career stage, employment history, and pre-existing competence were not modeled consistently as covariates.

## Citation

Dukhaykh, S. (2026). [*Generative artificial intelligence use and perceived professional readiness among Saudi youth in the Riyadh region: the roles of digital skills and AI literacy*](https://doi.org/10.3389/fpsyg.2026.1977169). *Frontiers in Psychology*, 17, 1977169.
