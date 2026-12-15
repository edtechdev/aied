---
title: "Designing REVEAL: a generative AI tool to support viewing and discussing educational videos in K–2 literacy and mathematics instruction"
created: "2026-12-02T13:05:00-05:00"
updated: "2026-12-15T15:30:00-05:00"
type: article
published: "2026-11-27"
authors: [Claire Christensen, Jennifer Nakamura, Gullnar Syed, Mallory Scott, Madeline Cincebeaux, Anirban Roy, Ramneet Kaur]
venue: "Frontiers in Education, 11"
doi: "10.3389/feduc.2026.2020573"
foundations: [design-thinking, learning-design]
pedagogy: [active-learning, student-engagement]
technology: [generative-ai, llm]
methods: [qualitative-research, design-based-research]
discipline: [reading education, math education]
level: [primary education, k 12]
audience: [instructors, instructional designers, curriculum designers]
page_kind: [design case]
research_method: [user study, thematic analysis]
sources: ["raw/papers/christensen-reveal-ai-educational-video-2026.md"]
confidence: medium
evidence_context: educational
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-02"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Christensen and colleagues at SRI Education, working with SRI's information and computing sciences group, built REVEAL — Recommending Educational Videos for Elementary Learning — a teacher-facing tool that helps [[early-childhood-elementary-ai-education|kindergarten]] through second-grade teachers find public videos for literacy and [[math-education|mathematics]] lessons and prepare discussion around them. The paper is a design case, not an effectiveness trial: it traces six focus groups with 29 educators, three co-development activities with a six-member advisory board, and two rounds of task-based prototype testing across 12 sessions with 11 participants. The central result is a reversal. Educators pushed the tool away from individualized student recommendations toward whole-class viewing and teacher-led discussion, and the design cannot establish whether any of it changes teaching or learning.

## Key Findings

1. **Educators overturned the tool's founding premise.** The first concept delivered personalized video picks, questions and [[ai-feedback-quality|automated feedback]] to individual pupils, but educators described video as whole-class instruction in five of six focus groups and as one-to-one work in only two, citing device management, logins and headphones as reasons to project one screen.
2. **Finding a usable video was the sharper pain.** All six focus groups called developmentally appropriate video hard to find, five of six cited quality and five of six the time cost, against a backdrop in which 76% of U.S. teachers use YouTube and 63% play it for the whole class while only 7% have students watch on their own devices.
3. **Discussion questions split educators by experience.** Focus groups saw uses for them in five of six groups, yet the advisory board rated them among the lowest-value features because experienced teachers write their own, and 7 of 11 prototype testers still responded positively.
4. **Teachers trusted other teachers more than the model's own scores.** Advisors rated AI-generated video ratings among the least valuable features, warned that system ratings tend to be biased, and asked for a written summary of a video's merits instead; 7 of 11 testers backed a teacher-rating feature.
5. **[[usability-research|Usability]] testing rewrote the interface for speed.** Four of five first-round testers asked for bulleted summaries in place of paragraph descriptions and two asked to filter standards by keyword, and both changes shipped before the second round.
6. **Testers pushed the questions past recall.** Three of five first-round testers wanted inferential prompts, so the team respecified generation into four distinct types: a summary question, a pause-point question, an inference question and a real-world connection.
7. **Sensory and access needs surfaced late.** Four of five second-round testers asked for a filter for less stimulating video, while individual testers requested slower speech, languages other than English, and information about seizure risk.
8. **Adoption depended on fit rather than features.** All six advisors named compatibility with existing routines and technology as a condition of sustained use, and asked for evidence that the supports improve instructional quality before wider adoption.

## The problem the tool was built to solve

The numbers describe a search problem wrapped inside a [[pedagogy]] problem. YouTube receives approximately 20 million video uploads each day, by one estimate only 4% of them are intended for children, and fewer still for a classroom. Teachers report spending an average of 7 h per week searching for instructional resources, 84% of [[k-12|K–12]] teachers say they lack time during regular work hours for planning, and 54% of [[primary-education|elementary school]] leaders call identifying high-quality technology resources a moderate or large challenge. Choosing a video is only half of it. [[video-education|Video]] stays passive unless an adult directs attention to what matters, and the limited capacity model the authors build on holds that commentary and questioning work by signaling importance and by making educational content more explicit. The evidence base points the same way: a [[meta-analysis-systematic-review|meta-analysis]] of instructional video technologies found an average effect of d = .69, another review of early-childhood media found d = .22 for literacy, and the recurring pattern is that video pays off when added to instruction rather than used in place of it. REVEAL occupies a design space most [[ai-education|AI education]] tools do not: a review of 72 articles found about 70% concentrated on tutoring, [[adaptive-learning|adaptive systems]] and [[personalized-learning|personalized learning]], all aimed at students.

## What REVEAL actually does

A teacher starts from a literacy or mathematics standard, searches by keyword or standard, and filters by grade level, subject, duration, video type, instructional depth and accessibility features. Instead of previewing candidates in full, the teacher compares short summaries describing content, standards alignment and indicators of instructional quality — deliberately prose, not a score, after advisors said they distrusted numerical ratings. Discussion questions arrive as four [[automated-question-generation|generated question types]], each tied to a moment in the video. The teacher may select, revise, reorder or omit any of them, and students never touch the tool. Underneath, REVEAL rests on the team's earlier [[machine-learning|machine-learning]] models, which detect early literacy and mathematics content in videos with 92%–95% accuracy; the new layer organizes that analysis into something a teacher can scan in a planning period. The theory of change runs on two pathways: a better-supplied, better-screened video pool, and more higher-order questioning during shared viewing, with a third pathway in reduced planning burden. The selection pathway rides on [[recommender-systems-and-learning-paths|recommendation]] and ranking work the paper leaves unvalidated, and the questioning pathway depends on [[human-in-the-loop-ai|human-in-the-loop]] judgment rather than an automated choice.

## What the co-design cycles showed

The three activities were sequenced to move from describing practice to testing an interface. Six virtual focus groups drew 29 educators — 21 kindergarten through second-grade teachers and eight instructional coaches — from 18 states. A six-member advisory board of four teachers, one coach and one [[administrator]] met three times, storyboarding a school day and then comparing prototype features. Two rounds of individual task-based testing ran 12 sessions with 11 participants, nine teachers and two administrators, one teacher appearing in both rounds. The pivot happened early: once educators described projecting a short clip as more practical than distributing devices, the team reframed personalization as tailoring to a teacher's preferences and classroom context rather than to individual students. Later rounds sharpened the interface, adding bulleted summaries and a keyword standards filter, splitting questions into the four types and queuing teacher ratings. The authors are careful that these counts describe participation occasions, not independent samples, since every teacher on the advisory board had already sat in a focus group.

## What a designer should copy, and what to avoid

Three transferable principles fall out of the account, each bounded by a constraint the project ran into. The first is to begin with the instructional routine rather than the technical capability: the initial concept treated personalization as delivering different videos to different children, a model that collapsed on contact with a classroom where one screen serves everyone. The second is to use AI to prepare opportunities for human interaction rather than to occupy the interaction itself — here, analysis happens before the lesson and the teacher orchestrates during it. The third is to keep generated supports subordinate to [[teacher-role|teacher judgment]], which is why ratings became prose and questions became optional drafts. What to avoid is equally clear. Do not ship a confidence score where a teacher wants a reason. Do not defer sensory filters; the request for less stimulating video came from a teacher whose student hid under a table. And do not treat enthusiastic prototype feedback as an adoption forecast, because none of these educators used REVEAL with children.

## What this means for practice

- **K–2 teachers.** Ask vendors for a written account of what a video contains and where it aligns before you ask for a quality score; the educators here wanted reasons they could check, not rankings they had to trust.
- **Instructional coaches.** Let search and screening save the planning time, and spend the coaching conversation on questioning. Experienced teachers in this study wrote their own questions confidently, so the leverage sits with newer colleagues and with pause points they would not have found.
- **Product designers.** Prototype the workflow against a real planning period. Paragraph descriptions and full previews both failed the speed test, and the fixes were small and cheap.
- **District administrators.** Treat platform compatibility, YouTube access and privacy policy as adoption conditions rather than features to add later; educators raised all three as preconditions for sustained use.
- **Researchers.** Validate the generated analyses and questions against subject-matter expert review before running an impact study; the authors concede neither has been checked.

## Limitations

- **No classroom evidence.** The work stopped before enactment, so nothing here speaks to teacher practice, [[student-engagement|student engagement]] or literacy and mathematics outcomes.
- **Small, self-selected samples.** 29 focus-group participants, six advisors and 11 testers were recruited through a paid panel and professional networks, screened for weekly video use, and paid per activity, so their views are patterns rather than prevalence estimates.
- **Feedback was not independent.** Every teacher on the advisory board had already participated in a focus group, so agreement across the two activities is continuity rather than confirmation.
- **AI outputs are unvalidated.** The accuracy, consistency and instructional value of the classifications, recommendations and questions remain untested; the authors plan expert review and a feasibility study.
- **Prototype reactions may not predict use.** Participants judged mockups and a prototype, and the authors note that [[technology-acceptance-model|perceived usefulness]] is a weak forecast of sustained adoption.
- **A disclosed platform interest.** The first author received a conference speaking fee from YouTube in 2026, the platform whose content REVEAL indexes, a relationship the paper reports but does not discuss.

## Citation

Christensen, C., Nakamura, J., Syed, G., Scott, M., Cincebeaux, M., Roy, A., & Kaur, R. (2026). [*Designing REVEAL: a generative AI tool to support viewing and discussing educational videos in K–2 literacy and mathematics instruction*](https://doi.org/10.3389/feduc.2026.2020573). Frontiers in Education, 11. https://doi.org/10.3389/feduc.2026.2020573
