---
title: "Evaluating a generative AI-based pitch simulation tool: a pilot study in entrepreneurial training"
created: "2026-12-20T18:56:28-05:00"
updated: "2026-12-20T18:56:28-05:00"
published: "2026-06-09"
type: article
authors: ["Zohar Elyoseph", "Dafna Kariv", "Yuval Haber"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1744984"
source_url: "https://doi.org/10.3389/feduc.2026.1744984"
evidence_context: educational
page_kind: [evaluation]
research_method: [survey, thematic analysis]
methods: [mixed-methods-research]
discipline: [business education]
level: [higher ed, adult learning]
audience: [instructors, faculty developers, educational technology developers, administrators, researchers]
pedagogy: [experiential-learning, professional-training]
technology: [generative-ai, simulation, conversational-ai]
assessment: [feedback, self-report-measures]
ethics: [privacy, trust]
sources: ["raw/papers/elyoseph-evaluating-generative-pitch-simulation-tool-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [business-education, conversational-ai, experiential-learning, feedback, generative-ai, higher-ed, human-ai-collaboration, mixed-methods-research, privacy, professional-training, prompt-engineering, self-efficacy, self-report-measures, simulation, technology-acceptance-model, trust]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Elyoseph, Kariv, and Haber (2026) evaluated "George," a [[generative-ai|generative AI]] [[simulation|pitch simulator]] built on a [[conversational-ai|conversational agent]] for [[professional-training|professional training]] in investor pitching. The design followed [[experiential-learning|experiential learning]]: entrepreneurs pitched, received [[feedback|feedback]], reflected and tried again. In a [[mixed-methods-research|mixed-methods]] pilot, participants completed post-session [[self-report-measures|self-report measures]] and open-ended questions. They rated helpfulness and learning value as moderate, with wide variation, while willingness to recommend received the strongest ratings. Accounts valued the tool as a first exposure to investor questioning, yet some described a realism gap: text-based nonverbal cues, a harsh persona and rigid back-and-forth dialogue felt unlike a live investor. A smaller group named the missing emotional connection and [[trust|trust]], and the authors note that [[privacy|privacy]] for interaction data remains open. They position the simulator as a complement to human mentorship, not a replacement, and caution that the study cannot show skill gains without a pre-test, a control group or an objective performance measure.

## Key Findings
1. Entrepreneurs rated the AI pitch simulator's helpfulness and learning value as moderate, with wide variation.
2. Participants valued it most as a low-pressure rehearsal that surfaced unanticipated investor questions.
3. The simulated investor was perceived as tough and probing, and many participants found the scrutiny realistic.
4. Participants saw clear limits to realism: rigid dialogue, a relentless tone and no human connection reduced authenticity.
5. Suggested improvements centered on voice interaction, a warmer and more adaptive conversational flow, and a more structured sequence of questions.
6. Longer sessions were associated with higher satisfaction, though the design cannot separate that association from self-selection.
7. The authors conclude that the simulator works best as a supplement to human mentorship rather than a replacement for live investor meetings.

## The simulator and the pilot study
The "George" simulator ran on Claude Sonnet 3.5 through the PMFM application in July 2024, with the API temperature at its default. Its persona was a 50-year-old venture capital partner with a Stanford MBA. The interaction had three stages: assessing the entrepreneur's background; an interactive pitch probing the business model, market, team, financials and risk; and a feedback report covering eight weighted criteria. The system prompt used [[prompt-engineering|prompt engineering]] with task decomposition, role prompting and few-shot examples. Bracketed descriptions such as "[crosses arms, looking skeptical]" simulated nonverbal cues.

The pilot recruited 46 entrepreneurs through [[higher-ed|university]] entrepreneurship programs, professional communities on WhatsApp, and a Canadian student cohort. Participants ranged from 20 to 64 years old. Sessions ran over Zoom, typically between 15 and 40 min, with a mean of 38.9 min. Afterward they completed a questionnaire on a 1 to 10 scale adapted from the [[technology-acceptance-model|Technology Acceptance Model]] and four open-ended questions. The authors applied thematic analysis to 158 statements and described the sample as entrepreneurs in [[business-education|business education]].

## Moderate ratings with wide disagreement
Participants rated helpfulness in preparing for investor meetings at a mean of 6.39 (SD 2.14), and perceived learning averaged 6.02 (SD 2.30). Feedback usefulness averaged 6.50 (SD 2.54) and willingness to recommend 7.00 (SD 2.53). The authors report partial support for their first hypothesis and generally positive satisfaction for their second. All four measures were positively correlated, with the strongest association between perceived helpfulness and likelihood to recommend (r = .86). They caution that the correlations show internal consistency among attitudes, not evidence of learning impact. An exploratory comparison found that participants who spent more than 45 min reported higher satisfaction than shorter-session participants, but self-selection may explain the pattern.

## Realism, warmth and the missing body
Thematic analysis of the 158 statements produced four themes. The most prevalent, endorsed by 44 of 46 participants, was the simulator's value as a first exposure to investor questioning. A realism gap, raised by 25 of 46 participants, acknowledged the tough interrogation but described it as bot-like, with rigid turn-taking and no spontaneity. Suggestions, raised by 30 of 46 participants, asked for a less cold investor, voice interaction, more fluid conversation and a "fail" stage. The smallest theme, raised by 7 of 46 participants, named missing human connection, body language and emotional cues. The authors read the bracketed nonverbal descriptions as narrative scaffolding that supports the cognitive side of practice but cannot reproduce embodied interaction; they connect this to the uncanny valley.

## What this means for practice
- **Instructors.** Use the simulator for rehearsal before live investor meetings, then debrief the questions it surfaced with a human coach.
- **Faculty developers.** Build a hybrid sequence: AI practice handles pitch content and question preparation while mentors address delivery, rapport and emotional cues, supporting [[human-ai-collaboration|human-AI collaboration]].
- **Educational technology developers.** Prioritize voice interaction, adaptive conversation flow and optional visual cues, since participants identified the text-only, rigid format as the main realism gap.
- **Administrators.** Treat the tool as a scalable, low-cost supplement for entrepreneurship programs, but do not count session completion as skill improvement without pre- and post-assessment.
- **Researchers.** Pair it with pre-post designs, independent rubric-based ratings and longer follow-up before claiming learning gains or [[self-efficacy|confidence]] gains.

## Limitations
- The study had no pre-intervention measures or objective assessment of pitch quality, so outcomes are post-session perceptions of learning rather than demonstrated skill.
- The convenience sample of 46 volunteers recruited through university networks, WhatsApp and a Canadian cohort introduces self-selection bias.
- The design was a single session with no longitudinal follow-up and no control group, so it cannot attribute satisfaction to the simulator rather than novelty or demand characteristics.
- The text-based modality limits ecological validity, and results depend on a specific model version that can change across software updates.
- The authors applied no corrections for multiple comparisons, and the questionnaire followed a supervised session, which may have encouraged positive ratings.

## Citation

Elyoseph, Z., Kariv, D., & Haber, Y. (2026). [Evaluating a generative AI-based pitch simulation tool: a pilot study in entrepreneurial training](https://doi.org/10.3389/feduc.2026.1744984). Frontiers in Education, 11, 1744984.
