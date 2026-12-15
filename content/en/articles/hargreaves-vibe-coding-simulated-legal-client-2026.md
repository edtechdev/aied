---
title: "(Vibe) coding a simulated legal client using generative AI"
doi: "10.1186/s41239-026-00635-4"
created: "2026-12-06T08:17:00-05:00"
updated: "2026-12-15T17:42:00-05:00"
type: article
sources: ['raw/papers/hargreaves-vibe-coding-simulated-legal-client-2026.md']
confidence: high
page_kind: [design case]
research_method: [case study]
discipline: [legal education]
level: [higher ed, undergraduate]
audience: [instructors, educational technology developers, curriculum designers]
pedagogy: [experiential-learning, case-based-learning]
technology: [vibe-coding, speech-and-voice-technologies, pedagogical-agent, generative-ai]
assessment: [rubrics, automated-assessment]
methods: [design-based-research, qualitative-research]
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

> **Synthesis:** Hargreaves (2026) reports that Clinical [[legal-education|legal education]] gives students real clients to interview, but the model does not scale to a class of eighty without actors, supervisors or vulnerable people willing to be practiced on. Hargreaves, a legal academic with no programming experience, built an alternative with AI coding tools: a voice-driven simulated client, "Alex Wong", that students interview in a first-year constitutional law tutorial, followed in a second iteration by automated rubric-based feedback on their written memoranda. The design keeps the factual role-play with the client and legal analysis with the student, and the article reports the build process, the design constraints and a qualitative reading of transcripts alongside descriptive survey results. Twenty-three of 71 students responded; 78% said the exercise helped them apply the proportionality test and 87% wanted more simulated clients. The paper is candid that this establishes feasibility and perceived usefulness, not improved learning — which is the right claim for a build that cost about 500 USD.

## Key Findings
1. **A non-programmer built a working voice client.** The author used AI coding tools to develop the web interface and a conversational voice agent, with no prior programming experience, and documents the sequence of prompts, errors and revisions rather than presenting a finished product.
2. **Students reported the exercise supported doctrinal understanding.** Of 23 respondents, 18 (78%) agreed or strongly agreed that the tutorial helped them understand how to apply the proportionality test, and 17 (74%) that it was useful exposure to interviewing skills.
3. **Reception was strongly positive.** Twenty of 23 respondents (87%) agreed they enjoyed the simulated client concept, and the same number wanted to practice with simulated clients in other courses or tutorials.
4. **The division of labor drifted in practice.** Transcript analysis found the intended split — client supplies facts, student supplies law — held unevenly: some students pushed the client for legal conclusions, some accepted the client's framing of priorities without testing it, and participation was unequal across the tutorial.
5. **Conversational friction was part of the experience.** Students tested the agent's boundaries, repeated deflections appeared when the client would not answer a question it was designed not to answer, and at least one session failed to start while another suffered cross-talk between agents in the room.
6. **The build cost about 500 USD, nearly half of it pre-existing subscriptions.** The author compares this with hiring a professional actor for a class of eighty and is explicit that the figure describes one implementation, not a general price or a full economic evaluation.

## What vibe coding changes about the build
The interesting claim is not that a simulated client works; commercial and research versions exist. It is that a subject-matter expert with no programming background can now construct one inside a course, using [[vibe-coding|vibe coding]] to move from an idea to a deployed web interface over a term. The voice layer was built on [ElevenLabs Agents](https://elevenlabs.io/agents), and the article publishes the character design, the guardrails against [[hallucination-risk|hallucination]] and the revisions that followed classroom use. That combination — a domain expert authoring, a hosted voice platform handling the interaction, and a low budget — is the transferable part, because it puts bespoke [[simulation|simulation]] within reach of departments that could never commission one.

## Designing around the model's failure modes
The pedagogical design is largely a set of defenses. The client is instructed to give facts and never legal advice, to resist answering doctrinal questions, and to behave like a client with imperfect recall and shifting priorities; the automated feedback in the second iteration was rubric-bound rather than open-ended. Even so, the transcripts show students negotiating the boundary, and the author treats those moments as learning opportunities rather than as defects. The automated memoranda feedback is the riskier addition, because [[rubrics|rubric]]-based [[automated-assessment|automated assessment]] of legal writing rewards surface compliance, and the paper does not evaluate whether the feedback improved the memoranda. That is named as a priority for further work rather than claimed as a result.

## Reading a case study honestly
This is a design-based action-research case in one compulsory first-year course, evaluated with transcripts and a voluntary survey of 23 students from a cohort of 71. The survey numbers describe respondents' perceptions and nothing more; the author says so repeatedly, and does not present the study as a formal mixed-methods evaluation. What the case does establish is that the build is feasible for a non-programmer, that the design constraints are knowable, and that students engage with the format. What it cannot establish is whether interviewing a simulated client produces better interviewers than interviewing a peer, watching a video, or doing nothing — and the author's list of future directions is essentially a research agenda for exactly that question.

## What this means for practice
- **Instructors.** Pilot one simulated client in a single tutorial before redesigning a course; the transcripts here show the value and the failure modes appear in the same session.
- **Educational technology developers.** Publish the character prompt, guardrails and cost breakdown alongside the tool, as this article does — they are the parts another institution can reuse.
- **Curriculum designers.** Keep the analytical work with the student and the factual role-play with the agent; the drift observed here happened where the boundary was left implicit in the task instructions.
- **Administrators.** Treat a few hundred dollars of subscription cost as the cheap part and educator time as the real budget line, which the author names explicitly.

## Limitations
- One compulsory first-year course at one law school, with the exercise run in a single tutorial.
- The survey drew 23 responses from 71 students (32.4%) and measures self-reported understanding and enjoyment, not assessed performance.
- No comparison condition, so the study cannot show that the simulated client outperforms any alternative.
- The second iteration's automated rubric feedback was not evaluated for accuracy or learning effect.
- Several students reported technical problems (voice lag, repeated deflections, a failed start, cross-talk between agents), which the paper reports as part of the implementation record.

## Citation
Hargreaves, S. (2026). [(Vibe) coding a simulated legal client using generative AI](https://doi.org/10.1186/s41239-026-00635-4). *International Journal of Educational Technology in Higher Education, 23*.
