---
title: "Introducing an AI-based system for automated sight translation assessment: integrating acoustic analysis, speech recognition, and scoring"
created: "2026-12-21T09:35:25-05:00"
updated: "2026-12-21T09:35:25-05:00"
published: "2026-12-19"
type: article
authors: ["Khulud Almehmadi", "Majdi Alzahrani"]
venue: "Cogent Education"
doi: "10.1080/2331186x.2026.2781021"
source_url: "https://doi.org/10.1080/2331186x.2026.2781021"
evidence_context: educational
page_kind: [design case]
research_method: [design and evaluation study]
methods: [quantitative-research]
discipline: [professions education]
level: [higher ed, undergraduate]
audience: [instructors, researchers, assessment professionals, educational technology developers]
technology: [generative-ai, llm, speech-and-voice-technologies]
assessment: [automated-assessment, oral-assessment]
sources: ["raw/papers/almehmadi-introducing-system-automated-sight-translation-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [assessment-validity, automated-assessment, feedback, formative-assessment, generative-ai, llm, oral-assessment, quantitative-research, rubrics, speech-and-voice-technologies]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Almehmadi and Alzahrani (2026) introduce and pilot-test a desktop application for [[automated-assessment|automated assessment]] of sight translation, the hybrid task in which a translator reads a written source text and simultaneously renders it aloud in another language. The Sight Translation Assessment (STA) system combines [[speech-and-voice-technologies|speech recognition]] (Whisper), acoustic analysis (Praat) and [[generative-ai|generative AI]] scoring from a [[llm|large language model]] (GPT-4o) in one Python workflow. Ten [[undergraduate-education|undergraduate]] translation students completed an English-to-Arabic sight translation, and the system recorded, analyzed, transcribed and scored every session in a small [[quantitative-research|quantitative]] feasibility pilot. The pipeline worked as designed: acoustic pausing measures tracked AI fluency scores, transcription was accurate for most recordings, and scores changed little across one rerun. No expert human ratings were collected, so the pilot evidences technical functionality rather than scoring validity, and in one session the transcript lost about two-thirds of the rendition while the content scores stayed moderate. The authors present STA as a supplementary research tool, not a replacement for expert [[oral-assessment|oral assessment]].

## Key Findings

1. The STA system carried every pilot session through recording, acoustic analysis, transcription, scoring and export.
2. Whisper transcripts were accurate for most recordings, with word error rates under eight percent for nine of ten.
3. One transcript omitted about two-thirds of a rendition while content scores stayed moderate, so transcription faults pass into scoring.
4. AI fluency scores followed the acoustic pause measures named in the prompt, with heavier disruptive pausing matched to lower scores.
5. Fluency was the most dispersed AI dimension and separated participants more widely than accuracy or terminology.
6. Acoustic features reproduced exactly on a rerun while AI scores moved by small amounts.

## Design: two evidence paths, five scores

The STA application is a macOS desktop program written in Python. Each performance takes two separate paths: Praat, called through Parselmouth, extracts acoustic features from the waveform, and Whisper produces a transcript. A GPT model receives the source text, the transcript and the acoustic features in one request and returns scores on five criteria: Accuracy, Completeness, Terminology, Fluency and Overall. Content criteria rest on the transcript; Fluency rests on four acoustic measures (disruptive silence count, disruptive silence time, pause ratio and phonation ratio). The split targets fluency, where model agreement with human ratings is weakest. Because the model sees everything together, separation depends on prompt instructions and fixed settings. The five criteria give the system the structure of an analytic [[rubrics|rubric]], scored on a 0 to 100 scale.

## Transcription accuracy and the blind spot it creates

Word error rate was computed against a verbatim reference transcript. Nine of the ten transcripts fell below 8% (median 5.24%, mean 10.88% including the outlier). In the scoring run, Whisper returned only the final 29 words of P9's 86-word rendition (WER 69.77%); a second transcription returned the full text (WER 12.79%), evidence that its output varies between runs. GPT still gave P9 a Completeness score of 60 and an Overall of 65, with nothing in its [[feedback|feedback]] flagging the missing text. P4's transcript inserted a phrase the participant never said, a known Whisper hallucination. The authors note that content scores can be no more reliable than the transcript beneath them, and suggest setting Arabic as the transcription language, flagging transcripts unusually short for the speech duration, and letting a human check them before scoring.

## Fluency scores follow acoustics

Fluency behavior varied widely. P1 produced 28 disruptive pauses totaling 52.14 seconds and a phonation ratio of 0.47, while P7 reached 0.998 with no disruptive pauses. Spearman correlations were strong for disruptive silence time (−0.829, p = 0.003), its normalized share of recording duration (−0.945, p < 0.001), and the phonation ratio (0.945, p < 0.001), while recording duration alone was unrelated (0.268, p = 0.454). Because the prompt named these measures, the correlations show that scoring worked as designed and do not establish [[assessment-validity|validity]] against expert judgment. Recomputing pauses at thresholds of 300, 500 and 1000 ms kept the ordering stable, and the link with per-minute pauses strengthened at higher thresholds, suggesting that longer silences drove the score. Duration alone cannot separate strategic from disruptive pauses, and filled pauses count as speech.

## Stability and what the pilot adds

Acoustic features reproduced exactly on a rerun, while AI scores shifted by mean absolute differences of 1.7 to 4.5 points; five to seven of the ten participants received identical scores on each dimension, and Terminology always moved in the same direction. Against a literature dominated by English-Chinese interpreting, the integrated English-Arabic sight translation workflow is the claimed contribution.

## What this means for practice

- **Instructors.** Use STA output as [[formative-assessment|formative feedback]] to discuss with students, check the transcript before trusting content scores, and draw on the pause profile for fluency coaching.
- **Assessment professionals.** Treat these scores as unvalidated system outputs until a study compares them with trained human raters on the same criteria.
- **Educational technology developers.** [[educational-technology-developers|Developers]] should guard the pipeline against transcription failure by fixing the transcription language, flagging transcripts short relative to speech duration, and adding human review before scoring.
- **Researchers.** Replicate the pilot with larger samples, several text genres, other language pairs and multiple reruns, and test alternative pause thresholds.

## Limitations

- No expert human ratings were collected, so the scores are system outputs whose validity is untested; validation would need a human benchmark from several trained raters and agreement measures beyond correlation.
- Ten participants and one simple source text can demonstrate that the system functions but not that it generalizes, and Whisper's reliability for Arabic sight translation cannot be established from so few recordings.
- Score stability was examined in a single rerun, fixed settings did not remove the variation between runs, and the 250 ms pause threshold was provisional; duration alone cannot separate strategic from disruptive pauses.
- Whisper's handling of Arabic classroom speech with dialect variation and code-switching remains unvalidated.

## Citation

Almehmadi, K., & Alzahrani, M. (2026). [Introducing an AI-based system for automated sight translation assessment: integrating acoustic analysis, speech recognition, and scoring](https://doi.org/10.1080/2331186x.2026.2781021). Cogent Education, 13(1), 2781021.
