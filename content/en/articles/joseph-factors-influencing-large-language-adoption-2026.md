---
title: "Factors influencing large language model adoption among dental students: a cross-sectional study"
created: "2026-12-21T12:17:52-05:00"
updated: "2026-12-21T12:17:52-05:00"
published: "2026-04-10"
type: article
authors: ["Angel M. Joseph", "Rahaf E. Almutairi", "Wejdan A. Alrashidi", "Reem M. Almutairi", "Yahya Theeban", "Sami Aldhuwayhi", "Ahmed Altuwalah", "Mohammed Z. Mustafa", "Amar A. Thakare", "Saikarthik Jayakumar", "Ashwin Joseph", "Sreekanth K. Mallineni"]
venue: "Scientific Reports"
doi: "10.1038/s41598-026-47512-8"
source_url: "https://doi.org/10.1038/s41598-026-47512-8"
evidence_context: educational
page_kind: [evaluation]
research_method: [survey, structural equation modeling]
methods: [quantitative-research]
discipline: [medical education, professions education]
level: [higher ed, undergraduate]
audience: [instructors, administrators, policymakers, researchers]
foundations: [ai-literacy]
technology: [generative-ai, technology-acceptance-model, llm]
ethics: [hallucination-risk]
institutions: [governance]
sources: ["raw/papers/joseph-factors-influencing-large-language-adoption-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [academic-integrity, ai-literacy, curriculum-design, generative-ai, governance, hallucination-risk, institutional-ai-infrastructure, llm, medical-education, prompt-engineering, technology-acceptance-model]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Joseph and colleagues (2026) report an early application of the [[technology-acceptance-model|unified theory of acceptance and use of technology]] to [[llm|large language model]] adoption across dental education, clinical decision support, and research. Their cross-sectional survey reached 700 students at six [[higher-ed|universities]] in central Saudi Arabia and regressed behavioral intention on four UTAUT constructs: performance expectancy, effort expectancy, social influence, and facilitating conditions. Effort expectancy was the strongest predictor and facilitating conditions was also significant, while performance expectancy and social influence were not. The model accounted for 44.1% of the variance in intention. The authors interpret the pattern as strong voluntary enthusiasm in an educational and clinical setting where [[ai-literacy]] instruction is limited and [[generative-ai]] use is unstructured and unregulated, with [[hallucination-risk]] and absent [[governance]] shaping the conditions students face. They caution that intention is a theoretical proxy, not observed adoption or clinical competence, and that their proposed LLM competency framework needs empirical validation before dental schools implement it.

## Key Findings
1. **Ease of use anchored adoption intentions.** Effort expectancy was the strongest significant predictor of students' intention to use LLMs across education, clinical decision support, and research.
2. **Institutional support mattered despite the lowest ratings.** Facilitating conditions significantly predicted intention while recording the lowest mean score of the four constructs.
3. **Usefulness and social influence did not independently predict intention.** Performance expectancy lost significance when modeled beside effort expectancy, and social influence was non-significant in the absence of institutional mandates.
4. **The model explained a substantial share of intention.** The four constructs accounted for 44.1% of the variance in behavioral intention.
5. **Demographic differences did not moderate the paths.** Age, gender, and academic level added no significant explanatory power beyond the four constructs.
6. **Students expressed strong willingness to adopt.** Mean behavioral intention was high and negatively skewed, indicating broad readiness across the three domains.

## What the study did

The design was a cross-sectional, web-based survey of dental students aged 18 or older at six universities in central Saudi Arabia, recruited by convenience sampling through social media. The 17-item instrument adapted UTAUT to LLMs on a five-point scale and was fielded in English and Arabic after translation and expert review; multi-group analysis supported invariance across the English (n = 500) and Arabic (n = 200) versions. Structural equation modeling with bootstrapping was the primary analysis, dropping two low-loading facilitating conditions items, with a robust CFI of 0.932 and an RMSEA of 0.072.

## Why ease of use dominated

In the structural model, effort expectancy predicted behavioral intention strongly and significantly, with a standardized coefficient of 0.351 (p = 0.017, 95% CI [0.056, 0.518]). Facilitating conditions followed at 0.136 (p = 0.024, 95% CI [0.019, 0.183]). Performance expectancy (0.158, p = 0.162) and social influence (0.090, p = 0.131) did not reach significance. The authors attribute the performance expectancy result to its high latent correlation with effort expectancy (r = 0.870) and a borderline HTMT value of 0.886; in the post-hoc regression, performance expectancy was significant (0.160, p = 0.002), which suggests a specification effect rather than absent perceived value. Ease of use dominating fits a voluntary setting where natural-language interfaces lower entry cost relative to earlier dental AI systems. They note that image-dependent clinical work remains harder for text-trained models.

## The governance gap behind the numbers

Facilitating conditions was significant while its mean score was the lowest (3.47), which the authors read as intention tied to unmet institutional needs. Those needs include faculty oversight, validated [[prompt-engineering]] protocols, and clear usage policies, which sit within [[institutional-ai-infrastructure]]. Social influence was non-significant, consistent with the absence of formal mandates; the authors note that private, individual use strips away the visibility that peer and authority norms need, even in a collectivist culture. They also propose a tentative three-domain competency framework covering knowledge, skills, and values, flagging the values domain as most speculative and the whole as needing validation. A national survey found few students reporting institutional guidelines and widespread concern about plagiarism, connecting adoption evidence to [[academic-integrity]].

## What the study adds

The paper moves past performance benchmarking, which the authors argue cannot explain why students adopt a tool whose accuracy varies by model and specialty. Applying UTAUT to LLM-specific use in dental education is new, and the structural model shows that the non-significant performance expectancy path is a collinearity artifact that a regression-only design, including much of the [[medical-education]] adoption literature, would mistake for a direct effect. The study also ties adoption data to [[curriculum-design]] and a competency framework, while remaining correlational.

## What this means for practice

- **Administrators.** Treat the facilitating conditions gap as the priority: validated LLM access, faculty oversight training, and clear usage policies, though cross-sectional data cannot show causation.
- **Curriculum designers.** Because academic level did not predict intention, introduce LLM literacy and critical appraisal early rather than reserving them for clinical training, with structured comparison of model output against authoritative references.
- **Instructors.** Offer low-effort entry points such as endorsed prompting guides and supervised appraisal exercises, and make the limits of text-based models in image-heavy tasks explicit.
- **Policymakers.** The absence of LLM-specific proficiency expectations in dental accreditation is a gap worth closing, though these findings support conceptual directions rather than policy prescriptions.
- **Researchers.** Move from intention to observed use with longitudinal and intervention designs, and record prior LLM experience and voluntariness.

## Limitations

- The cross-sectional design cannot establish causal direction between the UTAUT constructs and behavioral intention.
- Convenience sampling through social media likely over-represented digitally engaged students, and no sampling frame precluded assessment of non-response bias.
- Behavioral intention is a self-reported proxy; the intention to behavior gap may have inflated scores, and common method bias could not be fully ruled out because the method factor model was not estimable.
- Prior LLM experience and voluntariness of use were not measured, leaving two theoretically relevant UTAUT moderators untested.
- The sample covers six universities in central Saudi Arabia, limiting generalizability to other regions and countries.

## Citation

Joseph, A. M., Almutairi, R. E., Alrashidi, W. A., Almutairi, R. M., Theeban, Y., Aldhuwayhi, S., Altuwalah, A., Mustafa, M. Z., Thakare, A. A., Jayakumar, S., Joseph, A., & Mallineni, S. K. (2026). [Factors influencing large language model adoption among dental students: a cross-sectional study](https://doi.org/10.1038/s41598-026-47512-8). Scientific Reports, 16(1), 17113.
