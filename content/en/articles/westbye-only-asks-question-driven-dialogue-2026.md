---
title: "When AI only asks: how question-driven dialogue shapes prewriting in the classroom"
created: "2026-12-21T18:45:37-05:00"
updated: "2026-12-22T07:40:10-05:00"
published: "2026-02-09"
type: article
authors: ["Anne Katrine Westbye", "Harald Eriksen", "Marte Blikstad-Balas"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1740044"
source_url: "https://doi.org/10.3389/feduc.2026.1740044"
evidence_context: educational
page_kind: [evaluation]
research_method: [case study]
methods: [qualitative-research]
discipline: [writing education, learning sciences]
level: [secondary]
audience: [instructors, researchers, instructional designers, educational technology developers, faculty developers]
foundations: [agency, cognitive-offloading]
pedagogy: [student-ai-interaction, socratic-method]
technology: [generative-ai, conversational-ai]
sources: ["raw/papers/westbye-only-asks-question-driven-dialogue-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
  - model: "openai/gpt-6"
    role: revision
    date: "2026-12-22"
    agent: "Codex"
connected_concepts: [agency, cognitive-offloading, conversational-ai, generative-ai, metacognition, prompt-engineering, qualitative-research, scaffolding, socratic-method, student-ai-interaction, transfer-of-learning, writing-education]
source_depth: full text
verified: [citation, numbers]
assessment: [dialogic-feedback]
---
> **Synthesis:** Westbye et al. (2026) examine how a question-only [[generative-ai|generative AI]] [[conversational-ai|chatbot]] shapes prewriting dialogue among lower-secondary pupils in Norway. The exploratory qualitative study analyzes question-response pairs from a single class as [[student-ai-interaction|student-AI interaction]] unfolded during prewriting, using [[qualitative-research|reflexive content analysis]]. The chatbot asked one question at a time and refused to generate text, which made the [[agency|agency]] and [[cognitive-offloading|cognitive offloading]] of planning visible in talk. Pupils took up the questions in three dominant patterns: stable descriptive engagement, negotiated relevance, and stalled or fragmented exchanges. Sensory and memory questions often anchored attention in concrete experience, while reflective questions worked mainly when grounded in that detail. The authors conclude that the value of question-only support lies in how pupils inhabit the dialogic space it creates; the same constraint that sustained elaboration for some pupils produced resistance, minimal uptake, or attempts to bypass prewriting in others, and [[socratic-method|Socratic questioning]] is not uniformly productive. Some pupils need teacher or peer support to remain in the dialogue.

## Key Findings
1. Sensory and memory questions most often moved pupils from generic place labels into concrete, experience-based description.
2. Detail-sustaining follow-ups kept dialogue open and elicited further description.
3. Reflective questions were productive mainly when pupils had already articulated concrete detail to build on.
4. Idea-generation prompts reopened stalled talk but rarely produced sustained elaboration.
5. Pupils' dialogues clustered into stable descriptive engagement, negotiated relevance, and stalled or fragmented engagement.
6. Resistance could stabilize dialogue when it redirected focus, or undermine it when pupils rejected the task frame or the value of prewriting.

## How the constrained dialogue worked

One lower-secondary school in rural Norway supplied 17 pupils in an 8th-grade language arts class. In February 2025 they spent a 45-min lesson with "Friendly Wilma," a GPT-4o chatbot. A start instruction pupils pasted into the chat overrode the teacher's system prompt: ask one question at a time, encourage elaboration, and never produce text for the pupil. Pilot work showed the refusal broke down when it lived only in the system prompt but held when visible, so the authors treat the start prompt as a design element. Dialogues were coded turn by turn for functional content and interactional moves (Align, Extend, Resist, Reframe, Defer); the analysis covered 201 question-response pairs across the 17 dialogues.

## Three ways pupils took up the questions

Stable descriptive engagement appeared in Christine and Turid. Christine began with "nothing special" but, asked what she could see, hear, or smell, produced red wooden walls, bark after rain, and a sledding hill; sensory noticing led into memory.

Negotiated relevance described pupils who pushed back and re-engaged once the question fit their intentions. Nora corrected assumptions and met abstract prompts with "I'm not a weather expert," then resumed extended description once questions returned to concrete places. Frida rejected the proposed focus ("I do not want to write about Skognes. I want to write about Furuvik") and elaborated once it shifted. Anette's dialogue showed the fragile version: after sensory description, she challenged prompts' relevance and the chatbot's role, once demanding that it write the text. Kasper sought summaries and examples, treating prewriting as an obstacle to a product.

Stalled or fragmented engagement appeared in Tina and Ingrid. They complied but answered with labels such as "normal house" or "calm and boring," keeping dialogue open without deepening it. These interactional achievements could shift within one conversation.

## What the findings add

Cognitively, the chatbot acted as a retrieval cue: it asked pupils to notice, remember, and name, not to receive descriptions of trees or wind. The authors describe this as redirecting cognitive offloading rather than removing it. The [[scaffolding]] supplies direction without content and externalizes monitoring, while the [[metacognition|metacognitive]] work of testing ideas stays with the pupil.

Sequencing mattered: reflective questions were often too abstract early on. Ole answered a question about the sea's sounds and smells with "Did nothing," then responded to similar prompts later after recalling beach memories. Sensory questions elicited sensory responses in 15 of 30 coded cases, memory questions elicited recollection in 16/32, and detail-sustaining follow-ups elicited further description in 38 of 57 turns.

This connects to [[writing-education|writing education]] and sociocultural accounts of mediated action. Refusing to generate text makes authorship unavoidable: pupils cannot offload composition. Yet a stable boundary is necessary, not sufficient. The same constraint sustained Christine and stalled Tina, which is why the paper moves from question types to interactional patterns. It makes prewriting an object of analysis and treats agency as negotiated turn by turn, an analytic generalization about dialogue under constraint.

## What this means for practice

- **Instructors.** Frame the activity first: explain that the tool asks but will not write, and why that boundary matters for authorship.
- **Instructors.** Sequence prompts from concrete detail toward reflection, and read stalls as negotiation; some pupils need teacher or peer support.
- **Educational technology developers.** Make the refusal to write visible in the dialogue and stable across turns; a hidden system rule is not reliable, so [[educational-technology-developers|teams building educational tools]] should expose the constraint in the interface.
- **Faculty developers.** Help teachers treat [[prompt-engineering|start-prompt design]] as instruction; generic prompts produce generic responses or stalled talk.
- **Researchers.** When studying [[dialogic-feedback|dialogic feedback]], trace how a learner responds and how the next question changes. A count of questions alone can hide stalled exchanges.

## Limitations

- Single case: one school, 17 pupils in one 8th-grade class, with no baseline writing assessments or demographic data beyond age and gender.
- Only prewriting dialogue was analyzed; texts were collected but not examined, so claims about writing quality or learning cannot be made.
- The first author coded all dialogue without inter-rater reliability and also observed the session.
- All pupils used an identical start prompt, one descriptive task, and a single 45-min session in a high-access, process-writing context.
- No delayed or independent-writing measure was included, so internalization and [[transfer-of-learning|transfer]] remain untested.
- Persistent encouragement after brief responses lacked a clear exit condition, sometimes producing repeated follow-ups and stalled interaction.

## Citation

Westbye, A. K., Eriksen, H., & Blikstad-Balas, M. (2026). [When AI only asks: how question-driven dialogue shapes prewriting in the classroom](https://doi.org/10.3389/feduc.2026.1740044). Frontiers in Education, 11, 1740044.
