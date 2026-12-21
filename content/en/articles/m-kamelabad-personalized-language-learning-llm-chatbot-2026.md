---
title: "Personalized language learning with an LLM chatbot: effects of immediate vs. delayed corrective feedback"
created: "2026-12-21T17:03:34-05:00"
updated: "2026-12-21T17:03:34-05:00"
published: "2026-02-24"
type: article
authors: ["Alireza M. Kamelabad", "Beatrice Turano", "Mattias Lundin", "Gabriel Skantze"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1703664"
source_url: "https://doi.org/10.3389/feduc.2026.1703664"
evidence_context: educational
page_kind: [evaluation]
research_method: [experiment]
methods: [quantitative-research]
discipline: [language learning]
level: [higher ed]
audience: [instructors, researchers]
pedagogy: [student-ai-interaction]
technology: [llm, conversational-ai]
assessment: [feedback, learning-gains]
sources: ["raw/papers/m-kamelabad-personalized-language-learning-llm-chatbot-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [conversational-ai, educational-nlp, feedback, learning-gains, llm, personalized-learning, quantitative-research, student-ai-interaction, trust]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Kamelabad et al. (2026) report an in-the-wild experiment on whether the timing of corrective [[feedback]] from an [[llm|LLM]] chatbot changes English grammar [[learning-gains|learning gains]] and how learners view the tool. Sixty-six bachelor students at a Czech [[higher-ed|university]] used a [[conversational-ai|chatbot]] for extracurricular sessions over a month, assigned to immediate feedback during the chat or a delayed summary after it. In a [[quantitative-research|quantitative]] between-subjects design, the authors compared a final error-correction test, logged error counts, and pre-post ratings of effectiveness, [[student-ai-interaction|student-AI interaction]], and personality. Immediate feedback did not yield significantly better grammar outcomes, though its group scored higher on the error-correction test and its effectiveness ratings rose significantly while the delayed group's did not. The study is small, had substantial attrition, lacked a control group, and measured learning with participants' own earlier mistakes instead of a pre-test, so the timing conclusion remains tentative. Its clearest contribution is showing that learners prefer real-time correction and treat the chatbot as a social actor.

## Key Findings
1. Immediate and delayed corrective feedback produced no statistically significant difference in grammar learning outcomes on the post-experiment error-correction test.
2. Learners who received immediate feedback rated chatbot effectiveness for [[language-learning|language learning]] more favorably after the intervention than learners who received delayed feedback.
3. Perceived effectiveness of chatbots for language learning increased from pre-test to post-test across the pooled sample.
4. Most participants reported that they had learned some English through their conversations with the chatbot.
5. Participants described a moderately positive experience, rated the chatbot as polite, and mostly did not treat it as a mobile application.
6. Participants anthropomorphized the chatbot, attributing a gender, an age, and a social role to it, and nearly four in five reported feeling they were talking with a human.
7. No significant relationship emerged between logged grammar error counts and feedback condition, session number, or error type.

## What timing changed, and what it did not

Both conditions used the same [[educational-nlp|grammatical error detector]] and the same three feedback formats: explicit recast, negative evidence, and a combined form. Only the delivery moment varied: an immediate correction appeared during the chat and the conversation continued, while delayed corrections collected in a report shown once at the end. Neither condition required learners to reuse the corrected form.

The final assessment asked participants to correct 25 sentences, roughly 15 of which contained mistakes they had made earlier. Across the sample they corrected a mean of 2.62 of those 15 (n = 53, s = 2.6). The immediate group averaged 3.14 (s = 2.66) and the delayed group 2.18 (s = 2.51), a difference that did not reach significance (t(47.99) = 1.35, p = 0.092, Cohen's d = 0.37). A generalized linear mixed model on session-level error counts likewise found no significant relationship with condition, session, or error type.

Both conditions sit inside the noticing account: immediate correction should make an error salient, and the preference data fit that. Learning gains depend on using the corrected form, though. Immediate feedback was followed by a topic shift rather than structured output practice, so salience may not have converted into durable learning; delayed feedback may instead support reactivation of context.

## Learners preferred feedback they could notice immediately

Combining a seven-point effectiveness rating with a ranking among seven assistive tools, the authors found 22 of 31 non-zero pre-post changes were increases (p = 0.0294), an estimated probability of positive change of 70.97% (95% CI 51.96% to 85.78%). After the intervention the immediate group scored 3.65 and the delayed group 3.08 (t(47.96) = 2.01, p = 0.0495, Cohen's d = 0.56). Within-group gains were significant only for the immediate group, 1.48 points (t(22) = 2.63, p = 0.015, Cohen's d = 0.68) against 0.43 (t(29) = 1.15, p = 0.259, Cohen's d = 0.23). Self-report agreed: 72.22%, or 39 of 54 participants, said they had learned English from the chatbot (χ²(1) = 9.79, p = 0.0017), experience averaged 3.69 on a five-point scale, and politeness 4.52. [[trust|Trust]] research shows learners often discount AI feedback even when its quality matches human feedback, which makes the timing advantage notable: real-time highlighting may make the chatbot's contribution legible where a later summary does not.

## A tutor learners turned into a person

Responses showed heavy anthropomorphism. 56% described the chatbot as male and 31% assigned no gender; mean attributed age was 30.94 (s = 12.59), with 30 the modal choice. Asked what it was, 40% chose "A random person", 27.3% "Friend", and 10.9% "Teacher", while only 21.8% chose "A mobile application". Nearly 80% reported the feeling of conversing with a human. The system was introduced as "Alex" with no stated gender or age, a name the authors later noted carries a male association in Czech. Persona belongs inside [[personalized-learning]].

## What this means for practice
- **Instructors.** Treat real-time correction first as an engagement feature. It improved judgments of the tool without raising measured accuracy, so pair it with tasks that require reusing corrected forms.
- **Instructional designers.** Add a production step after each correction rather than letting the chat move to a new topic.
- **Educational technology developers.** Make the delayed report reopenable and persistent; here it appeared once and could not be revisited.
- **Researchers.** Report engagement and learning outcomes separately and pre-register a powered grammar test, since timing effects may appear in one and not the other.

## Limitations
- The analyzed sample was 54 of 66 enrollees (24 immediate, 30 delayed), which the authors call underpowered for subtle grammar effects.
- There was no control group and no pre-test; learning was inferred from correcting errors participants had made earlier, a measure that cannot separate new knowledge from test familiarity.
- The month-long intervention used varying weekly topics, uncontrolled time on task, self-reported proficiency, and an older model, which limits transfer to current systems and learners.
- The sign test discards zero-change responses, and consent together with a mandated course activity complicates generalization.

## Citation

M. Kamelabad, A., Turano, B., Lundin, M., & Skantze, G. (2026). [Personalized language learning with an LLM chatbot: effects of immediate vs. delayed corrective feedback](https://doi.org/10.3389/feduc.2026.1703664). Frontiers in Education, 11, 1703664.
