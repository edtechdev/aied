---
title: "Factors associated with self-reported responsible use of generative artificial intelligence among university students in software engineering and information technology"
created: "2026-12-27T08:57:32-05:00"
updated: "2026-12-31T13:10:00-05:00"
published: "2026"
type: article
sources: ["raw/papers/alban-yanez-responsible-genai-software-engineering-2026.md"]
authors: ["Patricia Isabel Albán Yánez", "Edgar Henry Albán Yánez", "Galuth Irene García Camacho", "Paul Alexander Guaranga Rochina"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.2011062"
source_url: "https://doi.org/10.3389/feduc.2026.2011062"
evidence_context: educational
page_kind: [evaluation]
research_method: [survey]
methods: [quantitative-research]
discipline: [information technology]
level: [higher ed]
audience: [instructors, researchers]
foundations: [critical-thinking, ai-literacy]
pedagogy: [self-efficacy]
technology: [generative-ai]
assessment: []
ethics: []
institutions: []
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-27"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Albán Yánez and colleagues surveyed 300 software engineering and information technology students at four universities in Ecuador about their [[generative-ai|generative AI]] use. A partial least squares model tested four correlates of self-reported responsible use: [[critical-thinking|critical thinking]], programming [[self-efficacy|self-efficacy]], [[ai-literacy|AI literacy]], and [[ai-dependence|AI dependence]]. Critical thinking was the strongest positive correlate, literacy and self-efficacy were smaller positives, and dependence was negative; together the four explained 48.1% of the variance. Programming experience and frequency of use were not associated with responsible use. Because every construct was self-reported at one time point, the study describes associations among reported practices, not observed behavior.

## Key Findings

1. Critical thinking was the strongest positive correlate of self-reported responsible use in the model.
2. Programming self-efficacy and AI literacy were positively associated with responsible use, at similar magnitudes.
3. AI dependence was negatively associated with responsible use.
4. Programming experience and frequency of GenAI use were not significantly associated with responsible use.
5. Frequency of use was essentially unrelated to reported AI dependence, separating exposure from autonomy loss.
6. The four constructs explained nearly half the variance in reported responsible use, and the pattern held when both controls were added.
7. Every construct came from the same self-report questionnaire, so causal and behavioral claims remain out of reach.

## Design and measures

The authors surveyed students in software engineering and information technology programs at four universities in Ecuador's Planning Zone 3: Universidad Técnica de Ambato, Universidad Técnica de Cotopaxi, Escuela Politécnica de Chimborazo, and Universidad Estatal Amazónica. The population frame held 1,366 eligible students. Recruitment ran through classes between May and July 2026, and the achieved sample of 150 students per degree program reflects a quota design rather than random selection. Eligibility required using at least one generative tool in the previous six months.

The instrument contained 31 indicators on five-point agreement scales. None were taken verbatim from a validated scale; the authors wrote them for this study from the constructs and domains named in prior literature. Five constructs were modeled, with programming experience and frequency of use as controls. Analysis used partial least squares structural equation modeling with bootstrap resampling and an out-of-sample prediction check. Reliability and discriminant validity met the reported thresholds, although one AI literacy indicator loaded below the conventional cutoff and the authors argued against removing it on statistical grounds alone.

## Which factors tracked with responsible use

[[critical-thinking|Critical thinking]] carried the largest standardized coefficient at 0.389, with the largest effect size of the four. [[self-efficacy|Programming self-efficacy]] followed at 0.204 and [[ai-literacy|AI literacy]] at 0.199, nearly equal to each other. AI dependence was negative at −0.197. All four confidence intervals excluded zero, and the model explained 48.1% of the variance in reported responsible use.

The authors stress-tested the critical thinking result because two of its items asked about verifying information and understanding generated code, close in wording to two responsible-use items. Removing those pairs cut the coefficient from 0.387 to 0.357, an attenuation of about 7.8%, and critical thinking remained the strongest positive term. Shared item content therefore accounts for part of the association but not the whole of it.

Neither control was statistically distinguishable from zero, and adding them barely moved explained variance. The authors read that as a failure to detect an association under this measurement and model, not as evidence that experience or exposure are irrelevant. They note that both were single ordinal items, which limits sensitivity.

## Dependence is not the same as frequency

Dependence was measured as a pattern of interaction rather than an amount of use: consulting a tool before attempting a problem, difficulty progressing without it, and using it for work the student could do alone. Frequency of use and reported dependence had a negligible, non-significant correlation in this sample. Descriptively, responsible use and critical thinking had the highest mean scores and dependence the lowest.

The authors tie that separation to a prior survey of 833 Ecuadorian university students, which found cognitive and affective dimensions associated with ethical behavior toward AI while frequency of use alone was not. They also draw on reviews warning that over-reliance can erode critical thinking and decision-making when automated answers replace the user's own judgment. The practical point is that usage counts cannot stand in for measures of autonomy. A student who opens a chatbot daily may be rehearsing disciplined checking, and a student who opens it weekly may still be outsourcing the reasoning that matters.

## What this means for practice

- **Instructors.** Teach verification as a graded skill: ask students to explain, test, and justify generated code before accepting it, and write AI policy around those practices rather than around how often tools are used.
- **Instructional designers.** Design tasks that require comparing alternatives, spotting errors, and disclosing AI use; these exercise the critical thinking and literacy the study found associated with responsible practice.
- **Administrators.** Usage statistics say little about dependence or responsible use, so target support at dependency patterns and AI literacy instead of access counts.
- **Researchers.** Replace self-report with logs or graded work, test the critical thinking items for overlap with responsible-use items, and sample outside Ecuadorian computing programs before generalizing.

## Limitations

- Cross-sectional and single-source: all constructs were self-reported at one point in time, so no causal or temporal claim is supported.
- Items on verifying sources, following academic rules, and disclosing AI use invite socially desirable answers, which may inflate reported responsible use.
- Sampling was non-probability quota recruitment in four Ecuadorian universities, not a representative sample of computing students.
- All 31 indicators were author-written with expert review but no independent pilot sample, and two critical thinking items overlap in content with responsible-use items.
- Programming experience and frequency of use were each measured by one ordinal item, limiting their ability to register associations.
- The model omits conditions the authors themselves discuss, such as workload and time pressure, which may shape how students turn to generative tools.

## Citation

Albán Yánez, P. I., Albán Yánez, E. H., García Camacho, G. I., & Guaranga Rochina, P. A. (2026). [*Factors associated with self-reported responsible use of generative artificial intelligence among university students in software engineering and information technology*](https://doi.org/10.3389/feduc.2026.2011062). *Frontiers in Education, 11*, 2011062. https://doi.org/10.3389/feduc.2026.2011062
