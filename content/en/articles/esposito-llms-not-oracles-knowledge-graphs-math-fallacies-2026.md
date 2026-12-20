---
title: "LLMs Are Not Oracles: Knowledge Graphs Map Logical Fallacies in GenAI Math Explanations Across AI Assistants and Human Shadows"
created: "2026-12-20T07:43:00-05:00"
updated: "2026-12-20T12:25:00-05:00"
published: "2026-11-18"
type: article
authors: ["Esposito, N.", "Aghazadeh Ardebili, A.", "Stella, M."]
venue: "Computers"
doi: "10.3390/computers15110849"
source_url: "https://doi.org/10.3390/computers15110849"
evidence_context: educational
page_kind: [evaluation]
research_method: [secondary analysis]
methods: [quantitative-research, network-analysis]
discipline: [math education]
level: [higher ed]
audience: [researchers, instructors]
foundations: [cognitive-offloading]
technology: [llm, generative-ai]
sources: ["raw/papers/esposito-llms-not-oracles-knowledge-graphs-math-fallacies-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [ai-feedback-quality, ai-sycophancy, anxiety-and-stress, llm, math-education, network-analysis, prompt-engineering, simulating-students, trust-calibration]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Esposito et al. (2026) ask whether casting a [[llm|large language model]] as a [[simulating-students|simulated learner]] persona changes how it explains mathematics. They analyze 28,000 runs from the [[math-education|Math Education]] Digital Shadows dataset across 14 models, comparing an ordinary AI-assistant mode with a human-shadow mode conditioned on sociodemographic and psychological traits, through word-association [[network-analysis|networks]], a fallacy classifier and an 18-item quiz. Persona conditioning changed network structure in model-dependent directions, human shadows produced broader aggregated vocabulary in most models, and the persona did not improve accuracy: assistants scored higher in 10 of 14 architectures. When the hardest prompt asked for a Principal Component Analysis explanation and asked whether the learner should be [[anxiety-and-stress|anxious]], appeal-to-emotion labels rose sharply, especially in assistant mode. Confidence exceeded accuracy in more assistant than shadow conditions. The authors are explicit about the limits: no measure tests whether an explanation is mathematically valid or useful [[ai-feedback-quality|teaching feedback]], the fallacy labels are not validated against human judgment, and the confidence gap is descriptive rather than a calibration measure.

## Key Findings
1. **Persona conditioning changed how models wrote, with no common direction.** Response-level networks grew, shrank or stayed level depending on the architecture.
2. **Human shadows covered more vocabulary.** Aggregated over questions, shadow responses used a wider set of words in most models, though two reversed the pattern.
3. **Easy and medium prompts were often fallacy-free.** Flagged errors there concentrated on circular reasoning and logic; the hardest prompt changed the profile.
4. **The anxiety-framed prompt moved labels toward emotion and relevance.** Appeal-to-emotion classifications approached 95% for two models in assistant mode, well above the same models as shadows.
5. **Personas did not make models more accurate.** Assistants scored higher on the quiz in 10 of 14 architectures; in the rest the shadow was better.
6. **Confidence rose where accuracy did not.** Confidence exceeded measured accuracy in 13 of 14 assistant conditions, and one model grew more confident while slightly less accurate.
7. **Reassuring language is not a flagged fallacy.** Responses often told learners not to worry while the classifier left them fallacy-free.

## How the shadowing design works

A human shadow is not a human. It is a model run conditioned, through the [[prompt-engineering|prompting framework]] of cognitive digital shadowing, on a randomly drawn profile of sociodemographic, psychological and learning-attitude features; the same model answering without a persona is the AI-assistant condition. The MEDS dataset holds 28,000 runs from 14 models, nominally 2000 per model split into 500 assistant and 1500 shadow runs. Each run answered seven open-ended questions of 50 to 80 words, including step-by-step explanations of a quadratic equation, stationary points and Principal Component Analysis, the last with an anxiety question. Word-association networks were extracted with EmoAtlas. A DistilBERT classifier assigned five fallacy categories at an 85th-percentile threshold per category, so a response could carry several labels or none. Task 4 was an 18-item multiple-choice quiz with confidence ratings from 1 to 5.

## What changed in the explanations

At the level of single responses, network size tracked the architecture more than the role. Granite 4 Tiny produced the smallest graphs, 19.4 vertices on average as a shadow, and Grok 4.1 Fast the largest, 38.6 as an assistant; edges ran from 47.8 for Magistral Small as a shadow to 105.1 for Grok 4.1 Fast as an assistant. Merged across runs and balanced at 500 runs per mode, shadows used broader vocabulary in most models and questions; Mistral Small 4 inverted this in all seven questions.

Fallacy flags tracked the prompt. Most models answered the easy and medium prompts with no flagged fallacy, often more than half the time; on the PCA prompt, fallacy-free responses fell across nearly all architectures while appeal to emotion and relevance appeared in 60–95% of outputs, and for DeepSeek Chat and Grok 4.1 Fast (Reasoning) appeal-to-emotion labels approached 95% in assistant mode against roughly 60–70% as shadows. Difficulty and the anxiety question changed together and cannot be separated here. A check for reassuring phrases found them frequent but model-dependent — 94.4% of DeepSeek Chat's shadow responses, for example — and often unflagged: the same phrase scored 0.71 alone and 0.03 inside a full response. The authors read part of that signal as reassurance, distinct from [[ai-sycophancy|sycophancy]].

## Accuracy and confidence come apart

Mean accuracy across the quiz was 0.690 in assistant mode and 0.663 in shadow mode, a difference of 2.7 percentage points, and assistants were higher in 10 of 14 architectures. Grok 4.1 Fast (Reasoning) barely moved, 0.9998 against 0.9997, while Ministral 3B fell from 0.6111 to 0.4446. Four models reversed, including Magistral Small at 0.6682 for assistants against 0.7050 for shadows, and Mistral Small 3.2 at 0.6929 against 0.7115. Confidence moved more sharply. Assistant confidence exceeded shadow confidence in 11 of 14 models, averaging 0.914 against 0.857. Mistral Small 3.2 was less accurate as an assistant but more confident, 0.8705 against 0.7116. Because confidence came from a rescaled five-point verbal rating, the authors call the gap behavioral overconfidence on this quiz, not [[trust-calibration|calibration]] in the probabilistic sense.

## What this means for practice

- **Instructors.** Do not read a fluent, confident explanation as a checked one. Students see certainty, not a model's probability of being right, so check the answer key and the reasoning separately.
- **Instructional designers.** When a tutoring prompt adds affective framing, expect more emotional and relevance-marked language; check that reassurance is not displacing the mathematics.
- **Educational technology developers.** Do not treat a learner-persona prompt as an accuracy feature: assistant runs were more accurate in 10 of 14 architectures here.
- **Faculty developers.** Teach verification against the work, not the tone. Show the cases where confidence rose while accuracy fell.

## Limitations

- The fallacy classifier was not validated against human judgment on these responses, so flag rates show a rhetorical shift, not proof of defective reasoning.
- Difficulty and the anxiety cue changed in the same question, so their effects cannot be separated.
- Responses were capped at 50 to 80 words.
- The design measures generated text, not learning or student anxiety, so no classroom effect follows.
- Confidence is a rescaled five-point verbal rating, not a calibrated probability, and the size of confidence–accuracy gaps is not interpreted.
- Fourteen models, one fixed 18-item quiz: the results describe these models and this instrument.

## Citation

Esposito, N., Aghazadeh Ardebili, A., & Stella, M. (2026). [LLMs Are Not Oracles: Knowledge Graphs Map Logical Fallacies in GenAI Math Explanations Across AI Assistants and Human Shadows](https://doi.org/10.3390/computers15110849). *Computers, 15*(11), 849.
