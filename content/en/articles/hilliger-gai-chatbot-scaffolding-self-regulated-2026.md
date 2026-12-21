---
title: "A GAI-Based Chatbot for Scaffolding Self-Regulated Learning"
created: "2026-12-21T14:19:29-05:00"
updated: "2026-12-21T14:19:29-05:00"
published: "2026-03-15"
type: article
authors: ["Isabel Hilliger", "Mar Pérez-Sanagustín", "Carlos González", "Esteban Villalobos", "Sergio Celis"]
venue: "Journal of Learning Analytics"
doi: "10.18608/jla.2026.9143"
source_url: "https://doi.org/10.18608/jla.2026.9143"
evidence_context: educational
page_kind: [design case]
research_method: [design and evaluation study]
methods: [design-based-research]
discipline: [learning sciences]
level: [higher ed]
audience: [instructors, researchers, educational technology developers]
foundations: [ai-literacy]
pedagogy: [self-regulated-learning, metacognition, scaffolding]
technology: [generative-ai, learning-analytics]
ethics: [privacy]
sources: ["raw/papers/hilliger-gai-chatbot-scaffolding-self-regulated-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [ai-literacy, cognitive-offloading, design-based-research, generative-ai, human-ai-collaboration, learning-analytics, metacognition, personalized-learning, privacy, scaffolding, self-regulated-learning, socratic-method]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Hilliger et al. (2026) report a three-year [[design-based-research|design-based research]] study asking how a [[generative-ai|generative AI]] chatbot can scaffold the full cycle of [[self-regulated-learning]] in [[higher-ed|higher education]]. Across three design cycles in a Chilean university course, an intervention that began as scheduled email and SMS planning prompts evolved into a web-based, course-integrated Socratic tutor with instructor-configurable prompts and a [[learning-analytics]] dashboard. Qualitative evidence from card sorting, cognitive walkthroughs and thematic analysis of session transcripts shows that students valued [[scaffolding]] tied to their existing study routines and course content, and that they wanted warmer, more personalized dialogue than generic assistants provided. Engagement was uneven: only a minority of enrolled students used the final version, and most of those interacted briefly. The authors treat [[metacognition]] and dialogic competence, supported by explicit [[ai-literacy]] instruction, as prerequisites for productive use. The study does not test causal effects on learning outcomes, and students' data-[[privacy]] concerns shaped their willingness to interact.

## Key Findings
1. Students wanted reflective prompts to be personal and concrete, and they judged generic text-only messages as hard to interpret and act on.
2. Visual indicators and timely reminders made planning prompts easier to interpret and act upon.
3. A chatbot on an unfamiliar messaging platform lost users once the novelty faded and the tool sat outside course workflows.
4. Students expected warm, conversational and context-aware responses, and they likened the ideal interaction to a human tutor.
5. In the final web version, students used the [[socratic-method|Socratic tutor]] mainly as a study aid for required readings and to learn study methods.
6. Perceived value depended on course integration, instructor-designed prompts and alignment with learning activities rather than on the model alone.

## From scheduled prompts to a course-integrated tutor
The project, a [[design-based-research|design-based research]] effort, ran between 2022 and 2024 and targeted one phase of self-regulated learning per cycle: planning, task execution and post-task reflection. In the first cycle, students at two contrasting institutions received reflective planning prompts by email or SMS. Card sorting in three of the four participating courses showed that text-only messages with dates or absolute scores were insufficient. Students wanted visual indicators and timely reminders. The second cycle moved content generation to a chatbot: a Telegram bot powered first by GPT-3.5-Turbo and later by GPT-4, seeded with course dates and readings that the instructor updated weekly. Cognitive walkthroughs with 12 participants found the bot easy to use for administrative questions but abandoned within weeks by most users, since Telegram was not part of their routine. The third cycle replaced Telegram with a standalone web application built on the Assistants API with GPT-4o-mini. Instructors designed activities that the system converted into prompts constraining the model to act as a tutor, could set tone as friendly, informal or formal, and could inspect dialogue through a dashboard with four tabs: Conversation Stats, Student Stats, Engagement and Raw Data.

## Uneven engagement and the dialogic gap
Adoption in the third cycle was selective. Of the 34 students enrolled in the course, 15 interacted voluntarily with the chatbot. A small subset (8 out of the 15) interacted continuously across the semester, producing on average 23.6 messages and 10.9 conversational runs. The remaining seven out of the 15 averaged 1.3 messages and almost no conversational runs. Five out of the eight active users took part in the cognitive walkthroughs. Where students did adopt the tool, the Socratic design did not always survive contact with their habits: they used it as a subject-specific study companion to clarify required readings, prepare with classmates and learn study methods, without following the intended questioning sequence. The authors identify dialogic competence, the ability to sustain purposeful exchange with a model, as a precondition for meaningful use, and they locate it in AI literacy beyond technical familiarity: prompting, goal setting and reflective questioning. Students also wanted emotional warmth and likened good interactions to a human tutor, which the authors note raises the risk of [[cognitive-offloading]]. Mobile was preferred, and students asked for LMS integration and audio interaction.

## What the study adds
Most chatbot studies support one or two phases of self-regulated learning; this design spanned all three by advancing its phase-specific intervention each cycle. It also documents the instructor's role in AI-mediated reflection, though instructors were not study participants and the claims rest on student accounts. The authors draw four design principles from the process: [[personalized-learning|personalization]] that responds to context in real time, warm conversational language, integration into platforms students already use, and embedded course content and assessment links. They describe the final system as a form of [[human-ai-collaboration]] in which the chatbot complements teachers. Evidence of benefit remains indirect: the study did not aim to show causal effects on self-regulated learning.

## What this means for practice
- **Instructors.** Design chatbot activities around specific readings and self-regulated learning phases, set tone and answer disclosure deliberately, and teach prompting and reflective questioning explicitly.
- **Educational technology developers.** Build inside platforms students already use and embed course materials; unfamiliar platforms discouraged uptake, so [[educational-technology-developers|teams building educational tools]] should reduce the number of new logins.
- **Instructional designers.** Sequence activities so that planning, execution and reflection prompts reinforce one another and connect to assessment.
- **Learning analytics designers.** Pair dialogue indicators such as message counts and conversation duration with transcript access, and treat summary metrics as entry points for instructor sense-making.
- **Researchers.** Move beyond descriptive indicators toward process models and quasi-experimental designs in large standardized courses, as the authors recommend.

## Limitations
- The sample was relatively small and homogeneous, which the authors note limits generalizability.
- Use was often short-term and concentrated around assessment periods, so sustained effects remain unknown.
- Students' existing study habits and digital preferences shaped both depth and frequency of engagement.
- Delayed responses, occasional inaccuracies and the absence of multimodal features affected user experience.
- Instructors were not directly studied as participants, so claims about their role rest on student perceptions.
- The design establishes potential and design lessons, not causal effects on self-regulated learning or learning outcomes.

## Citation

Hilliger, I., Pérez-Sanagustín, M., González, C., Villalobos, E., & Celis, S. (2026). [A GAI-Based Chatbot for Scaffolding Self-Regulated Learning](https://doi.org/10.18608/jla.2026.9143). Journal of Learning Analytics, 13(1), 74-88.
