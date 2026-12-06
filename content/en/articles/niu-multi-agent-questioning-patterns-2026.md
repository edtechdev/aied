---
title: "Designing Multi-Agent AI Systems for Collaborative Learning: Strategic Questioning Patterns and Cognitive Development in Large-Scale Online Learning"
created: "2026-12-06T09:42:00-05:00"
updated: "2026-12-06T09:42:00-05:00"
type: article
foundations: [agentic-ai]
pedagogy: [collaborative-learning]
technology: [conversational-ai]
methods: [quantitative-research]
level: [higher ed]
audience: [researchers, instructors, instructional designers]
page_kind: [evaluation]
published: "2026"
sources: ['raw/papers/niu-multi-agent-questioning-patterns-2026.md']
confidence: medium
evidence_context: educational
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-06"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** A multi-agent [[conversational-ai|conversational system]] in a large online course gave 411 first-year doctoral students three role-specific interlocutors — an AI Teacher, an AI Assistant and an AI Companion — and asked whether learners would use them differently. Niu and Zhang cluster 224 student questions into three strategies: quick factual queries to the Teacher, procedural questions split between Assistant and Companion, and deeper analytical questions reserved for the Teacher. The role distinction mattered less than the depth of the question: the Teacher received 64.7% of all questions, and two clusters both favored it for different cognitive purposes. Comparing 163 AI-involved dialogue sequences with 163 matched human-only sequences, the authors find higher average cognitive progress in AI dialogues (0.48 versus 0.02 on a Bloom-coded scale) and more escalation, but also three times the irrelevant content. Human peer dialogues were more stable and more often stayed at synthesis. The study is observational, the AI subset is small, and no learning outcome was measured, so its contribution is a description of how learners divide labor with role-specific agents — not evidence that the division improves learning (Niu and Zhang, 2026).

## Key Findings

1. **Three questioning strategies, organized by depth as much as by agent.** The largest cluster, Teacher-Focused In-Depth (36.6%, n=82), sent every question to the Teacher and concentrated complex procedural and interpretive questions there; Teacher-Focused Quick-Response (35.7%, n=80) used the Teacher for factual clarification and occasionally the Companion; Assistant-Focused In-Depth (27.7%, n=62) split procedural questions between Assistant and Companion.
2. **The Teacher absorbed most of the traffic.** Of 224 valid AI-directed questions, 64.7% went to the AI Teacher, 19.6% to the AI Companion and 15.6% to the AI Assistant. Instrumental/procedural questions were the largest type (26.8%), followed by interpretation questions (13.8%), so most questions asked for process or explanation rather than simple facts.
3. **AI dialogues moved further on the coded scale, but not more cleanly.** Average cognitive progress was 0.48 in AI-involved sequences and 0.02 in human-only sequences; escalation occurred in 35.2% versus 20.5%. AI sequences also carried irrelevant content 24.0% of the time versus 8.2%, much of it greetings, agent-selection commands and meta-conversational remarks.
4. **Human dialogues were more stable and more often at synthesis.** Human-only sequences stayed at the same cognitive level 60.0% of the time, against 46.5% for AI sequences, and synthesis made up 33.0% of human cognitive states versus 23.4% for AI. The authors read stability as sustained engagement, while conceding it could also be stagnation.
5. **Centralised Teacher use looked more coherent than the distributed Assistant strategy.** The Teacher-Focused In-Depth cluster averaged 0.56 progress with 52.0% stable sequences and a 12.0% decline rate; the Assistant-Focused cluster averaged −0.17 progress and the highest decline rate (34.8%). The contrast is exploratory, but it suggests that adding agent roles can add coordination cost as well as capability.
6. **The AI sample is a small, self-selected slice.** Only 163 AI-involved sequences met the length filter, 2.3% of the 7,028 analyzed sequences and 1.4% of all comments, against 6,865 human-only sequences. Students chose whether to use the agents, and the paper cannot rule out that more motivated or better-prepared students were the ones who did.
7. **No learning outcome was measured.** Cognitive level was coded from the text of the dialogue, not from a pre/post test, so "development" means movement within a conversation, not durable learning. The authors describe the 224-question clustering as exploratory and call for experimental designs with linked outcome measures.

## How the course and the agents were built

The setting was a large general-education course, "China's Educational Reform and Development", taught in spring 2025 at a Chinese research university. Its eight modules and 24 videos carried 16 credit hours; assessment was 60% ongoing work, including 15% for discussion participation, and 40% a final examination. The 411 participants were first-year doctoral students working in the platform's discussion areas around video content.

The Shidao Cloud platform (version 4.0) hosted a multi-agent system built on the DeepSeek model. Students summoned an agent by typing "@" and choosing a role. Each role had its own knowledge base and prompt: the Teacher drew on course materials and readings for systematic explanation; the Companion drew on previous learners' reflections for peer support; the Assistant used course documentation for platform and procedural guidance. The design is a concrete instance of role-specialized [[agentic-ai|agentic AI]] inside [[collaborative-learning|collaborative learning]], and the paper's first question is whether learners actually treat the roles as different.

The analysis combined 91,797 comments into 60,826 discussion sequences, then kept sequences of at least three turns for trajectory analysis: 7,028 sequences and 21,084 comments. Questions were coded with Graesser and Person's taxonomy and cognitive level with Bloom's revised taxonomy, using GPT-4.1 through an LLM-coding framework. Human calibration reached Cohen's kappa of 0.82 for Bloom and 0.85 for the question taxonomy; final accuracy against gold standards was 91% and 92% respectively. Those reliability figures matter because the central comparison rests on automated coding of short, informal discussion turns.

## Three ways students split their questions

The clustering is the most useful part of the paper because it shows that "use the agent" is not one behavior. The Teacher-Focused Quick-Response cluster sent 78.8% of its questions to the Teacher and 21.2% to the Companion, with no Assistant use; concept-completion and feature-specification questions made up 35.0% and 30.0% of its traffic. The example the authors give is a factual query about when vocational education first appeared. This is the efficient use of a knowledgeable agent for an immediate gap, not a substitute for analysis.

The Assistant-Focused In-Depth cluster reversed the pattern: 56.5% Assistant, 43.5% Companion, no Teacher, and 41.9% instrumental/procedural questions. These learners wanted implementation strategies and practical alternatives, and they treated the Companion as a source of peer-level perspective rather than only encouragement. The Teacher-Focused In-Depth cluster sent 100% of its questions to the Teacher and concentrated complex procedural (41.5%) and interpretation (26.8%) questions there. The authors' reading is that role differentiation operated through question complexity as much as through agent selection: two clusters both preferred the Teacher, but one used it for facts and the other for analysis. For [[conversational-ai|conversational agent]] design, that argues for making a single agent cognitively versatile rather than assuming that more roles automatically produce more differentiated support.

## What the trajectories can and cannot show

The trajectory comparison is striking but fragile. AI-involved sequences averaged 0.48 cognitive progress, against 0.02 for human-only sequences, and escalated more often (35.2% versus 20.5%). If the coding is taken at face value, the agents were associated with more frequent upward moves on Bloom's hierarchy. But the same sequences had more irrelevant content (24.0% versus 8.2%) and shorter reported mean length (2.07 versus 2.66 turns), and the paper itself warns that faster transitions may be superficial rather than deep.

The cluster-level trajectories point in different directions. Teacher-Focused Quick-Response had the highest average progress (0.85), Teacher-Focused In-Depth was moderate (0.56) and the most stable, and Assistant-Focused In-Depth was negative (−0.17) with the highest decline rate. The authors suggest that distributed multi-agent use may introduce coordination overhead, while a single authoritative Teacher supports coherence. That is a plausible design hypothesis, not a demonstrated effect: the clusters are defined by questioning behavior, and students were not assigned to them.

For [[collaborative-learning|CSCL]], the comparison also exposes what the AI dialogue lacks. Human peer sequences were more stable and more often at synthesis, which the authors read as sustained engagement through diverse perspectives. AI sequences looked more like efficient question-answer exchanges: shorter, more variable, more likely to include non-cognitive overhead. The study therefore supports a hybrid reading rather than a replacement one — AI for rapid, role-specific scaffolding, human dialogue for the slower work of sustaining a shared line of inquiry.

## What this means for practice

- **Instructors.** Treat the agent role as a design choice, not a label. If one agent is expected to handle both factual and analytical questions, give it the range to do so; if several agents share the work, teach students when to use which and expect coordination overhead.
- **Instructional designers.** Instrument the questions students actually ask. The cluster structure here is more useful than a usage count because it shows whether learners are using an agent for facts, procedures or interpretation, and where the handoff between roles breaks down.
- **Administrators.** Do not read higher cognitive-progress scores as evidence of learning. Pair agent deployment with a learning outcome and a way to distinguish productive escalation from superficial level-hopping.
- **Researchers.** Match AI and human sequences on more than sample size, and report the self-selection problem. The 163 AI sequences here were chosen by students, not assigned, which is the central threat to any causal reading.

## Limitations

- The design is observational and the AI-involved sample is self-selected: 163 sequences, 2.3% of those analyzed and 1.4% of all comments, so motivation and prior knowledge may explain both AI use and cognitive trajectory.
- No learning outcome was measured; cognitive level was coded from dialogue text, so the study describes within-conversation movement rather than durable learning.
- The clustering rests on 224 AI-directed questions, a modest sample for a three-cluster solution, and individual learners could contribute questions to more than one cluster.
- The reported mean sequence lengths (2.07 for AI, 2.66 for human) are below the paper's own filter of at least three turns, so the length comparison is not internally consistent and should be read cautiously.
- The course, platform and agent roles come from one Chinese research university and one graduate cohort; the findings may not transfer to other disciplines, age groups or agent designs.

## Citation

Niu, X., & Zhang, J. (2026). *Designing Multi-Agent AI Systems for Collaborative Learning: Strategic Questioning Patterns and Cognitive Development in Large-Scale Online Learning*. In *CSCL 2026 Proceedings* (pp. 6–14). International Society of the Learning Sciences.
