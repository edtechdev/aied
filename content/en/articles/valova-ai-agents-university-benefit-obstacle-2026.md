---
title: "AI Agents in University Education: A Benefit or an Obstacle?"
created: "2026-11-29T07:36:00-05:00"
updated: "2026-12-15T15:30:00-05:00"
type: article
authors: ["Valova, I.", "Kaneva, T.", "Kanev, G.", "Todorova, N."]
published: "2026"
venue: "TEM Journal"
source_url: https://doi.org/10.18421/TEM154-90
doi: "10.18421/TEM154-90"
sources: ['raw/papers/valova-ai-agents-university-benefit-obstacle-2026.md']
source_depth: full text
confidence: medium
evidence_context: educational
research_method: [literature review, experiment]
page_kind: [evaluation, synthesis]
level: [higher ed, undergraduate]
audience: [instructors, instructional designers, researchers]
discipline: [cs education]
technology: [generative-ai, llm, prompt-engineering]
pedagogy: [prior-knowledge, problem-solving, self-regulated-learning, student-ai-interaction]
assessment: [summative-assessment]
foundations: [agentic-ai, critical-thinking, ai-literacy, cognitive-offloading, human-ai-collaboration]
ethics: [trust-calibration]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-11-29"
    agent: hermes-agent
connected_concepts: [agentic-ai, student-ai-interaction, prompt-engineering, prior-knowledge, critical-thinking, trust-calibration]
connected_articles: []
---

> **Synthesis:** Valova, Kaneva, Kanev, and Todorova pair a review of [[agentic-ai|AI agents]] in education with a small experiment: 41 third-year computer systems students in Bulgaria solved the same Discrete Markov Chains exam task twice, first unaided and then with an AI agent of their choice. The mean grade rose from 2.70 to 3.50 on the country's 2-to-6 scale, which the authors call only slightly higher and not the improvement they expected. Their explanation is [[student-ai-interaction|how students used the agent]]: many never questioned it, misread the task, and accepted a confident answer to a different problem.

The review half reports what other authors say; the experiment is the only measurement here.

## Key Findings

- **Agent access did not rescue a task students had already failed.** The mean grade moved from 2.70 to 3.50, which the authors call slight, and no significance test is reported.
- **Most students never held a conversation with the agent.** Over half photographed the task sheet and accepted what came back; 17% made no correction.
- **The figure was the hidden failure point.** 23 students lost marks in the unaided round by ignoring it, and 10% then withheld it from the agent, accepting a solution to another problem.
- **Prior knowledge decided who benefited.** 43.9% (18 students) stayed poor on both attempts while 39% (16) improved, which puts the bottleneck in preparation, not access.
- **Speed and confidence ran ahead of quality.** 61% finished faster with the agent and 39% said they relied on it for more than half the solution, yet grades barely moved.
- **The review's risk list matches the transcripts.** Over-reliance, weak answer checking, and poor judgment about when help applies describe what the dialogues show.

## How the experiment was run

41 full-time students (40 male, 1 female) in their 3rd year (5th semester) of Computer Systems and Technologies at the University of Ruse took part, in a course split into four sections that each end in a mini exam. The Markov Chains exam was chosen because it produced the weakest results: 2.70 on average without AI, against 4.82 across the three earlier mini exams.

Round one was standard: an auditorium, the student's own notes, no phones or computers, a printed task in Bulgarian whose reading depended on a figure, and a handwritten solution. Round two came the next day, unannounced and without disclosing the first result: the same task plus an AI agent of the student's choosing, a computer, and internet access, with over 90% using their own phones. They also completed a survey and handed over the dialogue with the agent.

## What the second attempt changed

The mean reached 3.50. All had used an agent in a test or exam before, 46% in this course. Six kept the same grade, including the 4 (9.8%) who declined the agent, 3 of them among the strongest. 43.9% (18) stayed poor on both versions, which the authors read as not knowing the material well enough to ask; 39% (16) improved.

Chat GPT carried 87.8% of attempts. 61% said the agent made the task faster, 39% found their own solution faster, and 39% rated its help above half. In the transcripts, 30% photographed the sheet and asked for a solution; 10% typed it without the figure. Students who questioned the agent did better than those who asked for the answer.

## What the review claims, and what the experiment shows

The review credits AI agents with [[personalized-learning|personalized learning]], automated assistance, and easier access; it repeats the caution that AI should support, not replace, the teacher. Against those gains it sets over-reliance, reduced critical thinking, and misleading answers. Its table of problems lists vague queries, cultural and linguistic dependence, cognitive load from reformulating prompts, and results that shift with small wording changes.

None of that is measured here. The one finding the experiment supports is that command of the material decides whether the agent helps: it decides whether a student can describe the task and judge the answer.

## Common Misconceptions

- **"Access to a strong model closes the gap."** The weakest students gained least: 43.9% were poor twice, and the ones who improved could interrogate the answer.
- **"A bad solution means the tool failed."** The failures start earlier, in a photographed sheet, a dropped figure, or an unchecked answer.
- **"Faster means better."** 61% worked faster with the agent while the mean moved from 2.70 to 3.50.

## What this means for practice

- **Instructors.** Require a restatement of the problem before a prompt is sent and a check against the stated constraints, so the exercise teaches [[prompt-engineering|query formulation]] rather than copying.
- **Instructors.** Keep the unaided attempt and compare the two. That gap is the diagnostic, and grading only the assisted version hides it.
- **Instructional designers.** Put critical information in a figure or constraint that a copied text prompt drops, so the assessment tests understanding of the task.
- **Administrators.** Fund the prerequisite knowledge, not just the licenses; the gains here track how well students knew the material.
- **Researchers.** Collect the dialogue, not only the grade; the transcript separates a student who used the agent from one who was used by it.

## Limitations

- 41 students in one course at one [[higher-ed|university]], 40 male and 1 female, so the patterns may not transfer.
- No control group: the same students retried the identical task the next day, so practice is confounded with agent access and 3.50 is an upper bound rather than a causal estimate.
- No significance test, effect size, or grading reliability is reported, so "slight" is a judgment and not a tested difference.
- Students chose their own agent, mostly free Chat GPT, and no prompts are reported, so agent and prompt quality cannot be separated.
- Survey percentages share no denominator: 9.8%, 43.9%, and 39% fit the 41 students, but 21.4%, 71.4%, and 7.1% do not.
- The review half states no search or synthesis method, so its claims are not evidence.

## Citation

Valova, I., Kaneva, T., Kanev, G., & Todorova, N. (2026). [*AI Agents in University Education: A Benefit or an Obstacle?*](https://doi.org/10.18421/TEM154-90). *TEM Journal, 15*(4), 4243–4249.
