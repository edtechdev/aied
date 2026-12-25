---
title: Help-Seeking
created: "2026-08-06T10:20:04-04:00"
updated: "2026-12-25T09:13:59-05:00"
type: concept
foundations: [ai-literacy]
pedagogy: [help-seeking, metacognition, scaffolding, self-regulated-learning, motivation]
technology: [generative-ai, intelligent-tutoring, llm]
connected_faqs: [reducing-over-reliance, study-with-ai, when-should-an-ai-tutor-help, ask-ai-for-help-not-answers]
audience: [learners]
level: [higher ed, k 12]
confidence: high
reviewed_by: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: revision
    date: "2026-12-02"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: revision
    date: "2026-11-14"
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
    date: "2026-12-17"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-20"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-20"
    agent: hermes-agent
  - model: "openai/gpt-6"
    role: revision
    date: "2026-12-21"
    agent: "Codex"
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-25"
    agent: hermes-agent
connected_concepts: [learners, self-regulated-learning, metacognition, scaffolding, intelligent-tutoring, student-experience, cognitive-offloading, learning-analytics, k-12, higher-ed, socratic-method, pedagogical-agent, ai-literacy, trust-calibration, affective-tutoring, feedback, active-learning, agentic-ai, student-support-and-success, expectancy-value-theory, achievement-goal-theory, motivation, prior-knowledge, desirable-difficulties]
connected_articles: [leite-its-k12-meta-analysis-2025, taufer-human-ai-interaction-haidl-2026, abdelghani-student-llm-epistemic-proactivity-math-2026, mihaylova-llm-feedback-live-programming-course-2026, humburg-scistory-ai-supported-inquiry-science-learning-games-2025, penquiry-pen-based-llm-qa-2026, tutortrace-learner-behavioral-states-2026, viberg-efficiency-effectiveness-srl-llm-help-seeking-2026, one-click-away-khanmigo-two-year-school-experiment-2026, virtual-tutoring-computer-assisted-learning-takeup-2026, studychat-student-dialogues-chatgpt-ai-course-2026, lak2026-hint-button-unproductive-use, ai-fallibility-warning-help-seeking, regulating-ai-tutor-adolescent-srl, guided-llm-scaffolding-independent-learning, rethinking-scaffolding-llm-tutors, uneven-impact-generative-ai-student-learning-2026, reed-resource-literacy-genai-composition-2026, course-specific-rag-help-seeking-higher-ed-2026, adaptive-scaffolding-contingency-comet-tutor-2026, helpcoach-ai-help-seeking-scaffolding-2026, guided-ai-tutor-impasse-resolution-2026, student-query-demand-hybrid-ai-support-2026, wyszynski-genai-user-input-engineering-statics-2026, huang-multi-agent-self-regulated-learning-cs-2026, habit-over-intention-genai-help-seeking-engineering-2026, zhao-help-seeking-avoidance-gai-anonymity-2026, aishy-genai-help-seeking-computing-2026, kobler-students-llm-usage-pedagogical-alignment-2026, elshall-ai-affordance-alignment-environmental-data-science-2026, fathi-help-seeking-exploring-expectancy-value-2026, wen-governing-learner-interaction-genai-programming-2026]
---

> **Help-Seeking** — the learner's process of recognizing a need for assistance and strategically requesting it, and how that process plays out in AI-supported learning environments. In [[ai-education|AI in education]], help-seeking is central to whether AI tools support or undermine learning: the *quality* of help-seeking (when, how, and what [[learners|learners]] ask for) strongly shapes outcomes, and AI tutors, hints, and [[pedagogy|pedagogical]] agents are designed precisely to elicit productive help-seeking rather than answer-seeking.([[lak2026-hint-button-unproductive-use|An et al. (2026)]])([[ai-fallibility-warning-help-seeking|Nagashima et al., 2026]])

## Questions to Consider

- When you get stuck, do you tend to ask for a direct answer or for guidance that helps you figure it out yourself? What do you think each choice does to what you actually retain?
- Research shows students often intend to learn with AI but default to asking for the answer — an 'intention-behavior gap' linked to worse performance. Why might good intentions so easily collapse into answer-seeking?
- A persistent 'hint button' can turn a learning task into a copying exercise by signaling that help is always there. Can you recall a time when having help too easily available made you skip the thinking you needed to do?
- One study found that simply warning students an AI could make mistakes actually increased their help-seeking. How might healthy skepticism change how students engage with a tutor versus blind [[trust|trust]]?
- Struggling students are often the least likely to seek help unprompted. If the students who most need support don't reach out, how should AI tools and instructors respond?
- The design proposal is to delay hints and move the question from 'whether' to 'how' to provide help. What would a well-designed help experience look like for your learners — and what would make them actually take it up?

## Introduction

Help-seeking is a well-established construct in learning research, closely tied to [[self-regulated-learning|self-regulated learning]] and [[metacognition|metacognition]]: it requires learners to monitor their own understanding, recognize a gap, decide help is needed, and formulate an effective request. With the rise of [[generative-ai|generative AI]] tutors, help-seeking has taken on new importance — and new failure modes. Learners often *intend* to use AI for learning but default to asking for direct answers, a gap that research documents across domains and age groups. The classic model assumes a request is for knowledge the asker lacks. Real student demand includes something else: [[student-query-demand-hybrid-ai-support-2026|Gupta et al. (2026)]] found that a retrieval-bound assistant served only 1.3% of the queries about a pending submission's status.([[regulating-ai-tutor-adolescent-srl|Abdelghani et al., 2026]])([[guided-llm-scaffolding-independent-learning|Amanlou et al., 2026]])

## Productive vs. unproductive help-seeking

Imagine two students working on a graph. Both ask an AI tutor, “Which variable goes on the horizontal axis?” One uses the reply to reason through a second graph. The other sends the tutor the remaining data sets and copies each label.

**Instrumental help-seeking** aims to learn enough to continue independently. **Executive help-seeking** aims to get someone else to perform the step. Researchers also use *expedient help-seeking* for requests aimed at finishing quickly. A short request alone tells you little about the student's purpose. Look at what the student does next.

Try asking, “What did the hint help you decide? Show me where you would put the variables in this other example.” If the learner can explain the choice, step back. If the learner can repeat the label but cannot choose an axis, change the [[scaffolding|support]] to a comparison of two graphs.

A student who wants to learn can still feel pressed to finish. In a survey of 389 STEM undergraduates, higher perceived costs went with more expedient use and less use for understanding across motivational profiles ([[fathi-help-seeking-exploring-expectancy-value-2026|Fathi et al., 2026]]). Ask about time and competing demands using [[expectancy-value-theory|expectancy-value theory]]. Ask about [[achievement-goal-theory|achievement goals]] if showing an unfinished attempt feels risky. Both questions can reveal aspects of [[motivation|motivation]] that request counts miss.

### Unproductive help-seeking behaviors

Research identifies concrete, observable patterns of unproductive help-seeking, especially in [[intelligent-tutoring|intelligent tutoring systems]]:

- **Premature hint requests** — requesting help before making any solution attempt. Even uncertain students learn more by attempting first.([[lak2026-hint-button-unproductive-use|An et al. (2026)]])
- **Superficial hint reading** — advancing through hints too rapidly to read them (flagged at a ~4 words/second benchmark), often jumping straight to the bottom-out hint that reveals the answer.([[lak2026-hint-button-unproductive-use|An et al. (2026)]])
- **Answer-seeking over learning-seeking** — asking the AI to produce the answer rather than to explain or guide. With 98 Grade-9 students on a GenAI tutor, interactions consisted mainly of instrumental requests; explicit monitoring or evaluation of their own learning was nearly absent — despite students having chosen scaffolded support beforehand. This **intention-behavior gap** was associated with *lower* post-test performance and higher extraneous [[cognitive-load-theory|cognitive load]].([[regulating-ai-tutor-adolescent-srl|Abdelghani et al., 2026]])
- **Consulting AI before any independent attempt or human source.** [[uneven-impact-generative-ai-student-learning-2026|Manikonda et al. (2026)]] measure this ordering directly as **early reliance** — consulting GenAI before independent thinking, a traditional search, or reaching an instructor — and find it associated with greater negative impact (β = .402, p = .004) as well as academic benefit (β = .301, p < .001) among 118 students in AI-related courses. The association with harm was absent at low [[ai-literacy|evaluation literacy]] and strongest at high evaluation literacy (b = .688 at +1 SD, p < .001), so students most able to judge AI output reported the most cost from consulting it first. The choice of *whom to ask first* carries a downside that skilfulness at evaluating the answer does not offset. It also shows that using AI for organizing, evaluating, and decomposing problems — **cognitive** rather than early reliance — is the pattern associated with positive impact, so the help-seeking failure mode is one of sequencing rather than of asking at all.
- **Sustained asking without recovery** — Asking is productive at first but not indefinitely: help requests are the most recoverable impasse type at onset (47.0%) but fall furthest once assistance fails (12.5% at depth six or more), so persistence, not the request itself, is the signal worth tracking [[guided-ai-tutor-impasse-resolution-2026|Ahtisham et al. (2026)]].
- **When help is available, timing and course structure shape how students ask.** Across four courses, optional AI use concentrated around exam deadlines, while course-integrated tools drew requests for solutions to verbatim assignment questions; deployment context predicted usage more strongly than student preference or system design ([[kobler-students-llm-usage-pedagogical-alignment-2026|Kobler et al. (2026)]]).
- **Struggling students are least likely to seek help unprompted** — the engagement side of help-seeking. In [[one-click-away-khanmigo-two-year-school-experiment-2026|a two-year Khanmigo RCT (Oreopoulos & Low 2026)]], even with free access and mandatory practice time, the median struggling student messaged the AI tutor in only ~17% of mistake sessions, mostly with bare answers or clicks — consistent with the economics-of-education finding that initiative-dependent interventions reach fewest of the students who would benefit most. [[virtual-tutoring-computer-assisted-learning-takeup-2026|TWiK (Oreopoulos et al. 2026)]] shows take-up is highly responsive to reducing friction (first-session take-up rose 45%→83% after simplifying enrollment), but entry ≠ sustained participation (attendance stayed intermittent).

### Why unproductive help-seeking hurts learning

The **affordance perspective** explains a key mechanism: when an interface makes help constantly and saliently available (e.g., a persistent "hint button"), it signals to learners that help is always there, creating an unintended affordance that can collapse the task into a copying exercise. Rapidly accessing bottom-out hints circumvents the active schema construction that learning requires.([[lak2026-hint-button-unproductive-use|An et al. (2026)]])

### The quality of help-seeking is measurable

Two simple, interpretable indicators — premature hint requests and superficial hint reading — are computable from standard tutoring logs and are consistently associated with reduced [[learning-gains|learning gains]] across semesters, even after controlling for [[prior-knowledge|prior knowledge]]. This makes them practical for [[learning-analytics|learning analytics]] [[visualization|dashboards]] and real-time intervention, unlike complex machine-learned "gaming the system" detectors.([[lak2026-hint-button-unproductive-use|An et al. (2026)]])

A help-seeking route can also open outside the course entirely. In [[lambert-genai-mental-health-support-students-2026|a survey of students at a UK university]], the most common reason students gave for using generative AI was advice when emotionally distressed, ahead of insights into [[well-being|mental health]] and ahead of using it as a personal therapist or coach — a form of help-seeking that the instructor never sees and cannot scaffold. [[lambert-genai-mental-health-support-students-2026|Lambert and colleagues (2026)]] read the pattern as informal help-seeking, concentrated among students with lower well-being and those with a declared disability. That turns a design question into a duty-of-care one: if a general-purpose tool is where a student first takes distress, the referral path to human support has to be visible from inside that interaction.

## Designing AI systems to promote productive help-seeking

### Scaffolding how students ask

Explicit training in **reasoning-focused help-seeking** — requesting stepwise hints and verification rather than final answers — produces better outcomes than uncritical reliance. In a quasi-experimental [[undergraduate-education|undergraduate]] statistics study, guided LLM access (with training on reasoning-oriented help-seeking) led to stronger independent performance and better [[self-assessment|self-assessment calibration]] than unrestricted LLM access. The lesson: **LLM access alone is an incomplete intervention**; the design challenge is to scaffold *how* students use AI so it functions as a reasoning partner rather than an answer-getting tool.([[guided-llm-scaffolding-independent-learning|Amanlou et al., 2026]])

Interaction cost is part of the same question. [[penquiry-pen-based-llm-qa-2026|Rhee et al. (2026)]] identify a **Referential Barrier** and an **Expressive Barrier** that stop pen-based learners from asking an [[llm|LLM]] anything at all: pointing at a diagram region or an equation term cannot be expressed in typed prose, and the effort of formulation lands exactly when a question is most fragile. Their Penquiry system resolves reference by snapping ink marks to document elements and expands sparse ink keywords into full queries through autocompletion; two iterative studies of 16 participants each found the cognitive and physical overhead of inquiry fell significantly. Whether lower asking cost produces *better* help-seeking or merely more of it is left open, and the authors propose temporally adaptive autocompletion — foundational verification early in a session, higher-level prompts later — as a route from reduced friction to [[scaffolding|fading support]] rather than a permanent crutch.

Scaffolding can also be delivered inside the task rather than before it. [[helpcoach-ai-help-seeking-scaffolding-2026|Jin et al. (2026)]] built HelpCoach, an add-on to chat interfaces that assesses how specifically a student asks for help and prompts a revision when a question is too vague, making the knowledge component and the scaffold type explicit. In a between-subjects study with 40 [[higher-ed|college students]] learning web programming, HelpCoach participants wrote a significantly higher proportion of specific questions in their first drafts than a pre-task-training baseline (57.3% versus 40.5%) and retained significantly more knowledge a week later (d = 1.100), while the third-task specificity difference was no longer significant (43.7% versus 32.1%). The authors caution that the retention gain cannot yet be attributed to more targeted chatbot replies.

Conditional assistance can make help-seeking itself the exercise. In a four-week Java assignment, [[wen-governing-learner-interaction-genai-programming-2026|Wen et al. (2026)]] configured a custom GPT to require clarification before helping and to withhold task-specific solutions. Among 74 student reports, 29 described thinking before coding, 20 described reformulating questions, and 13 described stating their goals, though the guided assignment itself prompted articulation and no learning outcomes were measured.

A third lever on the cost of asking is *where* the help comes from. [[course-specific-rag-help-seeking-higher-ed-2026|Gray and Hobbs (2026)]] built Beacon, a course-specific [[rag|retrieval-augmented]] assistant grounded in one programming module's approved materials, and evaluated it with 15 computing students and four academics. 89% of participants rated its answers highly aligned with course materials and 66.7% said it supported rather than replaced their learning, though only around half to 60% reported gains in understanding or confidence. The motivation is a documented barrier: 62.5% of those students said they sometimes avoided asking for help when they needed it and 75% reported [[anxiety-and-stress|anxiety]] when a topic did not make sense, so a private, module-grounded channel is offered as a first rung before approaching a lecturer. The academics interviewed kept the counter-argument alive — they valued that Beacon withheld full solutions and worried that unrestricted tools let students skip a development stage — which is why the design earns its place by refusing to complete the work.

Resource cost is a newer version of the same lever. A design framework for AI-assisted programming puts token, energy and water estimates on each request, on the argument that visible cost should inform how much help a student seeks rather than discourage asking ([[shahid-scout-token-energy-water-awareness-2026|Shahid and Imteaj (2026)]]); its prototype has not been evaluated with learners.

### Calibrating trust through transparency

A classroom experiment with 252 students found that **warning students about AI fallibility increased help-seeking** in a math tutoring system. Transparency about potential system errors improved learners' engagement with the system — connecting help-seeking to [[trust-calibration|trust calibration]] and [[hallucination-risk|hallucination risk]].([[ai-fallibility-warning-help-seeking|Nagashima et al., 2026]])

### Rethinking hint and scaffold delivery

Rather than removing help, research recommends re-engineering how it is delivered:

- **Delayed hint availability** — requiring minimum engagement time or solution attempts before hints (especially bottom-out hints) are accessible.([[lak2026-hint-button-unproductive-use|An et al. (2026)]])
- **A fading ladder is climbed less the higher it goes.** In CoMeT, a tutor that escalated one rung per unanswered decision and dropped back when a learner took it up, only 282 of 515 coded fading episodes followed an answer: take-up was 37.0% after the first ask and 21.8% after the third ([[adaptive-scaffolding-contingency-comet-tutor-2026|Hou et al. (2026)]]). Delaying help therefore depends on a learner who keeps answering the prompt, and the measured decay means the later rungs of a scaffold reach few of the students still stuck.
- **Moving from *whether* to *how*** — the key design question is how to structure hint delivery aligned with productive-struggle principles, not whether to provide hints at all.([[lak2026-hint-button-unproductive-use|An et al. (2026)]])
- **[[meta-analysis-systematic-review|Meta-analytic]] support for student-controlled delivery.** Pooling 18 U.S. [[k-12]] experiments, worked-out examples (g = 0.324) and on-demand hints (g = 0.316) were significant while automatically triggered just-in-time hints were not — though the authors warn weaker self-regulators can game on-demand features ([[leite-its-k12-meta-analysis-2025|Leite et al., 2025]]).
- **Message length is the lever delivery research has actually measured.** In a live programming course, longer LLM hints predicted worse next-submission correctness, more remaining attempts and slower resubmission, per standard deviation of 204.9 characters across 14,809 student-exercise pairs ([[mihaylova-llm-feedback-live-programming-course-2026|Mihaylova et al., 2026]]). [[reading-education|Readability]] barely moved any outcome, so volume mattered more than difficulty.
- **Prior hints on the same course part tracked lower success on the integrative step.** Students given [[feedback|feedback]] on earlier steps of a project solved their final step 95.6% of the time against 98.1% for those without, a log-odds coefficient of −1.096 ([[mihaylova-llm-feedback-live-programming-course-2026|Mihaylova et al., 2026]]). The authors do not read that as harm, since the students who seek hints are plausibly those who would struggle there anyway, which is a [[self-regulated-learning|monitoring]] question.

### The uptake problem in LLM tutors

Real-world students frequently **bypass a [[conversational-ai|chatbot]]'s [[scaffolding|scaffolding]]** — not necessarily harmfully, but often because there is a mismatch between the chatbot's pedagogical framing and the student's own learning goals. Evaluation pipelines must therefore measure not just whether a tutor scaffolds, but whether students *take up* that scaffolding, rather than assuming they will.([[rethinking-scaffolding-llm-tutors|Neagu et al. (2026)]])

- **An optional help button goes unclicked.** In three fifth-grade classrooms, students rarely summoned a helper agent the design had deliberately left optional to protect agency, calling a [[teacher-role|teacher]] instead while the confusion it was built for persisted ([[humburg-scistory-ai-supported-inquiry-science-learning-games-2025|Humburg et al., 2025]]).
- In a three-week fifth-grade role-play game, all 42 students in the GenAI condition questioned the in-game teacher, and 61.9% named the chance to ask among what they valued; several said they asked questions they feared putting to the real teacher ([[zhou-genai-contextual-games-computational-thinking-2026|Zhou et al., 2026]]).

## Help-seeking and self-regulated learning

Help-seeking is an integral part of [[self-regulated-learning|self-regulated learning]]: productive help-seeking requires learners to monitor understanding, judge when help is needed, and select appropriate sources. In GenAI contexts, this becomes even more demanding, since students must also exercise [[agency|agency]] over the AI and maintain epistemic vigilance rather than deferring to it. Research supports the need for [[scaffolding|scaffolds]] that promote more [[agentic-ai|agentic]] and epistemically proactive AI use, and highlights the risk of [[cognitive-offloading|Over-Reliance]] and [[cognitive-offloading|cognitive offloading]] when help-seeking degrades into unconditional answer-seeking.([[regulating-ai-tutor-adolescent-srl|Abdelghani et al., 2026]])([[guided-llm-scaffolding-independent-learning|Amanlou et al., 2026]])

Population-scale evidence complicates the substitution story: among 12,191 PISA 2025 students in four Chinese regions, more frequent GenAI use for schoolwork went with more academic help-seeking (β = 0.169), not less ([[wu-genai-scientific-literacy-china-2026|Wu et al. (2026)]]).

Logs put the demand on a clock and on the item. In a 215-student Statics course, prompts to the textbook's ChatGPT-backed assistant peaked on Sundays and Mondays and again between 1 and 3 am, the hours when office hours were closed ([[wyszynski-genai-user-input-engineering-statics-2026|Wyszynski, Barry and Dosse, 2026]]). What students ask for tracks difficulty: prompted attempts in a [[graduate-education|graduate]] assembly-language course were less likely to be correct (OR = 0.35), and metacognitive prompting concentrated on medium items, where prompted attempts carried 3.79 times the odds of success ([[huang-multi-agent-self-regulated-learning-cs-2026|Huang et al., 2026]]). [[item-response-theory|Item difficulty]], more than hint design, decides whether help turns reflective.

### LLM-mediated help-seeking as a four-stage process

[[viberg-efficiency-effectiveness-srl-llm-help-seeking-2026|Viberg et al. (2026)]] show that, in everyday STEM study, LLM help-seeking is not a single act but a layered, context-dependent process with four stages. (1) *Deciding whether help is needed* — students try tasks independently first to preserve learning value. (2) *Choosing whom to ask* — ChatGPT as a low-barrier first step, then peers for conceptual negotiation, then instructors for complex or high-stakes issues. (3) *Determining the type of help* — from hints and explanations to scaffolding [[problem-solving|problem-solving]], streamlining routine work, and extending learning. (4) *Judging the help received* — exercising selective trust and verifying AI outputs against coursework or with humans. Crucially, students favored **instrumental help-seeking** (enhancing understanding) over **executive help-seeking** (obtaining solutions), a distinction that the authors propose adapting into new SRL-for-LLM [[educational-measurement|measurement]] items.

The ordering of those sources is not fixed: in a two-cohort environmental data science course, the top-ranked strategy shifted from seeking help from classmates (mean rank 3.42) to experimenting independently (3.23) after the AI toolset was upgraded, and reaching out to an instructor fell to last in descriptive self-report from 25 students. Agreement that students heavily relied on AI rose from 50.0% to 69.3% over the same switch, so a more capable tool can move learners toward experimenting independently while increasing their dependence on it ([[elshall-ai-affordance-alignment-environmental-data-science-2026|Elshall et al. (2026)]]).

In fully online [[composition|composition]], availability of the tool is not the bottleneck. [[reed-resource-literacy-genai-composition-2026|Reed (2026)]] observed that students who struggled were not the ones without support but the ones who did not recognize when help was needed, which resource fit the task, or how to judge feedback once it arrived — and fluent [[generative-ai|generative AI]] output is easily mistaken for authoritative support. Her response was to make help-seeking *structured* rather than merely available: required touchpoints that decode task demands, map resources with justification, compare feedback sources, and close the loop with [[reflection|reflection]].

### Making behavioral context visible: TutorTrace

[[tutortrace-learner-behavioral-states-2026|Barron et al. (2026)]] tackle the behavioral precursor to help-seeking in [[cs-education|AI-assisted programming education]]: human tutors adapt to learners' observable behavior, not just their explicit requests, but AI tutors lack that context. **TutorTrace** is a dataset and pipeline that makes learners' behavioral context computable in real time from low-level IDE telemetry (four deployments, N=480; ~180K events, 13,633 behavioral segments, 27 metrics), deriving a taxonomy of learner activity *before* the first AI query, *between* consecutive queries, and *across* the session. This enables systems to classify whether a query reflects **guided** help-seeking (preceded by independent work) or **dependent** help-seeking (no independent work) — AUROC=.717 on held-out prediction — and to predict imminent queries (AUROC=.726). A preliminary classroom evaluation found that behavior-aware prompts reduced intervals between queries with no independent work from 50.0% to 20.7%. This connects [[learning-analytics|learning analytics]] telemetry to [[intelligent-tutoring|adaptive tutoring]], showing that behavioral context can be operationalized at scale to scaffold *how* students seek help rather than merely respond to their explicit questions.

**The trajectory of help-seeking predicts transfer, not just its level.** [[abdelghani-student-llm-epistemic-proactivity-math-2026|Abdelghani et al. (2026)]] coded 880 turns from 112 [[secondary-education|secondary]] students modeling [[math-education|mathematics]] problems with an LLM and found the static mix uninformative: 81.5% of turns were requests, only 2.2% explicit evaluation, and 54% of requests understanding-oriented against 46% answer-seeking. Performance on a post-test taken without AI was predicted by the within-session slope rather than by its level. Understanding-oriented help-seeking declined (M = −0.20) across the chat, and that trajectory added ΔR2 = .110 to a model already containing pre-test score (β = .34, p < .001). Static interaction features added only ΔR2 = .023 (p = .684). Help-seeking quality therefore has to be read as a curve: a session that opens with conceptual questions and settles into answer requests marks weaker unaided performance, and a modest rise in explicit self-regulation (M = +0.103) did not offset it.

**A second pipeline asks the same question from the infrastructure side.** [[taufer-human-ai-interaction-haidl-2026|Taufer et al. (2026)]] argue that a human-AI exchange is a data class of its own: their representation records the computational state that prompted the request, the request, the response, the user's assessment of it and the execution that followed, as one object. Queries are then classified as error recovery, stuck-next-step, conceptual help or validation from that context. In a 35-student JupyterLab deployment spanning 140 student-assignment pairs, plain interaction counts correlated with successfully executed cells at only r = 0.12, while 37 pairs had access and never used it and 26 used it outside their assigned condition.

- Where a tutoring record may be graded, withholding a request is rational, so absence of help-seeking cannot be read as absence of need: the same log indicator means something different under evaluation ([[nakamura-observability-authenticity-paradox-stem-assessment-2026|Nakamura, 2026]]).

## Implications for Practice

1. **Design help-seeking affordances deliberately.** Persistent, salient help buttons can enable bypass strategies; delay access and structure delivery to support [[desirable-difficulties|productive struggle]].([[lak2026-hint-button-unproductive-use|An et al. (2026)]])
2. **Scaffold the help-seeking itself.** Train learners in reasoning-focused requests (stepwise hints, verification) rather than assuming access equals good use.([[guided-llm-scaffolding-independent-learning|Amanlou et al., 2026]])
3. **Use transparency to calibrate trust.** Warning about AI fallibility can increase appropriate help-seeking and engagement.([[ai-fallibility-warning-help-seeking|Nagashima et al., 2026]])
4. **Measure uptake, not just scaffolding.** Evaluate whether students actually engage with pedagogical framing, not only whether the tutor provides it.([[rethinking-scaffolding-llm-tutors|Neagu et al. (2026)]])
5. **Support monitoring and agency.** Help-seeking scaffolds should strengthen [[metacognition|metacognition]] and [[self-regulated-learning|self-regulated learning]], guarding against [[cognitive-offloading|Over-Reliance]].
6. **Reach the students who do not ask.** Outreach can raise help-seeking without touching the learning materials: a pre-registered experiment in large-enrollment undergraduate courses messaged students through an academic chatbot, increasing take-up of tutoring and supplemental instruction, and mediation attributed 17.8% of the grade effect to the rise in help-seeking (p = .041) ([[chatbot-outreach-course-performance-2026|Meyer et al., 2026]]).

## When habit replaces asking

Help-seeking is usually studied as a decision — a judgment about whether asking is worth the cost. A 2026 PLS-SEM study of 392 [[engineering-education|engineering]] students and educators in the Philippines suggests that, once [[generative-ai|generative AI]] is embedded, the decision has largely been made already: **habit predicted the displacement of human help-seeking at β = 0.711**, while [[technology-acceptance-model|behavioral intention]] predicted it at β = 0.039, a path statistically indistinguishable from zero. Half the GenAI users in that sample (49.6%) reported asking a person for help less often, and only 15.8% named a human as their first resource when stuck, against 30.4% who named a tool.

Two implications follow for how help-seeking is scaffolded. First, interventions aimed at attitudes or at making asking more attractive compete with a routine that is already automatic — they need to target the routine, not the belief. Second, the one construct that *reduced* displacement was concern about [[academic-integrity|academic integrity]] (β = −0.329), which suggests that preserving human consultation is more plausibly achieved through required interpersonal checkpoints — peer review, [[oral-assessment|oral defense]], supervised lab help — than through messaging.([[habit-over-intention-genai-help-seeking-engineering-2026|Pao et al., 2026]])

That survey measures the habit; interviews can say how it forms. [[traberg-help-becomes-habit-genai-reliance-2026|Traberg and colleagues (2026)]] describe a loop across 15 Norwegian students: academic friction makes the tool attractive, repeated useful assistance lowers the deliberation before the next use, and recurrent AI-assisted practice changes how working alone feels. Their themes of drawing lines and protecting the thinking self show students resisting the loop themselves, which places the practical lever at availability during difficult work rather than at intention.

Anonymity decides whether a chatbot becomes the substitute for a person. [[zhao-help-seeking-avoidance-gai-anonymity-2026|Zhao and colleagues]] surveyed Chinese university students twice and found interpersonal help-seeking avoidance predicted the tendency to take academic problems to generative AI, with the association strong only where students believed their asking was not identifiable: the simple slope ran from 0.779 a standard deviation above the mean of perceived anonymity to 0.089 below it. Anonymity on its own was unrelated to the tendency. The substitution is relational rather than technical, because what pushes a student toward the tool is the cost of being seen to need help, which [[learning-design|course design]] can lower and a chatbot cannot.

Timing may matter more than frequency. In a survey of 80 computing students at 11 Bangladeshi universities, the 20% who opened GenAI before trying a new assignment reported lower confidence without AI and more copying than classmates who tried first. How long students persisted before asking predicted confidence and perceived skill loss better than how many days a week they used AI ([[aishy-genai-help-seeking-computing-2026|Aishy et al. (2026)]]). This makes the first few minutes of an assignment the practical leverage point: a required initial attempt or a brief unaided checkpoint protects the moment when asking would otherwise become automatic.

## Common Misconceptions

- **"Students who need help do not ask for it."** A **pre-registered experiment** in large-enrollment undergraduate courses messaged students through an academic chatbot and found **greater take-up of tutoring and supplemental** support. Nudging moved the behavior, so the barrier was [[prompt-engineering|prompting]] rather than willingness.
- **"Help-seeking requests are about learning."** **Operational support demand** complicates that assumption: across **4,093 queries**, at least **20.4% asked about the status of a pending submission rather than for knowledge**. A fifth of the demand for help was administrative.
- **"Using an AI tutor means monitoring your own learning."** In a study of **98 Grade-9 students** using a GenAI tutor, interactions were **dominated by instrumental requests with almost no monitoring or evaluation of their own learning**. Asking for answers is not help-seeking in the sense the construct means.
