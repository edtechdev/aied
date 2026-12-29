---
title: "QGen: Dynamic AI Question Generation During Live Classroom Lectures"
created: "2026-12-29T04:18:00-05:00"
updated: "2026-12-29T04:18:00-05:00"
published: "2026-12-27"
type: article
authors: ["Jones, B.", "Purwanto, E.", "Ma, T."]
venue: "arXiv preprint cs.HC (HAI '26)"
doi: "10.48550/arXiv.2612.43393"
source_url: "https://arxiv.org/abs/2612.43393"
evidence_context: educational
page_kind: [design case]
research_method: [user study]
methods: [mixed-methods-research, qualitative-research]
discipline: [cs education]
level: [higher ed, undergraduate]
audience: [instructors, instructional designers, educational technology developers, researchers]
foundations: [agency]
pedagogy: [metacognition, scaffolding, student-engagement]
technology: [generative-ai, llm]
assessment: [automated-question-generation]
sources: ["raw/papers/jones-qgen-live-lecture-questions-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-29"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Jones, Purwanto, and Ma (2026) built QGen, a system that transcribes a live lecture and asks an [[llm|LLM]] to generate questions from the running transcript every few minutes, so students can view, vote on, and submit questions alongside the AI's. Across four second-year [[cs-education|computer-science]] lectures at a [[higher-ed|university]] in China, 215 surveyed students said the AI questions helped them see the material from other perspectives and sometimes prompted deeper questions. But some reported reduced [[motivation|motivation]] to form their own questions once the [[generative-ai|generative AI]] appeared to be asking, and voting showed peers' questions resonated more: student-submitted questions averaged 4.6 votes against 0.9 for AI questions. Students also wanted to steer the AI. The authors read asking questions as a [[metacognition|metacognitive]] and socially situated act and recommend designing AI as a reflective catalyst, using student interaction signals to align its questions with learners' needs rather than lecture content alone.

## Key Findings

1. **AI questions can widen students' view of the lecture.** Some students said seeing AI-generated questions helped them consider the material from different perspectives and reflect on what they did or did not understand.
2. **A complete-looking scaffold can suppress self-questioning.** Others reported lower motivation to ask their own questions, treating the AI as the questioner, while a few described the stream of AI questions as tunnel vision.
3. **Peers' questions drew far more votes than AI questions.** Student-submitted questions averaged 4.6 votes each against 0.9 for AI-generated questions, and the gap persisted when assessment and off-topic questions were removed.
4. **Students and the AI asked different kinds of questions.** Assessment-related and unrelated questions made up most of what students asked and none of what the AI asked; students leaned toward clarification while the AI leaned toward application.
5. **The AI questions lacked awareness of students' current needs.** Students described them as textbookish or too advanced and said classmates' questions reflected the real bottlenecks they faced in learning.
6. **Students wanted to steer the question generation.** Many asked for follow-up questions, controls over depth and topic, or the ability to point the system at parts they found confusing.
7. **The study is a deployment in one setting.** Four two-hour lectures and a post-deployment survey capture short-term perceptions, not changes in question-asking skill or learning outcomes.

## The system and the deployment

QGen was built as a technology probe rather than a finished product. It records the instructor's voice through a wireless microphone, transcribes it with OpenAI's Whisper model, and every two and a half minutes prompts GPT-5 nano with the cumulative transcript to generate up to three questions from a student's perspective. A mobile web interface lets students view the shared pool, submit their own questions, and vote on any question once; an instructor interface ranks questions by votes and allows marking them answered. Each question is labeled as student-written or AI-generated, without naming its author. The deployment covered four two-hour second-year lectures in an Introduction to Object-Oriented Programming in Java course at a university in China, taught to two class groups of 254 and 208 students over two weeks. In each lecture the instructor paused after 10 to 15 minutes, opened a Q&A window, and answered the two highest-voted questions relevant to the material. A survey after the four lectures drew 215 responses, and the authors also modeled vote counts and thematically coded open responses and question types.

## What students did and said

Across the four lectures students asked 84 questions and the AI generated 57, for 141 in all. Student questions averaged 4.6 votes each (SD 7.0) against 0.9 (SD 1.8) for AI questions; a negative binomial mixed model estimated 4.4 against 0.8 (p < .001). Assessment-related and off-topic questions accounted for 69.9% of what students asked and none of what the AI asked. Removing those, 26 student questions remained against 57 AI questions; the vote gap narrowed but held (2.1 against 0.9, p = .011), and the two sources diverged in type, with students more often asking for clarification and the AI more often asking application questions. In the open responses many students valued the AI questions as icebreakers that lowered the barrier to submitting a first question — one student compared it to having a question already on the screen — and as prompts to see the lecture from other angles. Others found peer questions more useful because they reflected "real bottlenecks" in understanding, and called AI questions too advanced, niche, or textbookish. A few said the AI's presence made them relax, and one said AI questions gave a clear thinking structure while limiting exploration.

## The tension between scaffolding and agency

The authors frame in-class question asking as a [[metacognition|metacognitive]], generative, and socially situated practice: a student must monitor understanding, identify a gap, and put uncertainty into an askable form. [[scaffolding]] makes inquiry directions visible, but the support has to be calibrated and eventually handed back to the learner; the [[student-engagement|ICAP]] framing suggests that reading AI questions supports active engagement while revising, extending, or debating them can support constructive and interactive engagement. The study's central tension follows: when the scaffold looks complete, students may treat it as a substitute for their own inquiry, which is a question of [[agency|student agency]] rather than of question quality. The authors therefore make three design recommendations for [[automated-question-generation|automated question generation]] in live classes: frame AI questions as partial starting prompts with invitations such as "What would you ask instead?"; use student interaction signals — their questions, votes, confusion markers, and follow-up requests — to align generation with what the class is struggling with, not just with lecture content; and give students explicit controls over question depth, type, and follow-up. They note that the observed misalignment may partly reflect QGen's current prompt and configuration rather than a limit of the approach.

## What this means for practice

- **Instructors.** When you display AI-generated questions, present them as starting points and ask students to improve on them; watch for students who stop forming their own questions because the AI is already asking.
- **Instructional designers.** Add a voting step over student and AI questions and use the ranking to decide what to answer first; it turns a Q&A window into a quick read on what the class actually needs.
- **Educational technology developers.** Feed students' own questions, votes, and confusion signals into question generation rather than lecture text alone, and keep the student-versus-AI label visible on every question.
- **Researchers.** Measure question-asking skill and agency over time, not just immediate perceptions; this study's survey captures how the deployment felt, not what it changed.

## Limitations

- One institution and four computer-science lectures in China; student norms around participation, technology comfort, and expectations of AI support may differ across disciplines, institutions, class sizes, and cultures.
- The instructor paced the Q&A windows and chose which questions to answer; other facilitation styles or strategies could produce different patterns of engagement.
- The study measured short-term classroom use and [[self-report-measures|self-reported]] perceptions; it did not measure longer-term learning outcomes, changes in question-asking skill, or shifts in student agency over time.
- QGen was a fixed prototype with one prompt and a two-and-a-half-minute generation interval, so the mix of question types and the misalignment with student needs partly reflect that configuration.
- Only 215 of the enrolled students completed the survey, and responses came from students self-reporting their reflections.

## Citation

Jones, B., Purwanto, E., & Ma, T. (2026). [*QGen: Dynamic AI Question Generation During Live Classroom Lectures*](https://doi.org/10.48550/arXiv.2612.43393). arXiv:2612.43393 [cs.HC]. HAI '26.
