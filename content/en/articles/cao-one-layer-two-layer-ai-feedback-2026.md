---
title: "Comparing One-Layer and Two-Layer AI Feedback with Human Feedback: The Moderating Role of Feedback Literacy"
created: "2026-12-13T07:55:24-05:00"
updated: "2026-12-16T03:20:22-05:00"
type: article
published: "2026"
sources: ['raw/papers/cao-one-layer-two-layer-ai-feedback-2026.md']
confidence: high
page_kind: [evaluation]
research_method: [experiment]
discipline: [learning sciences]
level: [higher ed]
audience: [instructors, instructional designers, educational technology developers, researchers]
technology: [llm]
assessment: [feedback, feedback-literacy, ai-feedback-quality]
pedagogy: [scaffolding, self-regulated-learning, prior-knowledge]
methods: [rct]
contributors: [editor]
evidence_context: educational
source_depth: full text
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-13"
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
    date: "2026-12-16"
    agent: hermes-agent
---

> **Synthesis:** Cao et al. (2026) ran a [[rct|randomized experiment]] with 302 US [[higher-ed|college students]] to see whether [[ai-feedback-quality|AI feedback]] could stand in for the fixed written [[feedback]] a large course already provides, and which learners it suits. Students learned a short lesson on the Multimedia Principle and received one of three responses after each try: comments written in advance by educators, AI feedback that gave the answer, an explanation and a next step immediately, or AI feedback that opened with encouragement and hints before revealing the answer on a later attempt. Both AI forms matched the human feedback on the post-test, and the immediate form beat the hint-first form. The difference came from [[feedback-literacy|feedback literacy]]: students who struggle to interpret feedback gained more from either AI form than from the human baseline, while at average literacy the three were equivalent. The comparator is pre-written commentary, not a tutor reading individual work, and the study cannot say why the pattern appeared.

## Key Findings

1. **AI feedback matched the fixed human feedback a large course can afford.** Students who received either AI form scored about the same as those who received pre-written educator comments.
2. **Giving the answer straight away worked better than withholding it.** Hints and encouragement first, with the correction held back for a later try, scored lower than the immediate answer-and-explanation form.
3. **Prior knowledge did not change which form worked.** Stronger and weaker pre-test scores responded alike, so the study found no sign that support helped novices while hindering the more knowledgeable.
4. **Feedback literacy changed the comparison.** Students who reported more difficulty interpreting comments gained more from either AI form than from the fixed human feedback; at average literacy the conditions were equivalent.
5. **Students described AI feedback as more supportive of [[self-regulated-learning|self-regulation]].** Their answers more often credited it with [[motivation|motivation]] and positive affect, and with [[reflection|reflection]] and improvement, than was true for human feedback.
6. **The perception finding is a lead, not a result.** The study was not built to test whether that described support differed for weaker readers of feedback, and the authors call that test underpowered.

## What the students did

The study used a single online session on the Multimedia Principle, the idea that words plus pictures teach better than words alone. Participants were US adults recruited through Prolific; 302 were randomly assigned and 280 finished the final survey. They took a pre-test, worked through the same explanation and open-response questions for roughly half an hour, then took the same test again.

Only the feedback varied. The human arm received explanatory text written in advance by educators: a general explanation for open answers and a link to the whole slide deck. That is what a large course can realistically provide, not a tutor reading a student's work. The AI arms used a [[llm|large language model]] and also pulled the most relevant narrated slide. The one-layer arm gave the answer, an explanation and suggestions after every attempt. The two-layer arm gave encouragement, strengths, hints and reflection prompts first, and released the answer only if the student kept struggling.

## What the comparison showed

Controlling for pre-test score, neither AI arm differed from human feedback by a detectable amount. The one-layer arm did beat the two-layer arm, by a little under one point on a twenty-point test — the only comparison that reached significance. [[prior-knowledge|Prior knowledge]] predicted scores but did not change how the conditions compared, which the authors attribute to a sample drawn from many majors: the pre-test measured general learning ability as much as topic familiarity.

Feedback literacy did change the comparison. A negative interaction in both AI arms means the AI advantage over human feedback was larger for students with lower literacy and shrank as literacy rose; at average literacy the three conditions were equivalent. In practical terms, AI feedback looked like a compensatory support for students who do not readily extract help from written comments, not a uniform upgrade. High-literacy students, the authors suggest, are better served by concise expert text.

## How far the result reaches

The mechanism is inferred, not observed. The authors suggest that explicit answer-plus-next-step feedback suits a learner who needs help turning comments into action, while the two-layer design keeps [[desirable-difficulties|productive struggle]] alive with prompts and encouragement. Nothing in the study records whether students read the hints, changed their answers or returned to the material, so the moderation is a pattern in scores between people.

Two features limit the comparison. Feedback literacy was measured with a short scale of modest reliability, so the interaction estimates are indicative. And the perception data — students saying AI feedback helped them feel motivated and reflect — come from one open question coded by a model, with a test the authors call underpowered. The learning scores carry more weight than the survey.

## What this means for practice

- **Instructors.** When a student gets a question wrong, give the correction and a concrete next step at the first attempt rather than reserving the answer for a later try; in this study the immediate form taught more.
- **Instructional designers.** Route feedback structure by [[feedback-literacy|feedback literacy]], not one design for a whole cohort; elaborated answers with self-regulation prompts are the better match for students who struggle to use comments.
- **Course designers.** Judge AI feedback against the feedback your course actually provides. Here the comparator was pre-written text, not a tutor marking individual work.
- **Administrators.** Treat this as evidence that AI can cover routine feedback at scale, not that it replaces the judgment a marker brings to a student's draft.
- **Researchers.** Report how adaptive the human comparator was, and log what learners do with feedback; without process data a moderation by literacy can be described but not explained.

## Limitations

- One online session on one topic, with one immediate post-test. Whether the pattern survives a term or a second subject is untested.
- The human arm was fixed text written in advance, so the study shows parity with a static baseline, not with adaptive human tutoring.
- Feedback literacy was measured with a short scale of modest reliability, which may distort the interaction estimates.
- Participants were US adults recruited through a survey panel, not a course cohort, and many were older than typical [[undergraduate-education|undergraduates]].
- Open-ended post-test answers were scored by a model, so part of the outcome depends on [[automated-assessment|automated scoring]].
- The perception analysis was underpowered for its main interaction by the authors' own account.

## Citation

Cao, J., Zhao, C. Q., McLaughlin, E. A., Lin, J., & Koedinger, K. R. (2026). [Comparing One-Layer and Two-Layer AI Feedback with Human Feedback: The Moderating Role of Feedback Literacy](https://github.com/Jiecao007/ICCE26_feedback). In Y. Song et al. (Eds.), *Proceedings of the 34th International Conference on Computers in Education (ICCE 2026)*. Asia-Pacific Society for Computers in Education.

The proceedings print no DOI for this paper; the link above points to the study's public appendix repository, which the paper cites as its digital appendix.
