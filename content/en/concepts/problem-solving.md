---
title: Problem Solving
created: "2026-08-29T12:55:12-04:00"
updated: "2026-12-21T22:54:42-05:00"
type: concept
foundations: [critical-thinking]
pedagogy: [cognitive-psychology, problem-solving]
technology: [generative-ai]
confidence: medium
reviewed_by: [editor]
connected_concepts: [critical-thinking, computational-thinking, collaborative-learning, problem-based-learning, inquiry-based-learning, creativity, scaffolding, self-regulated-learning, cognitive-psychology]
connected_articles: [hao-human-ai-collaborative-problem-solving-cognition, ai-assisted-collaborative-learning-model-dbr, llm-critical-thinking-teamwork-review, adaptive-ai-scaffold-collaborative-problem-solving-2026, genai-assisted-problem-posing-physics-2026, genai-feedback-design-multisite-experiment, dai-chatbots-problem-posing-primary-2026, llm-computational-thinking-physics-2026, rule-integrated-llm-tutoring-primary-math-2026, rachatasumrit-example-problem-ratio-2026, das-genai-mechanical-engineering-problem-generation-2026, alave-pilots-problem-solving-qualitative-inquiry-2026]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: revision
    date: "2026-12-21"
    agent: hermes-agent
---

> **Problem solving** — the process of formulating, analyzing, and resolving novel or complex challenges — is a core 21st-century competency that AI tools both amplify and threaten. Across the studies reviewed here, generative AI functions as a scaffold, a dialogic partner, and an answer engine, and its educational value hinges on whether [[learners|learners]] remain the primary decision-makers or outsource their reasoning to the machine. This tension between efficiency and deeper cognitive and regulatory [[student-engagement|engagement]] defines current [[research-methods-aied|research]] on AI and problem solving.

## Questions to Consider

- Think of a genuinely hard problem you solved well. What made the struggle productive, and what would have been lost if someone had simply handed you the answer?
- 'Cognitive debt' names the problem: delegating reasoning to AI produces the right product at the cost of understanding. Have you ever got the right answer without really understanding it? What was the cost later?
- AI tools help students explore multiple perspectives and generate their own problems—but can also encourage 'metacognitive laziness.' How do you tell the difference between AI as a thinking partner and AI as a substitute for thinking?
- One experiment found reflective and hybrid feedback outperformed direct AI feedback on delayed, AI-free transfer. Why might feedback that makes you do more work lead to learning that lasts longer?
- How does [[teacher-role|teaching]] students to *pose* their own problems (rather than only solve given ones) support transfer and self-study? When has generating a question taught you more than answering one?
- If AI errors are treated as provocations to question and verify, a limitation becomes a learning opportunity. Have you ever learned more from an AI's mistake than from its right answer?

## Introduction

Applied mathematics students used generative AI tools as a speed-and-convenience supplement under deadline pressure, while also describing overreliance, shallow understanding and reduced motivation. [[alave-pilots-problem-solving-qualitative-inquiry-2026|Alave and Bearneza (2026)]] interviewed, observed and ran focus groups with six Bachelor of Science Applied Mathematics students at a Philippine state university, organizing the analysis around the Technology Acceptance Model. Some doubted their own correct solutions after an AI tool gave a different answer, a pattern consistent with automation bias. The sample is small and qualitative.

Generative AI offers clear support for problem solving. [[llm|LLM]] tools help students explore alternative solutions, incorporate interdisciplinary perspectives, and simulate authentic real-world scenarios — such as [[medical-education|clinical]] and [[ethics|ethical]] dilemmas or prototype testing in [[stem-education|STEM]] — while delivering scalable, timely [[feedback|feedback]] and shifting [[assessment|assessment]] toward scenario-based, competency-based evaluation. In [[ai-assisted-collaborative-learning-model-dbr|design-based research]], AI positioned as an "intelligent [[pedagogical-agent|learning partner]]" within structured collaborative tasks produced substantial [[learning-gains|gains]] in problem-solving performance, with students increasingly using AI to generate multiple perspectives rather than seek single answers.

Yet the same tools can erode the very skill they claim to support. Research on [[hao-human-ai-collaborative-problem-solving-cognition|human-AI collaborative problem solving]] shows a striking trade-off: the interaction profile that achieves the highest task performance also shows the lowest self-[[regulation|regulation]], as students delegate reasoning to the AI and reap what the authors call a "cognitive debt" — obtaining the right product at the cost of the self-constructive process of understanding. Studies of [[ai-collaborative-learning-skills-impacts|collaborative learning]] similarly warn of "metacognitive laziness," where outsourcing cognitive effort undermines independent analysis and self-regulated learning.

### Problem solving in AI education research

The literature approaches problem solving through distinct but converging lenses. [[llm-critical-thinking-teamwork-review|A PRISMA systematic review]] finds that LLMs often produce incomplete or incorrect responses, prompting students to question, verify, and improve information — turning model imperfections into validation-and-correction cycles that strengthen [[critical-thinking|critical thinking]] and mental independence. Rather than treating problems as given, other work foregrounds *problem posing*: [[genai-assisted-problem-posing-physics-2026|training students to generate their own physics problems]] supports [[transfer-of-learning|transfer]] and self-study, and [[dai-chatbots-problem-posing-primary-2026|GenAI chatbots]] improved primary students' problem-posing quality and reduced [[cognitive-load-theory|cognitive load]] in [[inquiry-based-learning|inquiry-based learning]].

Problem *generation* is a separate design decision from problem solving, and it can change both performance and preference. In a within-subject study of 14 mechanical [[engineering-education|engineering]] students, Das and colleagues compared original textbook problems with versions rewritten by [[generative-ai|generative AI]] and versions combining textbook content with AI framing ([[das-genai-mechanical-engineering-problem-generation-2026|Das et al., 2026]]). Students scored higher on AI-generated problems (6.62) than on textbook-plus-AI (4.44) or textbook problems (3.31), but they preferred the textbook versions (0.92) over the combined (0.13) and AI versions (−0.23). Mental demand did not differ by problem source; it differed by topic, with forging at 15.13 on the 20-point scale against bending at 7.11.

The authors read the performance result as a possible effect of richer problem representation, not as evidence of deeper learning, and they caution that the 14-person sample, fixed order, single-answer problems, and one model version make the finding exploratory. The practical implication is to pair generated problems with scaffolds that help students parse the scenario rather than to replace textbook problems wholesale.

Scaffolding and assessment are also central. [[adaptive-ai-scaffold-collaborative-problem-solving-2026|Adaptive AI scaffolds]] derived from sequence-mining individual students' process patterns boost on-task performance in collaborative [[math-education|mathematics]] problem solving — though maximal scaffolding also increased scripting behavior. Structure inside the scaffold, not only its presence, is what keeps it from collapsing into answer-giving. A rule-guided LLM tutor built as diagnosis, intent selection and constrained response generation held tutor and students to the intended turn-taking script in 36 of 40 (90%) real Grade 5 sessions, and its anti-spoiler and completion-only gates cut premature answer-giving ([[rule-integrated-llm-tutoring-primary-math-2026|Looi, Liu and Sun, 2026]]). The authors' strongest design claim is subtractive: arithmetic stayed outside the tutor's role and was returned to the student, after the tutor produced incorrect arithmetic in 4 of 40 sessions.

On the [[educational-measurement|measurement]] side, [[llm-computational-thinking-physics-2026|LLMs can mirror human raters]] in detecting growth in [[computational-thinking|computational thinking]] across large [[physics-education|physics]] courses, while [[computational-thinking-educational-robotics-secondary-2026|computational thinking]] is proposed as the explicit conceptual glue that makes [[educational-robotics|educational robotics]] foster genuine problem solving rather than isolated technical exercises.

### How AI both helps and hinders

The dual character of AI for problem solving is consistent across studies. On the helping side, [[conversational-ai|chatbots]] outperform search engines for problem posing by improving question quality and integrating cognitive networks; adaptive scaffolds improve performance; and collaborative AI designs raise both [[critical-thinking|critical thinking]] and problem-solving scores while students remain primary decision-makers. On the hindering side, over-delegation reduces regulatory engagement, direct feedback without [[reflection|reflection]] encourages passive uptake, and heavy reliance on AI to build consensus threatens interpersonal skill development and [[motivation|intrinsic motivation]]. Notably, [[genai-feedback-design-multisite-experiment|a multisite randomized experiment]] found that reflective and hybrid feedback designs beat direct [[ai-feedback-quality|AI feedback]] on transfer measured later and without AI — evidence that AI's educational value depends less on access than on preserving [[agency|student agency]], [[evaluative-judgment|evaluative judgment]], and ownership during revision. Design principles emerging from the literature include prioritizing dialogic tension over seamless efficiency, enabling proactive co-regulation, and keeping metacognitive scaffolding and "mind-in-the-loop" oversight.

The help-or-hinder question is not one question. Across 94 studies of LLM-based instruction, wrapped use accounted for 71.05% of the 38 well-structured studies and 71.43% of the 56 ill-structured ones, so the wrapper does not separate the two; what sits outside it does. General-purpose chatbots appeared in 26.32% of well-structured studies and 3.57% of ill-structured ones, while [[multimodal|multimodal]] production and [[agentic-ai|multi-agent]], simulation or role-play approaches ran the other way, at 0.00% and 2.63% against 12.50% each. The failure mode follows the structure: substitution where a generated answer can be checked against a standard, and accumulation where it cannot ([[liu-instructional-problem-solving-llm-review-2027|Liu et al., 2027]]).

### Implications

For educators, the balance of evidence points to structured, process-oriented integration: [[prompt-engineering|prompt engineering]] training shifts students from unfocused to productive [[student-ai-interaction|AI interaction]], embedding AI within collaborative inquiry tasks yields durable [[learning-gains|gains]], and deliberately using AI errors as provocations converts a limitation into a learning opportunity. For designers, the consistent finding that efficiency does not equal deep learning argues for AI that questions, challenges, and scaffolds rather than answers. For institutions, responsible integration requires pairing [[generative-ai|GenAI]] with explicit [[ai-literacy|AI literacy]] training and assessment [[rubrics|rubrics]] that reward reasoning and justification over correct products. The recurring theme across [[cognitive-psychology|cognitive psychology]]-grounded work is that problem solving is learned through effortful engagement — and AI's role should be to preserve that effort, not erase it.

### Connections to other concepts

Problem solving is the applied outcome of [[critical-thinking|critical thinking]] and [[computational-thinking|computational thinking]], and is cultivated through [[problem-based-learning|problem-based learning]] and [[inquiry-based-learning|inquiry-based learning]] frameworks. It depends on [[scaffolding|scaffolding]] that maintains cognitive demand, on [[self-regulated-learning|self-regulation]] and [[metacognition|metacognitive]] oversight to avoid [[cognitive-offloading|cognitive offloading]], and on [[collaborative-learning|collaborative]] structures in which human and AI work together. [[cognitive-psychology|Cognitive psychology]] and the [[transfer-of-learning|transfer of learning]] literature provide the theoretical grounding for why learner-generated problems and reflective feedback produce more durable [[learning-gains|problem-solving gains]]. How many [[worked-examples|worked examples]] to mix with practice is itself content-dependent. [[rachatasumrit-example-problem-ratio-2026|Rachatasumrit, Koedinger & Carvalho (2025)]] show that generalizable problem-solving skills are best learned through example-integrated practice, because examples supply the inductive information needed to generalize a correct rule. Pure practice instead risks strengthening spuriously correlated features rather than the general procedure.

## Simulating Collaborative Problem Solving with LLM Agents

- **Simulating collaborative problem solving with participant-specific [[llm|LLM]] agents.** Fang (2026) trains individual LLM agents on real participants' dialogue to reproduce collaborative problem solving, and validates the [[simulation|simulations]] with [[network-analysis|Epistemic Network Analysis]], showing simulated and real dialogues are statistically indistinguishable (ENA distance 0.17; permutation p = 0.65). This offers a scalable way to study and generate authentic collaborative problem-solving discourse — with implications for both research and the design of practice environments for this 21st-century skill.

### Automated CPS Skill Coding

- Measuring [[collaborative-learning|collaborative problem solving (CPS)]] competence typically requires coding behavior from simulated-task process data into specific CPS skills. [[prompt-engineering|Context-aware prompting]] of pre-trained language models can automate this coding, modeling contextual dependencies and fusing cognitive and social abilities to achieve superior performance over strong baselines on CPS task datasets — addressing the labor-intensity of manual coding and enabling large-scale, real-time assessment.

## Implications for Practice

**For instructors**

- Ask students to pose the problem before solving one. Posing requires constructing the structure, which is where transfer is built, and it is the step AI most readily performs on their behalf.
- Distinguish a thinking partner from a substitute in the task itself: require the student's framing, approach and justification on the record, so the record shows who did the generative work.
- Watch for the student who explores many perspectives fluently and produces no position of their own; that is metacognitive laziness wearing the appearance of engagement.

**For developers**

- Design for student-generated problems and structures rather than merely better hints for given ones.
- Instrument the framing step, not only the solution steps; a system that tracks answers and not problem formulation cannot see the outcome that matters.

**For researchers**

- Participant-specific agent simulations are a strong instrument for studying collaborative regulation. Report them as such rather than as evidence about unsupervised student collaboration.

## Common Misconceptions

**"AI that helps students explore perspectives is helping them think."** The same behavior supports two very different outcomes: AI tools help students explore multiple perspectives and generate their own problems, and they can also encourage metacognitive laziness. The distinguishing question is whether the student is doing the framing or receiving it — a system that supplies candidate perspectives has performed the generative step the exercise existed to demand.

**"Problem solving is the target, so problem posing is a bonus."** Posing problems is where transfer is built, because it requires the learner to construct the structure rather than operate inside one the system provided. A [[curriculum-design|curriculum]] that only ever supplies well-formed problems trains performance on well-formed problems, which is not the condition students meet afterwards.

**"Simulation of collaborative problem solving is a substitute for the collaboration."** A simulation reproduces the interaction pattern, and the skill being developed is the regulation of a joint problem by participants who are actually present. Participant-specific agents that model real collaborators are a research instrument for studying that regulation — useful for what they reveal about the process, not a way to give students the practice without the peers.
