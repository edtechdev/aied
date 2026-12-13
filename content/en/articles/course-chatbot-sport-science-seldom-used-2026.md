---
title: "Available but Seldom Used: A Quasi-Experiment of a Course-Specific AI Chatbot in Sport Science Education"
created: "2026-12-13T10:55:00-05:00"
updated: "2026-12-13T10:55:00-05:00"
type: article
sources: ['raw/papers/course-chatbot-sport-science-seldom-used-2026.md']
confidence: medium
evidence_context: educational
research_method: [quasi-experiment]
discipline: [professions education]
audience: [instructors, curriculum designers, administrators, researchers]
technology: [generative-ai, conversational-ai, rag, technology-acceptance-model]
pedagogy: [motivation, self-efficacy, self-determination-theory, student-ai-interaction]
assessment: [self-report-measures]
methods: [quantitative-research]
foundations: [theories-and-frameworks, learner-identity]
connected_concepts: [technology-acceptance-model, self-efficacy, motivation, self-determination-theory, learner-identity, generative-ai]
connected_articles: [domain-specific-chatbot-stem-enthusiasm-2025, chatbot-outreach-course-performance-2026, ai-tutor-statistical-programming-adoption-2026, davor-digital-learning-anxiety-utaut-genai-ghana-2026]
contributors: [editor]
source_depth: full text
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-13"
    agent: hermes-agent
---
> **Synthesis:** Giving sport science students a course-specific [[generative-ai|generative AI]] chatbot got every volunteer to try it and left most of them without a reason to return, and the attitudinal gains that accompanied the trial dissolved once the study corrected for the number of outcomes it tested.

## Key Findings
1. **Availability produced first use, not repeat use.** All 41 chatbot-group students logged at least one session, but 19 (46%) logged exactly one, 26 (63%) logged two or fewer, and the median was two sessions (IQR 1–5); no one logged more than 13.
2. **Only attainment value separated users from non-users.** Adjusted for pre-test scores, the chatbot group scored 0.45 points higher on the five-point scale, an interval that stayed clear of zero before correction.
3. **That difference did not survive correction.** Across the 15 scales with the Holm method it fell well short of significance.
4. **Within-group gains mostly restated where students started.** Five scales rose in the chatbot group, but it began lower on confidence, 3.40 against 3.83, and the adjusted confidence difference was not reliable.
5. **Intention to use AI did not move.** Behavioral intention was unchanged within the chatbot group and indistinguishable between groups after adjustment.
6. **More sessions brought no more change.** Session count was unrelated to change on any scale.

## The adoption puzzle and the log data

The study ran at a private Singapore institution offering certificate, diploma, and degree programs in sport and exercise science, across two terms in June and September 2024. About 200 students were enrolled; 89 completed both surveys, four were excluded, leaving 85 analyzed — 41 in the chatbot group and 44 in the control. Both groups came from the same classes: students chose their own condition, to avoid coercion from a researcher who taught at the institution.

The tool was a course-specific chatbot (Noodle Factory) configured for four modules — exercise nutrition, biomechanics, anatomy, and health and wellness — answering questions from instructor-supplied material and giving feedback on reports and presentations. Students saw one demonstration and then used it as they chose. Control students had no access, confirmed by the dashboard, though neither group was barred from ChatGPT. The design is quantitative research of the pre–post kind, with a non-equivalent control group and counted sessions.

The log record is the paper's sharpest contribution. Every chatbot-group student logged at least one session; 19 of 41 (46%) logged exactly one and never returned, 26 (63%) logged two or fewer, and 22 (54%) came back at least once. Meanwhile 34% of the chatbot group already used AI tools in their studies several times a week or daily, so the new tool entered a field where a general-purpose alternative was habit.

## The fifteen outcomes and what survived correction

Beliefs were measured with the Values, Expectancy and Motivation Perception of AI in Education questionnaire: 45 items in 15 three-item scales rated 1 to 5, built from three theories and frameworks. Five scales came from the unified theory of acceptance and use of technology, adapted into a [[technology-acceptance-model|technology acceptance]] instrument; six from expectancy-value theory; three from [[self-determination-theory|self-determination theory]]; one from ethics. Six scales were negatively worded and reverse-scored, and internal consistency ran from 0.62 to 0.92 at pre-test and 0.75 to 0.96 at post-test.

Within the chatbot group the term looks like a success. Confidence rose (Z = 3.53, p < 0.001, r = 0.55), as did success expectancy (Z = 3.44, p = 0.001, r = 0.54), attainment value (Z = 4.12, p < 0.001, r = 0.64), social influence (Z = 2.72, p = 0.007, r = 0.42), and relatedness (Z = 3.39, p = 0.001, r = 0.53). Behavioral intention did not change (p = 0.350), nor did performance expectancy, effort expectancy, intrinsic value, or competence. The control group changed on nothing; relatedness (p = 0.054) and facilitating conditions (p = 0.073) came closest.

Because the group started lower on confidence, post-test scores were compared by analysis of covariance, not as raw change. After adjustment, attainment value was the only scale that separated the groups: B = 0.45, 95% CI [0.11, 0.79], p = 0.010, partial η² = 0.078. That held in a rank-based analysis (p = 0.001) and after removing the 12 students who gave the same answer to all 45 items (B = 0.44, p = 0.024, n = 73), but not after Holm correction (p = 0.149). Confidence (B = 0.21, p = 0.191), success expectancy (B = 0.23, p = 0.148), relatedness (B = 0.21, p = 0.169), and behavioral intention (B = 0.15, p = 0.418) were indistinguishable from the comparison group.

## Why voluntary use decayed

The study never asked students why they stopped; the authors offer three candidate explanations and label them as such. The first is that availability was not enough: students got one demonstration, no requirement, no reward, and no slot in the schedule, so the barrier was never starting, only returning. The second is that a familiar alternative was one click away. Habit predicts [[generative-ai|generative AI]] use strongly elsewhere, and a narrow, course-aligned tool has to displace a broad one that students already know. Students who returned did not differ from one-time users in prior AI use or any pre-test score (all p ≥ 0.11). The third is measurement: effort expectancy and facilitating conditions asked about generative AI in general, so course-bot friction would not have registered. Interviews with one-session students are the obvious next step, which the paper says rather than filling the gap.

## What it says about course-specific chatbots

The result cautions about a design assumption, not the tool category. A [[rag|retrieval-augmented generation]] (RAG) [[conversational-ai|conversational AI]] grounded in instructor material trades scope for accuracy and alignment, and the trade pays only if students value alignment enough to accept narrower coverage. This study found no evidence that they did when nothing in the course asked them to.

The attainment value result is the most interesting fragment, and it points at identity rather than utility: being good at AI became more important to chatbot students' sense of themselves, which fits an account in which joining a group labeled as AI users shifted [[learner-identity|learner identity]] regardless of how much the tool was used. No dose–response relationship fits that reading, though power to detect one was low.

For [[motivation|motivation]] research, the within-group gains warn against pre–post designs without a comparison group: reporting only the chatbot group's rising [[self-efficacy|self-efficacy]] would have described a success the adjusted analysis does not support. The broader lesson matches the acceptance literature, where intentions predict reported use far better than counted use and [[student-ai-interaction|student–AI interaction]] must be observed rather than inferred from attitudes.

## What this means for practice

- **Instructors.** Put the chatbot inside work students already have to do, such as a weekly concept check or a draft they revise, because a demonstration plus open access produced a median of two sessions.
- **Curriculum designers.** Treat alignment as a claim to test, not a benefit of uploading materials; students weighed it against a general assistant they trusted and mostly went back to it.
- **Administrators.** Judge a pilot by logged sessions and return rates, not satisfaction alone, since a within-group survey here would have shown broad gains the comparison group did not share.
- **Educational technology developers.** Compete on the speed and ease of the first useful answer, not only on accuracy, because the incumbent general tool wins on familiarity and breadth.
- **Researchers.** Ask one-session students why they stopped, and measure beliefs about the specific tool, not generative AI in general.

## Limitations

- **Self-selection into conditions.** Students chose their group, so the groups may differ in ways the pre-test does not capture; analysis of covariance can itself be biased with baseline differences.
- **One institution, one discipline, one moment.** 85 students at one private Singapore institution in 2024, mostly Generation Z (87%) and male (72%), a snapshot of a fast-moving setting.
- **Self-report measures throughout.** All constructs came from one 45-item instrument, six scales were reverse-worded, and a companion analysis found positively and negatively worded scales nearly uncorrelated.
- **Access was tested, not sustained use.** Most students used the chatbot once or twice, so the study cannot say what regular use would do, and it recorded how much but not why.
- **No learning outcome.** Outcomes were beliefs about AI, not knowledge or performance in the modules, so the study speaks to adoption, not learning.
- **Small sample, many outcomes.** With 85 students and 15 scales it could detect only moderate effects, and no between-group result survived correction.

## Citation
Ng, J. W., Wagstaff, J., & Naval, M. A. (2026). [Available but seldom used: A quasi-experiment of a course-specific AI chatbot in sport science education](https://doi.org/10.83834/IJTHS.0204061). *International Journal of Technology, Health and Sustainability, 2*(4), 1647–1657. https://doi.org/10.83834/IJTHS.0204061
