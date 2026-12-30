---
title: "A trilingual AI tutor for speaking practice: integrating fine-tuned language models and phoneme-level pronunciation scoring for Malaysian learners"
created: "2026-12-30T04:20:00-05:00"
updated: "2026-12-30T04:20:00-05:00"
published: "2026-12-28"
type: article
authors: ["Ling, J. K.", "Selvaraj, K. R.", "Sim, D. Y. Y."]
venue: "Frontiers in Education 11, 2002931"
doi: "10.3389/feduc.2026.2002931"
source_url: "https://doi.org/10.3389/feduc.2026.2002931"
evidence_context: educational
page_kind: [evaluation]
research_method: [user study]
methods: [mixed-methods-research, quantitative-research]
discipline: [language learning]
level: [higher ed, undergraduate]
audience: [instructors, educational technology developers, researchers]
pedagogy: [scaffolding]
technology: [speech-and-voice-technologies, intelligent-tutoring, multimodal, generative-ai, llm]
assessment: [assessment, feedback]
ethics: [multilingual-learning]
sources: ["raw/papers/ling-trilingual-ai-tutor-speaking-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-30"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Ling, Selvaraj, and Sim (2026) built and tested a trilingual AI speaking tutor for Malaysian [[language-learning|language learners]] of English, Mandarin, and Malay, using speech recognition, a fine-tuned [[llm|language model]], speech synthesis, and phoneme-level pronunciation scoring in a presentation–practice–production lesson structure. In a convenience sample of 32 multilingual users, the system scored 80.0 on the System Usability Scale and exceeded the agreement threshold on usefulness, ease of use, and intention to use. Across pronunciation attempts, pass rates were highest in English and lowest in Malay, and Mandarin received dedicated tone scoring. Fine-tuning the lesson model raised the share of responses passing all speech-readiness checks sharply against an identically prompted base model. Mean mouth-to-ear latency was about ten seconds, driven by non-streaming reply generation and online speech synthesis rather than recognition; the study measures [[speech-and-voice-technologies|speech technology]] feasibility and acceptance, not learning gains, and treats [[multilingual-learning|multilingual]] coverage as a design requirement.

## Key Findings

1. **A trilingual speaking tutor is feasible and well received.** Thirty-two multilingual users rated the web app 80.0 on the System Usability Scale, above the conventional usability benchmark, and above agreement on usefulness, ease of use, and intention to use.
2. **Fine-tuning improved lesson structure.** Against an identically prompted base model, LoRA fine-tuning raised the share of responses passing all speech-readiness checks from 28.7% to 47.9% on held-out prompts.
3. **Pronunciation scoring works across three languages but not equally.** Combined-score pass rates were 69.9% for English and 54.8% for Malay, with Mandarin between them and English highest under every exclusion rule.
4. **Mandarin receives tone-level feedback.** A dedicated tone scorer gave Mandarin a mean tone score of 63.98, an [[assessment|assessment]] dimension absent for English and Malay.
5. **Response latency is the main weakness.** Mean mouth-to-ear latency was about nine seconds, roughly ten from the learner's last word, driven by non-streaming reply generation and online text-to-speech rather than speech recognition.
6. **Users perceived speech recognition as accurate.** Mean perceived accuracy was highest for English and lowest for Malay on a five-point scale, with Malay the main target for improvement.
7. **The study measures acceptance, not learning.** The feasibility trial recorded no learning outcomes and did not compare scores with expert phonetician ratings; longitudinal gains remain untested.

## The system

The speaking-practice system follows a presentation–practice–production structure and runs as an installation-free web application. It combines faster-whisper speech recognition, a locally deployed Qwen3 language model [[llm-training-and-fine-tuning|fine-tuned]] with LoRA on 961 synthetic lesson examples, Microsoft Edge neural text-to-speech for demonstrations and replies, and a Goodness-of-Pronunciation scorer built on wav2vec2 with a separate Mandarin tone-scoring pipeline. A server-side state machine enforces vocabulary boundaries across lesson turns. The design responds to a specific gap: Malaysian learners routinely mix English, Mandarin, and Malay, but commercial platforms rarely combine all three with phoneme- and tone-level diagnostics, and most feedback is correct-or-incorrect. The authors compared the system with five commercial platforms and do not claim to be the first trilingual tutor; they emphasize dedicated tone scoring, the fine-tuned PPP tutor, and an open, locally deployable architecture. Raw audio recordings are deleted immediately after scoring, a [[privacy|privacy]] measure.

## Evaluation and results

Participants were 32 Malaysian multilingual users drawn from the authors' networks, mostly third-year [[higher-ed|university]] students in their early twenties. Twenty-nine reported English proficiency, 24 Mandarin, and 19 Malay; 17 reported all three. The mean System Usability Scale score was 80.00, with most participants above the conventional 68 threshold. On the [[technology-acceptance-model|Technology Acceptance Model]], usefulness averaged 4.36, ease of use 4.30, and behavioral intention 4.31 on five-point scales, all above 4.0. Participants rated adherence to the PPP format and teaching quality above 4.3, though the authors note those two scales correlated at 0.86 and are not independent measures. Mean mouth-to-ear latency was 8,811.5 ms, and adding the silence timeout puts the wait at roughly ten seconds from the learner's last sound. Speech recognition averaged 517.5 ms, while text-to-speech synthesis averaged 3,903.96 ms.

## Pronunciation scoring and fine-tuning

Across 337 pronunciation attempts, invalid recordings were excluded, leaving 104 English, 109 Mandarin, and 27 Malay valid attempts. Pass rates on the combined score were 69.9% for English, 59.7% for Mandarin, and 54.8% for Malay; mean segmental scores were closer across the three languages, while Mandarin also received a mean tone score of 63.98. In an offline comparison on 94 held-out prompts, the fine-tuned model passed all three speech-readiness checks on 47.9% of prompts versus 28.7% for the identically prompted base model (exact McNemar p = 0.0079). Single-word turn pacing and speech-ready formatting also improved, and gains were directionally similar on prompts with unseen lesson specifications. The authors conclude that the gains come mainly from turn pacing and format compliance, not phonetic-notation avoidance.

## What this means for practice

- **Instructors.** Consider PPP-structured speaking practice with phoneme- and tone-level feedback as a supplement for multilingual learners, while checking that the target language is supported and that waits are tolerable.
- **Educational technology developers.** Stream reply generation and speech synthesis, or cache audio locally, to reduce the ten-second mouth-to-ear delay; validate pronunciation scores against human phoneticians.
- **Language program leaders.** Ask for learning-gain evidence rather than usability scores alone, and pilot with lower-proficiency learners before adopting a trilingual tutor.
- **Researchers.** Run longitudinal controlled trials and expert validation of pronunciation scoring, especially for lower-resource languages such as Malay.

## Limitations

- The 32 participants were a convenience sample from the authors' networks, mostly young fluent multilingual university students; only ten contributed Malay attempts, and prior language-app experience was not recorded.
- The study is a feasibility and acceptance evaluation and measured no learning outcomes or longitudinal speaking gains.
- Raw audio was deleted immediately for privacy, so machine scores were not compared with human phonetician ratings, per-syllable tone confusion matrices were not retained, and score-fusion rules reflect empirical tuning.
- The combined pass rate includes content matching that differs between logographic and alphabetic scripts, so cross-language differences reflect script matching as well as acoustic model coverage.
- Speech-recognition accuracy and PPP fidelity were measured by learner ratings rather than word or character error rates and expert coding, and latency reflects the non-streaming online text-to-speech deployment.

## Citation

Ling, J. K., Selvaraj, K. R., & Sim, D. Y. Y. (2026). [*A trilingual AI tutor for speaking practice: integrating fine-tuned language models and phoneme-level pronunciation scoring for Malaysian learners*](https://doi.org/10.3389/feduc.2026.2002931). *Frontiers in Education*, 11, 2002931.
