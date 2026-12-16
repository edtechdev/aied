---
title: "Interaction Effects Between Learner Characteristics and Dialogue Format in LLM- and TTS-Generated Dialogue-Based Lessons"
source_url: "https://doi.org/10.3390/educsci16122119"
created: "2026-12-11T16:20:00-05:00"
updated: "2026-12-15T20:30:00-05:00"
type: article
published: "2026"
sources: ['raw/papers/watanabe-dialogue-format-learner-characteristics-2026.md']
confidence: medium
contributors: [editor]
evidence_context: educational
discipline: [learning sciences, language learning]
level: [secondary]
methods: [quantitative-research]
research_method: [quasi-experiment, experiment]
audience: [instructors, instructional designers]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-11"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-14"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
foundations: [critical-thinking]
pedagogy: [experiential-learning, motivation, student-engagement]
technology: [generative-ai]
doi: "10.3390/educsci16122119"
---

> **Synthesis:** Watanabe et al. (2026) showed 222 Japanese first-year [[secondary-education|high school]] students three [[generative-ai|AI-generated]] dialogue lessons in one sitting — teacher–student, student–student, teacher–teacher — and tested whether [[learners|learners]] with different dispositions responded differently. Mostly they did not. One learning-style factor interacted with format for [[motivation|motivation]]: students who learn by [[reflection|reflecting]] reported more motivation in the two formats that included a learner role. [[self-report-measures|Self-reported]] understanding and overall rating showed no interaction, although the teacher–teacher lesson was rated slightly lower. Because each format was also a different topic, length, and position in the sequence, the authors call these differences among lesson conditions rather than effects of format. Students watched all three formats, so each learner could compare the conditions directly. The authors call this a hypothesis, not a matching rule. Students noticed unclear speaker roles in every format. The study measures reactions minutes after viewing, not learning, so it cannot say which format teaches more.

## Key Findings

1. **Only motivation showed a learner-by-format interaction.** Reflection-oriented learners were more motivated by lessons with a student role; [[critical-thinking|critical thinking]] disposition did not interact with format.
2. **The effect was about motivation, not understanding.** Self-reported learning and overall rating showed no interaction, and teacher–teacher was rated only slightly lower than the rest.
3. **A student role may give learners room to think.** Hearing a student restate an explanation may let viewers reflect, while a teacher–teacher exchange hands over finished structure.
4. **Students noticed unclear speaker roles in every format.** Comments asked for the roles to be stated, and teacher–teacher drew complaints about stiff speech and hard vocabulary.
5. **Format was bundled with content, time, and order.** Each lesson had its own topic, length, and position, so the design cannot isolate speaker roles.
6. **The outcomes are self-reports from one viewing.** No test, delayed measure, or [[transfer-of-learning|transfer task]] was used, so the study cannot show what students learned.
7. **The practical move is cheap.** State the speakers' roles at the start and on screen; the study shows students spent effort inferring them in every condition.

## What the study did

The study ran inside General Inquiry Time at one Japanese public high school. All 222 first-year students in six classes of about 40 watched three lessons projected in their own classrooms and answered a Google Forms questionnaire on a school iPad after each. Students were never told the speakers' roles and the roles were not displayed, so viewers had to infer who was talking from manner, address, and the flow of the exchange. Scripts were generated with [[llm|Claude 3.5 Sonnet]], one prompt per format, and [[speech-and-voice-technologies|speech was synthesized]] with the Gemini TTS API using the same two voices throughout. In teacher–student, a teacher explained while a student new to the topic asked questions and restated; in student–student, two learners took turns as explainer and listener, expressing uncertainty and correcting each other; in teacher–teacher, an expert went deeper while a facilitator organized points. Turn counts and lengths differed too; the lessons ran about 25, 19, and 24 minutes. The analysis used linear mixed models with participant intercepts. Class membership was not recorded, so classroom variation was absorbed into participant intercepts, and most had seen a similar dialogue-format lesson months earlier.

## What they found

Learner characteristics were measured with a 16-item [[experiential-learning|experiential learning]] style scale, reduced to a concrete-experience factor and a reflection factor, and a ten-item critical thinking disposition scale. Outcomes were a four-item motivation scale, a two-item self-report of understanding, and one overall rating. For motivation, both learning-style factors interacted with condition: the reflection factor's association was positive in the two formats with a learner role and not distinguishable from zero in teacher–teacher, and the concrete-experience association differed between teacher–student and teacher–teacher without being positive or negative in any condition. Critical thinking disposition had no interaction but was associated with higher motivation and higher reported understanding in every format. Self-reported understanding and overall rating showed no interaction; teacher–teacher was rated about an eighth of a point lower, and it also came last, making fatigue as plausible as the absence of a student role. The authors call interaction effects small to medium.

## What the design can and cannot show

The paper is deliberately modest. It does not conclude that formats should be matched to learner types; it concludes that whether such interactions exist needed checking, and the answer is a qualified yes for motivation. The design cannot support more: each format had its own topic, viewing time, and fixed position, with no counterbalancing, and "format" also bundles turn count and utterance length. Students said the speaker roles were unclear, and the teacher–teacher lesson drew complaints about stiff speech and hard vocabulary, though reported difficulty and clarity did not differ across conditions. All outcomes are self-report collected minutes after viewing, with no objective test, delayed posttest, or transfer measure; the two-item understanding index was less reliable in one condition. A further limitation is that most students had seen a dialogue-format synthetic-speech lesson four to six months earlier, so prior exposure may shape reactions. One viewing cannot settle whether a lesson taught anything; the authors cite cases where satisfaction and test performance diverged. Comment counts came from a self-selected subset, so they illustrate rather than represent. For [[personalized-learning]], the result is a candidate dimension to test, not a rule to apply.

## What this means for practice

- **Instructors.** Do not match dialogue formats to learning-style labels on this evidence; the one interaction concerns motivation, not learning.
- **Instructional designers.** State the speakers' roles in the first seconds and on screen; students in every condition said they were unclear.
- **Educators commissioning lesson video.** Pair the survey with a short explain-back task or a few test items a week later; a rating records how students felt.
- **Program leaders.** If format will vary by learner, test fixed, system-assigned, recommended, and self-selected versions; otherwise "personalized" may only mean "assigned."
- **Teacher educators.** Use the study to teach the difference between a motivation finding and a learning finding; a single-viewing self-report is not evidence of [[learning-gains|achievement]].

## Limitations

- One day, one school, one grade; class membership was not recorded, so classroom differences may be understated.
- All outcomes were brief self-reports minutes after viewing; no test, delayed measure, or transfer task.
- Format was confounded with content, viewing time, and order; "format" also bundled turn count and utterance length.
- Most students had seen a similar synthetic-speech dialogue lesson months earlier; prior exposure may shape reactions.
- Free comments came from a self-selected fifth of students, and coding agreement compared a human with a language model, not two humans.

## Citation

Watanabe, F., Kumoi, G., Suko, T., Ishida, T., Kuma, Y., Kobayashi, M., & Hirasawa, S. (2026). [*Interaction Effects Between Learner Characteristics and Dialogue Format in LLM- and TTS-Generated Dialogue-Based Lessons*](https://doi.org/10.3390/educsci16122119). *Education Sciences*, 16, 2119.
