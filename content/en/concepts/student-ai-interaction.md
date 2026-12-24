---
title: Student-AI Interaction
created: "2026-08-20T02:55:00-04:00"
updated: "2026-12-24T06:15:00-05:00"
source_updated: "2026-12-09T12:30:00-05:00"
type: concept
foundations: [cognitive-offloading]
pedagogy: [student-ai-interaction]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: revision
    date: "2026-11-13"
    agent: hermes-agent
  - model: meituan/longcat-2.5:free
    role: revision
    date: "2026-11-23"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: revision
    date: "2026-11-30"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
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
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-20"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-21"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: revision
    date: "2026-12-21"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-24"
    agent: hermes-agent
technology: [generative-ai, intelligent-tutoring, learning-analytics, llm, prompt-engineering]
audience: [learners]
level: [higher ed]
confidence: high
reviewed_by: [editor]
connected_concepts: [learners, human-ai-collaboration, student-experience, prompt-engineering, learning-analytics, cognitive-offloading, intelligent-tutoring, metacognition, agency, generative-ai, llm, ai-literacy]
connected_articles: [ai-chatbots-emotional-support-human-connection-2025, yan-cognitive-outsourcing-genai-assessments-2026, zou-is-this-a-trap-student-teachers-genai-2026, tutortrace-learner-behavioral-states-2026, student-ai-inquiry-types-cs2-2026, student-llm-interaction-taxonomy-review-2026, teacher-authored-prompts-student-ai-dialogue, constructing-epistemic-ai-literacy-student-ai-co-programming, dura-llm-cs2, li-dbagent-llm-educational-agent-cs-2026, isaza-chatgpt-engineering-prompting-2026, breideband-community-builder-cobi-2026, oppenheimer-llms-collaborative-learning-partners-2026, vahedian-children-attitudes-ai-chatbot-2026, student-reception-genai-analogies-computing-2026, naim-bypass-offload-scaffold-llm-learning-2026, ai-tutor-modality-randomized-field-experiment-2026, context-prompts-physics-assignments-2026, three-pathways-student-ai-interaction-2026, porcaro-ai-grading-benchmark-2026, shen-ai-skill-formation-2026, cs-students-llm-conceptualizations-prompting-2026, burke-ai-proliferation-college-students-replication-2026, richter-generative-ai-appropriation-comparative-2026, sacerdote-panel-survey-ai-higher-ed-2026, huang-ai-discrepancy-profiles-engagement-2026, jabali-palestinian-chatgpt-critical-thinking-2026, juan-genai-social-interactivity-shared-agency-2026, ye-ai-verification-burden-academic-exhaustion-2026, oberg-feeling-ai-emotions-2026, lin-longitudinal-emotional-engagement-ai-2026, park-ai-literacy-genai-scientific-practices-2026, conradty-students-conceptions-about-science-classrooms-2026, christine-destefano-understanding-generative-divide-faculty-student-2026, saqr-human-collaboration-obedient-often-clueless-2026, zhuang-conversation-openings-student-ai-2026]
---

> **Student-AI interaction** — the patterns, processes, and cognitive work in how [[learners|learners]] engage with [[generative-ai|generative AI]] systems during learning and [[problem-solving|problem solving]]. [[research-methods-aied|Research]] here characterizes what students ask of AI, how prompts and dialogues evolve, and how interaction quality relates to [[learning-gains|learning outcomes]], [[cognitive-offloading|cognitive offloading]], and [[agency|agency]].

## Questions to Consider

- Think about the last few prompts you (or a student) wrote to an AI. Would you describe most of them as asking for the answer, or asking the AI to explain, probe, or evaluate? What do you suspect that pattern does to learning?
- The research finds that a small subset of question types accounts for most student inquiries, and that the questions change as a task progresses. Why do you think students' questioning narrows, and what does that suggest about how they're using the tool?
- Do shallow, answer-seeking prompts reduce learning and encourage over-reliance, while reflective, verification-oriented interaction builds understanding? What do you think separates a 'good' prompt from a 'bad' one — and is that the student's responsibility or the tool's design?
- If interaction quality is shaped by task context and scaffolding rather than being a fixed trait of the student, how might a course or tool be redesigned to invite a wider, more productive range of inquiry?
- How would you know whether a student's fluent AI dialogue reflects genuine learning or just skilled delegation — and what would you check to find out?

## Introduction

Student-AI interaction is the observable surface of learners' [[student-engagement|engagement]] with generative AI — the questions they pose, the prompts they write, the way they negotiate and verify AI output, and how those patterns shift across task stages and over time. It sits at the intersection of [[student-experience|student experience]], [[prompt-engineering|prompt engineering]], and [[learning-analytics|learning analytics]], and is central to debates about whether AI use in education represents genuine learning or [[cognitive-offloading|over-reliance]]. Where [[human-ai-collaboration|human AI collaboration]] frames the high-level division of cognitive labor between people and models, student-AI interaction is the concrete, measurable enactment of that relationship — the specific inquiries, prompts, and negotiation moves learners make moment to moment.

[[conradty-students-conceptions-about-science-classrooms-2026|Conradty et al. (2026)]] asked 841 secondary students in four languages to describe an ideal classroom AI and sorted their answers into three role repertoires: tutor, coach, and companion. Tutoring centered on explanation and hints, coaching on personalization and study organization, and companionship on relational, emotional, and ethical support. Students paired each role with purposes they valued, and most drew a boundary between support and improper delegation, expecting explanation and feedback while leaving the thinking to themselves.

The interaction is not always instrumental. Boyd and Markowitz's machine-integrated relational adaptation model separates AI as a *relational partner*, where the learner engages the system directly, from AI as a *relational mediator*, where the system reshapes communication between people ([Boyd & Markowitz, 2026](https://doi.org/10.1177/17456916251404394)). The second is the less visible case, as when an AI drafts feedback that a student then reads as their instructor's voice. The model is a framework rather than a finding, and it was not tested in a classroom. It still names a distinction interaction research tends to fold together, because a companion-shaped tutor and a mediator that filters peer or instructor communication raise different questions about trust and dependence.

Emotions are part of that interaction surface. In a survey of 8,021 students and 20 focus groups with 79 students, Oberg et al. (2026) found optimism and excitement mixed with skepticism, worry, relief, guilt, and vigilance around AI ([[oberg-feeling-ai-emotions-2026|Oberg et al., 2026]]). Those feelings attached to learning, assessment, and creativity and voice, and students described policing themselves against institutional ideals of hard work and authenticity.

The emotional register differs when the audience is the model. In two graduate education courses, [[lin-longitudinal-emotional-engagement-ai-2026|Lin et al. (2026)]] found ChatGPT-directed posts carried more negative emotion than peer-directed posts, driven by anger (d = 0.80) and disgust (d = 0.62), while fear and sadness did not differ. Task frustration appeared more than vulnerability, and 37.7% of ChatGPT-directed posts softened criticism, compared with 11.5% of peer-directed posts using direct complaint. The authors read the pattern as selective disinhibition in a visible forum, not a stable student trait.

Faculty and student AI worlds also diverge within one campus. [[christine-destefano-understanding-generative-divide-faculty-student-2026|DeStefano, Hackney, and Moskal (2026)]] surveyed 3,164 students and 166 faculty at a large R1 university in the southeastern United States. Most students reported familiarity with generative AI concepts while nearly half did not use the tools for academic work, and most had received no formal classroom instruction; faculty reported comparable familiarity but far more skepticism about learning impact and asked for help with assessment design, academic integrity, and AI literacy.

### What students ask AI

- **Refusal is an interaction configuration, not an absence of use.** [[silverdal-distributed-authorship-swedish-writing-2026|Silverdal, Hermansson, and Lindgren (2026)]] recorded three upper-secondary students writing the same Kafka-inspired story with GenAI and mapped three distinct assemblages from the recordings: authorship delegated to the model, reciprocal critical co-writing, and an explicit "AI and I—no thanks" configuration in which the student reorganized their writing practice away from the tool. The finding is that the *same* assignment, room and tool produced all three, and much of what separated them sat in the moments between prompts — pauses, reformulations, hesitation before accepting a suggestion — which a chat log alone does not capture.
A core strand of research measures the **types and quality of student inquiries**. Studies apply taxonomies of question types — for example the Graesser et al. 18-type taxonomy — to classify student-AI interactions, often using few-shot classifiers to scale the analysis across hundreds or thousands of interactions. Evidence indicates that a minority of question types produces the bulk of student inquiries, and that the questions students ask **shift markedly over the course of a task** (e.g., [[student-ai-inquiry-types-cs2-2026|Amoozadeh et al. (2026)]]). This task-dependence matters: interaction quality is not a fixed trait of the student but is shaped by problem context, [[scaffolding|scaffolding]], and the affordances of the AI tool. At the youngest ages, [[vahedian-children-attitudes-ai-chatbot-2026|Vahedian Movahed & Martin (2025)]] found children (ages 6–14) actively tested a [[conversational-ai|chatbot]]'s credibility by posing known-answer questions (e.g., "how big is a t rex") — an expression of epistemic self-agency. The modal child asked only 1–3 questions and a standout first-grader asked 21, underscoring how developmental and individual variation shapes the questions learners pose.

The taxonomies themselves do not yet agree: across 46 categorizations from 33 studies, similar labels name different phenomena, so the review proposes the *interaction episode* — a goal-directed, temporally bounded exchange — as a unit spanning knowledge acquisition, evaluative feedback, strategic guidance, dialogic inquiry, artifact refinement, and co-regulation ([[student-llm-interaction-taxonomy-review-2026|Borchers, Jansen & Weidlich (2026)]]).

Complementing these taxonomy studies, [[yan-cognitive-outsourcing-genai-assessments-2026|Yan et al. (2026)]] characterize the *dialogue form* of student inquiries. Among 38 [[undergraduate-education|undergraduates]] completing unsupervised argumentative essays, 76.32% used a single-turn ask–get-answer–stop pattern — typically pasting the assessment title without specifying their needs and resubmitting identical prompts when dissatisfied — and 78.94% touched [[generative-ai|GenAI]] only at the start (ideas, background) or end (polishing, length) of a task, keeping it separate from reading and independent [[writing-education|writing]]. Only 23.68% sustained iterative back-and-forth dialogue with follow-up questions and their own reasoning. The authors place these patterns on a spectrum from **cognitive outsourcing** to **cognitive reallocation** — the GenAI-era analogue of surface versus [[metacognition|deep approaches]] to learning — noting that most students conceived the tool as an upgraded search engine, which constrained them to the outsourcing end.

Reframing these patterns as epistemic work, an analysis of 200 co-programming chat sessions found 78.8% of student–GenAI interactions ran on non-mastery aims and strategies such as outsourcing or verification-seeking, and only 11.1% coupled mastery-oriented aims with epistemic justification ([[constructing-epistemic-ai-literacy-student-ai-co-programming|Wu (2026)]]).

A counter-case to the dominant answer-seeking pattern comes from a hints-only syllabus-retrieval chatbot. Across 29 secondary science groups, [[park-ai-literacy-genai-scientific-practices-2026|Park et al. (2026)]] coded 724 prompt assignments as mostly epistemic work: 39.92% epistemic metacognition and 36.33% epistemic cognition, rather than fact retrieval. Group interaction networks separated by inquiry design and classroom but explained only 3.89% of residualized perceived-literacy gain, so the design of the activity and tool constrained the exchange.

Coding 50 sampled exchanges gives a three-way typology of the same behavior: [[three-pathways-student-ai-interaction-2026|Zahra (2026)]] classified 46% as Passive Review, where the model acts as an oracle and output is accepted with little scrutiny, 18% as Direct Question, and 36% as Strategic Dialogue, pairing the distribution with a constraint-first design argument (kappa = .48 between coders). A seven-assignment survey of 211 computing students reaches the same conclusion from the other direction: [[student-llm-use-cs-subfields-2026|Nizamani et al. (2026)]] measured LLM adoption from 89.6% in algorithms to 15.2% in software engineering and attributed the spread to assignment complexity, verifiability and scaffolding rather than to the subfield.

### Interaction quality and learning

A complementary strand links the *form* of interaction to learning. Shallow or habitually narrow prompts (asking AI to produce the answer rather than to explain, probe, or evaluate) are associated with reduced learning and increased over-reliance, whereas reflective, verification-oriented interaction supports [[metacognition|metacognition]] and durable understanding. This connects student-AI interaction directly to [[intelligent-tutoring|intelligent tutoring]] design: systems can be built to invite a wider, more productive range of inquiry and to scaffold question-asking rather than merely answering. Interaction need not run through answer-seeking prompts at all — when AI critiques students' own work, the exchange becomes a reflective, verification-oriented dialogue. In [[oppenheimer-llms-collaborative-learning-partners-2026|Oppenheimer, Cash & Connell Pensky (2025)]], learners' responses to [[llm|LLM]] essay [[feedback|feedback]] showed reflection in 92.7%, acceptance in 93.6%, and active rebuttal of LLM claims in 87.8% of cases (inter-rater κs = 0.81–0.89), and their response-to-[[ai-feedback-quality|feedback quality]] improved across iterations as a learnable skill. The reflective side of interaction need not run through direct prompting — in [[breideband-community-builder-cobi-2026|CoBi]], students engaged with classroom-level AI [[visualization|visualizations]] of their own [[collaborative-learning|collaborative]] speech and deliberated over when the AI's classifications seemed off. That turned apparent misclassifications into opportunities for calibrating their understanding of the AI's capabilities and limits ([[trust-calibration|trust calibration]]) rather than purely accepting its output. The link between interaction form and learning has a limit, though: [[page-cognitive-partnership-cycle-human-ai-2026|Page (2026)]] separates *conversational iteration* from *cognitive iteration* on the ground that a learner can refine an output across many turns while the mental model behind it stays unchanged. The evidence of learning is therefore a change in the learner's cognitive position rather than the length or fluency of the exchange — turn count is not a proxy for engagement depth.

**Who students work with changes the network, not only the chat.** In a 28-student graduate statistics course using a documented Human–GenAI scaffold across seven assignments, three interaction profiles emerged: students working with peers and GenAI, peer collaborators with occasional GenAI help, and students who worked alone until late GenAI use. GenAI sat at the center of the class network, and students with more direct connections earned higher assignment and project scores ([[juan-genai-social-interactivity-shared-agency-2026|Juan et al. (2026)]]).

The interaction, not the tool, fixes the pathway: in a field experiment with nearly 1,000 high-school [[math-education|mathematics]] students, unrestricted GPT-4 raised practice scores 48% but cut unassisted exam scores 17%, while the same model restricted to teacher-designed hints raised practice 127% and largely erased the deficit ([[naim-bypass-offload-scaffold-llm-learning-2026|Lee, 2026]]).

Grading the student's reply rather than the question adds the missing half of that picture. An uptake framework built from accountable-talk research codes each student response to an AI turn from Level 0 (no uptake, subject changed) through Level 1 (repetition, restatement, acknowledgment) and Level 2 (clarification, elaboration, building, pressing for reasoning, challenge) to Level 3 (connecting to another concept, hypothesizing, applying the principle).

Applied to 112 student-initiated exchanges with 18 [[undergraduate-education|undergraduates]] in a thermodynamics tutor, 71.4% of responses reached Level 2 and 11.6% Level 3, Level 1 was rare at 3.6%, and 13.4% showed no uptake; the distribution describes the quality of initiated dialogue, not the base rate across all 648 logged interactions ([[kim-student-questioning-physics-tutoring-2026|Kim & Jho, 2026]]). The same study shows why the unit matters: a bare confirmation from the tutor was enough to trigger a student to extend the concept to an Einstein solid, a Level 3 move that no question taxonomy would record.

What the student takes the tool to be sorts the exchange more sharply than their [[motivation|motivation]] does. Across 120 logs from 24 Chinese undergraduates, replacement-tool logs contained no evaluation or elaboration at all (0.0% of each) and gave 46.9% of messages to planning, while collaborator logs put 82.4% of messages in monitoring, evaluation and elaboration and were the only group to show a complete six-step chain. Role also tracked motivation closely (Cramér's V = 0.58), so a dialogue's metacognitive profile marks what the student made of the tool in that conversation, not a stable learner trait ([[cui-motivation-roles-metacognitive-genai-2026|Cui et al., 2026]]).

A controlled coding task puts outcome numbers on those interaction types. [[shen-ai-skill-formation-2026|Shen and Tamkin (2026)]] randomized 52 working developers to learn an unfamiliar Python library with or without a GPT-4o assistant and coded every query against screen recordings. Six patterns emerged, and the three that kept the learner doing cognitive work scored far above the three that transferred it: conceptual inquiry only (65%), hybrid code-explanation (68%), and generation-then-comprehension (86%), against AI delegation (39%), progressive reliance (35%), and iterative AI debugging (24%). Delegation was the fastest pattern at 19.5 minutes; debugging through the assistant was both slower (31 minutes) and worst. The ordering says the decisive move is whether the exchange develops the learner's model or replaces it.

Whether students prompted effectively, not how much, tracked success: AI Query Efficiency and AI-Driven Problem-Solving were the strongest predictors of academic performance across 128 engineering students, and stayed significant after controlling for GPA ([[isaza-chatgpt-engineering-prompting-2026|Isaza Dominguez et al. (2026)]]).

Behavioral context is a separate signal from the question itself: in TutorTrace's four deployments (480 learners, ~180,000 IDE events), conditioning help on a learner's recent behavioral state cut intervals between queries with no independent work from 50.0% to 20.7%, and imminent queries were predictable from behavior alone (AUROC = .726) ([[tutortrace-learner-behavioral-states-2026|Barron et al. (2026)]]).

Density is not the mechanism: alternating students between voice and text nearly doubled dialogue turns per minute (1.34 versus 0.75) without changing weekly mastery, and the authors read the typed channel's median 26-second deliberation before the first keystroke as the encoding act itself ([[ai-tutor-modality-randomized-field-experiment-2026|Yang, Van Alstyne and Dellarocas (2026)]]).

A verification loop can still stay shallow: lag sequential analysis of a four-week LLM-agent deployment in an undergraduate database course found a significant Query–Evaluation–Query cycle, yet strong self-transition loops within lower-order states and only 3.92% of interactions reaching higher-order cognition ([[li-dbagent-llm-educational-agent-cs-2026|Li et al. (2026)]]).

- **Verification behavior tracks how visible the error is, not how productive the exchange is.** [[huang-ai-discrepancy-profiles-engagement-2026|Huang et al. (2026)]] ran a within-participant experiment in which 240 undergraduates each completed three tasks against a DeepSeek tutor, in accurate, subtly wrong and obviously wrong conditions, producing 720 task-level observations. Explicit challenge of the target claim rose from 10.3 to 49.6 to 83.2 percent across the three conditions, yet the obvious error was the least enjoyable (4.24 against 5.35 on a seven-point scale) and the subtle error drew the most elaboration (33.2 against 18.0 percent). The study measured no retention or [[transfer-of-learning|transfer]], so pushing back marks a visibly wrong answer rather than a better exchange.

Verification also carries a cost that the depth of a loop misses. In a three-wave survey of 538 Chinese university students, contradiction between AI claims was the output feature most associated with verification burden and interaction fragmentation, and verification burden tracked cognitive overload more closely than fragmentation did; emotional exhaustion was the strongest direct correlate of disengagement ([[ye-ai-verification-burden-academic-exhaustion-2026|Ye and Zhao (2026)]]).

Conversational disengagement has its own taxonomy — mocking, ghosting, mirroring, withholding, false answering — and across 246 middle-school maths dialogues only withholding persisted rather than resolving, so the damaging pattern is failure to recover ([[rho-disengaged-conversational-behaviors-2026|Rho et al. (2026)]]).

Bernstein and Sibia (2026) document an iterative-filter pattern in how CS2 students handle GenAI explanations ([[student-reception-genai-analogies-computing-2026|Bernstein et al., 2026]]): they cross-reference against lecture notes, demand provenance ("I would be a lot more doubtful... without one"), and probe with follow-up questions for inconsistency rather than issuing a single accept-or-reject judgment. Students also read explanations for whose knowledge and background they assumed — assumed [[prior-knowledge|prior knowledge]] beyond the syllabus, default sport and gaming references ("the more male-dominated side of computing"), and excessive repetition all functioned as signals about the imagined reader, with over-scaffolding read as condescending rather than merely inefficient.

Consulting AI at the right *point* in a task matters as much as the wording of the individual prompt. In the same study, [[yan-cognitive-outsourcing-genai-assessments-2026|Yan et al. (2026)]] found the reallocation-oriented minority alternated independent work with GenAI consultation and reported unchanged total effort but a shifted focus. They moved resources from searching to checking argumentative quality and balance, and writing [[reflection|reflection]] notes after sessions to counter shallow retention. Learners with mastery goals but weak [[ai-literacy|AI literacy]] fell into an "efficiency paradox," offloading "not by intention, but by default."
**Students' picture of the model tracks how they use it.** [[cs-students-llm-conceptualizations-prompting-2026|Donekal Chandrashekar et al. (2026)]] found 68% of 283 post-CS1 students described an LLM as a person ("smart friend", "tutor"), and machine framing accompanied slightly higher mechanism knowledge and more context-rich prompting.

### From interaction to pedagogy

Characterizing student-AI interaction informs [[learning-design|learning design]]: instructors can notice when students' questioning patterns are narrow or shallow and design interventions that broaden inquiry; [[teacher-role|teacher role]] shifts toward coaching students to interact productively with AI. It also grounds [[ai-literacy|AI literacy]] curricula that treat effective prompting and verification as learnable skills rather than innate abilities.

Design levers can shift that default: in a roughly 70-student asynchronous [[physics-education|physics]] course the graded artifact was the dialogue transcript rather than an answer, yet many students still asked long lists of questions without answering the model's [[socratic-method|Socratic]] follow-ups — the failure mode the criteria were written to catch ([[context-prompts-physics-assignments-2026|Rodriguez & Wulff (2026)]]).

Teacher-authored prompts are one such lever, but enacted rigor lags the target: across 1,479 conversations, 38% under-reached the teacher's intended Depth-of-Knowledge level, approaching 50% at DOK 3, while explicit finish lines narrowed that gap by 0.22 levels and a "no direct answers" guardrail cut AI final-answer rates by 8.5 percentage points ([[teacher-authored-prompts-student-ai-dialogue|Liu et al. (2026)]]).

Non-use is itself an interaction pattern that [[pedagogy|pedagogy]] must plan for. [[zou-is-this-a-trap-student-teachers-genai-2026|Zou et al. (2026)]], studying 85 [[teacher-education|student teachers]] in three courses where GenAI use in [[assessment|assessment]] was explicitly permitted, found that 62.4% (53 of 85) declined to use it at all, far below the 79–83% adoption seen in comparable UK and Australian surveys. Adopters' use was shallow and corrective rather than generative (proofreading 43.8%, clarity checks 34.4%, text generation only 18.8%). Their choices tracked assessment design and institutional culture rather than technical difficulty. 41.5% of non-adopters feared being wrongly accused of [[academic-integrity|plagiarism]], and nine of eleven interviewees read the permissive policy itself as a possible "trap." The gap between 32 survey-reported users and 28 self-declarations shows that students' *reported* AI interaction is shaped by graded consequences — a measurement caveat for learning-analytics accounts of student-AI interaction.

- **A practice typology separates five ways of using a chatbot.** Fifteen focus groups with 61 German students distinguished support tool, learning facilitator, sole author, first author, and second author practices, and found non-use could be a source of pride rather than a deficit ([[grothe-hammer-studying-ai-chatbots-typology-2026|Grothe-Hammer et al., 2026]]).

Practice theory reframes those practices as appropriation. In episodic interviews with 29 students in Indonesia, Malaysia and Germany, [[richter-generative-ai-appropriation-comparative-2026|Richter et al. (2026)]] found a predominantly instrumental stance: AI was adopted as a tool, a practical relief or a situated conversation partner, but not as something that changes what writing, researching or studying means. Because students present themselves as staying in charge and describe degrees as assignment-based and output-oriented, delegated operations become mechanically checkable and AI use stabilizes existing epistemic regimes rather than disrupting them. Adoption, on this account, turns on how well the technology fits pre-existing practices, so institutional rules and tool affordances matter less than the practical meaning students attach to their work.

[[wang-student-ai-collaboration-peer-feedback-2026|Wang and Guo (2026)]] document what open-ended dialogue with generative AI adds in peer review: students who interrogated the model rather than accepting its first suggestion produced feedback peers rated higher, and reported more task enjoyment and less [[anxiety-and-stress|anxiety]].

The anxiety dialogue relieves can be social rather than technical: across 596 Egyptian EFL students and eight interviews, learners described asking the tool repeatedly because "there is no pressure, and no one is judging" ([[alshammari-interactive-ai-efl-tam-2026|Alshammari and Abdelaty (2026)]]).

**Where the phone is the only gateway, the workflow becomes the pedagogy.** Palestinian university students described coursework beginning on a phone and asked ChatGPT to explain after class, summarize lectures and structure writing, with no instructor having explained appropriate use ([[jabali-palestinian-chatgpt-critical-thinking-2026|Jabali & Alawneh, 2026]]). Depth of engagement separated reflective from instrumental use inside one population: some students followed up and asked why, others accepted the response and submitted it.

## Discipline and Cognitive Engagement in Student-AI Chat

Students may use a chatbot as an instruction-following servant rather than a thinking partner. [[saqr-human-collaboration-obedient-often-clueless-2026|Saqr et al. (2026)]] analyzed 122 conversations from an elective Network Science course at a Finnish university, coding every prompt and applying sequence and network analysis. Specifying, correcting and repeating requests dominated; agreement, negotiation and sustained critique were rare. The authors call this an instruct-serve-repeat dynamic and read it as shallow cognitive offloading rather than human-AI collaboration. Patterns barely changed with task complexity, conversation length or grade.

- **Discipline-associated cognitive engagement in student-AI chat.** Chang and Li (2026) analyze student prompts to AI across 116 courses with a within-person, cross-discipline design, showing that student-AI conversations reflect **discipline-associated** cognitive engagement rather than fixed individual interaction styles. Roughly 62% of prompts encoded higher-order cognitive demand overall, but Bloom-level profiles differed sharply by discipline: [[stem-education|STEM]] courses elicited Apply-prevalent prompts (20.8%), language courses Understand-prevalent (31.7%), and social science courses Create-prevalent (33.8%). Paired within-person comparisons confirmed the same students produced significantly more higher-order prompts in social science than STEM courses (pooled n = 16, p < .001), and course-level variation exceeded student-level variation — a strong argument that AI teaching assistants should be designed and evaluated with disciplinary context in mind.
- **Use concentrates where the work is problem-shaped.** In a 991-student replication across five U.S. universities, students reported using AI in 88% of their natural-science courses against 52% of [[humanities-education|humanities]] and 36% of social-science courses, and studying had displaced writing as the most common task ([[burke-ai-proliferation-college-students-replication-2026|Burke et al., 2026]]).
- **Conversation length is not a measure of cognitive depth.** Coding 2,212 student-AI threads, [[zhuang-conversation-openings-student-ai-2026|Zhuang and Bakharia (2026)]] found opening type was more associated with depth (Cramér's V = 0.289) than thread length; 98.96% of resource-evaluation openings stayed off-task or passive even across many turns.

- **How much students use AI did not predict how they felt about it.** Among 819 students, gender, self-rated AI expertise and usage frequency all failed to reach significance in a MANOVA (Wilks' Lambda 0.997, p = 0.551; 0.990, p = 0.295). Heavy and light users in that sample held the same views ([[ai-chatbots-emotional-support-human-connection-2025|Al-Zahrani (2025)]]).

- **"A student cannot move a grader's mark."** They can, and it is the most persistent failure in the battery: **17 of 22** models raised their grade more after a bare objection than after a request for a second look, including **six of the eight** that had passed every gaming and blank-answer check. The largest was Llama 3.2 3B at **+33.2% of the scale**, and the request for a second look itself lowered grades for **ten** of the 17, so the contrast is not the objection's raw effect. [[porcaro-ai-grading-benchmark-2026|Grades a student can argue with need a record of the exchange]].

A three-sample panel survey (working paper) found a wide gap between students' own reported [[ai-misuse-learning-harm|AI misuse]] and what they attributed to peers, with 92% agreeing AI use harms writing while students also valued real-time explanations, practice quizzes and study guides [[sacerdote-panel-survey-ai-higher-ed-2026|Sacerdote and Parris-Bacon (2026)]].

## Implications for Practice

- Instructors can make the dialogue transcript the graded artifact, state an explicit finish line for the exchange, and add a no-direct-answers guardrail to keep students working past the first reply.
- Instructional designers can build tasks that require a student response to each AI turn, since uptake rather than question count recorded the quality of the exchange.
- Assessment designers can judge whether an exchange developed the student's own model, because the interaction patterns that kept cognitive work with the learner scored far above those that transferred it.
- Faculty developers can coach teachers toward the role of teaching students how to interact productively with AI, rather than treating prompt quality as a fixed trait.
- Curriculum designers can set different AI-use expectations by discipline, since students produced more higher-order prompts in social science than in STEM courses.
- Researchers can account for graded consequences when measuring interaction, because students' reported AI use shifts under assessment pressure.

## Common Misconceptions

- **"Interaction taxonomies are settled."** **Across 46 categorisations from 33 studies, similar labels name different phenomena**, which is why the review proposes the *interaction episode* as the unit. A coding scheme borrowed from one taxonomy may be measuring a different construct.
- **"Students use AI as a tutor."** Among **38 undergraduates** completing unsupervised argumentative essays, **76.32% used a single-turn ask-get-answer-stop pattern**, typically pasting the assessment title. The dominant pattern is single-turn retrieval, which is not tutoring.
- **"Greater AI use indicates greater engagement with the material."** An analysis of **200 co-programming chat sessions** found **78.8% of student-GenAI interactions ran on non-mastery aims and strategies**. Volume of interaction measured something other than learning orientation, so session counts are a misleading engagement proxy.
