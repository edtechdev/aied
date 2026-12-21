---
title: "How are combinations of human-written words and LLM-generated words by ChatGPT, Copilot, Gemini and Grammarly detected by Turnitin?"
created: "2026-12-21T06:49:03-05:00"
updated: "2026-12-21T06:49:03-05:00"
published: "2026-06-04"
type: article
authors: ["Lucky E. Atamhenwan"]
venue: "Education and Information Technologies"
doi: "10.1007/s10639-026-14049-2"
source_url: "https://doi.org/10.1007/s10639-026-14049-2"
evidence_context: educational
page_kind: [evaluation]
research_method: [quasi-experiment]
methods: [quantitative-research]
discipline: [writing education]
level: [higher ed]
audience: [instructors, administrators, policymakers, researchers]
technology: [generative-ai, llm]
assessment: [ai-detection, academic-integrity, assessment-validity, summative-assessment]
institutions: [educational-policy-ai]
sources: ["raw/papers/atamhenwan-combinations-human-written-words-llm-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [academic-integrity, ai-detection, assessment-validity, educational-policy-ai, generative-ai, higher-ed, llm, quantitative-research, remote-proctoring, summative-assessment]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Atamhenwan (2026) tests how accurately Turnitin's [[ai-detection|AI detector]] flags [[writing-education|writing]] that blends human prose with [[generative-ai|generative AI]] and [[llm|LLM]] output, submitting graded mixtures through a Canvas test module in a [[quantitative-research|quantitative]] design with one independent variable, the actual machine share, and four dependent variables, one score per model. Across scripts from wholly human to wholly machine-written, the score rose with the amount of machine text, but the errors reversed direction: small machine shares produced inflated scores, large shares produced depressed scores, and ChatGPT was under-read most severely. The qualification is that the percentage is not an estimate of the machine share: it errs low at the top of the range and high at the bottom. Paraphrasing services drove the score to zero for three of the four models while leaving ChatGPT partly detectable. The author reads the pattern as a challenge to [[academic-integrity|academic integrity]] and [[assessment-validity|assessment validity]], and recommends invigilated [[summative-assessment|summative assessment]] with source access and [[educational-policy-ai|policy]] cooperation among vendors and institutions.

## Key Findings

1. **Turnitin returned no AI score for wholly human writing.** A fully human script scored 0%, and scripts with small amounts of model text drew no score at all.
2. **Detection began only at 15% machine text.** Below that share the tool stayed silent, then over-reported machine text through the lower-middle of the range.
3. **Heavy machine authorship was under-reported.** Toward the top of the range the reported percentage fell further and further below the actual percentage.
4. **ChatGPT text was the most consistently under-detected.** Much of it read as human, while Copilot, Gemini and Grammarly sat closer to the actual share.
5. **Gemini was misread equally in both directions.** Turnitin over-flagged Gemini text as often as it under-flagged it.
6. **Paraphrasing services could clear detection almost entirely.** One tool erased the signal for three models, QuillBot erased it only for Copilot, and ChatGPT text kept a residual score under every humanizer.

## How the mixtures were assembled

The design is a non-equivalent quasi-experiment. Eighty-one scripts were built from a four thousand word pool of human essays on management concepts. Machine text was added in steps from 5% to 100% for each of four systems: ChatGPT (GPT-4o), Copilot, Gemini and Grammarly, a grammar tool with a generative function. Each combination appeared as a quartet, one script per model, submitted through Canvas with Turnitin embedded. A second arm used 16 scripts of between 500 and 1000 words, four essays written wholly by one model and rewritten by QuillBot, EasyessayAI or RyneAI.

## What the scores track and where they drift

Grouped across all four models, actual and detected machine share moved together strongly (Spearman rho = 0.889, p < 0.001), and each model showed its own correlation: 0.987 for Copilot, 0.970 for ChatGPT, 0.962 for Gemini and 0.981 for Grammarly. Regression results read better than the calibration: Nagelkerke values of 0.825 for the group and 1.000 per model are described as showing that detection happened because of the machine text, which states an association in causal language.

Calibration is the substance. At 15% machine text Turnitin reported 21% to 24%; at 5% or 10% it reported nothing. From 70% upward it under-reported: a wholly ChatGPT-written script scored 60%, Grammarly 82%, Gemini and Copilot 87% each. Across 20 ChatGPT scripts it scored lower than the actual share in 13 and higher in 3; Gemini split 9 and 9. The usable rule: 60% or above deserves more weight, 40% or below less. The detector is trained on sentence patterns typical of ChatGPT generation, so prose that departs from them, including fluent human rewriting, reads as human.

## Paraphrasing, length and a moving target

Humanizing a wholly model-written essay split detection by model. QuillBot took Copilot to 0%, ChatGPT to 33%, Grammarly to 62% and Gemini to 83%. EasyessayAI left 80% for Copilot, 65% for ChatGPT, 56% for Grammarly and 63% for Gemini. RyneAI returned 0% for Copilot, Grammarly and Gemini and 26% for ChatGPT. Essays of between 500 and 1000 words were detected more accurately than the 4000-word scripts. The author uses this to explain a contradiction in the literature, where one study found 0% after QuillBot and another 100%, as evidence that detectors and models move and results date quickly.

For [[higher-ed|higher education]] the interpretive point is narrow: a positive score means a model was prompted to write or edit some text, and the percentage is not a measure of how much. That fits other evidence that scores vary with [[generative-ai|generative AI]] version, prompt and genre, and it shifts the question from whether a model was used to how and why.

## What this means for practice

- **Instructors.** Treat a positive Turnitin score as evidence that a model touched the text, not as a measurement of its share, and ask how and why rather than whether.
- **Assessment designers.** Move high-stakes written work to lockdown browsers and on-campus invigilation, with [[remote-proctoring|digital proctoring]] for off-campus sittings.
- **Institutions.** Set escalation thresholds explicitly: the study supports acting on scores at 60% or above and treating those at 40% or below as weak evidence.
- **Policymakers.** Broker agreements among model providers, detector vendors and universities so educators can see the source of flagged content.
- **Researchers.** Test other detectors and newer models on the same graded mixtures, since the curve reported here is specific to one platform and four systems.

## Limitations

- Only one [[ai-detection|AI detector]] was tested, so the curve cannot be generalized to other tools.
- Four models at one moment date quickly: versions and wrappers change, and DeepSeek appeared during the study.
- The human pool was one topic and style, so results may not hold for other genres or disciplines.
- The paraphrase arm used one essay per model and 16 submissions, limiting how far comparisons can be pushed.
- Scores are treated as the outcome without an independent authorship rating, so the regressions speak to reported scores, not true authorship.

## Citation

Atamhenwan, L. E. (2026). [How are combinations of human-written words and LLM-generated words by ChatGPT, Copilot, Gemini and Grammarly detected by Turnitin?](https://doi.org/10.1007/s10639-026-14049-2). Education and Information Technologies, 31(14), 6483-6517.
