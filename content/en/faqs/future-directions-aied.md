---
title: "What Are Promising New Directions for AI in Education Research and Development?"
created: "2026-12-31T12:16:46-05:00"
updated: "2026-12-31T17:30:59-05:00"
type: faq
weight: 48
audience: [researchers, educational technology developers, software developers, instructional designers, instructors]
foundations: [agentic-ai, agency, cognitive-offloading]
pedagogy: [scaffolding, self-regulated-learning, help-seeking]
technology: [intelligent-tutoring, student-modeling, multimodal]
methods: [ai-ed-evaluation, research-methods-aied, benchmark]
ethics: [accessibility, pedagogical-safety, privacy]
connected_faqs: [research-gaps-aied, evaluating-ai-interventions-methods, ai-agents-support-students-instructors, when-should-an-ai-tutor-help, classroom-research-ai-sotl]
connected_concepts: [agentic-ai, intelligent-tutoring, institutional-ai-infrastructure, edtech-platform, ai-ed-evaluation]
contributors: [editor]
ai_assist:
  - model: "openai/gpt-6.2"
    role: drafting
    date: "2026-12-31"
    agent: "ChatGPT"
  - model: "openai/gpt-6.2"
    role: revision
    date: "2026-12-31"
    agent: "ChatGPT"
  - model: "openai/gpt-6.2"
    role: revision
    date: "2026-12-31"
    agent: "ChatGPT"
---

Some of the most useful new directions in AI in education are to build [[intelligent-tutoring|tutors]] that know when to wait, agents that help students learn rather than complete their work, and learning environments that let people explore ideas through speech, drawing, manipulation, and simulation. There are also opportunities to improve assessment, support teachers' professional judgment, and make AI more accessible and affordable.

Start with a problem in teaching or learning, identify a new capability that could help, and test a specific design against a good alternative. You do not need to wait for a study of every new AI technology before prototyping an educational application. You do need evidence before claiming it improves learning or deploying it in a high-stakes setting.

The directions below combine questions raised by recent education research with opportunities suggested by advances in AI in 2026. They are proposals for research and development, not a ranking of proven interventions. A technical benchmark, an expert evaluation of a prototype, and a study of actual student learning establish different things.

## If you only have a minute

| If you want to... | Start here |
| --- | --- |
| Choose a dissertation, grant, or development project | Pick a direction from the project menu below, then identify the educational mechanism and a realistic comparison. |
| Build an educational AI tool | Start with one bounded capability. Build the simplest alternative first, test it on difficult cases, and work with instructors and learners before expanding it. |
| Study an issue in your own course | You may not need a new model or application. See [[classroom-research-ai-sotl|this guide to AI-related classroom research and the scholarship of teaching and learning]]. |
| Evaluate a new technology or an emerging research claim | Distinguish technical feasibility from teaching quality, student performance with AI, and learning over time. See [[checking-whether-educational-ai-works|how to check whether educational AI works]]. |

## Choose a project to start with

Each project below is a hypothesis to investigate. The comparisons are starting points, not mandatory experimental designs. More detailed research leads, examples, and design cautions follow.

| Direction | What to develop or change | What to compare and measure |
| --- | --- | --- |
| Tutors that know when to help | A decision model or policy that can wait, hint, explain, or refer to a person | Rules vs. model decisions; inappropriate interruptions, missed help, later transfer |
| Educational agent harnesses | A coding or writing workspace that preserves student reasoning | Chat vs. editing agent vs. bounded learning harness; independent debugging or revision |
| Learner-controlled memory | A tutor that remembers evidence of understanding and schedules review | Stateless vs. chat history vs. structured learner record; delayed mastery, stale inferences |
| Embedded browser coaching | Optional help inside a reading, simulation, or coding activity | Separate chat vs. embedded help vs. conventional prompts; feedback use and transfer |
| Local and offline AI | A small-model practice coach with an accessible fallback | Local vs. cloud vs. fixed practice; learning, device access, privacy, cost |
| Generative interfaces | AI-selected graphs, concept maps, or decision activities | Fixed interactive vs. adaptive interactive vs. text; conceptual understanding |
| Shared multimodal workspaces | Whiteboard or lab environment with speech, drawing, and replay | Text vs. shared representations; later explanations, perceptual errors |
| Interactive simulations | Validated domain rules with AI-generated cases and dialogue | Branching case or fixed simulation vs. generative layer; new-case performance |
| AI as a peer or tutee | An agent that asks for explanations or makes plausible errors | Human peer vs. AI partner vs. individual practice; explanation quality, participation, transfer |
| AI-era assessment | Opportunities to demonstrate independent and AI-assisted skills | Artifact-only vs. staged or oral evidence; agreement with independent competence measures |
| Teacher-facing assistants | Evidence-grounded course design or feedback support | Existing practice vs. co-design support; student outcomes, total workload, professional judgment |

Pick one question before picking a technology. For example, if students cannot interpret graphs, you might compare a fixed interactive graph activity with the same activity that adapts its prompts to student errors. A comparison with a weak chatbot would tell you less about why the graph activity helped.

## What are education researchers asking us to study next?

The discussions and future-work sections of education research are a good source of project ideas. A November–December 2026 scan of recently collected research records and available full texts identified the following recurring priorities. It was a proposal inventory, not a systematic review or a consensus ranking; some papers were published before the scan period.

- **Measure learning that lasts.** [[bhadila-ai-task-performance-load-randomized-2026|Bhadila et al. (2026)]] found that dental interns performed better on an immediate AI-assisted quiz, but the testing formats also differed. The authors call for longitudinal research, standardized comparisons, and studies of error propagation and more complex clinical work. [[pradipta-cognitive-offloading-extension-learning-2026|Pradipta and Azzahra (2026)]] propose testing the distinction between useful cognitive extension and dependence through delayed learning and verification measures.
- **Find out why a design works.** [[kozachek-orchestrating-scaffolding-agents-2026|Kozachek and Janson (2026)]] draw attention to when different kinds of scaffolding are delivered. In [[chen-llm-supported-self-explanation-calculus-2026|a calculus study]], AI-supported [[self-explanation]] improved explanation quality on a type of transfer problem but not overall test performance. The authors propose a feedback-only comparison to isolate the role of self-explanation.
- **Improve help-seeking and feedback.** [[lee-let-llm-tutors-ask-first-2026|Lee et al. (2026)]] found frequent use of suggested questions in a large programming course. This supports exploring proactive help but does not establish a learning gain.
- **Validate our measures.** [[duan-kaser-knowledge-aligned-student-error-simulator-2026|KASER]] uses actual programming submissions to improve simulated learner errors, while [[yang-mmtutorbench-multimodal-math-tutoring-2026|MMTutorBench]] evaluates multimodal tutoring behavior. Investigate whether such evaluations predict the experiences and learning of real students.
- **Study people and contexts that are often missing.** [[bistrom-education-future-teachers-meaningful-work-2026|Biström and Mollwing (2026)]] propose futures that differ in teacher autonomy and meaningful work. [[gilly-skill-tolls-disability-deskilling-2026|Gilly (2026)]] found that only one of 24 skill-withdrawal experiments audited reported disability. Study professional judgment, access, well-being, language, and local circumstances with the people affected.

These priorities also apply to research on the newer technologies below. For more on weaknesses in existing study designs, see [[research-gaps-aied|research gaps]] and [[evaluating-ai-interventions-methods|evaluating AI-related interventions]].

## Direction 1: Better tutoring, agents, and learner agency

The technical opportunity here is to separate decisions about teaching from the generation of text and other content. The educational opportunity is to help students practice the thinking they need to develop, rather than letting an increasingly capable assistant perform it.

### Can we build AI that decides when to help instead of always answering?

**Research question:** When does a hint, question, explanation, or decision to wait help a learner make progress without creating unnecessary dependence?

**Build or try:** Give a tutor a small set of allowed actions: wait, acknowledge progress, ask for an explanation, give a hint, show an example, resolve an access barrier, or refer to an instructor. A decision model proposes an action and indicates uncertainty; an independent controller enforces safety and learner choice. A generative model produces the response only when needed. In a whiteboard activity, for example, let a learner finish a line of mathematics rather than reacting to every pen stroke.

**Study it:** Hold the instructional materials and response generator constant. Compare help on request, a simple rule-based policy, and model-based policies. Check which interventions teachers consider warranted, including missed help and premature interruptions. With learners, measure subsequent [[help-seeking]], [[self-regulated-learning|regulation of help]], and transfer. Allow students to request help and disable unsolicited hints. Fix access barriers immediately; they do not require a student to struggle first.

**Research leads:** [[li-scaffoldlm-planning-guided-tutoring-2026|ScaffoldLM]] illustrates plan-based support, with evaluation primarily in simulated dialogue. [[castanares-decision-models-short-answer-grading-2026|Castanares, Ventures, and Tan (2026)]] found one non-generative decision model comparable to tested frontier models on grading error at about a tenth of their inference latency; more explicit rubric criteria improved human agreement, but agreement remained moderate. The narrow scoring task does not validate use for real-time instructional decisions or high-stakes grading.

Technical preprints on [large decision models](https://arxiv.org/abs/2610.15501), [typed decision models](https://arxiv.org/abs/2610.19536), and [decision models as judges](https://arxiv.org/abs/2610.37229), and Microsoft's [Decision-1](https://commandline.microsoft.com/microsoft-decision-1-model-foundry/) and [multimodal Decision-1.1](https://commandline.microsoft.com/microsoft-decision-model-ga/), suggest that frequent, inexpensive decisions may be feasible. Test local accuracy, sensitivity to wording and uncertainty calibration before using model scores to guide a learner. See [[when-should-an-ai-tutor-help|when a tutor should help]].

### What would an educational agent harness look like?

**Research question:** Which parts of an AI agent's environment help learners plan, reason, revise, and ultimately work with less assistance? Which parts remove opportunities to practice those skills?

An agent harness is the software around a model: its tools, permissions, instructions, memory, checkpoints, and rules for acting. Changing the harness can change a system's behavior without changing the underlying model.

**Build or try:** Put the [[learning-design|learning objective]], a sequence of attempts and revisions, permitted tool actions, course materials, feedback criteria, and stopping rules into the environment. For a programming activity, let students run tests and inspect errors before the agent offers a hint. Give the student a visible plan, undo, and control over edits. Preserve necessary accommodations and a non-AI route.

**Study it:** Compare open chat, an agent that can complete the artifact, and a bounded educational agent. Keep model, task, resources, and time comparable. Ask students to debug or explain a new program later. Examine which component or checkpoint changes the outcome. Measure total effort and errors as well as completion quality.

**Research leads:** [[educlaw-bench-pedagogical-llm-agents-2026|EduClaw-Bench]] compared model–harness combinations over a simulated 30-day tutoring relationship; both mattered and sustained performance was difficult. Its classroom grounding does not turn simulation into a longitudinal trial. [[shen-ai-skill-formation-2026|Shen and Tamkin (2026)]] found reduced immediate quiz performance with coding assistance among developers learning an unfamiliar library. Their workplace experiment suggests studying delegation and skill formation in courses.

[Freehand](https://arxiv.org/abs/2612.02442) and [An Architecture for Long-Horizon Agents](https://arxiv.org/abs/2609.19519), both 2026 technical preprints, explore harness design and persistent runtimes. Their objective is technical task performance, not student learning. See [[agentic-ai|agentic AI]], [[ai-agents-support-students-instructors|AI agents for students and instructors]], and [[developing-ai-tutor|developing an AI tutor]].

### Can a tutor remember evidence of learning without labeling the learner?

**Research question:** Does memory of demonstrated understanding help students learn and regulate their own learning better than remembering conversations alone?

**Build or try:** A learner-controlled record could distinguish a student's actual explanation, a tentative inference about understanding, an unresolved question, and a preference. Link records to dated evidence and plan [[retrieval-spacing-interleaving|spaced retrieval practice]]. Allow students to correct, inspect, export, and delete appropriate records. Let stale inferences expire; avoid permanent labels and inferences about mental health.

**Study it:** Compare a stateless tutor, chat-history retrieval, conventional [[knowledge-tracing|knowledge tracing]], and structured [[student-modeling|learner modeling]]. Follow mastery and the accuracy of adaptations over time. Look for outdated inferences, privacy risks, changes in help-seeking, and unfair treatment when a student changes strategy, language, or goal.

**Research leads:** ScaffoldLM connects instructional plans with assessment-driven memory. The technical preprints [Judge Before You Reuse](https://arxiv.org/abs/2612.38590) and [Are Self-Evolving Agents Continual Learners?](https://arxiv.org/abs/2610.25858) explore selection of relevant past experience and trade-offs between adaptation and retention. They do not establish the educational value of student memory. Test any self-improvement of the tutor offline against held-out cases before deployment; never allow it to silently change grading or safety rules. See [[ai-tutor-memory|what an AI tutor should remember]].

## Direction 2: New learning environments beyond chat

The technical opportunity here is to embed AI in the activity, generate or select a useful representation, or let AI and the learner work on the same artifact. The educational question is what that change helps students notice, understand, or do.

### What can we do with AI that works in or operates a browser?

There are two different technologies: agents that operate websites, and models that run locally in the browser. The first changes what an AI can do on a user's behalf. The second changes where computation and data handling happen.

#### Browser agents and embedded coaching

**Research question:** Does help embedded in a reading, spreadsheet, or simulation support comprehension and feedback use better than switching to a chat window?

**Build or try:** Add optional, course-aware help beside an approved activity. Let learners select an excerpt, share an attempted step, or ask about the visible state. Use read-only access by default, scoped permissions, a sandbox, and explicit confirmation for edits. Treat webpage content as untrusted data and do not monitor unrelated browsing.

**Study it:** Compare embedded support with separate chat and ordinary instructor-created prompts. Assess comprehension, revisions, later transfer, access barriers, and erroneous actions. Also investigate assessment designs when agents can produce or submit work. [[ai-agents-complete-lms-assessment-validity-2026|A demonstration of agents completing LMS tasks]] establishes that this is possible, not how frequently it occurs.

**Research leads:** The 2026 technical preprints [WebsiteBench](https://arxiv.org/abs/2612.39766) and [BrowseSafe++](https://arxiv.org/abs/2610.17457) document difficulties with stateful web interactions and security risks from untrusted webpages. Test both before deploying a browser agent.

#### Local and offline educational AI

**Research question:** Can small, local models provide useful, affordable educational support without widening device or connectivity gaps?

**Build or try:** Put a narrowly scoped practice coach in an interactive course page. Use deterministic tools for computations and validation, local inference for limited tasks, and optional approved cloud or human help when needed. Make the activity usable without the experimental AI.

**Study it:** Compare local, cloud, and fixed non-AI practice. Measure learning, errors, download size, latency, battery use, actual device support, privacy, and cost. Test on the devices learners own, not just a developer's computer.

**Research leads:** [[browser-sized-agents-slm-webllm-tutor-2026|Suvernev et al. (2026)]] propose tool-augmented small models and a tiered help policy for programming; their implementation revealed hardware and latency limitations, and the proposed pilot has not established learning. [[zulfiqar-iqbal-local-ai-infrastructure-slms-primary-2026|Zulfiqar and Iqbal (2026)]] propose school-hosted models, while [[on-premises-rag-tutoring-business-education-2026|CourseChat]] reports campus deployment trade-offs. [Llamas on the Web](https://arxiv.org/abs/2605.20706) is a technical preprint on browser inference efficiency, and [WebLLM](https://github.com/mlc-ai/web-llm) is a development tool. Local inference and open weights are different choices, and neither guarantees [[privacy]]. See [[institutional-ai-infrastructure|institutional AI infrastructure]] and [[open-source|open-source AI]].

### What could replace the blank chat box?

**Research question:** Does an interface that selects or generates an appropriate representation help students understand a concept better than a strong fixed representation?

**Build or try:** When a student confuses slope with height, let them predict, manipulate, and explain a graph. An AI can select a graph activity, concept map, timeline, sortable examples, or decision case. Prefer verified, [[accessibility|accessible]] components and validated mathematical or scientific rules. Let learners choose a stable interface or another representation.

**Study it:** Compare text-only help, a fixed interactive representation, and adaptive selection or generation, with similar practice time. Ask students to explain a new example and coordinate representations. Check accessibility and interaction burden. Test the particular action–concept relationship suggested by [[embodied-learning|embodied learning]], not simply whether students like an animation.

**Research leads:** [[edtech-design-time-generative-ui|Neshaei et al. (2026)]] propose generating and verifying accessible alternatives before use. [[generative-ui-education-learning-interactives-2026|Kovshov et al. (2026)]] report teacher evaluation of generated learning interactives with pedagogical checks, not student learning outcomes. Technical work on [generative user interfaces](https://arxiv.org/abs/2612.10732) and [elicitive interfaces](https://arxiv.org/abs/2609.23642) broadens the design space. See [[edtech-platform|educational technology platforms]].

### Can AI see, hear, and work alongside learners without doing the thinking for them?

**Research question:** Does a shared artifact help learners and AI identify and discuss a misconception more effectively than separate text messages?

**Build or try:** A shared whiteboard or lab workspace can let a student draw, speak, write equations, or manipulate a simulation. The AI can point, ask a question, or add an example on a separate layer. Allow optional replay of meaningful edits. Confirm uncertain [[ocr-handwriting-recognition|handwriting]] or [[speech-and-voice-technologies|speech recognition]] before reacting, and never silently correct the original student work.

**Study it:** Compare text, static images, and shared artifact interaction. Assess explanations and new problems or cases later. Count missed errors, false corrections, interruptions, and accessibility problems. Provide keyboard, text, and nonvisual alternatives; avoid inferring attention or emotion from gaze or faces.

**Research leads:** [[yang-mmtutorbench-multimodal-math-tutoring-2026|MMTutorBench]] shows gaps in multimodal tutoring behavior. [[same-transcript-different-feedback-french-2026|Wang et al. (2026)]] show that correct transcription of spoken French does not ensure consistent corrective feedback. Perception accuracy, [[ai-feedback-quality|feedback quality]], and learning are separate tests. See [[multimodal|multimodal AI]].

### Can AI create interactive worlds for practice and exploration?

**Research question:** Does generative variation make a simulation better for practicing and transferring a skill, without undermining its disciplinary accuracy?

**Build or try:** Use a validated [[simulation]] with explicit rules and state. Let AI vary cases, characters, dialogue, and explanations rather than invent the governing physics or clinical facts. A laboratory science student could practice communicating an unexpected result; a physics student could manipulate motion and connect it to a graph; a teacher could rehearse responding to misconceptions.

**Study it:** Compare a branching case, fixed simulation, and simulation with a generative layer. Assess performance on a new case, disciplinary accuracy, communication, and accessibility. Test unusual actions and have domain experts inspect scenario rules. Do not use an unvalidated generated environment as the sole basis for certifying competence.

**Research lead:** [GWM-Elysium-v1](https://arxiv.org/abs/2612.45408), a December 2026 technical preprint, explores agent-driven audiovisual world generation. Rendering and consistency measures do not establish scientific validity or learning. Study whether meaningful action, perception, and explanation connect intuitive and formal disciplinary understanding.

## Direction 3: New ways of teaching, learning, and assessing

Not every useful innovation requires building a new tool. An ordinary instructor can explore many of these questions with carefully designed activities and existing AI systems. A more capable model also changes what an assessment or a teaching practice can reasonably accomplish.

### What should we study about AI as a peer, tutee, teammate or opponent?

**Research question:** When do AI social roles encourage people to explain, challenge, or learn together, and when do they displace human collaboration?

**Build or try:** Have students [[learning-by-teaching|teach a simulated tutee]] with a specific misconception, critique an AI's weak argument, or work in a group where an AI asks for evidence rather than writing the answer.

**Study it:** Compare individual explanation, human peer interaction, and AI-supported [[collaborative-learning|collaboration]]. Examine the explanations students produce, participation, resolution of disagreements, and later transfer. Test whether the simulated learner changes its mind for a substantive reason rather than simply agreeing. [[duan-kaser-knowledge-aligned-student-error-simulator-2026|KASER]] and [[making-simulated-students-behave-like-learners|research on simulated students]] offer evaluation leads, not substitutes for observing human learning.

### How should assessment change as AI becomes more capable?

**Research question:** Which assessments yield defensible evidence of independent competence, AI-assisted competence, and the ability to judge when or how to use AI?

**Build or try:** Use staged work, critique of erroneous AI outputs, revision, oral explanation, and new transfer tasks. Keep appropriate tool use and accommodations when they are part of the objective. A trace can reveal process evidence without proving authorship or understanding.

**Study it:** Compare alternative assessments against independently demonstrated skills. Measure whether students verify claims and correct flawed suggestions, not just how polished their products are. For automated scoring, check agreement with independent expert judgment on held-out work, false positives and negatives, and differential errors. Provide an appeal route. See [[assessment-validity|assessment validity]], [[ai-literacy-evidence|demonstrated AI literacy]], [[check-learning-after-ai-feedback|learning after feedback]], and [[redesign-assessment-ai-era|assessment redesign]].

### How do we design for teachers, not just students?

**Research question:** Does an AI tool enhance teaching quality, teacher judgment, and meaningful work, or shift labor to checking errors and managing exceptions?

**Build or try:** Develop an evidence-grounded teaching assistant that suggests alternative designs, connects to learning objectives, and helps instructors inspect and revise materials before release. Let educators retain authority over student-facing decisions and reusable course-specific instructions.

**Study it:** Compare AI training alone with coaching or co-design support followed by a classroom trial. Observe changed practice, student work, verification time, teacher [[agency]], and [[teacher-role|professional judgment]] across a term. [[bistrom-education-future-teachers-meaningful-work-2026|Biström and Mollwing's (2026) scenarios]] provide hypotheses about different arrangements, not empirical evidence that one will succeed. See [[human-ai-collaboration|human-AI collaboration]] and [[faculty-development-ai|faculty development]].

## Direction 4: Research that can keep up with changing AI

### How should equity, dependence and well-being shape the studies?

Treat equity and [[pedagogical-safety|pedagogical safety]] as part of the design and research question, not a final list of limitations.

- **Access and inclusion:** Can students use the tool with their devices, languages, and access needs? Involve disabled learners and communities in low-resource and [[multilingual-learning|multilingual settings]] as co-designers. Count people unable to start or finish, and record the reasons. Involve local institutions in decisions about research questions and data.
- **Appropriate independence:** [[gilly-skill-tolls-disability-deskilling-2026|Gilly (2026)]] challenges the use of unaided baselines that ignore disability. Withdraw the experimental instructional scaffold when appropriate, not the means of access. Distinguish failure to acquire a skill from deterioration of one previously established.
- **Motivation and well-being:** Study [[cognitive-offloading|reliance]], [[motivation]], [[belonging]], and [[anxiety-and-stress|anxiety]] alongside performance. [[liu-ai-delegation-skill-erosion-anxiety-2026|Liu et al. (2026)]] found survey associations between delegation and skill-erosion anxiety that varied with self-efficacy; this does not establish actual skill loss or causation. Study such relationships over time. Do not equate using assistive technology with harmful dependence.

### What data and research infrastructure would help the field move faster?

By the time a semester-long evaluation is published, the original AI model may already have changed. Study a teaching mechanism or an architectural decision that can be implemented on more than one model. Document the technology so that a different research team can reproduce the intervention or understand what has changed.

| What to collect or develop | Why it matters |
| --- | --- |
| Comparable baseline, immediate, and delayed learning tasks | Distinguish temporary task success from durable learning and transfer. |
| Model versions, prompts, configurations, policies, and test cases | Find out whether an effect comes from the model, teaching strategy, interface, or agent harness. |
| Teacher-scored cases and human-validated benchmarks | Test the AI's instructional decisions and feedback before exposing students to them. |
| Purpose-limited drafts, explanations, and revision records | Study [[feedback-uptake|feedback use]], reasoning, and help-seeking, not just final artifacts. |
| Participation, device, accessibility, workload, cost, and adverse-event records | Discover who benefits, who is excluded, and whether a design is feasible. |
| Shared outcome definitions and repeatable study materials | Support comparisons and replication across courses, models, and institutions. |

Use [[simulating-students|simulated learners]] and synthetic test cases to expose flaws, not to establish learning gains. Validate AI judges and [[benchmark|benchmarks]] against human evidence. Protect student records, obtain required ethics and institutional approvals, and collect only what is needed. See [[equity-ethics-pedagogical-safety-research|equity, ethics, and pedagogical safety in research]].

### Move from a new capability to useful educational evidence

**1. Identify the mechanism.** Explain why the proposed design should change something about learning. For example, a hint policy might encourage students to generate explanations before receiving corrective [[scaffolding]]. Write a competing explanation: perhaps it simply gives them more practice time.

**2. Prototype and test the simplest alternative.** A fixed rule, teacher-created prompt, or conventional simulation may already be adequate. Use expert-reviewed examples and difficult cases to test technical and pedagogical behavior. Fix unsafe and inaccessible behavior before a learner pilot.

**3. Improve with actual users.** Use iterative [[design-based-research|design-based research]] to discover how the intervention fits the course. Include student and teacher perspectives using [[qualitative-research|qualitative]] or [[mixed-methods-research|mixed methods]]. With the appropriate ethical review, start with low-stakes activities and clear stopping rules.

**4. Evaluate learning and replicate.** Choose a comparison that can address the mechanism and an outcome that matches the objective. Use [[research-methods-aied|appropriate research methods]], later transfer tasks, and where feasible, larger or multi-site comparisons. Component comparisons, factorial experiments, or micro-randomized trials can investigate how particular support works and when. Pre-specify your measures, report null findings and harms, and test whether results survive changes in models and contexts.

A technical evaluation can justify moving to an educational pilot. A small pilot can justify refining a design or planning a stronger study. Neither by itself establishes a general learning benefit.

## Try this on your own AI tool or research proposal

Pick a learning task, such as interpreting a graph or identifying a weak claim. Ask an AI to propose three designs: one that completes the task, one that provides a hint, and one that observes an attempt before deciding whether to intervene.

Before trying any of them, predict which would produce the best artifact and which would produce the best learning a week later. Explain why the predictions could differ. Write a new task and a short scoring guide for evidence of understanding. Try each design using fictional work first and check that it does not remove accessibility supports.

If you are an instructor, choose one version to investigate using the [[classroom-research-ai-sotl|classroom research guide]]. If you develop software, build the smallest testable feature, keep a record of its decisions, and partner with an educator before conducting a learning study. If you are proposing a dissertation or grant, name the mechanism, comparison, delayed outcome, risks, and context in a one-page plan.

## Where to go next

[[theory-development-aied|Theory development]] helps formulate testable explanations; [[research-gaps-aied|research gaps]] identifies unresolved evidence problems; [[reporting-interpreting-aied-research|reporting and interpreting research]] explains what to document. See [[designing-educational-ai-software|designing educational AI software]], [[making-ai-better-at-supporting-learning|making AI better at supporting learning]], and [[ai-ed-evaluation|evaluating educational AI]] when building a system. See [[discipline-specific-aied|AI in the disciplines]] for research specific to what you teach.
