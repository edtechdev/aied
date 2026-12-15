---
title: "AI-powered conversational interfaces in higher education: an experimental comparison of chatbots and traditional websites for information seeking"
created: "2026-11-19T10:16:00-05:00"
updated: "2026-12-15T17:06:00-05:00"
type: article
evidence_context: educational
source_url: "https://doi.org/10.3390/educsci16111966"
doi: "10.3390/educsci16111966"
source_depth: full text
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-11-19"
    agent: hermes-agent
verified: [citation, numbers, links]
technology: [conversational-ai, technology-acceptance-model, llm]
pedagogy: [student-support-and-success]
foundations: [information-and-media-literacy]
audience: [administrators, institutions, educational technology developers]
research_method: [experiment]
level: [higher ed]
sources: ['raw/papers/ai-conversational-interfaces-information-seeking-2026.md']
confidence: medium
page_kind: [evaluation]
---

> **Synthesis:** Goebert, Johnson, and Chung (2026) randomly assigned 299 adults aged 18–25 to find five pieces of [[higher-ed|university]] program information through either a traditional website or a [[conversational-ai|conversational interface]] grounded only in the program's PDFs. The chatbot won on speed, accuracy and every rating of ease and usefulness — but it lost the one question that needed a person: who to contact about a course override. The boundary the study draws is the useful part: a grounded assistant answers what the documents contain, and stops where the answer is a name.

## Key Findings

- **A grounded chatbot beat the website on the tasks it was built for**: faster completion, more correct answers, and higher ratings for ease, usefulness and enjoyment.
- **The advantage stopped at the question that needed a person.** Asked who to contact about a course override, the website won — the answer no program document contains.
- **Liking did not become intention.** Every perceptual measure favored the chatbot, but the difference in behavioral intention was not significant.
- **The users least comfortable with technology gained least**, because technology readiness moderated the advantage.
- **Participants were 18–25-year-old panel workers, not students**, and university enrollment was neither required nor assessed.

## What the study did

The experiment had two between-subjects conditions and a post-test-only design. Participants were recruited through Prolific and compensated; 299 took part, split between the website and the chatbot. Mean age was 22.87 (range 18 to 25), and slightly more than half were women.

An important caveat sits in the sample description rather than in the limitations alone: **current university enrollment was neither required nor assessed**. These are 18–25-year-old Prolific workers, not a student sample, and the authors say so explicitly.

The chatbot was built on Landbot with OpenAI's GPT-4o, constrained to answer only from uploaded study-specific PDFs. Each participant completed the same five information-seeking tasks in their assigned interface, with no time limit; elapsed time included pauses and answer entry. Outcomes were tested with one-way MANOVA, Welch t-tests with Holm adjustment, mixed-effects logistic regression for answer accuracy (task as fixed effect, participant random intercept), and moderated regression for technology readiness. Coders scoring accuracy were blind to condition.

## Speed and accuracy

The performance results are consistent and large:

- **Task completion time**: the chatbot was much faster, 312 s against 505 s, a large difference (d = −0.73) that survived log transformation.
- **Answer accuracy**: 95.6% correct against 78.5%, a gap the authors report at OR = 7.84 across the pooled responses.

Accuracy here refers to the participants' submitted answers, not to the chatbot's generated responses — a distinction the authors make and one that matters for interpretation.

## The task-dependence result is the interesting part

The interface-by-task interaction was significant, and the per-task pattern is where the design lesson lives:

- The chatbot's advantage was largest on internship hours (98.1% against 38.9%) and narrower but still clear on program completion hours, majors club contact and maximum attempts allowed.
- **Course override contact: 96.5% website against 85.2% chatbot** — the one task the website won.

The authors' reading is that traditional websites may retain an advantage where the answer is tied to a specific person or office — the kind of information a navigation-structured page encodes well and a generated answer can elide.

## Acceptance, with one exception

Every perceptual outcome favored the chatbot except one:

- **Perceived ease of use**: 5.76 vs. 4.91, significant.
- **Perceived usefulness**: 5.31 vs. 4.77, significant.
- **Attitude toward use**: 4.79 vs. 3.62, the largest mean gap and significant.
- **Behavioral intention**: 5.00 vs. 4.69 — **not significant**.
- **Utilitarian value**: 5.44 vs. 4.98, significant.
- **Hedonic value**: 4.29 vs. 3.29, significant.
- **Word of mouth**: 4.74 vs. 4.14, significant.

The multivariate test across the seven outcomes was significant, though normality and equal-covariance assumptions were violated, so the authors interpret it cautiously.

The behavioral-intention null is the one that should travel with the rest: participants judged the chatbot better after one experience but did not express more intention to use it again. Favorable evaluation after a single task, the authors argue, is not the same as a habit.

Technology readiness moderated the result in a way that should shape expectations: **optimism amplified the chatbot's advantage on all four acceptance outcomes**, and **innovativeness on three of four** (its ease-of-use interaction was not significant), all Holm-adjusted. The chatbot's advantage grew with how optimistic the user already was.

## What this means for practice

- **Administrators.** Layer an assistant onto the existing site rather than replacing it: the website kept its advantage on person- and office-linked information, so it stays the canonical source.
- **Web and communications staff.** Put a source link in every answer, especially for requirements, policies and deadlines, where being wrong has consequences.
- **Administrators.** Pilot on navigation-heavy, high-volume questions — internship and credit requirements, completion rules — where the accuracy gain was largest.
- **Web and communications staff.** Keep contact information reachable by ordinary navigation; the chatbot lost the question about who to contact for a course override.
- **Evaluators.** Judge with objective measures, completion time and answer accuracy, alongside satisfaction surveys; a satisfaction score alone would have hidden the failure.

## Limitations

- **One program, five questions.** The evidence comes from a single university sport management program, and websites vary considerably in complexity, organization and quality.
- **Not a student sample.** Participants were 18–25-year-old Prolific workers, and enrollment was not required or assessed; results may differ for enrolled or prospective students seeking personally consequential information.
- **System-level comparison.** The chatbot-versus-website contrast bundles the conversational interaction with the underlying model and the information organization, so the difference cannot be attributed to conversational form alone.
- **Between-subjects, single time point.** The study cannot show which interface users would choose when both are available, nor whether performance differences explain acceptance; novelty and prior AI experience were uncontrolled.
- **Measurement caveats**: no invariance testing across conditions, and the innovativeness factor's average variance extracted was slightly below threshold.

## Citation

Goebert, C., Johnson, J. D., & Chung, K.-s. (2026). [AI-powered conversational interfaces in higher education: An experimental comparison of chatbots and traditional websites for information seeking](https://doi.org/10.3390/educsci16111966). *Education Sciences*, 16, 1966.
