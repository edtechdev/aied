---
title: "Primary school teachers poorly detect factual errors in AI-generated educational content"
created: "2026-11-29T08:12:00-05:00"
updated: "2026-11-29T08:12:00-05:00"
type: article
authors: ["Liu, X.", "Nawaz, S.", "Southgate, E.", "De Laat, M.", "Gašević, D.", "Martínez-Maldonado, R."]
published: "2026"
venue: "Computers and Education: Artificial Intelligence, Article 100700"
source_url: https://doi.org/10.1016/j.caeai.2026.100700
doi: "10.1016/j.caeai.2026.100700"
sources: ['raw/papers/liu-teachers-detect-ai-factual-errors-2026.md']
source_depth: full text
confidence: high
evidence_context: educational
research_method: [experiment]
page_kind: [evaluation]
level: [primary education]
audience: [instructors, faculty developers, administrators, researchers]
discipline: [teacher education]
technology: [generative-ai, llm, human-in-the-loop-ai]
assessment: [evaluative-judgment]
methods: [quantitative-research]
foundations: [ai-literacy, teacher-role]
ethics: [automation-bias, trust-calibration, hallucination-risk]
connected_concepts: [automation-bias, trust-calibration, ai-literacy, human-in-the-loop-ai, hallucination-risk, teacher-role]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-11-29"
    agent: hermes-agent
---

> **Synthesis:** Liu and colleagues gave 303 [[primary-education|primary school]] teachers twelve AI-generated answers to lesson-type questions, half of them containing a planted factual error, inside a 2×2×2 experiment that varied readability, chain-of-thought display, and source attribution. Nearly half the sample (49.2%) never flagged a single answer, and the signal-detection decomposition puts the failure mostly in a conservative [[automation-bias|flagging threshold]] rather than in an inability to tell right from wrong. Higher [[ai-literacy|GenAI literacy]] was the only individual difference that predicted better detection; teaching experience and frequency of AI use did not. The study measures what the [[human-in-the-loop-ai|teacher-as-reviewer safeguard]] is normally assumed to deliver and finds it largely absent.

Teachers are now the last human check before AI-drafted worksheets, explanations and questions reach children, and [[educational-policy-ai|policy documents]] describe that review as the safeguard. Whether the check happens, and why it fails when it does, has been asserted far more often than measured.

## Key Findings

- **Half the teachers never raised a flag.** 149 of 303 participants (49.2%) marked no answer as containing an error across twelve trials, and only 42 (13.9%) flagged four or more.
- **The failure is mostly reluctance, not blindness.** Sensitivity was low (d′ = 0.287) but the flagging threshold was high (c = 1.105), and among the 154 teachers who flagged at least one answer d′ rose to 0.565 while c stayed at 0.757.
- **Some teachers noticed without reporting.** Even among the 149 who never flagged anything, answers with planted errors drew lower trust (81.87) than correct ones (84.33).
- **Fluent answers were harder to police.** High readability halved discrimination (d′ 0.201 against 0.381) and raised the false-alarm rate from 4.5% to 7.5%.
- **Chain-of-thought and source links changed nothing.** Neither display altered detection or trust, and only 8.8% of teachers in the source condition (13 of 148) clicked the link, for a mean 1.4 seconds.
- **Measured literacy predicted detection; experience did not.** One standard deviation on the GenAI literacy test (1.9 points) raised the hit rate from 15.8% to about 24.4%, while teaching experience, professional status, subject taught and AI use frequency did not.

## How the experiment was run

Twelve questions across science, [[math-education|mathematics]] and literacy were drafted with GPT-5.1, and four answer versions were built for each: error-absent or error-present, each at high (Flesch 70–80) or low (Flesch 30–50) readability. Errors were content errors, such as describing whales as an intermediate form between fish and mammals, not spelling or style. Chain-of-thought text was generated separately by DeepSeek-V3.2 and displayed before the answer; source attribution was a link after it. Both models were used through their web interfaces with default settings in November and December 2025.

Teachers were recruited through Prolific and screened to in-service or pre-service primary teachers; 490 started and 303 produced valid data. Each teacher evaluated all twelve answers, choosing their own order, with six answers randomly assigned the error-present version. For each one they rated readability, rated trust on a 0–100 scale, said whether it contained a factual error, and, if so, highlighted the offending segment. A screening test measured [[ai-literacy|GenAI literacy]] with the eight-item short form of the GLAT and [[trust|general trust in AI]] with a three-item scale.

## A high threshold, not a blind spot

The distributions are the story. Median flags per teacher was one out of twelve. The hit rate was 15.8% and the false-alarm rate 6.1%, and even when an answer was flagged the error was correctly localized only 63.3% of the time, a 10.7% correct-localization rate across all trials. Signal detection separates two explanations that a raw accuracy score conflates: discrimination (d′) and the criterion (c) for calling something wrong.

Aggregate estimates put d′ at 0.548 and c at 1.274, and at the participant level d′ was 0.287 against c = 1.105, which is a [[trust-calibration|calibration]] failure in the direction of deference. Among teachers who flagged at all, discrimination improved and the threshold fell but stayed positive, with 92.9% of that group showing a positive criterion. A separate 22 teachers (7.3%) flagged correct and incorrect answers equally often, which is no discrimination rather than caution. The authors are careful about the largest group: for the 149 who never flagged, the response pattern cannot distinguish inability from reluctance, though the trust ratings suggest at least some of them registered a problem without reporting it.

## Transparency features that did not help

Readability was the only manipulated feature that moved detection, and it moved it the wrong way. The intended manipulation check passed only weakly, a 5.89 against 5.64 perceived-readability difference on a seven-point scale, yet the effect on discrimination was substantial: d′ fell from 0.381 under low readability to 0.201 under high readability, driven by more false alarms on correct answers rather than fewer detections of error. Fluent prose, in other words, bought the model the benefit of the doubt.

Neither chain-of-thought display nor a source link produced a detectable change in detection or trust, and the source manipulation had almost no uptake. The authors note the confidence intervals cannot rule out small effects in either direction, and that the design confounds source identity with answer content because each question was always paired with the same website, so only presence versus absence is testable. This is one of the more useful negative results in the corpus: two affordances that vendors and researchers treat as [[explainable-ai|transparency]] aids did nothing for the teachers reading them.

GenAI literacy behaved differently from exposure. A one-standard-deviation increase lifted the hit rate from 15.8% to roughly 24.4% without raising false alarms and without lowering trust, so more literate teachers were better targeted rather than more suspicious. Frequency of AI use predicted higher trust before and during the task but not detection, and neither years of teaching nor teaching the subject in question conferred an advantage. The authors read this as evidence that [[teacher-role|professional experience]] is not a substitute for the specific competence of checking AI output.

## What this means for practice

- **Instructors.** Verify the specific claims in AI-drafted material before it reaches students, and treat easy readability as a reason to look harder rather than as evidence the content is sound.
- **Faculty developers.** Build practice-based error-detection routines into [[teacher-education|teacher preparation]] rather than adding more knowledge about how models work; the literacy test that predicted detection measured applied understanding, and its authors argue for repeated evaluation tasks with [[feedback|feedback]].
- **Administrators.** Do not count a review step as a safeguard until you have evidence that reviewers actually flag problems; in this sample a formally "in the loop" teacher often defaulted to accepting the output.
- **Educational technology developers.** Put friction at the point of decision, for example requiring a teacher to locate and confirm specific claims before exporting generated material, since optional transparency features were ignored.
- **Researchers.** Report flagging behavior and its signal-detection components, not just accuracy, because the two point to different interventions.

## Limitations

- Stimuli were human-calibrated rather than raw model output, so the authors expect detection on naturalistic content to be worse and treat their figures as a conservative estimate.
- The 303 teachers came from a self-selected Prolific panel answering in English, which may disadvantage participants from non-English-speaking countries and leaves language proficiency uncontrolled.
- The design has no condition in which the same content is presented as human-written, so it cannot show whether the reluctance to flag is specific to [[generative-ai|AI-generated]] material.
- Teachers' own knowledge of the tested facts was not measured, so the study cannot fully separate not knowing from not reporting.
- GenAI literacy was measured once, with an eight-item short form whose internal consistency was moderate in this sample (KR-20 = .622), which attenuates the associations it predicts.
- Each answer was permanently paired with one source website, so source effects cannot be estimated.

## Citation

Liu, X., Nawaz, S., Southgate, E., De Laat, M., Gašević, D., & Martínez-Maldonado, R. (2026). [*Primary school teachers poorly detect factual errors in AI-generated educational content*](https://doi.org/10.1016/j.caeai.2026.100700). *Computers and Education: Artificial Intelligence*, Article 100700.
