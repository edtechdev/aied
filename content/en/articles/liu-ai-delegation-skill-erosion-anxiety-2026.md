---
title: "“We are worried too!”: examining AI delegation, skill-erosion anxiety, and self-efficacy among college students"
created: "2026-12-09T12:00:00-05:00"
updated: "2026-12-15T05:55:00-05:00"
type: article
authors: ["Liu, Q.", "Zhao, S.", "Wang, Z.", "Gao, H."]
published: "2026"
venue: "Frontiers in Psychology, 17, 2010622"
source_url: "https://doi.org/10.3389/fpsyg.2026.2010622"
doi: "10.3389/fpsyg.2026.2010622"
technology: [generative-ai]
methods: [quantitative-research]
level: [higher ed]
audience: [researchers, instructors, administrators]
research_method: [survey, structural equation modeling]
page_kind: [evaluation]
discipline: [language learning, vocational education]
foundations: [cognitive-offloading, cognitive-surrender]
pedagogy: [self-efficacy, anxiety-and-stress, self-regulated-learning]
assessment: [self-report-measures, assessment-validity]
sources: ['raw/papers/liu-ai-delegation-skill-erosion-anxiety-2026.md']
confidence: medium
evidence_context: educational
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-09"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
source_depth: full text
---

> **Synthesis:** Liu, Zhao, Wang, and Gao (2026) surveyed 266 Chinese [[vocational-education|vocational]] [[language-learning|foreign-language]] majors about what they hand to [[generative-ai|generative AI]] and whether they fear losing their own language ability as a result. Skill-erosion [[anxiety-and-stress|anxiety]] was widespread: 75.2 percent scored above the scale midpoint. Delegating translation, polishing, and written assignments showed no overall association with that anxiety, and neither did practice-oriented uses. The association was instead conditional on [[self-efficacy|self-efficacy]]: productive delegation went with greater fear among [[learners|learners]] who doubted their unaided capability, was flat near the mean, and showed a suggestion of reversal at the very top of the scale. The interaction was negative in all nine specifications the authors estimated. The direct self-efficacy estimate was not stable, ranging from −0.61 to +0.21 depending on whether an agreement-style factor was modeled, which the authors present as a finding about [[self-report-measures|positively keyed batteries]] rather than about competence. For [[cognitive-offloading]], the study's contribution is to show that the affective cost of delegation depends on what is delegated and how the delegator appraises their own capability.

## Key Findings

1. **Fear of erosion was the norm in this sample.** On a five-item scale, 75.2 percent of respondents scored above the midpoint, and every individual item drew agreement from roughly two-thirds of them.
2. **Delegation was concentrated on the tasks that build the skill.** Translation was delegated by 86.1 percent, writing polishing and grammatical correction by 74.1 percent, and written assignments by 50.4 percent; 42.1 percent had handed over all three productive domains, while practice-oriented uses such as speaking practice were reported by roughly half.
3. **Productive delegation carried no overall association with anxiety.** Once the interaction and covariates were in the model, there was no reliable association between how much students delegated and how anxious they were, so the first hypothesis was not supported and the raw correlation was weak.
4. **The association appeared among learners who doubted their unaided ability.** Delegation was linked to more anxiety among students with low self-efficacy and to less among those with high self-efficacy, with the association crossing from positive to negative across the range of the scale.
5. **Practice-oriented delegation showed no comparable pattern.** Swapping the productive count for practice-oriented use removed the interaction entirely, and with both counts in the model the productive interaction held while the practice one did not; the formal contrast between them was not reliable.
6. **The competence-protects-learners question is not identified.** Across nine specifications the direct self-efficacy estimate changed sign depending on whether agreement style was modeled or partialed out, while the interaction stayed negative in every one — so the data cannot say whether competence protects learners.

## Delegation measured as behavior, anxiety measured as agreement

The design turns on measurement. Delegation was a checklist: respondents ticked which of eight domains they used GenAI for, and the three productive domains (translation, polishing and correction, written assignments) were summed to a count from 0 to 3, mean 2.11. Because a tally is not an agreement statement, an acquiescence tendency cannot generate the interaction term. Skill-erosion anxiety, by contrast, was five seven-point items adapted from a pre-service teacher instrument, covering degradation of one's own ability and doubt about whether AI-assisted output reflects one's real level (α = 0.90, ω = 0.87).

The sample came from an online questionnaire distributed in June 2026 to students at Chinese higher-vocational colleges. Of 339 submissions, 16 non-users were excluded and 57 more cases were removed by pre-specified careless-response screening, leaving 266 complete records. Respondents were predominantly female (90.2 percent), mostly Business English majors (95.1 percent), and heavy users: 65.4 percent used such tools at least daily. That is the right population, since machine translation bears directly on the skill the credential certifies, but it is a convenience sample at one time point.

## The interaction that survives every specification

The conditional pattern is the paper's most robust finding. Among learners low in self-efficacy, delegating more productive tasks went with markedly more fear of erosion; near the mean the association vanished; at the upper extreme it turned negative. The region where the slope differed from zero ran below −0.28 and above +1.53 standard deviations. Those regions are unequally populated: 108 respondents (40.6 percent) fell in the lower one and only 17 (6.4 percent) in the upper, and those 17 barely varied in delegation, so the reversal is reported as a suggestion rather than an established effect.

Robustness checks support the direction more than the significance. Excluding the fastest 10 percent of responses or those under 120 and 150 seconds, and defining the outcome by own-ability or AI-referent items only, all left the interaction negative and significant. Across 200 random splits of the sample, the interaction was negative in 99.7 percent of the 394 halves that converged, with a median of −0.371, but reached significance in only 35.8 percent — what one expects from a latent interaction at n = 133. In the uncorrected observed-score regression it added 5.4 percentage points of explained variance.

Two rival readings survive. A calibration account predicts the same interaction because confident learners may monitor their own deterioration poorly, which would invert the practical implication, and the study had no objective measure to separate the two. Reverse causation is also live: anxious learners may change what they delegate. The authors extend this to wearable assistance without testing it: recorded delegation was screen-based, and a device that translates or suggests replies as speech arrives lowers the cost of [[cognitive-surrender|handing over]] to nearly nothing and blurs practice with substitution.

## Why the self-efficacy estimate is a range, not a number

Every model was estimated twice, with and without an item-level random intercept representing the tendency to agree. Adding the factor improved fit, and its variance was substantial (0.392), with loadings from 0.379 to 0.573. With it, self-efficacy was associated with less anxiety (β = −0.608); without it, the same model reversed the sign to +0.211. Latent correlations with anxiety flipped in the same way for self-regulated learning, perceived [[ai-literacy|AI literacy]], and [[critical-thinking|critical evaluation]], all positive without the factor and negative with it.

The factor's magnitude is nonetheless fragile. The battery as analyzed is entirely positively keyed, and when its single semantically opposite item is reverse-scored the estimated variance collapses from 0.392 to 0.001. External checks support a style reading over carelessness — factor scores correlated 0.762 with the proportion endorsed but 0.004 with completion time — yet with no reverse-keyed anchor the data cannot adjudicate. The authors therefore report self-efficacy as a range and argue that a literature reporting that competence fails to protect learners may be accumulating findings on an unreported modeling decision. It is a [[assessment-validity|validity]] argument aimed at a whole genre of [[self-report-measures|self-report]] research, and it bears on [[student-ai-interaction|survey work on student AI use]] generally.

## What this means for practice

- **Instructors.** Build assignments that require an unassisted first draft followed by AI-supported revision, so students who doubt their own capability get visible evidence of what they can still do alone.
- **Administrators.** Distinguish, in [[educational-policy-ai|policy language]], tasks where delegation replaces practice from tasks where it extends practice; treating GenAI as one object of policy misses the asymmetry students already report.
- **Educational technology developers.** Design assistance to be requested rather than ambient, and keep a record of what the learner produced before help arrived, especially for wearable devices that act without a prompt.
- **Researchers.** Report estimates with and without an agreement-style factor, include reverse-keyed items when building new instruments, and treat a single coefficient from a positively keyed battery as a specification-dependent claim.

## Limitations

- The design is cross-sectional, so the conditional association between delegation and anxiety cannot be read causally, and appraisal and behavior are plausibly reciprocal.
- The instrument has no reverse-keyed indicator as analyzed, so the agreement factor is identified only by its unit-loading structure and its variance collapses when the one opposite-worded item is recoded.
- [[self-efficacy|Self-efficacy]] and [[self-regulated-learning|self-regulated learning]] failed discriminant validity (Heterotrait–Monotrait ratio 0.89, latent correlation 0.85), so the moderator is described as perceived capability for independent study rather than as an efficacy belief specifically.
- Delegation was a count of domains, recording whether a domain is used but not how often or completely, so it cannot separate occasional consultation from wholesale submission.
- The sample is a convenience sample from higher-vocational colleges, 90.2 percent female and surveyed once, so generalization to [[higher-ed|university]] language majors or other settings is unwarranted.
- The skill-erosion scale has been examined only in this sample, and invariance across sex could not be tested with 26 male respondents.

## Citation

Liu, Q., Zhao, S., Wang, Z., & Gao, H. (2026). [“We are worried too!”: examining AI delegation, skill-erosion anxiety, and self-efficacy among college students](https://doi.org/10.3389/fpsyg.2026.2010622). *Frontiers in Psychology, 17*, 2010622.
