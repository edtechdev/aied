---
title: "What Are Promising New Directions for AI in Education Research and Development?"
created: "2026-12-31T12:16:46-05:00"
updated: "2026-12-31T12:16:46-05:00"
type: faq
weight: 48
audience: [researchers, educational technology developers, software developers, instructional designers, instructors]
foundations: [agentic-ai, agency, cognitive-offloading]
pedagogy: [scaffolding, self-regulated-learning, help-seeking]
technology: [intelligent-tutoring, student-modeling, multimodal]
methods: [ai-ed-evaluation, research-methods-aied, benchmark]
ethics: [accessibility, pedagogical-safety, privacy]
connected_faqs: [research-gaps-aied, evaluating-ai-interventions-methods, ai-agents-support-students-instructors, when-should-an-ai-tutor-help]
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
---

If you're looking for a dissertation topic, designing an educational AI application, or planning a research program, start with something people should learn to do and ask what new kinds of support might make that learning possible. Test whether the support actually helps people learn it, and whether it remains helpful as the AI changes.

There are two useful places to look for ideas. One is the discussion and future-work sections of recent education research. The other is research on AI itself: new ways to control agents, remember past interactions, make decisions cheaply, interact with a browser, and generate interfaces or simulations. These developments could change what we can build for learners and teachers long before a conventional classroom study of them gets published. They also introduce new failure modes.

This is a research and development agenda, not a prediction of which technologies will succeed or a list of proven teaching practices. The companion FAQ on [[research-gaps-aied|gaps in AI in education research]] discusses problems with the evidence we already have. Here the emphasis is on what to build and study next. Examples from technical preprints are identified as such; a better AI benchmark score is not evidence of better learning.

## If you only have a minute

**1.** Build tools that make students think, [[self-explanation|explain]], practice, verify, [[collaborative-learning|collaborate]], and gradually need less instructional help through [[scaffolding]]. Measure what they can do in a new situation, not just the artifact they produced with AI.

**2.** Give [[intelligent-tutoring|AI tutors]] a way to decide when to wait, ask, hint, show an example, correct an access barrier, or refer a student to a person. Compare those decisions rather than just the tutor's ability to write a good answer.

**3.** Develop educational [[agentic-ai|agent]] workspaces with visible plans, editable learning records, bounded permissions, and shared artifacts instead of putting everything in a chat transcript.

**4.** Explore new interfaces: AI inside a browser, low-cost on-device AI, shared diagrams and whiteboards, voice interaction, and interactive simulated environments. Compare them with simpler, accessible alternatives.

**5.** Make assessment, teacher judgment, access, privacy, and cost part of the design. Test learning and harmful side effects together, across real learners and settings.

**6.** Study a design or teaching mechanism that can survive changes in models, rather than spending a semester trying to establish which model was best at the beginning of it.

## What are education researchers asking us to study next?

A scan of recently collected research, conducted in November and December 2026, identified recurring requests for delayed learning measures, stronger comparisons, studies of the timing and components of support, better measurement, longitudinal studies, inclusive samples, and better infrastructure for evaluating AI. The scan covered proposals in recently ingested records and available full texts, including work published earlier. It was not a systematic review or a vote by researchers on priorities. Some proposals are more useful than others.

Several of those requests become particularly interesting when paired with new technology:

- **Follow learning over time.** Can a student solve, explain, debug, or evaluate something a week or month later? [[bhadila-ai-task-performance-load-randomized-2026|Bhadila et al. (2026)]] found better immediate quiz performance when dental interns could consult AI, but their comparison also changed the testing format and did not establish later learning. Their discussion calls for standardized tool comparisons, longitudinal assessment, investigation of error propagation, and transfer to more complex clinical tasks. [[pradipta-cognitive-offloading-extension-learning-2026|Pradipta and Azzahra (2026)]] propose testing distinctions between useful cognitive extension and dependence using delayed performance and verification.
- **Find out which part of the design matters.** [[kozachek-orchestrating-scaffolding-agents-2026|Kozachek and Janson (2026)]] studied the sequencing of specialist scaffolding agents. A new study could vary when a hint, reflection question, peer interaction, or worked example appears rather than compare two entire systems at once. In [[chen-llm-supported-self-explanation-calculus-2026|a calculus experiment]], open-ended self-explanation with AI feedback improved the quality of explanations on one kind of transfer problem, but not overall test performance. The authors explicitly propose a feedback-only control to distinguish the effect of feedback from the effect of self-explanation. Their discussion also offers competing explanations: improved articulation versus deeper understanding.
- **Make help available to learners who don't ask.** [[lee-let-llm-tutors-ask-first-2026|Lee et al. (2026)]] deployed a system that suggested likely questions in a large programming course. More than half of sessions began with a suggested question. It is promising help-seeking evidence, not a randomized demonstration of learning gains.
- **Validate the tools used to evaluate learning and teaching.** [[duan-kaser-knowledge-aligned-student-error-simulator-2026|Duan et al. (2026)]] developed a simulator of coding errors using actual student submissions; [[yang-mmtutorbench-multimodal-math-tutoring-2026|Yang et al. (2026)]] developed a math tutoring benchmark. Both point toward richer educational evaluations, but neither establishes that a higher-scoring tutor teaches real students better.
- **Study whose work and whose access change.** [[bistrom-education-future-teachers-meaningful-work-2026|Biström and Mollwing (2026)]] propose scenarios of AI-mediated teaching that differ in professional autonomy and meaningful work. [[gilly-skill-tolls-disability-deskilling-2026|Gilly (2026)]] found that only one of 24 skill-withdrawal experiments audited reported disability. Gilly proposes a more systematic audit of disability reporting and an investigation of how findings about deskilling travel into school policy. Study these questions with the people affected rather than assuming findings generalize to them.

The same research also calls for studies of demonstrated AI literacy, multilingual and low-resource settings, assessment validity, emotional attachment and well-being, teacher professional learning, and better shared research data. These are outcomes and [[pedagogical-safety|pedagogical safety]] constraints throughout the directions below, not a separate set of concerns to address after the technology is built.

## Can we build AI that decides when to help instead of always answering?

A language model can generate a convincing explanation of why it should offer a hint. That doesn't mean it should have offered one. An important new direction is to separate the decision about what kind of help to give from the generation of that help.

**Technical lead.** A [large decision model](https://arxiv.org/abs/2610.15501) (Chen et al., 2026, technical preprint) returns scores for specified choices in a single pass instead of generating a text response. Microsoft introduced [Decision-1](https://commandline.microsoft.com/microsoft-decision-1-model-foundry/) in October and a [multimodal version](https://commandline.microsoft.com/microsoft-decision-model-ga/) in November 2026. These are technical capabilities and vendor reports, not educational evaluations. Independent-looking probabilities do not make a decision trustworthy: [Typed Decision Models on Tabular Data](https://arxiv.org/abs/2610.19536) found that decisions could change when equivalent questions or tables were presented differently, and [Decision Models as Judges for Hallucination Detection](https://arxiv.org/abs/2610.37229) reports variable accuracy and overconfidence across error types (both preprints).

**Build.** Give a tutor a small set of actions: wait, acknowledge progress, ask the learner to explain, give a hint, show a worked example, fix an access problem, or ask a human to help. Have a decision model propose the action with an uncertainty score. A rule-based controller enforces boundaries, and a generative model produces a response only when one is needed. The learner can request help, reject a suggestion, or disable proactive hints. Never infer a diagnosis from the score.

For example, a calculus student has written an incomplete expansion on a shared whiteboard. The system doesn't need to generate a paragraph after every pen stroke. It needs to determine whether there is enough evidence to offer useful help, and often there isn't. If the student asks for a more readable expression, provide it right away.

**Test.** Hold the content and underlying generator constant. Compare learner-initiated help, simple rules, a generative policy, and a calibrated decision-model policy. Begin with teacher-annotated transcripts and ambiguous cases. Check missed help, premature interruptions, answer leakage, time, cost, and variation across language and access needs. Then test delayed transfer and whether learners request and regulate help more effectively. Use confidence-based abstention only after local calibration. A model can propose actions; educators and learners should control the permitted actions.

This builds on [[li-scaffoldlm-planning-guided-tutoring-2026|ScaffoldLM]] and [[when-should-an-ai-tutor-help|research on when a tutor should help]]. The research question is not whether it can answer faster. It is whether frequent, inexpensive decisions enable better teaching.

There is already an educational starting point. [[castanares-decision-models-short-answer-grading-2026|Castanares, Ventures, and Tan (2026)]] compared non-generative decision models and generative models on short-answer scoring, including oral-assessment responses. One decision model matched the tested frontier models on grading error at about a tenth of their inference latency. More explicit, atomic rubric criteria improved agreement with a human rater, but agreement remained moderate. This is a scoring experiment with a narrow domain, not evidence that an automated grade is valid in another course or that faster grading improves learning. Test decision policies on real, locally validated teaching cases before using them in live tutoring.

## What would an educational agent harness look like?

A harness is the software around an AI model: the rules, tools, permissions, memory, state, execution loop, and checks that determine what it can see and do. Two applications using the same model may behave very differently because they have different harnesses. A prompt is only one component.

**Technical lead.** In [Freehand](https://arxiv.org/abs/2612.02442) (Zeng et al., December 2026, preprint), a minimally prescriptive harness performed better and cost less than the compared first-party harnesses in the reported frontier-model settings, while weaker models benefited from more preset guidance. [An Architecture for Long-Horizon Agents](https://arxiv.org/abs/2609.19519) (Nijkamp et al., September 2026, preprint) describes a persistent, hierarchical runtime in a multi-day technical research task. Both concern agent performance on technical work, not teaching.

[[educlaw-bench-pedagogical-llm-agents-2026|EduClaw-Bench (Lee et al., 2026)]] provides a more direct bridge. It compared ten agent adapters across three base-model tiers over a 30-day simulated tutoring relationship. Both the model and the harness mattered, and no tested combination consistently maintained the desired learning trajectory. The simulated learner was grounded in student data and checked against a classroom study, but the simulated trajectory is not a month-long learning trial with students. This is a reason to evaluate the harness independently of the model and to follow learners over time.

A lesson for educational development is to experiment with harness design, not to give an educational agent unrestricted freedom. The more capable the AI is at completing an assignment, the easier it may be for it to remove the learning from the assignment. In [[shen-ai-skill-formation-2026|Shen and Tamkin's experiment]] with developers learning a new programming library, AI assistance reduced immediate quiz performance without a statistically reliable speed advantage. Participants who interacted to build understanding fared better in an exploratory analysis. This is adjacent workplace evidence, not a classroom trial.

**Build.** An educational harness could contain:

- An instructor-defined [[learning-design|learning objective]], allowed and prohibited actions, examples, and a rubric that specifies what the learner must do.
- An explicit, revisable activity state: initial attempt, explanation, feedback, revision, transfer check.
- Specialized components for checking work, generating examples, managing memory, or offering questions, with a small set of safe tool permissions.
- A student-editable plan, checkpoints, an undo function, and a record distinguishing student actions from AI actions.
- A separate safety and access layer that the model cannot rewrite, and an accessible non-AI path through the activity.

**Test.** Compare open chat, an agent that can edit the artifact, and a learning-centered harness that keeps specified reasoning with the learner. Keep model, materials, and task time comparable. Have students repair a new error or defend a new decision later. Measure differences between novice and advanced learners, costs, and the time teachers spend resolving problems. Run harness ablations to learn which guardrail or activity sequence actually matters. Don't confuse success on a software task with success on a learning task.

See [[ai-agents-support-students-instructors|AI agents for students and instructors]] and [[developing-ai-tutor|developing an AI tutor]].

## Can a tutor remember evidence of learning without labeling the learner?

Most chatbots remember conversations poorly across sessions. A tutor needs something different from a longer chat history: evidence of what a learner attempted, explained, revised, or demonstrated, and information about when it was demonstrated.

**Technical lead.** [Judge Before You Reuse](https://arxiv.org/abs/2612.38590) (Zhang et al., December 2026, preprint) combines a generative agent and a decision model to select relevant, supported lessons from previous agent attempts. [Are Self-Evolving Agents Continual Learners?](https://arxiv.org/abs/2610.25858) (Chen et al., October 2026, preprint) finds trade-offs between adaptation and retention when agents update their own prompts, memories, and skills. Recalling a related experience can be useful, but retrieved experience can also interfere with a different task. Neither study evaluates children or students.

**Build.** A learner-controlled record could retain links to particular demonstrations, dates, feedback that helped, unresolved questions, and a schedule for [[retrieval-spacing-interleaving|retrieval practice]]. Separate a learner's demonstrated knowledge from an inference or preference. Let students inspect, correct, export, and delete the record; let old inferences expire. Do not convert quiet behavior, disability, dialect, or a wrong answer into a permanent ability label. Avoid inferring mental-health status.

**Test.** Compare a stateless tutor, raw chat-history retrieval, a conventional [[knowledge-tracing|knowledge-tracing model]], and a structured evidence-linked [[student-modeling|learner model]]. Over a term, look for useful adaptation, stale or mistaken diagnoses, successful spaced retrieval, and changes in [[self-regulated-learning|independent regulation of help-seeking]]. Test whether the memory behaves fairly when a student improves or changes language, course, or goal. Establish deletion and retention rules before collecting data.

[[li-scaffoldlm-planning-guided-tutoring-2026|ScaffoldLM]] illustrates the educational case for coupling a plan with progress information; its evaluation relied on simulated dialogues and judges. See [[ai-tutor-memory|what an AI tutor should remember]].

A related research direction is to allow the system to improve its own instructional skills offline. Test changes against held-out cases and human review before deployment; never allow it to experiment on students by silently changing curriculum, safety rules, or grading criteria. Distinguish learning by the agent from learning by the student.

## What can we do with AI that works in or operates a browser?

There are two different ideas here. An AI agent may operate websites and applications on behalf of a person. Or an AI model may run directly on the person's computer inside the browser. These make quite different educational experiments possible.

### Browser agents and embedded coaching

**Technical lead.** [WebsiteBench](https://arxiv.org/abs/2612.39766) (Zhang et al., December 2026, preprint) asks agents to explore and recreate websites. Their results are substantially worse for stateful interactions than for individual pages. [BrowseSafe++](https://arxiv.org/abs/2610.17457) (Chen et al., October 2026, preprint) tests attacks carried in untrusted webpages across languages and formats, including screenshots. Both point to the need for testing real workflows and security, not merely successful demonstrations.

**Build.** Instead of asking a student to copy a problem or a paragraph into a chatbot, provide an optional course-aware coaching panel beside an approved reading, spreadsheet, coding environment, or simulation. The student selects an excerpt or shares a specific state; the tutor points out a relationship, asks a question, or annotates a step. Use a sandbox, read-only access by default, minimal scoped permissions, and explicit confirmation for changes. Treat page content as untrusted data. Don't record browsing outside the activity.

**Test.** Compare help in a separate chat window with support embedded in the task. Measure whether learners use feedback, notice errors, make better revisions, and transfer the skill when the coaching panel is absent. Count screen-reader barriers, failures to access the interface, and inappropriate tool actions. In parallel, test whether assessment scores still support claims about students' competence when browser agents can submit work. [[ai-agents-complete-lms-assessment-validity-2026|A demonstration of agents completing LMS tasks]] shows the capability exists, not how often students use it. Study assessment design, not new surveillance schemes.

### Local and offline educational AI

**Technical lead.** [Llamas on the Web](https://arxiv.org/abs/2605.20706) (Levine et al., May 2026, preprint) reports lower memory use and higher decoding throughput for browser inference on tested devices. [WebLLM](https://github.com/mlc-ai/web-llm) is an example of browser-based inference infrastructure.

**Educational lead.** [[browser-sized-agents-slm-webllm-tutor-2026|Suvernev et al. (2026)]] propose a small planner that calls a code executor, test runner, documentation retriever, and knowledge-tracing component. Their escalation policy moves from deterministic tools to local inference, an optional cloud model, and human help. The proposed pilot has not established learning gains, and their browser implementation exposed substantial hardware and latency constraints. [[zulfiqar-iqbal-local-ai-infrastructure-slms-primary-2026|Zulfiqar and Iqbal (2026)]] propose school-hosted small models as a different way to control student data. [[on-premises-rag-tutoring-business-education-2026|CourseChat]] documents actual campus hosting and the trade-off between model quality and classroom latency. Local inference and small models are distinct design choices. See [[institutional-ai-infrastructure|institutional AI infrastructure]] for campus deployment and [[open-source|open-source AI]] for the licensing and maintenance questions.

**Build.** A textbook or course page could include a local practice coach, a limited question generator, or a private writing-feedback tool grounded in an approved set of examples. A small model handles narrow tasks; deterministic logic handles what it can; a cloud model is optional and only receives data with informed permission. Provide a non-AI path and an accessible low-resource fallback.

**Test.** Compare an offline or local model with a cloud model and a conventional interactive exercise. Measure feedback errors, learning, first-load size, actual device support, latency, battery use, costs, connectivity and task completion. [[privacy|Privacy]] depends on the entire application, including telemetry and stored data, not simply where inference occurs. A system that runs on a developer's laptop may not run on the devices students own.

## What could replace the blank chat box?

Not everything learners need to understand can be expressed well in conversational prose. Diagrams, manipulation, speech, gesture, graphs, and collaborative artifacts make some ideas easier to explore and discuss.

**Technical lead.** [Generative User Interfaces: A Definition and Design Space](https://arxiv.org/abs/2612.10732) (Pott et al., December 2026, preprint) characterizes interfaces that generate interaction elements dynamically. [Elicitive User Interfaces](https://arxiv.org/abs/2609.23642) (Kim et al., September 2026, preprint) explores ways for people to express preferences as the interface is formed. These are human-computer interaction studies, not evidence of educational benefit. They suggest a design space beyond the chat box for [[edtech-platform|educational technology platforms]].

Two educational proposals make the design space more concrete. [[edtech-design-time-generative-ui|Neshaei et al. (2026)]] propose generating and verifying accessible interface variants before students use them. [[generative-ui-education-learning-interactives-2026|Kovshov et al. (2026)]] report a structured process for generating interactive simulations with pedagogical checks, evaluated by teachers rather than by a student learning trial. Compare verified pre-generated activities, bounded adaptation during learning, and a strong fixed interface. The question is which interaction supports the educational goal, not whether the interface was generated.

**Build.** When a student confuses the slope of a graph with its height, an AI tutor could select or assemble a small [[accessibility|accessible]] graph activity. Ask the student to predict how the graph changes, manipulate a slider, explain the result, and compare it with a different representation. The system could similarly choose a concept map, timeline, equation editor, sortable examples, or a short decision practice activity. Use vetted, deterministic widgets and validated domain models for the important relationships. Generate the context and interaction sequence within a safe component library rather than unrestricted executable code.

**Test.** Compare text-only help, a well-designed fixed visualization, and an adaptive interface. Keep explanations and the amount of practice comparable. Assess conceptual understanding, coordination across representations, transfer, accessibility, and extraneous interaction effort. Let students request a different representation or a stable interface. A constantly changing interface can make a lesson harder to use.

The theory question is whether the representation and action change what the learner notices and thinks about. For example, [[embodied-learning|embodied learning]] predicts that meaningful activity and perception can support understanding. It does not predict that adding more animation improves understanding. Test specific action-concept mappings, not the novelty of the interface.

## Can AI see, hear, and work alongside learners without doing the thinking for them?

**Educational lead.** [[yang-mmtutorbench-multimodal-math-tutoring-2026|MMTutorBench]] documents remaining difficulties with tutoring from multimodal information. [[same-transcript-different-feedback-french-2026|Wang et al. (2026)]] show that correctly transcribing learner speech is insufficient for consistent corrective feedback. [[multimodal|Perception]] accuracy, [[ai-feedback-quality|feedback]] accuracy, and subsequent learning need separate evaluation.

**Build.** A shared whiteboard or lab workspace where the learner draws, writes equations, speaks, or manipulates a simulation. The tutor can ask a question, point at an element, or draw an example in a separate layer. Record meaningful edit events for optional replay and reflection, not continuous surveillance. Confirm ambiguous [[ocr-handwriting-recognition|handwriting]] or [[speech-and-voice-technologies|speech]] before responding. Preserve the student's original work; never silently correct it. Add keyboard, text and nonvisual alternatives.

**Test.** Compare text, static images, and shared artifact interaction. In calculus, compare a student's ability to coordinate graphs, equations, and explanations later. In language learning, check whether spoken corrections lead to more accurate speech in a different conversation. In lab practice, assess procedural performance with an independently scored task. Measure false corrections, interruptions, speech or handwriting errors, and whether the interface excludes learners. Use voluntary interaction signals, not assumed emotion or attention detection from faces or gaze.

## Can AI create interactive worlds for practice and exploration?

A generated video can show a phenomenon. A world model attempts to represent how a world changes in response to actions. Some newer systems can generate audiovisual interaction in real time. That opens possibilities for practice, but the ability to render a plausible scene isn't the ability to obey physical laws or professional standards.

**Technical lead.** [GWM-Elysium-v1](https://arxiv.org/abs/2612.45408) (Wang et al., December 2026, preprint) combines agent planning with streaming audiovisual generation and evaluates consistency and rendering. This is technical evidence, not a demonstrated learning effect or certification of scientific accuracy.

**Build.** Start with a deterministic [[simulation]] that has a validated state and rules. Let AI generate scenarios, characters, dialogue, and explanations around it. A medical laboratory student can communicate an unexpected lab result to a simulated clinician; a physics student can predict, manipulate and explain motion; an education student can practice responding to a misconception. The system can vary the situation while preserving the intended concept or professional standard. Use a transparent state representation so a teacher can replay and inspect a scenario.

**Test.** Compare a branching case, a conventional simulation, and an AI-enhanced simulation. Assess reasoning, later transfer to a new case, communication, physical or procedural accuracy, accessibility and cost. Test consistency when a learner makes unusual choices. When the simulated task is high stakes, validate rules with domain experts and don't use a generated simulation as the sole evidence of competence.

Research could also examine whether combining physical actions, gestures, drawings and language helps learners bridge their intuitive understanding and formal disciplinary representations. What matters is which embodied activity helps the concept become usable, not how realistic a generated environment looks.

## What should we study about AI as a peer, tutee, teammate or opponent?

A tutor is only one possible role. Learners can [[learning-by-teaching|explain a concept to an AI tutee]] that makes a plausible error, conduct a debate with a skeptical partner, or collaborate with peers and an AI that asks for evidence rather than proposing a finished answer.

**Build.** Design a teachable agent that holds a specific misconception and changes its explanation only when the learner addresses it. Or build a team activity in which an AI rotates between questioner, challenger, and recorder while students retain responsibility for decisions. Make the role visible and allow real peer interaction without AI.

**Test.** Compare individual work, human peer explanation, and AI-assisted peer work. Examine the explanations learners produce, participation and turn-taking, how disagreements get resolved, and transfer. Check whether the simulated tutee is too agreeable or instantly gives the correct solution. [[duan-kaser-knowledge-aligned-student-error-simulator-2026|KASER]] and [[making-simulated-students-behave-like-learners|research on simulating students]] provide starting points for testing whether simulated learner errors resemble real ones.

This is also a direction for social learning research. Does an AI that asks everyone to explain help quieter students contribute, or does it take over the team's sensemaking? Study how groups establish shared understanding rather than count how many messages they send. Distinguish human collaboration from interaction with a simulated social partner; neither is automatically a substitute for the other.

## How should assessment change as AI becomes more capable?

Test three different things: what learners know and can do, what they can do with AI, and whether they can judge when and how to use AI. A high-quality AI-assisted artifact is not enough [[assessment-validity|evidence of all three]].

**Build.** Develop assessment environments that support staged work, inspectable revision histories, critique of flawed AI outputs, oral explanation, and novel transfer problems. Give students [[agency|a meaningful choice]] about using AI where that is part of the objective. Use decision models or structured rubrics to flag ambiguous feedback for a human, not to automate high-stakes decisions. A record of actions provides evidence about the process, not proof of who thought what.

**Test.** Compare formats against independent evidence of competence. Which assessment designs detect misunderstanding while allowing authentic tool use and necessary accommodations? Does an AI conversation used as low-stakes retrieval practice improve later retention? Do students who can describe AI also verify a questionable citation or correct an erroneous recommendation? [[ai-literacy-evidence|Performance-based AI literacy]], [[check-learning-after-ai-feedback|learning after feedback]], and [[redesign-assessment-ai-era|assessment redesign]] supply more detailed guidance.

An adjacent technical direction is cheaper automated evaluation at scale. But an AI judge, even one reporting probabilities, is not a validated educational measure. Compare judgments with expert raters on held-out real student work, test sensitivity to superficial variations, report false positives and false negatives, and examine differential consequences across groups. Keep a clear path to human review.

## How do we design for teachers, not just students?

An AI system that produces lesson plans in seconds may shift substantial work into verifying materials, correcting its errors, managing exceptions and defending decisions. Measure total work, discretion, and quality, not generation time.

**Build.** A faculty design assistant can find relevant evidence, suggest alternative activities, explain the trade-offs, check objective-assessment alignment, and let teachers compare and revise the result. Give teachers control of reusable course-specific instructions and examples. Keep student-facing publication, grades, and messages under human authority. Develop shared, versioned teaching knowledge bases and interoperable tools rather than locking every course into one vendor's agent.

**Test.** Follow instructors over a term after professional learning. Compare an AI workshop alone with coaching that helps teachers redesign and try an activity, then revisit actual student work. Compare autonomous drafting with [[human-ai-collaboration|human-AI co-design]]. Track time including verification, [[teacher-role|professional judgment]], meaningful work, student experience, and whether the design improves learning. Study differences in governance and support across institutions. The foresight scenarios of [[bistrom-education-future-teachers-meaningful-work-2026|Biström and Mollwing (2026)]] provide hypotheses about how different arrangements may change teaching, not evidence of those outcomes.

## How should equity, dependence and well-being shape the studies?

A common assumption is that an unaided test always reveals what students truly know. Sometimes removing AI removes the reasoning the student needs to practice; sometimes it removes the means to access the task. [[gilly-skill-tolls-disability-deskilling-2026|Gilly's December 2026 working paper]] identifies a neglected distinction. Keep necessary accommodations while withdrawing the instructional scaffold being tested, and determine which capability the course is supposed to develop. Involve disabled learners in designing measures, not just evaluating a finished tool.

In [[multilingual-learning|multilingual settings]], test whether the tool respects local concepts, language varieties and translanguaging. Co-design with institutions in low-resource settings and the Global South, including authority over data and research questions. Investigate what happens with shared devices, interrupted connectivity and limited compute. Report participation barriers and who drops out. Avoid equating more personalization with more equitable learning.

Study [[cognitive-offloading|reliance]], competence, [[motivation]], [[belonging]] and [[anxiety-and-stress|anxiety]] together. [[liu-ai-delegation-skill-erosion-anxiety-2026|Liu et al. (2026)]] found relationships between delegation and skill-erosion anxiety that varied by self-efficacy in a survey of vocational language students. The design does not establish causal ordering or actual erosion. A prospective study could distinguish inability to acquire a new skill from loss of an established one, and beneficial use of a tool from dependence that the learner wants to reduce. Do not equate disability-related reliance on an assistive tool with harmful dependence.

## What data and research infrastructure would help the field move faster?

The lag between technical advances and research is a reason to improve study design, not to stop studying learning. A semester-long experiment can outlive the model or product it started with. Research that isolates the design mechanism is more useful than a ranking of model versions.

| What to develop | What it makes possible |
| --- | --- |
| Paired practice and delayed transfer tasks | Separate assisted success from learning that persists. |
| Versioned tutor policies, prompts, tools, model IDs and test fixtures | Attribute changes to a model, harness, interface, or teaching decision. |
| Human-scored reference examples and diverse, held-out classroom cases | Validate feedback, decision policies, and student simulations. |
| Purpose-limited dialogue and artifact traces, with consent and access controls | Study [[feedback-uptake|feedback uptake]], explanation, revision, [[help-seeking]], and who did which action. |
| Longitudinal panels and shared outcome definitions | Replicate findings across courses, institutions, time, and model changes. |
| Cost, latency, device, participation and accessibility records | Evaluate feasibility and equity instead of assuming scale or access. |

Develop reusable, versioned educational [[benchmark|benchmarks]] for [[ai-ed-evaluation|evaluating educational AI]] for behaviors such as waiting appropriately, recognizing a misconception, eliciting self-explanation, and giving valid feedback. Test the benchmarks against teachers and authentic learner evidence before using them to optimize AI. Use [[simulating-students|simulated learners]] to find flaws before exposing real learners, not to replace human research participants or claim learning gains.

Keep raw student data private unless sharing is necessary, lawful, consented to and governed appropriately. Prefer public synthetic test cases, de-identified or aggregated data, and controlled access to sensitive records. Specify retention periods, deletion, and what happens when a student opts out. Collect only what is needed to answer the research question.

Use rapid-cycle [[design-based-research|design-based research]] to improve a prototype, and stronger [[research-methods-aied|comparison designs]] to test causal claims. Factorial studies can identify active ingredients; micro-randomized studies can estimate the effects of low-risk, optional interventions at different moments; multi-site longitudinal trials can test durability and generalizability. Observe what happens in actual teaching with [[qualitative-research|qualitative]] and [[mixed-methods-research|mixed methods]]. Pre-register primary outcomes and report uncertainty, attrition, model changes and adverse effects.

## Choose a project to start with

The following are proposed studies, not claims that these designs will improve learning.

| Project | Minimum comparison | Primary outcome |
| --- | --- | --- |
| Help-or-wait decision policy | Rule-based vs. decision-model vs. generative policy | Later transfer; inappropriate intervention rate |
| Agent workspace for learning to code | Chat vs. editing agent vs. bounded learning harness | Debug a new program; explain the change |
| Learner-controlled tutor memory | Stateless vs. transcript vs. evidence-linked memory | Delayed mastery; erroneous or stale inferences |
| Browser-embedded reading coach | Separate chat vs. embedded coaching vs. conventional prompts | Comprehension and transfer to a different text |
| Offline AI practice coach | Local AI vs. cloud AI vs. fixed practice | Learning, access and cost on real devices |
| Adaptive graph or diagram interface | Static visualization vs. generative selection vs. text | Explain and coordinate representations |
| AI whiteboard tutor | Text chat vs. shared artifact interaction | Novel math problem and explanation |
| Teachable agent with misconceptions | Human peer vs. AI tutee vs. self-explanation | Correction quality; independent transfer |
| AI-enhanced simulation | Validated simulation with or without generative scenario layer | Performance on a new professional case |
| Teacher design assistant | Workshop vs. design assistant plus follow-up coaching | Observed teaching practice; student learning and workload |
| AI-era assessment | Artifact-only vs. staged, critique and transfer evidence | Agreement with independent competence measures |

Choose one primary outcome and an important competing explanation. For example, an adaptive graphing interface might improve comprehension because it provides a better representation, or simply because students spend more time on the task. Compare against the same graph with a fixed activity, not a weak chatbot. If nothing improves, report that result and what the design needs to change.

## Try this on your own AI tool or research proposal

Pick a task students are supposed to learn, such as interpreting a graph or explaining why a claim is unsupported. Ask your AI for three possible designs: one in which it completes the task, one in which it provides a hint, and one in which it observes an attempt and then decides whether to intervene.

Before you run any of them, predict which will produce the best artifact and which will produce the best learning a week later. Explain why the two predictions might differ. Make a new problem that the AI hasn't seen and write the criteria for student success. Check that necessary accessibility supports remain available. Now you have the beginnings of a comparative study rather than a technology demonstration.

**For researchers:** define a falsifiable mechanism, a comparison worth beating, a delayed outcome, and who is missing from your sample.

**For developers:** expose the instructional decisions, test them on real or carefully curated cases, and build the simpler baseline first.

**For instructors and instructional designers:** start with the reasoning or performance students must retain. Pilot with low stakes, collect work that reveals their thinking, and preserve a way to complete the activity without the experimental AI.

**For administrators and faculty developers:** support protected pilot time, human oversight, teacher and learner co-design, accessible alternatives, and shared evaluation infrastructure. Don't purchase autonomy without knowing which educational outcome it is supposed to improve.

## Where to go next

[[research-gaps-aied|Research gaps]] explains why the current evidence is hard to interpret. [[evaluating-ai-interventions-methods|Evaluating AI interventions]] and [[reporting-interpreting-aied-research|reporting and interpreting AI in education research]] cover study design and reporting. [[theory-development-aied|Theory development]] is a starting point for generating explanations and predictions that are not tied to one product. [[designing-educational-ai-software|Designing educational AI software]], [[making-ai-better-at-supporting-learning|making AI better at supporting learning]], and [[equity-ethics-pedagogical-safety-research|equity, ethics and pedagogical safety]] provide more specific design and evaluation guidance.

The aim is not to predict the next big AI technology. It is to use technological change to ask better questions about learning, and to build systems whose behavior can be evaluated against answers to those questions.
