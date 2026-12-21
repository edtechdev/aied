---
title: "A theory-driven scale for assessing text-based generative AI literacy from a self-efficacy perspective (T-GASE)"
created: "2026-12-21T10:33:01-05:00"
updated: "2026-12-21T10:33:01-05:00"
published: "2026-05-04"
type: article
authors: ["Gürhan Durak", "Serkan Çankaya", "Semiral Öncü"]
venue: "Education and Information Technologies"
doi: "10.1007/s10639-026-14023-y"
source_url: "https://doi.org/10.1007/s10639-026-14023-y"
evidence_context: educational
page_kind: [evaluation]
research_method: [instrument development]
methods: [quantitative-research]
discipline: [learning sciences]
level: [higher ed, undergraduate]
audience: [instructors, assessment designers, researchers, administrators]
foundations: [ai-literacy, critical-ai-literacy]
pedagogy: [self-efficacy, expectancy-value-theory]
technology: [generative-ai, prompt-engineering, technology-acceptance-model]
assessment: [educational-measurement, self-report-measures, assessment-validity]
ethics: [ethics]
sources: ["raw/papers/durak-theory-driven-scale-assessing-text-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [ai-literacy, assessment-validity, critical-ai-literacy, educational-measurement, ethics, expectancy-value-theory, generative-ai, hallucination-risk, prompt-engineering, quantitative-research, self-efficacy, self-report-measures, technology-acceptance-model, theory-of-planned-behavior, trust-calibration]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Durak, Çankaya, and Öncü (2026) developed and validated the Text-Based Generative AI Literacy Scale (T-GASE), a 23-item [[self-report-measures|self-report]] instrument for assessing undergraduates' [[self-efficacy]] with text-based [[generative-ai|generative AI]]. Items were drawn from a 48-item bank refined through expert review, cognitive interviews and a pilot, then tested in two separate samples through a five-step [[educational-measurement|psychometric]] procedure. Four theoretical frames, the Theory of Planned Behavior, the [[technology-acceptance-model|Technology Acceptance Model]], [[expectancy-value-theory|Expectancy-Value Theory]] and Diffusion of Innovations, shaped items about [[ai-literacy|AI literacy]], [[prompt-engineering|prompt design]], [[critical-ai-literacy|critical evaluation]] and [[ethics|ethical awareness]]. The final structure has four factors, Application, Expectations, Ethics and Evaluation, with strong reliability and [[assessment-validity|construct validity]] reported. Students held the highest expectations for GenAI and scored lowest on evaluation, and engineering and applied-science students scored higher than education and social-science peers. The authors present a national [[quantitative-research|quantitative]] validation of perceived capability rather than demonstrated performance, and propose the instrument for benchmarking, curriculum design and tracking literacy over time.

## Key Findings
1. **The scale settles on four dimensions.** Application, Expectations, Ethics and Evaluation held up in separate exploratory and confirmatory samples.
2. **Items describe specific practices.** Students rate whether they can constrain a prompt, cross-check a claim, or adapt output, not general ability.
3. **Reliability and convergent validity are strong.** All four factors cleared the composite reliability and average variance extracted thresholds.
4. **Ethics is the thinnest dimension.** Three items carry the ethical domain; the authors call for more items and a shorter Application subscale.
5. **Students are optimistic but unsure about verification.** Expectations drew the highest scores and Evaluation the lowest, a gap between confidence in usefulness and in judgment.
6. **Disciplinary gaps appear.** Engineering and applied-science students scored highest, education and social-science students lowest.

## How the scale was built

Scale development followed Hinkin's five-step framework. The initial 48 items turned existing AI literacy scales into strategy statements such as "I can design prompts that include contextual constraints to obtain verifiable outputs." Five experts rated clarity and relevance, and items below an item-level content validity index of 0.78 were removed or revised; the scale-level index was 0.91. Think-aloud interviews with eight undergraduates produced a 43-item version, piloted with 35 students.

Exploratory analysis on 332 undergraduates who already used ChatGPT, Gemini and DeepSeek used maximum likelihood extraction with Direct Oblimin rotation. Sampling adequacy was 0.92 and Bartlett's test was significant. Eighteen items were dropped for cross-loading, leaving 25 items in four factors explaining 61.29% of the total variance. Confirmatory analysis on 313 [[undergraduate-education|undergraduates]] from five [[higher-ed|universities]] removed two more items and added two residual covariances, ending at χ²/df = 1.47, CFI = 0.95 and RMSEA = 0.039.

## What the four dimensions ask

Application (nine items) covers prompt formulation, supplying background, refining outputs and adapting them to individual needs. Expectations (six items) records beliefs about GenAI in future work, sustainability, creativity, jobs and equal opportunity. Ethics (three items) asks about awareness of misuse and unethical use and about acting on ethical principles. Evaluation (seven items) asks whether the respondent can question reliability and accuracy, evaluate shortcomings, analyze societal effects and compare tools.

The authors attach one theory to each factor: the [[technology-acceptance-model|Technology Acceptance Model]] to Application, the [[theory-of-planned-behavior|Theory of Planned Behavior]] to Ethics, [[expectancy-value-theory|Expectancy-Value Theory]] to Expectations and Diffusion of Innovations to Evaluation. No final item uses the word hallucination; verification confidence is measured through questions about reliability and accuracy, the nearest proxy for [[hallucination-risk|hallucination]] checking.

## Where confidence falls

On a 5-point Likert scale the reported means are 3.88 for Application, 3.89 for Expectations, 3.89 for Ethics and 3.62 for Evaluation. The authors read the lowest Evaluation score as a verification gap. The practical concern is [[trust-calibration|trust calibration]]: a student who cannot judge an output has no basis for deciding when to accept it.

Discipline means point the same way: engineering and applied sciences 4.04, architecture 3.87, economics and administrative sciences 3.68, social sciences and humanities 3.55, education 3.51. The authors attribute the spread to earlier exposure to technical coursework. That reading is untested: the table reports means with no significance test.

## What the validation does not settle

The structure emerged from the data. The authors state that it was not imposed a priori and that labels were assigned post hoc; their provisional domains included Anticipatory Judgment, which does not appear among the final four. The four theories are then matched to the surviving factors, making the theory-driven claim interpretive: no competing structural model is tested and no external criterion shows what scores predict. Reported loadings reach as low as 0.35 in the Ethics factor, below the stated 0.40 retention rule. The final model depends on two residual covariance paths added after consulting modification indices, and the authors call for independent replication. The construct is confidence: the scale cannot show that a student who endorses evaluating GenAI content catches an error.

## What this means for practice

- **Instructors.** Use the scale as a pre-course diagnostic, then teach to the weakest factor: verification against independent sources, tool comparison and privacy risk.
- **Curriculum designers.** Embed verification and ethics in existing courses instead of a standalone module, and scaffold iterative prompting in non-technical programs.
- **Administrators.** Treat a low Evaluation profile as a risk to assessment quality, and do not certify AI literacy on self-report scores alone.
- **Researchers.** Report subscale scores, pair the scale with a task that requires catching a wrong claim, and test invariance across disciplines before comparing means.

## Limitations

- All responses are self-reported; no performance or behavioral data were collected.
- Participants were undergraduates in Türkiye, with items administered in Turkish; cross-cultural and test-retest evidence is absent.
- Subscales are uneven, with nine Application items against three for Ethics, limiting claims about ethical judgment.
- The discipline comparison is descriptive, with no significance test, so the exposure explanation is speculative.
- Model fit rests on two residual covariances added after the initial model, and Table 3 labels Model 1 a null model though the text treats it as the 25-item initial model.

## Citation

Durak, G., Çankaya, S., & Öncü, S. (2026). [A theory-driven scale for assessing text-based generative AI literacy from a self-efficacy perspective (T-GASE)](https://doi.org/10.1007/s10639-026-14023-y). Education and Information Technologies, 31(14), 5671-5694.
