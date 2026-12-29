---
title: "A trilingual AI tutor for speaking practice: integrating fine-tuned language models and phoneme-level pronunciation scoring for Malaysian learners"
created: "2026-12-29T04:40:00-05:00"
updated: "2026-12-29T04:40:00-05:00"
published: "2026-12-28"
type: article
authors: ["Ling, J. K.", "Selvaraj, K. R.", "Sim, D. Y. Y."]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.2002931"
source_url: "https://doi.org/10.3389/feduc.2026.2002931"
evidence_context: educational
page_kind: [design case]
research_method: [system development, user study]
methods: [usability-research, quantitative-research]
discipline: [language learning]
level: [higher ed]
audience: [instructors, instructional designers, educational technology developers, researchers]
pedagogy: [scaffolding]
technology: [generative-ai, llm, speech-and-voice-technologies, conversational-ai, llm-training-and-fine-tuning]
assessment: [automated-assessment, feedback]
sources: ["raw/papers/ling-trilingual-ai-tutor-speaking-practice-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-29"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Ling, Selvaraj, and Sim (2026) built and evaluated a trilingual speaking-practice tutor for Malaysian learners that combines [[speech-and-voice-technologies|automatic speech recognition]], a fine-tuned [[llm|language model]], speech synthesis, and phoneme-level pronunciation scoring across English, Mandarin, and Malay, including dedicated tone scoring for Mandarin. The system follows a Presentation–Practice–Production lesson structure and was delivered as an install-free web app. In a feasibility study with 32 [[multilingual-learning|multilingual]] participants who completed one lesson, [[usability-research|usability]] reached a System Usability Scale score of 80, and acceptance scores for usefulness, ease of use, and intention all exceeded the scale's agreement point. The fine-tuned model passed the structural lesson checks far more often than the identically prompted base model. The main weakness was latency: a mouth-to-ear wait of roughly 10 seconds, and Malay pronunciation scoring ranked below English. The authors frame the study as feasibility and acceptance, not evidence of speaking gains.

## Key Findings

1. **A single web app supports speaking practice in all three languages.** The tutor pairs speech recognition, a fine-tuned local language model, text-to-speech, and phoneme-level scoring across English, Mandarin, and Malay, with Mandarin tone scoring.
2. **Learners found it usable after one lesson.** The mean System Usability Scale score was 80.00, 25 of 32 participants reached the conventional threshold, and usefulness, ease of use, and intention all exceeded the agreement point.
3. **[[llm-training-and-fine-tuning|Fine-tuning]] improved structural lesson compliance.** On held-out prompts, the fine-tuned model passed all three structural checks 47.9% of the time against 28.7% for the identically prompted base model.
4. **Pronunciation scoring worked in all three languages, less well in Malay.** Valid-attempt pass rates were 69.9% in English, 59.7% in Mandarin, and 54.8% in Malay; perceived recognition accuracy was also lowest for Malay.
5. **Latency is the prototype's main weakness.** The mouth-to-ear wait averaged about 8.8 seconds and reached roughly 10 seconds with the silence timeout, mostly from online speech synthesis.
6. **The system collects no longitudinal learning evidence.** A 32-person convenience sample completed one lesson and a survey; the study is a feasibility and acceptance evaluation, not a test of speaking gains.
7. **Scoring lacks external validation.** Raw audio was discarded for privacy, so pronunciation scores were never compared with human phonetician ratings, and speech recognition accuracy was measured by learner perception rather than reference transcripts.

## What the system combines

This [[language-learning|language-learning]] tutor is built around the Presentation–Practice–Production sequence: vocabulary presentation with a controlled set of new words, pronunciation practice with phoneme- and tone-level [[feedback|feedback]], and guided roleplay. Its pipeline combines faster-whisper large-v3-turbo for speech recognition, a local Qwen3-8B model fine-tuned with LoRA on 961 synthetic lesson examples, Microsoft Edge neural text-to-speech, and a Goodness-of-Pronunciation scorer built on wav2vec2-XLSR with a dedicated five-tone scoring path for Mandarin. The model runs locally through Ollama, and students reach the system from a browser without installing anything. The evaluation enrolled 32 Malaysian multilingual participants drawn from the authors' networks, including 17 who reported proficiency in all three languages and eight in only one; each completed one full lesson and a post-session survey covering usability, technology acceptance, perceived recognition accuracy, synthesized-speech quality, and open questions. Server and client telemetry recorded latency, and a paired offline ablation compared the fine-tuned model with the identically prompted base model on 94 held-out prompts.

## What the feasibility study found

The mean System Usability Scale score was 80.00 (SD 13.2), 25 of 32 participants scored at or above the conventional threshold of 68, and the mean was significantly above it. On the [[technology-acceptance-model|Technology Acceptance Model]], perceived usefulness averaged 4.36, perceived ease of use 4.30, and behavioral intention 4.31, all above the scale's agreement point. Participants rated adherence to the PPP structure at 4.35 and teaching quality at 4.45, though the authors caution that these two scales overlap and respondents are not language-teaching experts. Perceived speech-recognition accuracy was high for all three languages — 4.65 for English, 4.55 for Mandarin, and 4.13 for Malay — and synthesized speech averaged 4.20, with naturalness the lowest-rated item at 3.56. In the offline ablation, the fine-tuned model passed all three structural criteria on 47.9% of prompts against 28.7% for the base model (p = 0.0079), with single-word turn pacing rising from 62.8% to 76.6%. For pronunciation, 240 valid attempts across the three languages yielded pass rates of 69.9% in English, 59.7% in Mandarin, and 54.8% in Malay, with a mean Mandarin tone score of 63.98.

## Latency and scoring limits

The prototype's clearest weakness is the wait between speaking and hearing a reply. The mouth-to-ear latency averaged 8,811.5 ms (median 7,452 ms) in production sessions, and the client's 1.2-second silence timeout brings the real wait to about 10 seconds, above what feels like natural turn-taking. The authors attribute most of the delay to non-streaming online speech synthesis, which took 3,903.96 ms on average, while speech recognition took 517.5 ms and pronunciation scoring 3,640 ms. They propose streaming synthesis at sentence boundaries, caching audio locally, and logging per-stage latency. On scoring, mean acoustic segmental scores were close across languages (68.55 English, 69.06 Malay, 66.10 Mandarin), but the combined pass rate includes content accuracy, which involves character-level matching for Mandarin and alphabetic scripts for English and Malay; the authors therefore read the lower Malay pass rate as reflecting recognition coverage and script-matching effects as well as acoustics. The paper also compares the system with five commercial platforms on documented features and language coverage, noting that the design's distinguishing combination is Mandarin tone scoring, a locally deployed fine-tuned tutor, and inspectable scoring; the comparison is descriptive and dated to November 2026.

## What this means for practice

- **Instructors.** If you use an AI speaking tutor, keep a fixed three-stage lesson structure and follow it with a short unaided speaking task; the study shows the system is usable and accepted, not that it produces speaking gains.
- **Educational technology developers.** Treat end-to-end latency as a design requirement: stream or cache synthesized speech rather than waiting for a full online audio reply after every turn.
- **Instructional designers.** Build in phoneme- and tone-level feedback with a clear pass criterion, and check that lower-resource languages are scored as carefully as the majority language before assigning them.
- **Researchers.** Pair usability and acceptance measures with human-rated audio validation and longitudinal speaking outcomes; this evaluation could not validate scores against phoneticians or measure learning.

## Limitations

- The 32 participants were a convenience sample of mostly young, fluent multilingual adults recruited from the authors' networks, and prior experience with language apps was not recorded; the results describe this group, not novice learners.
- The evaluation centered on technical viability and learner acceptance over one session, with no [[longitudinal-research|longitudinal]] test of speaking gains or retention.
- Raw audio was discarded immediately after scoring for [[privacy|privacy]], so pronunciation scores were not validated against human phonetician ratings and per-tone confusion data were not retained.
- Speech-recognition accuracy and PPP [[pedagogy|pedagogical]] fidelity were measured by learner ratings rather than reference-transcript word error rates or expert judgments.
- The combined pronunciation pass rate includes content accuracy with script-level matching, so cross-language differences reflect recognition quality and scoring pipeline effects rather than acoustics alone.

## Citation

Ling, J. K., Selvaraj, K. R., & Sim, D. Y. Y. (2026). [*A trilingual AI tutor for speaking practice: integrating fine-tuned language models and phoneme-level pronunciation scoring for Malaysian learners*](https://doi.org/10.3389/feduc.2026.2002931). *Frontiers in Education, 11*, 2002931. https://doi.org/10.3389/feduc.2026.2002931
