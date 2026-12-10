---
title: "Beyond operational skills: Teachers' AI knowledge and interactions with generative AI in lesson planning"
doi: "10.1016/j.caeo.2026.100371"
created: "2026-08-16T10:55:19-04:00"
updated: "2026-12-10T06:48:04-05:00"
type: article
foundations: [ai-literacy, learning-design, teacher-role]
technology: [generative-ai]
methods: [mixed-methods-research]
audience: [instructors, faculty developers, administrators]
sources: ['raw/papers/teachers-ai-knowledge-genai-lesson-planning-2026.md']
confidence: high
discipline: [teacher education]
level: [k 12]
pedagogy: [tpack]
page_kind: [evaluation, framework]
research_method: [survey, thematic analysis]
contributors: [editor]
ai_assist:
  - model: "deepseek/deepseek-v4.1-flash-1017"
    role: revision
    date: "2026-12-10"
    agent: hermes-agent
source_depth: full text
---

> **Synthesis:** Velander (2026) put 75 K–12 teachers through two in-person workshops and compared three views of the same people: what they said AI competence means (a questionnaire, 61 responses), what they actually did while planning a lesson with a GPT-4o-based chatbot (about 1,300 prompt–response pairs), and what they concluded afterwards (17 group SWOT reflections). The three views disagree in a specific way. Teachers describe [[ai-literacy|AI literacy]] mostly as operational competence — knowing how the system works, prompting well, fitting it into [[learning-design|lesson design]] — and almost never as ethical judgment. In the logs, though, more than half their turns simply asked the model to produce content, and only about a quarter showed high interactional [[agency|agency]]; sessions ran about four prompts, with the model writing far more than the teacher. Velander reads this not as a knowledge deficit but as a targeting problem for [[teacher-education|teacher education]]: teachers can talk about integration while enacting delegation, and the [[tpack|I-TPACK]] framework they were coded against has no slot for the relational question of who is doing the intellectual work.

## Key Findings

1. **Teachers talk about AI knowledge in operational and pedagogical terms.** Asked what they need to know, most named how the system works, how to prompt, and how to use it in planning and assessment. Ethical knowledge was the least articulated domain, named by only a handful of respondents.
2. **In practice, they handed the work over.** More than half of coded teacher turns were task delegation — direct requests for a plan, a text or materials with no further refinement — against roughly a sixth that negotiated or reshaped what the model produced. About two-thirds of prompts counted as low interactional agency.
3. **Sessions looked like one-shot generation, not dialogue.** Planning sessions averaged four prompts, and the model's replies were substantially longer than the teacher's turns. Teachers used the chatbot as a content producer even when the workshop positioned it as a partner.
4. **The capability to negotiate existed, but it was not the default.** Where teachers did negotiate, they did it well: narrowing the model's scope to pupils with maths difficulties, or redirecting an English lesson about the Bronze Age toward Swedish trade history. The move was available; the setup did not call it out.
5. **Ethics appeared as a worry rather than as knowledge.** Ethical concerns were rare in the questionnaire, whose respondents described competence technically, and prominent in the post-workshop reflections, where groups listed bias, cheating, student-work integrity and manipulation as weaknesses and threats. Teachers could see the risks without having integrated them into a professional knowledge base.
6. **Benefits clustered where the framework expects them: pedagogy.** Teachers valued the tool as a time saver, a "sounding board", and support for differentiation and [[personalized-learning|personalized learning]]. Challenges were equally practical — unreliability, hallucinations, review time — and included "unreflective cognitive offload" and a feared loss of "the gut-feeling or human nuance".
7. **Some of what teachers noticed does not fit the framework at all.** SWOT reflections raised epistemological questions ("What is important knowledge?"), the homogenization of perspectives ("The common becomes even more common"), and shifts in professional role and autonomy. These are neither technical nor pedagogical nor strictly ethical, and Velander treats them as the relational dimension that [[tpack|I-TPACK]] cannot represent.

## Three data sources, one question about knowledge in use

The study was designed around a gap in the literature rather than a gap in the literature's vocabulary: most work on teacher AI knowledge asks teachers what they know, not what they do. Two workshops held in April and May 2025, recruited by open invitation through a Swedish university's outreach network, drew 60 and 15 teachers — an experienced group, with about half reporting more than twenty years in the classroom and 4.9% who had never tried [[generative-ai|GenAI]] at all. Before the workshop, a questionnaire captured familiarity, current use and how teachers conceptualize AI-related professional knowledge. During it, teachers spent roughly ninety minutes planning a lesson with a GPT-4o-based [[conversational-ai|chatbot]]; their conversations were logged as approximately 1,300 prompt–response pairs. Afterwards, 17 groups produced SWOT [[reflection|reflections]].

The analysis treats each source differently, which matters for how much weight any single frequency deserves. Questionnaire and SWOT material was coded deductively against I-TPACK, with residual segments analyzed inductively so that themes outside the framework were not simply dropped. The interaction logs were coded with a collaborative [[problem-solving|problem-solving]] framework adapted from earlier teacher–AI research, which classifies each teacher turn by how much epistemic responsibility it keeps or gives away. A second researcher reviewed about 15% of the coded material for interpretive agreement; no formal inter-coder coefficient was calculated. Frequencies throughout are descriptive patterns in this dataset, not estimates for a wider population.

## What delegation looks like in a prompt

The difference the study turns on is visible in individual turns. Delegation is a request that hands over the whole task: "Help me with a pedagogical plan in Swedish for year 6, please", or "write a text about the Bronze Age". Negotiation is a turn that keeps part of the judgment: "Pupils with maths problems", or a correction that the lesson should address how Sweden traded bronze for wool, skin and amber rather than the English example the model had picked. Shared understanding — "Do you think that a student in primary 3 is that good at using punctuation?" — sits between the two, checking alignment before more work is asked for. In these logs delegation outnumbered negotiation by more than three to one, and team-maintenance moves such as "Thank you, I feel that I have had enough information now" were rarer still.

The brevity compounds the pattern. A four-prompt session leaves little room for the iteration that would make the model a partner: one request, one long response, accept or stop. Velander's point is not that teachers lack the skill to do otherwise — the negotiation examples show they have it — but that the interaction defaults to generation unless something in the task or the training pushes against that default.

## Why the ethics gap is not just a training gap

Ethical knowledge sat at the edge of every data source. In the questionnaire it was the thinnest domain; in the SWOT it was among the most prominent, organized around bias, manipulation, reliability, student integrity, cheating, accountability and what teachers called "the common becomes even more common". The logs show the same asymmetry from the other side. Even where teachers later named those risks, their planning turns rarely followed up on a claim, challenged a biased output, or shaped the result jointly: the work stayed on task completion and content generation.

That is harder to explain as a vocabulary problem. Teachers who can name every risk still delegate in the moment, which suggests that [[teacher-role|teacher role]] in AI-mediated work is enacted through interactional positioning, not carried as a body of content that training can install. Velander's formulation is a non-linear relationship between articulated knowledge and enacted practice: knowledge is not applied to the interaction but negotiated inside it, and the negotiation leaves visible traces of who held epistemic authority.

That is also the study's argument about what I-TPACK can and cannot do. The framework usefully sorts what teachers say into technological, pedagogical, content and ethical domains, and it holds most of the benefits and challenges the groups raised. It has no place for the questions the groups kept asking anyway: what counts as important knowledge when generation is cheap, what happens to professional judgment when the same outputs circulate everywhere, and who is accountable when the teacher's contribution is mostly a prompt. Velander does not propose a new framework in its place. The claim is smaller and more useful: interactional positioning is a complement to knowledge frameworks, something to observe alongside what teachers report, because the two measures of the same teacher disagree in informative ways.

## What this means for practice

- **Instructors.** Treat the first prompt as a draft request, not a delegation: state the pedagogical intent, the class context and the constraint the output must satisfy, then work the response rather than accepting it. The negotiation moves in this study were short, specific and effective, which makes them teachable habits rather than advanced technique.
- **Faculty developers.** Build professional learning around teachers' own interaction logs. The articulated–enacted gap is invisible in a survey and obvious in a transcript, so a session that replays real prompts — delegation, shared understanding, negotiation — gives teachers the evidence their self-report cannot.
- **Faculty developers.** Give ethical reasoning its own place in the sequence instead of leaving it to the risk slide. Teachers raised integrity, bias and homogenization as threats after the fact; a task that asks them to decide what a model may not write for them turns the same concerns into professional judgment.
- **School leaders and administrators.** Fund structured AI training rather than counting on incidental learning. Most participants had picked up what they knew from news and social media, a third reported using AI in teaching and a quarter in planning, and the delegation pattern in the logs is what unsupervised experimentation looks like.

## Limitations

- Two workshops recruited 75 teachers through one Swedish university's outreach network, with voluntary participation, so the sample self-selected and is more experienced than the teacher population.
- The planning session was a situated elicitation — about ninety minutes with a specific chatbot — not a controlled intervention, so the four-prompt, delegation-heavy pattern may reflect the task and the clock as much as teachers' ordinary practice.
- All frequencies are descriptive; the study reports no inferential statistics, no effect sizes and no reliability coefficient, and a second coder reviewed only about 15% of the material.
- Interaction depended on one system, a GPT-4o-based chatbot configured for the workshop, so its response style and affordances may have shaped the delegation pattern; a different tool or configuration could elicit different positioning.

## Citation

Velander, J. (2026). [*Beyond operational skills: Teachers' AI knowledge and interactions with generative AI in lesson planning*](https://doi.org/10.1016/j.caeo.2026.100371). *Computers and Education Open, 10*, Article 100371.
