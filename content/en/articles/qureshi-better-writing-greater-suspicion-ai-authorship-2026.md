---
title: "Better Writing, Greater Suspicion: Faculty Rubric Scores, Perceived AI Authorship, and the Reliability of Human Judgments of AI-Generated Student Writing"
created: "2026-12-07T03:33:51-05:00"
updated: "2026-12-07T03:33:51-05:00"
type: article
authors: ["Qureshi, S.", "Akalin, G.", "Bevins, P. S."]
published: "2026"
venue: "Research & Practice in Assessment, 21(3)"
foundations: [human-ai-collaboration, academic-integrity]
technology: [generative-ai, llm]
assessment: [assessment-validity, ai-detection, rubrics, educational-measurement, automated-essay-scoring]
ethics: [ethics]
methods: [quantitative-research]
research_method: [instrument development]
discipline: [writing education]
level: [higher ed, undergraduate]
audience: [assessment professionals, assessment designers, instructors]
page_kind: [evaluation]
sources: ['raw/papers/qureshi-better-writing-greater-suspicion-ai-authorship-2026.md']
confidence: high
evidence_context: educational
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-07"
    agent: hermes-agent
---

> **Synthesis:** When faculty suspect AI authorship, does that suspicion contaminate their quality judgments? This rater study had six faculty score 175 judgments of 91 de-identified student artifacts on the AAC&U Written Communication VALUE rubric, then rate perceived AI authorship. Quality and suspicion were **positively** associated: better writing was judged more likely to be AI-generated. At the unique-artifact level, mean quality predicted true AI provenance, while perceived authorship did not; but the quality model was not a usable classifier, and at the individual-judgment level the authorship ratings produced a 62.1% false-discovery rate at the most sensitive cutoff. The study reframes perceived AI authorship as an artifact-specific source of **construct-irrelevant variance** in [[assessment-validity|validity]] arguments and warns against using faculty suspicion as an [[academic-integrity|integrity]] screen.

## Key Findings

1. **Quality and suspicion moved together.** Across 175 judgments, better-written artifacts were judged more likely to be AI-authored, not less. Both directions held in the crossed models, so polished prose raised suspicion rather than deflecting it — the opposite of the prediction.
2. **Quality, not suspicion, carried provenance information.** A model over 60 artifacts of known origin — 46 human, 14 AI — could tell them apart, but almost all of that power came from rated writing quality; perceived authorship added nothing. On so few artifacts the estimate is unstable.
3. **Artifact-level classification looked accurate but rested on quality.** The combined model placed 55 of 60 artifacts correctly (91.7%), with high sensitivity and specificity, but that accuracy came from the quality signal rather than from faculty authorship ratings.
4. **Individual authorship judgments produced mostly false positives.** At the lowest cutoff, 66 of 116 judgments flagged AI: 25 correct, 41 false alarms. Most AI text was caught, but half of human text was flagged too, and raising the cutoff missed most AI text without fixing it.
5. **The scales were reliable and largely unidimensional.** Both the quality and the authorship scales showed very high internal consistency, each with one dominant factor; the rater-disposition scales for AI literacy and AI risk were noticeably weaker.
6. **Rating order is a live design flaw.** Every rater scored the five quality dimensions before the five authorship items, so the association is equally consistent with quality shaping suspicion. Separating the two directions would need a counterbalanced order, which the design did not have.

## Suspicion as construct-irrelevant variance

The paper's core argument is that [[rubrics|rubric]] scores can absorb an authorship inference that is not part of the writing construct. The same features that make writing read as skilled — control of syntax, organization, a polished academic register — also make it read as machine-like. When raters are asked to judge authorship immediately after quality, suspicion can anchor on the quality judgment just made. This is a threat to [[educational-measurement|measurement]] that ordinary interrater agreement statistics will not surface, because the effect is artifact-specific rather than a stable rater severity or leniency.

The practical consequence is sharper than "AI detectors are imperfect." The faculty judgments here were not a weak detector bolted onto a good process; they were a **high-sensitivity, low-specificity** screen whose positive results were mostly human-authored writing. At the most sensitive cutoff, 41 of 66 flagged judgments concerned human work. That is why the authors say an authorship flag formed during scoring should never feed a process with consequences for students, and why [[ai-detection|AI detection]] cannot be replaced by instructor intuition.

The study also complicates the use of human scores as a criterion for [[automated-essay-scoring|automated scoring]]. If human quality ratings are themselves predicted by perceived authorship, agreement between a model and those ratings does not establish that either is attending to the intended construct. Validity work has to model the human rater's authorship inference, not just the model's error.

## What this means for practice

- **Assessment professionals.** Keep authorship judgments out of scoring sessions. Have raters assign quality without being asked to consider provenance, or use a counterbalanced order, so a suspicion cue cannot anchor the quality rating.
- **Assessment designers.** Record rater identity with every score and monitor artifact-specific effects. Aggregate interrater agreement will not reveal a rater-by-artifact interaction of this kind.
- **Instructors and integrity officers.** Do not use perceived authorship as a misconduct screen. At the most sensitive cutoff, 62.1% of positive judgments were false; the false-positive cost, not the detection rate, is the decision variable.
- **Program leads.** Treat centralized or external scoring as the highest-exposure configuration, since raters see text without local knowledge of students or assignments. Do not infer AI use from mean rubric quality; the artifact-level odds ratio is too unstable for individual decisions.

## Limitations

- Only six faculty raters scored the artifacts, limiting precision for rater-level variance components.
- Two raters had served on the Phase 1 content-validity panel, so their scoring was not fully independent of instrument development.
- The study is a single rural public liberal arts institution; the archive also omits 2020–2021, so instructional changes across the interval may affect artifacts independently of AI.
- The known-provenance subset was small (60 artifacts; 46 human, 14 AI), and all AI artifacts came from one multi-step generation procedure using one LLM.
- Quality was always rated before authorship, so the direction of the association cannot be established; the authors call for a counterbalanced design.

## Citation

Qureshi, S., Akalin, G., & Bevins, P. S. (2026). *[Better Writing, Greater Suspicion: Faculty Rubric Scores, Perceived AI Authorship, and the Reliability of Human Judgments of AI-Generated Student Writing](https://www.rpajournal.com/rpa-archives/)*. Research & Practice in Assessment, 21(3).
