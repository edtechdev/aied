---
title: "Agentic AI with Retrieval-Augmented Generation for Personalized Learning"
created: "2026-12-03T06:15:57-05:00"
updated: "2026-12-03T06:15:57-05:00"
type: article
published: "2026"
sources: ['raw/papers/sahithi-agentic-rag-personalized-learning-2026.md']
confidence: low
evidence_context: educational
page_kind: [design case]
research_method: [literature review]
discipline: []
level: [higher ed]
audience: [instructional designers, software developers]
pedagogy: [scaffolding, self-directed-learning]
technology: [rag, llm, pedagogical-agent, personalized-learning, intelligent-tutoring]
assessment: [automated-assessment, feedback]
methods: []
institutions: []
ethics: []
foundations: [agentic-ai, human-ai-collaboration]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-03"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Kadiyam Sahithi reviews fifteen studies published between 2024 and 2026 on educational agents, retrieval-grounded tutors and [[personalized-learning|personalized learning]], and finds that each strand fixes one problem while leaving another open: agents that cannot cite course material, retrieval systems that only answer what they are asked, adaptation built on a profile that never updates. From that gap the paper specifies a design combining [[rag|retrieval-augmented generation]] with [[agentic-ai|agentic]] planning, in which a planner picks one of five learning actions, retrieves chunks of course text, and writes the outcome back into a stored profile. No prototype is built and no learner is tested. The contribution is a design argument plus the evaluation protocol that would be needed to judge it.

## Key Findings

1. **No reviewed system joins all four parts.** Six of the fifteen studies use no retrieval at all; only three pair an agentic element with retrieval; none adds a persistent learner profile with feedback-driven updates to both retrieval and autonomy.
2. **Evaluation weakness is the admission the reviewed authors make most often.** Counting stated limitations gives nine for evaluation limits, eight for long-term or real-world validation, eight for generalization, seven for scalability, five for [[hallucination-risk|hallucination]] or retrieval errors, four for privacy — counts the author calls "indicative."
3. **Only six of the fifteen tested anything with learners.** Six ran learner-facing studies, five design a system without testing it, four are reviews or surveys, which the author reads as evidence that "the evidence for personalized learning outcomes is therefore still early."
4. **The strongest learner result is significant on skill, not on knowledge.** A retrieval-grounded companion for an analog circuit laboratory, run with 30 students, reported a significant gain in skill and [[teacher-role|teacher]] interventions falling from 21 to 11; the knowledge-test difference was not significant.
5. **The closest personalization pilot missed significance.** A profiling-and-rewriting agent pair tested with 23 students found matched text about 4.4 times more likely to be chosen, but not significantly, and that system used no retrieval.
6. **Borrowed figures describe other systems.** The 88% answer accuracy reported for a GPT-4 retrieval [[conversational-ai|chatbot]] in Moodle and the 3% to 64% F1 gains across 11 domains come from different courses and measures and "cannot be used to rank the framework against them." Grounding is no cure: "RAG does not remove hallucination."

## What the study actually measured

Nothing. There is no prototype, pilot, demonstration or logged session with a learner. Three artifacts stack: a review of fifteen studies, a component diagram with four equations, an evaluation plan.

The author says so twice. The abstract closes: "The paper reports no experimental results; its contribution is a literature synthesis, a framework and an evaluation plan." Section IV repeats it: "This paper reports no measurements, and no performance claim is made."

What was done is bibliographic work. Fifteen studies from 2024 to 2026 — two from 2024, seven from 2025, six from 2026 — are sorted into four themes, from educational agents to profile-based personalization. A gap paragraph argues they are complementary, not competing. The empirical unit is the study, never the learner.

The evaluation plan is the concrete part. Four scenarios: course question answering over teacher-provided material; revision support producing summaries, quizzes and flashcards; adaptive tutoring whose depth follows skill and question difficulty; learning-path recommendation that updates the profile before the next activity. Six measure families: answer accuracy plus hallucination rate, retrieval quality, tool-selection accuracy, personalization quality, [[learning-gains|learning gains]] and retention, engagement and [[usability-research|usability]]. Three baselines — plain chatbot, non-agentic retrieval, agentic system without the profile — and three ablations deleting tool selection, the profile or the feedback update, to test "the central claim that the combined framework is better than its parts."

## How the framework is assembled

Each turn starts from a learner profile holding [[prior-knowledge|prior knowledge]], performance, preferences and goals, plus a memory of earlier exchanges. A [[pedagogical-agent|pedagogical agent]] reads the pair and commits to one of five actions — answer, summary, quiz, flashcards, recommend. Here the design departs from ordinary retrieval pipelines: retrieval is conditional, so the agent decides whether the turn needs evidence at all.

When evidence is required, a retrieval module returns the most relevant chunks, conditioned on query and profile, from textbooks, course notes and [[open-education|open educational resources]], indexed both sequentially and as vector embeddings. A [[llm|large language model]] then generates from query, context, profile and action together, adjusting difficulty, depth and format — the [[scaffolding|scaffolding]] decision happens inside generation rather than in a separate rule. Because the action set includes quizzes and flashcards, the design carries an [[automated-assessment|automated assessment]] surface, though item generation, scoring and quality control go unspecified.

After the learner responds, the [[feedback|feedback]] and performance on the activity update the profile and append the exchange to memory. Teacher supervision sits over the loop: a human reviews recommended activities and corrects flagged answers — the only concrete [[human-ai-collaboration|human–AI collaboration]] mechanism. The intent is narrow: an autonomous agent "should support, not replace, the learner’s own engagement and [[self-regulated-learning|self-regulated learning]]," positioning the system as an aid to [[self-directed-learning|self-directed learning]] rather than a substitute tutor.

## What the four scenarios would and would not settle

Coverage is well served, attribution is not. Course question answering isolates grounding, since a teacher-provided corpus gives a defensible right answer. Revision support isolates generation variety, since one source must yield three output forms. Adaptive tutoring leans hardest on prior work: its skill-and-difficulty-aware [[prompt-engineering|prompting]] comes from an [[intelligent-tutoring|intelligent tutoring]] system tested on one course, so the scenario inherits its generalization problem.

What stays open even if all four run cleanly is whether the combination earns its complexity. Three capabilities stack, each adding a distinct failure mode: retrieval error, wrong-tool selection, and a profile store that can itself be wrong. The paper acknowledges the first two and treats the third only as a privacy question, not an accuracy one.

## Why this is weaker evidence than it looks

- **The central claim is untested by construction.** The paper names as the claim to test that "the combined framework is better than its parts." No ablation is run, so the claim rests on the plausibility of the rationale alone.
- **Every number is secondhand.** The 88%, the 3% to 64% range, the 4.4-times preference and the p = 0.011 come from studies with different courses, populations and measures. The author warns they are "not comparable with one another," then uses them to motivate a design whose whole point is that comparison.
- **The novelty is assembly.** "The framework is built from existing techniques and needs no new AI model" is fair description and fair limitation: tool selection, chunked retrieval, profiling and feedback updating all exist separately; the contribution is their wiring diagram.

## What this means for practice

- **Instructional designers.** Treat the five actions as a checklist, not an architecture, and require every response to surface the chunk it came from before any pilot; [[explainable-ai|explainability]] depends on that link.
- **Instructors.** The teacher-supervision slot is load-bearing. Budget review time for flagged answers and recommended activities; expect autonomy to lengthen that queue before it shortens it.
- **Ed-tech teams.** Build the three baselines and the ablation switches before shipping. Without a no-profile variant alongside, a personalization gain cannot be separated from interface novelty.
- **Researchers.** The protocol transfers even though the system does not: four scenarios, six measure families and three baselines make a defensible design, and the author's advice — control group, longer duration, more than one course — sets the minimum bar.
- **Privacy stewards.** Keep only prior knowledge, activity performance and requested resource type in the profile, with local small-model deployment keeping data on the device.

## Limitations

- The review is the only evidence, resting on outcomes the reviewed authors reported rather than independent replication; fifteen studies over three years is a thin base for a field-level claim.
- No cost, latency or token analysis, despite the reliance on small [[open-source]] models deployed locally.
- Privacy is handled by data minimization and local execution; consent, retention and deletion are unspecified.
- The profile has no correction path: nothing says how a wrong prior-knowledge estimate is caught before shaping several turns of retrieval and generation.

## Citation

Sahithi, K. (2026). *Agentic AI with Retrieval-Augmented Generation for Personalized Learning*. Conference paper, Department of CSE – Artificial Intelligence and Machine Learning, GMRIT Deemed to be University, Rajam, Andhra Pradesh, India, 5 pp.
