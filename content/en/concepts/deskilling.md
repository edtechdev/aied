---
title: Deskilling
created: "2026-11-28T16:29:16-05:00"
updated: "2026-12-31T13:20:00-05:00"
type: concept
foundations: [cognitive-offloading, curriculum-design]
pedagogy: [cognitive-psychology, metacognition, prior-knowledge, transfer-of-learning, prerequisite-skills, scaffolding]
technology: [generative-ai, llm]
audience: [instructors, instructional designers, learners]
level: [higher ed, secondary]
confidence: medium
connected_concepts: [cognitive-offloading, cognitive-surrender, prior-knowledge, transfer-of-learning, metacognition, mastery-learning, professional-training, lifelong-learning, vocational-education, empathy, evaluative-judgment, automation-bias, prerequisite-skills, scaffolding, curriculum-design, help-seeking]
connected_articles: [ai-induced-deskilling-medicine-review-2025, ai-teammate-task-distribution-medical-training-2026, akcaoglu-offloading-ladder-experience-2026, chatgpt-programming-performance-retention-ownership-2026, cognitive-commons-ai-expertise-regeneration, cognitive-washout-ai-skill-decay-2026, davor-ai-supported-learning-higher-order-outcomes-2026, diener-incentivizing-learning-ai-assisted-work-2026, favero-critical-ai-tutors-empower-enslave-2025, generative-ai-guardrails-harm-learning, gilly-skill-tolls-disability-deskilling-2026, hahn-ai-worked-examples-physics-undergraduate-2026, helpcoach-ai-help-seeking-scaffolding-2026, metacognitive-feedback-anti-deskilling-offloading-2026, shastry-gray-empathy-offloading-2026, summerfield-empirical-evidence-eight-ways-ai-impacting-2026, surgical-trainees-ai-override-2026, uyar-dependency-educators-scale-development-validation-2026, zhao-genai-techno-efficacy-stress-cognitive-crafting-2026]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-11-28"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: revision
    date: "2026-12-12"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
  - model: "openai/gpt-6"
    role: revision
    date: "2026-12-21"
    agent: "Codex"
  - model: deepseek/deepseek-v4.1-flash-1017
    role: revision
    date: "2026-12-21"
    agent: hermes-agent

---

> **Deskilling** is the loss of a capability a person, role or profession previously held. When [[generative-ai|generative AI]] takes over practice, a beginner may also miss the chance to develop a skill in the first place. Those possibilities call for different evidence.

## Questions to Consider

- Which part of your course or job would you notice going missing first — the performance, the recall, or the willingness to attempt the task unaided?
- If a learner produces excellent work with AI and cannot reproduce it without, what has the assessment actually measured?
- Who pays for rebuilding a skill that was allowed to atrophy: the learner, the employer, or the next teacher?
- Does your program teach the skill, or only the orchestration of a tool that performs it?

## Introduction

Most [[ai-education|AI education]] guidance asks what a learner may hand to a machine. Deskilling asks a different question: what is left in the person after a term or a career of handing it over.

[[cognitive-offloading|Cognitive offloading]] describes how people divide work with a tool. [[cognitive-surrender|Cognitive surrender]] concerns who judges the result. Either may occur on a single assignment. Establishing a change in skill requires observations over time.

## Did the skill decline or did it never develop?

Two students turn in working spreadsheets. Neither can write a formula for a weighted average on a new sheet. Look for a comparable task each student completed independently earlier in the course.

- **The student could do it before.** Check again with familiar software and a fresh set of values. A repeated decline warrants investigation of lost practice. To attribute the decline to AI, consider changes in instruction, task difficulty and opportunities to practice.
- **The student has only completed it with help.** The earlier spreadsheet establishes assisted performance. Check the [[prerequisite-skills|prerequisite skills]] separately. Can the student explain the weights, choose the calculation and translate it into a formula? Teach the first missing step with [[scaffolding|support that gradually fades]].
- **There is no earlier sample.** Record what the learner can do now and revisit it later. One unsuccessful attempt leaves the history of the skill unknown.

This distinction matters for [[curriculum-design|curriculum design]]. If the next course requires students to construct a formula, include an opportunity to do so before they leave the first course.

## Three levels of loss

**Individual.** A person loses the ability to carry out a previously familiar task independently. Comparisons between groups can also reveal differences in initial learning, even when neither group lost an established skill.

**Role.** A job is reclassified so that the parts requiring judgment move to the machine and the person keeps the residue. In [[professional-training|professional training]] and [[vocational-education|vocational education]] the loss is not forgetting but a change in what the role practices daily.

Academics describe the role level from the inside. In an open-question survey of all 205 staff at one UK management school, 43 respondents kept interpretation, contextualization and final authorship of their own cases while handing over drafting, summarizing and question writing. They named the loss as cognitive rather than editorial: summarizing removes the reading through which disciplinary judgment is maintained, and habitual use would discourage the reflection the work depends on ([[enang-educators-perspectives-chatgpt-professional-identity-2026|Enang and Christopoulou, 2026]]). It is self-report of feared rather than observed loss, so it locates the practice respondents expect to stop practicing. At the role level the loss can also appear as a flattening: in a survey of 904 Chinese [[higher-ed|university]] teachers, high-frequency generative-AI use weakened the link between techno-efficacy and the cognitive crafting that predicted pedagogical innovation ([[zhao-genai-techno-efficacy-stress-cognitive-crafting-2026|Xie and Zhao, 2026]]).

**Profession.** Junior members skip the struggle that used to produce senior expertise, so the field's stock of people able to check the machine thins out. This is a collective-action problem, not a personal failing.

The levels interact. A profession that stops producing experts loses the supervisors who would notice individual deskilling. That is why the [[lifelong-learning|lifelong learning]] case ends up as a [[governance|governance]] question rather than a curriculum one.

## What the evidence shows about individual skill

Two studies test retention directly. [[chatgpt-programming-performance-retention-ownership-2026|A controlled experiment with 55 undergraduate computer science students]] compared learning introductory C with and without ChatGPT-4.5. The assisted group scored 89% on the coding assessment against 69%, then recalled less of the same material immediately (41% vs. 53%) and at 48 hours (39% vs. 52%). They also attributed 45% of their submitted code to themselves, against 81% in the unassisted group. Because forgetting over 48 hours did not differ between conditions, the gap reads as weaker encoding during [[cognitive-offloading|AI-assisted work]], not faster decay after it. It is the mirror of [[transfer-of-learning|transfer]]: what was never encoded cannot carry over.

The second study is larger and more diagnostic. A preregistered experiment with 704 participants practicing fraction arithmetic found that a ten-percentage-point rise in offloaded learning items was associated with 32% lower odds of answering a test item correctly later. Offloading was also sticky: after offloading one item, participants offloaded the next in 69.7% of cases. [[metacognitive-feedback-anti-deskilling-offloading-2026|Maier et al. (2026)]] cut the odds of offloading to 0.47 and raised the odds of later unaided success to 1.51 by making the consequence visible, as [[metacognition|metacognitive]] [[feedback|feedback]], before each choice. An effort-based reward changed neither.

That pair is the strongest evidence available, and it is worth stating its limits. Both are short-horizon and task-specific, both concern practice rather than professional work, and neither follows anyone past a test session.

[[ai-induced-deskilling-medicine-review-2025|Natali et al. (2025)]] map the loss onto a profession's own competency framework. Reviewing the medical literature against the Royal Colleges' PACES competencies, they found 12 of 17 reported concerns landing on named clinical skills — physical examination, differential diagnosis, clinical judgment, communication — and the rest falling outside any competency category, in operational and AI-specific work. Their mechanism is opportunity loss rather than laziness: trainees lose the case mix that used to build the skill, so the deficit sits in the training system, not in the individual.

## The ladder: which steps a person may hand over

[[prior-knowledge|Prior knowledge]] decides whether a task is higher-order or routine for the person doing it. [[akcaoglu-offloading-ladder-experience-2026|Akcaoglu (2026)]] builds the *offloading ladder* on that observation: as experience accumulates, more steps become routine and can be delegated, freeing time for the work education values. The ladder stops at the core a person must keep doing to reach [[evaluative-judgment|evaluative judgment]] on the tool's output.

In a classroom experiment, students with a general AI assistant scored higher during practice and lower on the later [[summative-assessment|unassisted exam]] than students using standard materials ([[generative-ai-guardrails-harm-learning|Bastani et al., 2025]]). The comparison tells us how well the groups learned during the intervention. It cannot establish that a previously mastered skill deteriorated.

A different pattern appears in the endoscopy example discussed by [[akcaoglu-offloading-ladder-experience-2026|Akcaoglu (2026)]]. Experienced clinicians' unaided detection rates fell after AI assistance was introduced. Earlier independent performance gives researchers a baseline, though other changes over time could contribute to the decline.

## Affective and relational deskilling

Skill loss is not confined to procedures. [[shastry-gray-empathy-offloading-2026|Shastry and Gray (2026)]] tested whether believing AI can supply [[empathy|empathy]] reduces the willingness to supply it. Across four studies (N = 249, 494, 743 and 737), perceived AI empathic capacity tracked willingness to offload at b = 0.44, and manipulating that belief moved willingness through perceived capacity alone.

Their fourth study complicates the reassurance. When asked directly, participants said they would offload less to AI than to friends, because they rated AI's empathic capacity low. On a behavioral measure the same participants used fewer empathy words and more indifference words, and judged a student who went to AI as stranger and more desperate. The [[self-report-measures|self-report]] and the behavior disagree, which is a general warning about measuring deskilling by asking.

## The collective problem

[[cognitive-commons-ai-expertise-regeneration|The Cognitive Commons framework]] treats professional expertise as a shared resource that individually rational adoption can deplete. It separates Internalized Mastery, the deep domain knowledge built through sustained practice, from Distributed Mastery, the skill of orchestrating human–AI systems. Its central mechanism is the Validation Tether: effective oversight depends on exactly the expertise that adoption may erode.

[[diener-incentivizing-learning-ai-assisted-work-2026|Diener et al. (2026)]] formalize the same trap for individuals. In their model, novices accept help and become trapped at low skill while assisted accuracy stays high, and experts lose a skill level after about a hundred accepted tasks when their accuracy advantage over the tool is smaller than the effort of solving. Performance looks fine throughout, which is why the loss goes unnoticed.

[[ai-teammate-task-distribution-medical-training-2026|Tsim et al. (2026)]] rename the problem in [[medical-education|medical education]] as misclassification rather than misuse, and split the failure into de-skilling, never-skilling and mis-skilling. Their SCAN framework asks which interaction mode a given task can bear, which puts the decision at the level of the person and the task rather than the cohort.

Rinta-Kahila et al. (2023) trace the loop inside one accounting firm. The software handled depreciation differentials silently, the accountants lost the ability to compute them, and reliability rather than failure drove the loss: the system was right, so nobody checked, and checking atrophied. Their account of remedies is the one that matters for design, because mindful conduction pays after a delay while reliance pays now, so wherever nothing countervails the fast loop takes the burden.

## The measurement gap

Educator [[ai-dependence|AI dependency]] can be measured as two self-reported factors, educational and academic processes. [[uyar-dependency-educators-scale-development-validation-2026|Uyar et al. (2026)]] developed the Artificial Intelligence Dependency Scale for Educators through an exploratory sequential mixed-methods design: interviews, a large item pool and separate validation samples. Factor analyses supported Dependency in Educational Processes and Dependency in Academic Processes, with high reliability across 32 items; the authors frame it with automation bias and cognitive offloading. Data came from educators in Türkiye, and the scale captures self-reported reliance rather than observed behavior.

[[cognitive-washout-ai-skill-decay-2026|Yajee (2026)]] names what almost nobody has measured: what happens after the assistant is withdrawn for days or weeks. The paper proposes a washout curve with estimable parameters, four qualitative outcomes (elastic rebound, partial plateau, latent scaffold, over-recovery) and six falsifiable predictions. It reports no data of its own. [[favero-critical-ai-tutors-empower-enslave-2025|Favero's (2025) position paper]] set the vocabulary the later studies test, warning of a generation of cognitively atrophied [[learners|learners]] without offering evidence of one.

Treat claims about permanent loss as predictions until that work exists. "Assistance displaces the practice that builds skill" is far better supported than "the skill is gone for good".

The baseline itself assumes a learner who could do the task alone. An audit of 24 AI deskilling experiments found only one that recorded any disabled participant—three people in total—while 17 recorded gender and 18 age. The same unaided score can describe a barrier the tool was adopted to remove and call it lost skill ([[gilly-skill-tolls-disability-deskilling-2026|Gilly, 2026]]).

## Can AI build skill rather than remove it?

The tool does not set the direction; the interaction mode does. In a survey of 533 university students, [[davor-ai-supported-learning-higher-order-outcomes-2026|AI task scaffolding]] was positively associated with [[critical-thinking|critical thinking]] (.185) and technical [[problem-solving|problem solving]] (.170). Cognitive offloading in the same model ran the other way, at −.240 and −.312. The design is cross-sectional and self-reported, so this is a correlation. It is still the clearest statement in these studies that the sign depends on what the student does with the tool.

Two mechanisms are testable rather than aspirational. Making the consequence visible before each choice cut offloading and raised later unaided success, which turns the decision itself into the lesson. Requiring a specific ask is the other: [[helpcoach-ai-help-seeking-scaffolding-2026|HelpCoach]] intervenes only when a question is too vague, and defines targeted [[help-seeking|help-seeking]] by the knowledge component a student needs and the scaffold type they want.

Who gains is a separate question from how much. Across eight questions about AI's impact on people, the UK AI Security Institute expects two distributional consequences from current use patterns: widening inequality between students who convert the tool into acceleration and those who surrender to it, and a shift in which competences a credential signals ([[summerfield-empirical-evidence-eight-ways-ai-impacting-2026|Summerfield et al., 2026]]). It treats the withdrawal effect as established and permanent skill loss as unproven. Neither expected consequence has been measured at the level of a cohort.

One caution belongs here. [[hahn-ai-worked-examples-physics-undergraduate-2026|A chatbot-delivered intelligent worked example]] in an [[undergraduate-education|undergraduate]] electrodynamics course produced no learning advantage over a static one; only usability rose. "AI-supported" is not by itself the active ingredient.

## Using AI well is a skill that has to be taught

Orchestrating a human–AI system is a capability in its own right, which the Cognitive Commons framework calls Distributed Mastery. It is not free, and it is not general. Verification literacy predicted metacognitive self-regulation in that same 533-student study (.167) but not critical thinking or problem solving directly.

The honest position is that [[ai-literacy|AI literacy]] lowers risk without removing it. The parts that matter are narrow and teachable: knowing what to delegate, how to check the result, and when to stop asking. [[trust-calibration|Trust calibration]] and [[evaluative-judgment|evaluative judgment]] name the same capability from other directions, and the metacognitive-feedback result shows that a short prompt at the moment of choice can move it.

[[surgical-trainees-ai-override-2026|Ngwu (2026)]] makes the teaching target explicit for surgery. The erodible layer is cognitive supervision — noticing that an overlay, prompt or alert is wrong — rather than manual control, so override is written as a graded competency with observable behaviors, scored in both directions: accepting good advice and rejecting bad. The paper is a viewpoint with no trainees or outcome measures, so the curriculum is a proposal, not a tested intervention.

## Implications for Practice

- **Instructors.** Decide per assignment which step is the core, and require that step unaided. If the core changes with experience, say so and vary the requirement by level.
- **Instructional designers.** Make the consequence of offloading visible at the moment of choice rather than in a policy document. Metacognitive feedback is the only intervention with evidence that it changed both behavior and later performance.
- **Program leads.** Ask placement supervisors which decisions trainees used to practice that software now makes for them. Arrange supervised opportunities to make those decisions and discuss the results.
- **Assessors.** Prefer tasks that cannot be completed by delegating the core, and treat self-reported confidence as evidence about the tool rather than the person.
- **Anyone setting policy.** Grade the delegation decision as well as the artifact: what was delegated, why, and how it was checked. That makes AI use an assessable skill rather than a permitted behavior.
- **Learners.** Keep one repeated, unaided task per skill as a personal check. It is the cheapest test of whether the capability is still there.

## Common Misconceptions

**“Expertise prevents deskilling.”** A task that is routine for an expert may still require occasional independent practice. Check what experienced users can do when the tool is unavailable.

**"If performance holds, nothing was lost."** Every model in this literature separates assisted output from unaided capability. Assisted accuracy can rise while skill falls, and [[automation-bias|automation bias]] explains why nobody notices.

**"Learners can report whether they are deskilling."** Self-report and behavior diverged in the empathy studies, and confidence tracked tool use rather than ability.

**"Reskilling fixes it after the fact."** Retraining is possible, and [[mastery-learning|mastery learning]] shows how to require unaided performance at criterion. The open question is whether relearning costs what the original learning did, which has not been measured.

**"This is a labor-market issue, not a teaching one."** The individual-level evidence comes from classrooms and practice sessions, which is where the habit forms.
