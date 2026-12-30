---
title: "The Dynamic Patterns of Student–AI Interaction in Academic Writing"
created: "2026-12-30T09:05:00-05:00"
updated: "2026-12-30T09:46:00-05:00"
published: "2026-12-28"
type: article
authors: ["Sonsoles López-Pernas", "Kamila Misiejuk", "Eduardo Oliveira", "Mohammed Saqr"]
venue: "International Journal of Human–Computer Interaction"
doi: "10.1080/10447318.2026.2778308"
source_url: "https://doi.org/10.1080/10447318.2026.2778308"
sources: ["raw/papers/lopez-pernas-dynamic-patterns-student-ai-interaction-writing-2026.md"]
evidence_context: educational
page_kind: [evaluation]
research_method: [secondary analysis]
methods: [network-analysis, quantitative-research]
discipline: [writing education]
level: [higher ed]
audience: [instructors, researchers, curriculum designers]
foundations: [human-ai-collaboration]
pedagogy: [self-regulated-learning]
technology: [generative-ai, llm, learning-analytics]
assessment: [feedback]
institutions: []
ethics: []
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-30"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** López-Pernas et al. (2026) analyze process logs from 130 South Korean college students who used a GPT-based writing agent across 508 sessions while drafting and editing an argumentative essay. From 1,913 student utterances, they coded eight interaction types and recorded 351 text edits, then applied sequence analysis and [[network-analysis|transition network analysis]]. Students mostly answered the agent's questions, asked questions, requested language help, and edited their text; they rarely switched between different forms of AI support. Transitions to editing and repeated use of the same interaction type dominated, and more dialogic forms of [[human-ai-collaboration|human–AI collaboration]] were uncommon. Conversations rated higher on satisfaction contained relatively more edits and answers, while lower-rated ones contained more [[feedback|feedback]] seeking and conversation; the effect was small, and satisfaction is not a learning measure. The study shows how [[generative-ai|generative AI]] can support task progression and revision, but it does not establish whether that pattern supports [[self-regulated-learning|self-regulated learning]].

## Key Findings

1. **The dataset is substantial and process-oriented.** The analysis covers 130 students, 508 conversation sessions, 1,913 student utterances, and 351 text edits across three EFL courses.
2. **Answering and editing dominated.** Answering the agent's questions was the most frequent action (718 utterances), followed by asking questions and requesting language help (306 each), and text edits (351).
3. **Students repeated the same interaction type.** Question (0.46), Answer (0.39), Language (0.31), Negotiation (0.19), and Feedback (0.18) all showed significant self-loops.
4. **Interactions usually led to editing.** Multiple interaction types transitioned to edits, and edit was the most central action when self-loops were excluded (in-strength 1.89) and had the highest betweenness (84).
5. **Satisfaction differed in composition, not length.** High-satisfaction conversations had relatively more edits and answers; low-satisfaction ones had more feedback seeking and conversation, with a small effect (Cramér's V = 0.15).
6. **The logs cannot settle the learning question.** Delegation may be strategic support or reduced cognitive processing; the study did not measure essay quality, learning gains, or independent performance.

## Study context and data

The data came from the RECIPE4U dataset, collected through the RECIPE platform in three seven-week English as a Foreign Language writing courses at a South Korean university: Advanced Writing (n = 30), Intermediate Reading and Writing (n = 26), and Scientific Writing (n = 74). Students used the RECIPE platform to write and edit an argumentative essay with a GPT-based AI agent. The agent prompted students to summarize what they had learned, and students continued the conversation to seek help with revision and editing.

The original dataset contained 13 intent categories. For this analysis, the authors consolidated them into eight communicative functions: Answer, Conversation, Feedback, Generate, Language, Negotiation, Question, and Revise, plus Edit as an observed text action. A second coder annotated 210 utterances; agreement with the recoded labels was substantial (Cohen's κ = 0.78). The authors then used [[network-analysis|transition network analysis]] in R to model action sequences within each conversation, treating the student as actor and the session as unit.

The dataset is a secondary analysis of restricted-access data; the authors report ethical approval and a data-use agreement. The study is observational: the platform recorded satisfaction after each AI response and whether an interaction was followed by an edit, but not the quality of the resulting essay.

## What students did

Descriptively, Answer was the most common interaction (718), followed by Question and Language (306 each), Edit (351), Revise (164), Feedback (158), Negotiation (97), Generate (84), and Conversation (80). The sequence plots showed Answer prominent at the start—consistent with the agent's opening request for a class summary—while edits increased at later positions. The authors caution that later positions contain fewer conversations, so the trend reflects the subset of longer sessions rather than a universal trajectory.

The transition network showed that most interaction types connected to Edit and less often to one another. Self-loops were significant for Question, Answer, Language, Negotiation, and Feedback: students tended to repeat the same kind of request rather than switch. Edit was the most central action once self-loops were removed, and it had the highest diffusion and betweenness centrality, making it a hub connecting different forms of support. Conversation and Generate had low betweenness, suggesting they were less often bridges between activities.

## Satisfaction and interpretation

The authors compared conversations with mean satisfaction at or above 4/5 to those below 4/5. Conversation length did not differ. The distribution of action types differed (Cramér's V = 0.15), with higher-satisfaction conversations overrepresenting edits and answers and lower-satisfaction conversations overrepresenting feedback seeking and conversational exchanges. The association remained when edits were excluded, so it was not solely an artifact of editing.

Transition networks did not differ overall, and only exploratory unadjusted transitions were reported. The authors caution against reading lower satisfaction as lower productivity: repeated feedback seeking or negotiation may reflect efforts to evaluate, clarify, or redirect an AI response. They also note that higher satisfaction does not imply deeper learning, and edits may be surface-level. The analysis supports a process view of [[learning-analytics|learning analytics]], but it cannot tell whether the observed delegation helped or hindered the development of writing expertise.

## What this means for practice

- **Instructors.** Look at interaction sequences, not just satisfaction: repeated requests or rapid answer acceptance may signal a need for [[scaffolding|scaffolding]] or reflection.
- **Writing-course designers.** Require students to compare alternatives, explain changes, and document revision decisions so that edits become learning events.
- **Tool designers.** Trigger reflective prompts after repeated requests of the same type, as the authors suggest, rather than simply returning another answer.
- **Researchers.** Link interaction patterns to independent measures of essay quality, revision quality, and delayed writing performance.

## Limitations

- One instructional context: three EFL courses at a South Korean university, limiting transfer to other disciplines, ages, cultures, and tasks.
- The GPT-based platform used predefined prompts, which constrained the possible interaction styles; open-ended tools may produce different patterns.
- Coding into discrete interaction types involves interpretive judgment and may obscure cognitive or metacognitive processes within a single utterance.
- Satisfaction was self-reported with an unknown original wording; the study did not measure learning, essay quality, or long-term transfer.

## Citation

López-Pernas, S., Misiejuk, K., Oliveira, E., & Saqr, M. (2026). [*The Dynamic Patterns of Student–AI Interaction in Academic Writing*](https://doi.org/10.1080/10447318.2026.2778308). *International Journal of Human–Computer Interaction*. https://doi.org/10.1080/10447318.2026.2778308
