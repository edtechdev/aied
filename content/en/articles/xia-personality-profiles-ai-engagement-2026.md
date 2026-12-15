---
title: "How latent personality profiles shape student engagement with artificial intelligence from a facet-level five-factor model analysis"
created: "2026-11-30T02:42:53-05:00"
updated: "2026-12-15T17:42:00-05:00"
type: article
authors: ["Xia, Q.", "Jiang, R.", "Weng, X.", "Chiu, T. K. F."]
published: "2026"
venue: "Educational and Developmental Psychologist"
source_url: https://doi.org/10.1080/20590776.2026.2708689
doi: "10.1080/20590776.2026.2708689"
sources: ['raw/papers/xia-personality-profiles-ai-engagement-2026.md']
source_depth: full text
confidence: high
evidence_context: educational
research_method: [latent profile analysis, survey]
page_kind: [evaluation]
level: [higher ed, undergraduate]
audience: [instructors, instructional designers, educational technology developers, administrators, researchers]
discipline: []
technology: [generative-ai, personalized-learning]
assessment: [self-report-measures]
methods: [latent-profile-analysis, quantitative-research]
foundations: [theories-and-frameworks, interpreting-and-applying-aied-research]
ethics: [differential-effects-across-learner-groups]
connected_concepts: [latent-profile-analysis, student-engagement, generative-ai, personalized-learning, self-regulated-learning, self-report-measures, differential-effects-across-learner-groups, motivation]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-11-30"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
---

> **Synthesis:** Xia and colleagues ran a [[latent-profile-analysis|latent profile analysis]] on Big Five and engagement items from students at mainland Chinese [[higher-ed|universities]], then compared what each profile reported about learning with [[generative-ai|generative AI]]. Three profiles emerged at the facet level — Resilient, Overcontroller, and Undercontroller — and they ordered identically on all three dimensions of [[student-engagement|engagement]]: Resilient about a third of a standard deviation above the sample mean, Overcontroller slightly below it, Undercontroller close to a full standard deviation below or further. Behavior separated the groups most and cognition least. The facet model sorted students more cleanly than the trait model but predicted their engagement no better.

Every cohort contains students who will interrogate an AI answer until they can defend it and students who will paste the first draft into the submission box, and universities design one onboarding session and one acceptable-use rule for both. Individual-difference research says the split is not random: [[student-engagement|engagement]] tracks personality, and generative AI changes what engagement demands, because a fluent answer that is wrong has to be detected rather than merely received. What has been scarce is a description of the students rather than of the traits they score on.

## Key Findings

- **Three profiles appeared at both levels of analysis.** At the facet level the solution was Resilient (263 students, 63.83%), Overcontroller (86, 20.87%) and Undercontroller (63, 15.29%); the trait-level model produced the same three names with different shares, 286 (69.42%), 65 (15.78%) and 61 (14.81%).
- **The profiles ordered identically on every engagement outcome.** Standardized means ran −0.91, −0.23 and 0.29 for cognitive engagement; −1.32, −0.22 and 0.39 for behavioral engagement; and −1.14, −0.14 and 0.32 for affective engagement, from Undercontroller through Overcontroller to Resilient. The spread between the extremes was widest on behavior and narrowest on cognition.
- **Only the openness facets told the two high groups apart.** Resilient scored significantly higher than Overcontroller on the openness facets, while the two did not differ substantially on the extraversion, agreeableness, conscientiousness or neuroticism facets.
- **The facet model classified better but predicted no better.** Entropy was .983 against .891 at the trait level, yet the authors report no clear incremental predictive validity for engagement, and locate the value of the finer solution in "sharper profile differentiation and richer descriptive interpretation rather than stronger prediction."
- **Gender predicted membership; academic discipline did not.** Females were far more likely to be Resilient, with odds ratios of 15.402 against Undercontroller and 5.685 against Overcontroller; even the Overcontroller–Undercontroller contrast reached 2.709. Discipline odds ratios were 1.717, 1.479 and 0.861, none of them significant.
- **Traits correlated with engagement most strongly on the behavioral dimension.** Coefficients across the matrix ran from .14 to .55; agreeableness with behavioral engagement was .55, openness .54 and extraversion .53, while neuroticism was the weakest, between .14 and .23.

## What the facet level bought, and what it did not

The instrument decides how much the word "facet" can carry. Personality was measured with 15 items, three per trait, adapted from Morizot's short Big Five questionnaire with each item written to lean on a different content facet inside its trait, in the spirit of Soto and John's hierarchical model. The authors are candid that these are content facets represented by adapted items rather than validated facet scales, and that each rested on a single item. The three-item trait scales also behaved almost as duplicates: alpha was .99 for openness, .98 for extraversion and agreeableness, .97 for conscientiousness and .96 for neuroticism. Items correlating that tightly are not doing much differentiating, an awkward foundation for an analysis whose claim is that the finer grain matters.

What the finer grain delivered was classification and description, not prediction. Both solutions returned three profiles and ordered engagement the same way, so a reader asking which students engage less learns nothing extra. What changes is precision of sorting (entropy .983 against .891) and the internal portrait of each group: Resilient separates from Overcontroller chiefly on openness facets, and Overcontroller grows from 65 students to 86 when the indicators get finer. The authors' own reading of this is measured — the finer solution is worth having for interpreting profiles, not as evidence that facets outperform traits as predictors.

## Why behavior moves more than thinking

Omnibus tests on the BCH-adjusted means put the three profile differences at χ² = 75.99 for cognitive engagement, 211.70 for behavioral engagement and 140.70 for affective engagement, all p < .001, with every pairwise contrast significant. What the instruments explain is the shape of that gradient. All three engagement measures were reworded versions of Skinner and colleagues' classroom scale, with "when using AI" substituted for general task references. The behavioral items ask whether a student participates, reads carefully and keeps at the work; the cognitive items ask whether the student works through the material and checks that it is right. The first is closer to habit and compliance, the second to the monitoring an unreliable generative partner actually demands. That behavior separates the profiles by the widest margin and cognition by the narrowest fits the authors' reading that Overcontroller engagement is behaviorally driven rather than cognitively reflective: high conscientiousness and high neuroticism buy task completion and anxious preparation, but not exploration of what the tool can do, which is where their low openness bites.

The Undercontroller portrait is the least adaptive configuration in the sample — low across nearly every facet, and lowest on the conscientiousness facets the other two groups share. One detail is easy to misread: this group also scored lower on neuroticism, which the authors insist be read as relative emotional stability rather than as a further deficit. Their framing is person-environment fit. Generative AI raises the demand for exploration, [[self-regulated-learning|self-regulation]] and tolerance of ambiguous output, so a profile built on compliance without curiosity fits that environment less well, and a profile low on discipline fits it worst. Since everything here is [[self-report-measures|self-reported]] in one sitting, the mechanism is an interpretation of an association, not a demonstration of it.

## The group sizes and the gender result are the fragile parts

Two features of the solution should travel with a warning. The first is the shape of the distribution: 63.83% of the sample fell into Resilient, which is a larger majority than the prototype literature usually reports, and the authors themselves call it skewed and ask for further examination. A profile that contains two-thirds of a cohort is a weak basis for targeting, because the comparison group is small and unusual by construction.

The second is gender, the one [[differential-effects-across-learner-groups|group difference]] the design can test. Correlations between gender and openness ran at .51, and gender against cognitive, affective and behavioral engagement at .50, .44 and .46 — associations the authors describe as substantially larger than cross-cultural personality research typically reports. They report that additional checks found no coding, scoring or calculation error, then offer explanations instead: adapted openness items that may capture gendered forms of curiosity or self-expression in Chinese universities, item content overlapping with aesthetic sensitivity, and unmeasured compositional differences. None of these is testable in the data. The discipline null is the mirror image, contradicting meta-analytic findings of major-level personality differences, which the authors attribute to the facet-level focus and uneven discipline representation. Any practical rule keyed on profile membership inherits both uncertainties.

## What this means for practice

- **Instructors.** Make verification part of the task rather than an assumption: require the prompt, the AI answer and the student's correction of it, so that cognitive engagement is visible in the work instead of inferred from how busy the session looked.
- **Instructional designers.** For students who use AI compliantly but narrowly, replace open-ended exploration with explicit goals, stepped tasks, stated evaluation criteria and timely feedback; keep the open version for students who already explore. The paper's own recommendation is this scaffolded middle path rather than a single task format for everyone.
- **Educational technology developers.** Treat personality-adaptive [[personalized-learning|personalization]] as unproven here: the facet model added no predictive power over the trait model, so a system that infers a profile from behavior and adapts on it is building on a descriptive result. Where [[adaptive-learning|adaptivity]] is already shipped, log whether students actually use the autonomy it offers rather than assuming they want it.
- **Administrators.** Do not roll out one AI induction for a whole cohort and call the variation a [[motivation|motivation]] problem. Offer parallel routes — a structure-heavy track with checkpoints and reminders, an autonomy track with open briefs — and let students choose, which avoids profiling them while still matching support to [[self-regulated-learning|self-regulation]] needs.
- **Researchers.** Report trait-level and facet-level solutions side by side with entropy and class shares, and test incremental predictive validity before claiming that finer indicators explain more; on this evidence the case for facets is descriptive.

## Limitations

- The design is cross-sectional and correlational, so nothing here establishes that profiles shape engagement rather than the reverse, and the Harman single-factor check (largest factor 39.51% of variance) is a diagnostic, not a control.
- The sample is 412 students from mainland Chinese universities recruited by convenience, and the authors argue the profiles and their consequences are context-dependent rather than universally generalizable.
- Facet indicators were single adapted items rather than a validated facet inventory, with within-trait alphas from .96 to .99; the authors recommend replication with a measure such as the BFI-2.
- No bootstrap or permutation assessment of profile stability was run, on a facet model carrying 62 free parameters with a smallest class of 15.29%.
- The engagement scale was adapted from a classroom instrument and fit at the boundary of conventional cutoffs (RMSEA = .08, SRMR = .07), with behavioral engagement the least reliable subscale (alpha = .72).
- AI-supported learning was defined broadly, with no distinction among tools, platforms or interaction modes, and no behavioral or platform log data to check self-reports against.

## Citation

Xia, Q., Jiang, R., Weng, X., & Chiu, T. K. F. (2026). [*How latent personality profiles shape student engagement with artificial intelligence from a facet-level five-factor model analysis*](https://doi.org/10.1080/20590776.2026.2708689). *Educational and Developmental Psychologist*.
