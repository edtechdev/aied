---
title: "Evaluating AI-based visual privacy through Cartoonification: Impact on expressive participation and consent for data retention"
doi: "10.1016/j.caeo.2026.100393"
created: "2026-12-06T08:17:00-05:00"
updated: "2026-12-15T17:21:00-05:00"
type: article
sources: ['raw/papers/eze-anderson-worsley-cartoonification-visual-privacy-2026.md']
confidence: medium
page_kind: [evaluation]
research_method: [user study]
level: [higher ed, undergraduate]
audience: [learning analytics designers, instructors, researchers]
technology: [learning-analytics, affective-computing, multimodal]
methods: [mixed-methods-research]
ethics: [privacy]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-06"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
evidence_context: educational
source_depth: full text
---

> **Synthesis:** Eze, Anderson, and Worsley (2026) note that video-based [[learning-analytics|learning analytics]] can read emotion and participation from a classroom discussion, but that students discussing police brutality or racial bias have good reason to resist being recorded. They test one design answer: real-time cartoonification of each participant's own video feed, which preserves analyzable expression while removing the identifiable face. Thirty-six students at a private US university discussed three sensitive topics on a platform with the feature toggled on or off, with nine dyads per condition, and the transcripts were analyzed for emotional tone alongside a post-discussion survey. Concern was the most prevalent emotion throughout, and it was expressed significantly more when cartoonification was active, with a large effect: students spoke with more emotional openness when they could not be identified. The study is small and single-site, but it names a concrete mechanism for reconciling [[privacy|privacy]] protection with the data collection that [[multimodal|multimodal]] analytics depends on.

## Key Findings
1. **Cartoonification produced more emotional expression.** Transcripts showed significantly higher expressed emotional tone when the de-identification feature was active across all three sensitive topics, with a large effect in the nine dyads per condition.
2. **Concern was the dominant tone in both conditions.** The most frequently detected emotion was concern, which the authors read as engagement with difficult material rather than distress, and the manipulation changed how much of it students voiced.
3. **Comfort with recording depended on setting.** A majority reported comfort with in-class video capture, while discomfort was markedly higher for out-of-class recording than for in-class recording.
4. **Survey and transcript results pointed the same way.** Self-reported comfort and willingness to let recorded data be retained moved in the direction the emotional-tone analysis suggested.
5. **The analytic signal survived de-identification.** Cartoonification operates on the video stream in real time, so facial dynamics and turn-taking remain analyzable while the student sees a de-identified version of themselves.
6. **The per-condition sample was small.** Thirty-six students formed eighteen dyads, leaving nine dyads in each condition and enough power only for a large effect.

## A privacy mechanism, not just a consent prompt
Most [[higher-ed|higher education]] responses to camera anxiety are procedural: a consent form, an opt-out, a policy statement. Cartoonification is a technical intervention in the data pipeline, and the distinction matters for anyone designing [[multimodal|multimodal]] analytics. A consent form asks students to accept identifiability; a de-identified stream changes what is collected in the first place. The paper frames this as [[privacy|visual privacy]] and places it inside the broader argument that [[learning-analytics|learning analytics]] tools should minimize identifiability at the point of capture rather than at the point of storage. For a field that increasingly records classrooms to detect [[affective-computing|emotion]] and engagement, that is a meaningful shift in where the ethical work happens.

## What the study can and cannot show about participation
The emotional-tone result is a behavioral measure derived from transcripts by an AI model, and the paper is careful to describe it as expressed emotional tone rather than as a psychological state. Higher concern expression under cartoonification is consistent with students feeling safer, but it is equally consistent with students being more willing to voice objections, which is a different and arguably better outcome for a discussion of sensitive material. The survey data cannot separate those readings, and the sample is too small for subgroup analysis by topic or by demographic background. The authors report the demographic composition of the sample — 13 Black or African American, 14 Asian, 8 white and 1 Hispanic participant — because the topics make it salient, but they do not claim to have tested differences across those groups.

## Designing the next study
The obvious next step is a larger, within-subject design in which the same students discuss comparable topics with and without the feature, since the current between-dyad comparison cannot control for topic difficulty or group composition. It would also help to separate comfort from candour: a measure of whether students said things they would otherwise withhold, rather than how much emotion the transcript carried. Until then, the contribution is a demonstrated mechanism and a reusable study design for a problem that most learning-analytics deployments handle with paperwork.

## What this means for practice
- **Instructors.** If you record discussions of sensitive topics, offer de-identification at the point of capture rather than only a consent form; students in this study voiced more when the feed was cartoonified.
- **Learning analytics designers.** Treat identifiability as a pipeline decision, and test whether the analytic signal you need survives de-identification before assuming it does not.
- **Administrators.** A privacy notice that students sign is not the same as a design that removes the exposure; procurement questions should ask which of the two a vendor provides.
- **Researchers.** Report the per-condition sample size when analyzing dyads, because nine dyads per condition bounds what any significance test can mean.

## Limitations
- Thirty-six students at one private US university produced eighteen dyads, nine per condition, so the study is underpowered for anything but a large effect.
- Emotional tone was inferred by an AI model from transcripts, which measures expressed language rather than experienced emotion.
- The between-condition design could not hold topic and group composition constant across conditions.
- Survey items were analyzed as ordinal indicators from a limited Likert scale, and means are descriptive rather than interval-level estimates.
- The study measures willingness to have data retained but does not follow students to see whether recorded data was later used or re-used.

## Citation
Eze, T. D., Anderson, K., & Worsley, M. (2026). [Evaluating AI-based visual privacy through Cartoonification: Impact on expressive participation and consent for data retention](https://doi.org/10.1016/j.caeo.2026.100393). *Computers and Education Open, 11*, 100393.
