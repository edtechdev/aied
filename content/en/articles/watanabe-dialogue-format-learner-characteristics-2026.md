---
title: "Interaction Effects Between Learner Characteristics and Dialogue Format in LLM- and TTS-Generated Dialogue-Based Lessons"
source_url: "https://doi.org/10.3390/educsci16122119"
created: "2026-12-11T16:20:00-05:00"
updated: "2026-12-14T18:05:00-05:00"
type: article
published: "2026"
sources: ['raw/papers/watanabe-dialogue-format-learner-characteristics-2026.md']
confidence: medium
contributors: [editor]
evidence_context: educational
discipline: [learning sciences]
level: [secondary]
methods: [quantitative-research]
research_method: [quasi-experiment]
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

---
> **Synthesis:** Watanabe and colleagues showed 222 first-year [[secondary-education|high school]] students three [[generative-ai|AI-generated]] dialogue lessons in one sitting — teacher with student, student with student, teacher with teacher — and asked whether learners with different dispositions responded differently to each. Mostly they did not. Experiential learning style interacted with lesson condition for motivation: learners who learn by reflecting on experience were more motivated by the two formats containing a learner role. Self-reported understanding and overall rating produced no interactions, though teacher–teacher was rated slightly lower. Because each format was also a different topic, length and fixed position in the sequence, the authors call these differences among lesson conditions, not effects of format.

## Key Findings

1. **Interactions appeared for motivation and nowhere else.** Of three learner characteristics tested against three outcomes, only the motivation models interacted: experiential learning style with condition, while critical thinking disposition did not, and neither perceived understanding nor overall rating showed any interaction.
2. **Learners who learn by reflecting gained more from the formats with a learner role.** Higher reflection scores went with higher motivation in teacher–student and student–student, but not in teacher–teacher, where the association was indistinguishable from none. The authors read this as a student role restating an explanation leaving room to reflect alongside, while a facilitator hands over structure already made.
3. **The other learning-style factor produced a difference with no direction.** The concrete-experience association with motivation differed between teacher–student and teacher–teacher, but none of the three associations could be separated from zero. The paper says so: the association differed across conditions, not that it was positive or negative in any of them.
4. **Critical thinking disposition tracked perceived understanding in every format.** Higher scorers reported understanding the lessons better, the largest association in the study. The same disposition went with higher motivation, though that survived one correction and only trended under the stricter one — the paper reports it as both significant and a trend.
5. **The teacher–teacher lesson was rated lowest, by a small margin.** On the single overall item it fell about an eighth of a point below the other two on a five-point scale, which were identical. It also came last, making fatigue or order as plausible as the absence of a student role.
6. **Students noticed the seams, in all three formats.** Comments came from 38 students (17.1%) after teacher–student and 42 (18.9%) after each of the others. Unclear speaker roles appeared everywhere; stiff speech and hard vocabulary dominated after teacher–teacher. Yet reported difficulty and clarity did not differ across conditions, despite 75 long turns there against roughly 180 short ones.
7. **Format never moved alone.** Each condition bundled a format, a topic, a viewing time (about 25, 19 and 24 minutes) and a fixed position in the sequence, with no counterbalancing possible. "Format" here also includes turn count and utterance length, so roles and conversational organization cannot be separated either.

## Study Design & Method

The study ran inside "General Inquiry Time" at one Japanese public high school. All 222 first-year students in six classes of about 40 took part, each class watching the three lessons projected in its own classroom and answering a Google Forms questionnaire on a school iPad after each lesson. The survey ran on 12 November 2025. Students were never told the speakers' roles and the roles were not displayed, so viewers inferred who was talking from manner, address and the flow of the exchange.

Scripts were generated with Claude 3.5 Sonnet, one prompt per format, and speech was synthesized through the Gemini TTS API with the same two prebuilt voices throughout, so voices stayed constant while roles varied. In teacher–student, a teacher explained while a student new to the topic asked questions and restated; in student–student, two learners took turns as explainer and listener, expressing uncertainty and correcting each other; in teacher–teacher, an expert went deeper while a facilitator organized points. Turn counts differed too: about 180, 190 and 75, with mean utterances of 40, 30 and 100 characters.

Learner characteristics were measured with a 16-item experiential learning style scale, reduced to a four-item concrete-experience factor and a twelve-item reflection factor, and a ten-item critical thinking disposition scale. Outcomes were a four-item motivation scale, one item per ARCS component, a two-item understanding index, and a single overall rating. Analysis used linear mixed-effects models with participant intercepts as a random effect and teacher–student as the reference, correcting each model's seven tests as one family.

## The modest claim: format as a design variable, not a matching rule

The framing is aptitude–treatment interaction, the old idea that a method's value depends on the learner. What the paper delivers is deliberately smaller. The authors do not conclude that formats should be matched to types of learners; they conclude that whether such interactions exist needed checking first, and the answer is a qualified yes for one outcome. Experiential learning style is offered as a candidate dimension for [[personalized-learning|personalization]], on effects the authors call small to medium and found only in motivation.

Three design directions follow, all to be tested. The first is format adaptation, with the comparison such a claim would need: fixed format, system-assigned format from a short pre-assessment, system-recommended but learner-decided, and freely self-selected. The last three differ only in who decides, turning the question into one about [[agency|learner agency]]. The second adds a pre-viewing orientation and post-viewing reflection to the teacher–teacher format. The third is cheapest: state the speakers' roles beforehand, since inferring them is extraneous load.

## Why one viewing cannot settle whether a lesson taught anything

All three outcomes are self-report, collected minutes after viewing: no objective test, no delayed posttest, no transfer or retention measure. The paper's own review cites a comparison in which learners' ratings of AI-generated and conventionally produced video were almost unrelated to their test performance, and another in which the video rated lower on social presence produced better retention. Attitudes from a single viewing are weak proxies for learning, and the analysis rests on them.

Self-reported understanding may be inflated among more motivated learners, which matters when motivation is the one outcome that interacted. And the two-item understanding index fell to a reliability of 0.68 in the student–student condition, below the 0.70 threshold applied elsewhere, though judged acceptable for two items. The confirmatory factor analysis reused the same 222 respondents, so it shows in-sample fit, not independent validation.

## Connection to the broader knowledge base

This sits in the personalization argument: personalization is the most advertised affordance of AI in education and the least theoretically grounded, with reviews finding adaptive designs usually proceed without saying what they adapt to or why. The paper answers that complaint in miniature by naming a candidate and refusing to overclaim it. It also connects to [[prior-knowledge|prior knowledge]] in dialogue research, where learners who already knew more benefited from tutee errors in a way weaker peers did not. For secondary schooling, the practical contribution is a workflow cheap enough to make several versions of one lesson.

## What this means for practice

- **Teachers commissioning AI lesson video.** Do not match formats to learning-style labels on this evidence. Nothing here shows any format teaches better; the one interaction concerns how motivated students felt, not what they learned.
- **Producers of generated dialogue.** Announce the speakers' roles in the first few seconds and on screen. Students in all three conditions said the roles were unclear, and that work is avoidable.
- **Anyone evaluating a lesson format.** Pair the satisfaction survey with a short explain-back task or a few test items a week later. A rating records how students felt, not what stuck.
- **Teams building adaptive delivery.** If format will vary by learner, run the four-condition comparison the authors propose. Otherwise "personalised" may only mean "assigned".

## Limitations

- The measures are brief and self-reported, so component-level motivation could not be analyzed and no item asked students to demonstrate anything.
- The study ran for one day in one school with one grade and one subject, and class membership was not recorded, so classroom variation was absorbed into participant intercepts; where conditions differed by classroom, uncertainty around those differences may be understated.
- Most participants had also seen a dialogue-format synthetic-speech lesson four to six months earlier, and if that habituation varied with the characteristics under study, the interaction estimates carry it.
- The design cannot separate its variables: format, content, viewing time and order were one-to-one, counterbalancing was impossible, and "format" bundles speaker roles with turn count and utterance length.
- The authors are direct that this blocks causal claims.
- Free-response comments came from a self-selected fifth of students, and the reported coding agreement of 0.95 compares a human coder with a language model, not two humans, so it is not interrater reliability.

## Citation

Watanabe, F., Kumoi, G., Suko, T., Ishida, T., Kuma, Y., Kobayashi, M., & Hirasawa, S. (2026). [*Interaction Effects Between Learner Characteristics and Dialogue Format in LLM- and TTS-Generated Dialogue-Based Lessons*](https://doi.org/10.3390/educsci16122119). *Education Sciences*, 16, 2119.
