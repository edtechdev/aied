---
title: "Conversational pedagogy in practice: Exploring a unit-embedded GenAI chatbot in higher education"
created: "2026-11-29T06:49:31-05:00"
updated: "2026-12-15T15:30:00-05:00"
type: article
authors: ["Jha, M.", "Colbran, S.", "Schiavone, C."]
published: "2026"
venue: "Proceedings of ASCILITE 2026"
source_url: https://doi.org/10.65106/apubs.2026.3109
doi: "10.65106/apubs.2026.3109"
sources: ['raw/papers/jha-conversational-pedagogy-embedded-chatbot-2026.md']
source_depth: full text
confidence: medium
evidence_context: educational
research_method: [case study, survey, thematic analysis]
page_kind: [implementation]
level: [higher ed, graduate]
audience: [instructors, instructional designers, educational technology developers, administrators]
discipline: [information technology]
technology: [conversational-ai, generative-ai, pedagogical-agent]
pedagogy: [scaffolding, self-regulated-learning, student-ai-interaction, help-seeking]
foundations: [human-ai-collaboration, teacher-role]
ethics: [guardrails]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-11-29"
    agent: hermes-agent
---

> **Synthesis:** Jha, Colbran, and Schiavone embedded Neena, a [[generative-ai|GenAI]] [[pedagogical-agent|chatbot]] grounded in one [[graduate-education|postgraduate]] ICT unit's own materials, inside Moodle as an optional first point of contact for student questions. Fourteen of 18 enrolled students answered an end-of-term survey and 13 had used it; 12 of the 14 (85.7%) rated it relevant, accurate, understanding, and personalizing, while 11 (78.6%) called it effective. Reflexive thematic analysis produced three themes: first-contact support, [[scaffolding|AI-mediated scaffolding]], and human-AI complementarity, with lecturers retained for deeper conceptual work.

The interest here is less in the chatbot than in what it was told not to do: Neena withheld direct answers to assessment tasks and asked questions instead. That makes this a study of whether [[guardrails|deliberate constraint]] survives contact with students who often want a fast answer.

## Key Findings

- **Placement beat capability.** The chatbot's advantage was being inside the unit site and grounded in unit materials, not being a better model. Several students described checking with Neena before consulting a lecturer, a routing decision as much as a learning one.
- **Scaffolding was noticed and valued.** Students reported that the bot made them work through problems rather than solving them, and that they could ask follow-up questions at their own pace. Guided questioning is the design feature most directly linked to [[self-regulated-learning|self-regulated learning]].
- **Students drew the AI-educator boundary themselves.** In the same responses they praised immediacy and said they still preferred lecturers for deeper discussion, which supports a complementarity model rather than a substitution one.
- **Satisfaction was high but the sample was one unit.** Every headline rating comes from 14 respondents in one postgraduate offering: design feedback from an early cohort, not evidence of learning gains.
- **The most frequent suggestion was multimodal input.** Students wanted to upload screenshots and images, then more natural conversation. Both are interaction-quality requests, not pedagogical ones.

## What Neena was built to do

The design rests on five principles: contextualized support, scaffolded learning, self-regulated learning, academic integrity, and human-AI complementarity. In practice that meant grounding responses in curated unit materials, refusing direct solutions to assessment tasks, and redirecting students toward conceptual understanding and process. Before deployment, teaching staff reviewed the prompts, configuration, and sample outputs for accuracy, relevance, and pedagogical fit, then fed the results back into the configuration.

Access ran through a frame link in the Moodle site, so students never left the learning environment, and the bot stayed optional, uncredited, and unrequired for the whole of Term 1, 2025.

## What students reported

Fourteen students completed the anonymous Qualtrics survey, a response rate of 77.8%, and 13 of them had used the bot. Ratings clustered at the top of the scale: relevance, accuracy, understanding, personalization, satisfaction, ease of use, and willingness to recommend were each rated positively by 85.7% of respondents. Effectiveness and conversational naturalness drew 78.6%.

The qualitative data explain the pattern better than the percentages do. One student used the bot to "quickly check things before going to the lecturer." Another described being made to "think through the problem instead of solving it for me." A third drew the line explicitly: "It's great for quick help, but I still prefer talking to my lecturer for deeper discussion."

## Reading the three themes

First-contact support describes an intermediary layer between independent study and staff contact, catching small confusions before they become emails. Students used it to verify understanding and clarify assessment requirements.

AI-mediated scaffolding is the theme the design aimed at, and it appeared in the data: prompts and guided questioning that pushed students to unpack a concept or check their reasoning before moving on. Working at their own pace, without an audience, appears to have lowered the cost of asking a basic question.

Human-AI complementarity is where the study is most reassuring and most limited. Students assigned the bot clarification and exploration, and assigned staff complex explanation and nuanced feedback. That division held in a unit where the bot was optional and the lecturer was present, conditions that make complementarity easy to sustain and hard to test.

## What this means for practice

- **Instructors.** Position a unit bot as the first contact, not the first answer, and say so in the unit guide. Students in this study used it to decide whether to bother a lecturer, which only works if the bot is visibly grounded in the unit rather than in general knowledge.
- **Instructional designers.** Write the refusal into the design. The prompts, configuration, and sample outputs were reviewed by teaching staff before release, and that review is what kept the bot from answering assessment questions directly.
- **Educational technology developers.** Keep the bot inside the LMS. A frame link in the unit site, with no separate account or external app, was the difference between an optional resource students actually reached and one they had to remember to visit.
- **Administrators.** Fund the review loop, not just the build. Staff time to check sample outputs against unit content is the step that makes [[pedagogical-agent|pedagogical agents]] safe to deploy at unit level.

## Limitations

- One postgraduate unit at one Australian [[higher-ed|university]], with 18 students enrolled and 14 responding, so the findings are a context-specific account of student perceptions rather than a generalizable evaluation.
- All data are [[self-report-measures|self-reported]] survey responses; no interaction logs or achievement data were analyzed, and the bot was optional, so respondents may over-represent students who liked it.
- The study explicitly does not claim effectiveness, and the authors note that the predominantly positive responses need to be read against the small sample.
- Students were surveyed once, at the end of term, so nothing is known about how use changed as the semester progressed or whether perceptions would hold in a second offering.
- No comparison condition was used, so the contribution of the guardrails themselves, as against staff availability or unit design, cannot be isolated.

## Citation

Jha, M., Colbran, S., & Schiavone, C. (2026). [*Conversational pedagogy in practice: Exploring a unit-embedded GenAI chatbot in higher education*](https://doi.org/10.65106/apubs.2026.3109). In *Proceedings of ASCILITE 2026: The Future is Connection* (pp. 240–250).
