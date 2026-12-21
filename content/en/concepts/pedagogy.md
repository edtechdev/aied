---
title: Pedagogies and Teaching Strategies
created: "2026-08-19T17:45:00-04:00"
updated: "2026-12-21T01:39:46-05:00"
connected_faqs: [designing-ai-into-learning]
type: concept
foundations: [ai-education, learning-design]
pedagogy: [pedagogy]
level: [higher ed, k 12]
confidence: high
reviewed_by: [editor]
connected_concepts: [pedagogical-partnerships, online-teaching-and-learning, learning-theories, learning-sciences, learning-gains, learning-design, metaphors-and-analogies, active-learning, collaborative-learning, project-based-learning, case-based-learning, experiential-learning, game-based-learning, socratic-method, scaffolding, learning-by-teaching, self-regulated-learning, culturally-relevant-pedagogy, universal-design-for-learning, critical-pedagogy, teacher-role, teacher-ai-competency, ai-literacy, curriculum-design, higher-ed, k-12, llm-training-and-fine-tuning, cognitive-apprenticeship]
connected_articles: [genai-didactic-pedagogical-mediator-2026, pedagogy-first-technology-second-teacher-knowledge-2026, wang-zhang-pedagogical-partnerships-genai-2026, ai-communities-of-inquiry-2026, instructional-guidance-genai-learning, generative-ai-guardrails-harm-learning, agentic-ai-pedagogical-best-practice-2026, jeon-isd-agent-bench-2026, ai-learning-tools-engineering-education-needs, kibar-ilgaz-ai-instructional-design-review-2026, liu-ai-literacy-interventions-meta-analysis-2026, cognitive-distribution-student-genai-interaction-2026, fowlin-operationalizing-learning-principles-ai]
ai_assist:
  - model: openai/gpt-6
    role: revision
    date: "2026-12-10"
    agent: codex
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
  - model: "openai/gpt-6"
    role: revision
    date: "2026-12-21"
    agent: "Codex"

---
> **Pedagogies and teaching strategies** — the methods and approaches educators use to teach and facilitate learning, and the umbrella concept for how teaching happens (in contrast to [[learning-theories|learning theories]], which explains how learning happens). In [[ai-education|AI in education]], pedagogy is central because the choice of teaching strategy shapes how AI tools are deployed: the same generative-AI tool can be a [[scaffolding|scaffold]] under one pedagogy, a [[socratic-method|Socratic]] interlocutor under another, or an answer-generator under a third. Individual pedagogies are documented and treated as the instructional lens through which AI's design and classroom use are evaluated.

## Questions to Consider

- What's the difference between a teaching strategy (pedagogy) and a theory of how learning happens? Can you name a strategy you use and the learning theory it might rest on?
- Any AI tool encodes a pedagogy, whether or not its designer says so. Take a [[conversational-ai|chatbot]] that just answers questions—what pedagogy is it quietly enacting, and is that intentional?
- The same [[generative-ai|generative AI]] can be a scaffold under one pedagogy, a Socratic partner under another, or an answer generator under a third. Can you describe a single tool being used in these three different ways?
- Evidence suggests *how* AI is used matters as much as *whether* it's used. Have you observed the same AI helping one class and harming another? What differed?
- If you were advising a [[k-12|school]] on buying an AI tool, which questions would you ask to uncover the pedagogy embedded in it—rather than just its feature list?
- Think of a learner-centered strategy you've tried (active, collaborative, project-based). What made it work or fall flat, and how might an AI tool have changed that outcome?

## Introduction

Pedagogy and teaching strategy concern *how* educators teach — the activities, structures, and methods that organize learning — while [[learning-theories|learning theories]] explains the underlying mechanisms of *how learning happens*. The two are complementary: a pedagogy operationalizes one or more theories, and pedagogy is the bridge from theory to classroom practice. Every AI tool embeds pedagogical assumptions about the desired instructional interaction, whether the designer states them or not.

Consider an instructor who pauses before accepting an AI summary of a paper. She explains why she checks how students were assigned to groups. In [[cognitive-apprenticeship|cognitive apprenticeship]], learners then try that decision with coaching and eventually decide for themselves what to check.

## The pedagogy landscape

Individual teaching strategies and pedagogies form a rich set, organized into families:

- **Student-centered and active approaches.** [[active-learning|Active learning]] (students engaged in doing and thinking rather than passively receiving), [[project-based-learning|project-based learning]] (learning through extended projects), [[experiential-learning|experiential learning]] (learning through direct experience), and [[learning-by-teaching|learning by teaching]] (learning by explaining to others).
- **Collaborative and social approaches.** [[collaborative-learning|Collaborative learning]] (learning through [[group-work|group work]]), [[sociocultural-learning|sociocultural learning]] (learning through social participation and mediation), and [[socratic-method|Socratic questioning]] (learning through guided dialogue and questioning).
- **Experience-based approaches.** [[experiential-learning|Experiential learning]] (learning through direct experience and reflection), [[situated-learning|situated learning]] (learning in authentic contexts), and [[embodied-learning|embodied learning]] (learning through physical/embodied interaction).
- **Structured and guided approaches.** [[scaffolding]] (temporary, fading support), [[learning-design|learning design]] (systematic design of instruction), [[self-regulated-learning|self-regulated learning]] ([[learners|learners]] directing their own learning), and [[sociocultural-learning|sociocultural learning]] (including structured, teacher-guided sociocultural support).
- **Online and distance pedagogies.** [[online-teaching-and-learning|Online teaching and learning]] is itself a pedagogical context, not just a delivery channel: the medium shapes which strategies are viable ([[active-learning|active learning]] rethought for asynchronous forums, [[collaborative-learning|collaborative learning]] via digital discussion, [[intelligent-tutoring|tutoring agents]] replacing face-to-face interaction). In this medium, AI raises both new opportunities (scalable [[personalized-learning|personalization]], always-on support) and new risks ([[academic-integrity|academic integrity]], [[cognitive-offloading|cognitive offloading]]), making pedagogical intent decisive.
- **Motivation and [[student-engagement|engagement]] approaches.** [[game-based-learning|Game-based learning]] (learning through games), [[self-determination-theory|self-determination theory]] (supporting autonomy, competence, relatedness), and [[motivation|motivation]]-oriented strategies.
- **[[equity-in-ai-education|equity]]-conscious pedagogies.** [[culturally-relevant-pedagogy|Culturally relevant pedagogy]], [[universal-design-for-learning|Universal Design for Learning]], [[critical-pedagogy|critical pedagogy]], and [[inclusive-learning|inclusive learning]] ensure strategies serve diverse learners.

**Approaches are not sequences, and the difference decides outcomes.** Everything above describes *what kind* of teaching is happening. [[pedagogical-patterns|Pedagogical patterns]] describe the *order* of moves inside a lesson — what students do first, where AI enters, and where human judgment stays — and those tested sequences are documented separately, because the same tool helps or harms depending on its position in the order. Attempting a problem before AI offers help, and receiving hints rather than answers, is the most consistently supported arrangement in the evidence base; putting the assistant first is one of the best-documented ways to depress later unassisted performance. A pedagogy adopted without deciding that order leaves the decisive variable unset.

In [[medical-education|health professions education]], [[fowlin-operationalizing-learning-principles-ai|Fowlin and colleagues (2025)]] propose building a core skill independently before introducing AI as a partner whose suggestions learners critique. For a [[case-based-learning|case discussion]], students might first explain their interpretation, then compare it with an AI alternative and defend which details should change their reasoning. The authors offer a design framework. They did not test whether this sequence prevents [[deskilling|deskilling]].

## How pedagogy appears in AI in education

[[research-methods-aied|Research]] examines pedagogy at the intersection of AI and teaching in several ways:

- **AI as a pedagogical agent.** AI tools embody pedagogies — a [[intelligent-tutoring|tutor]] built on [[socratic-method|Socratic questioning]] prompts learners to reason, while an answer-generating chatbot may default to direct provision (see [[reducing-ai-misuse|reducing AI misuse]] on why the pedagogical stance matters). The [[agentic-ai|agentic AI]] literature shows that grounding agents in instructional-design theory outperforms raw [[prompt-engineering|prompting]]. [[genai-didactic-pedagogical-mediator-2026|Moganadas et al. (2026)]] reframe this role formally. Rather than a dyadic instructor–[[student-modeling|student model]] with GenAI as an external supplement or threat, they propose a nested **instructor–student–GenAI triadic model** in which GenAI operates as a bounded *didactic-pedagogical mediator* within a shared didactic mediation space governed by institutions and [[stakeholders|stakeholders]]. This yields five researchable propositions on learning mediation, instructor-role transformation, AI literacy and learner agency, AI-transparent [[process-oriented-assessment|process-oriented assessment]], and institutional [[governance|governance]].
- **Grounding is structural, not stylistic.** Across 25,795 generated instructional-design scenarios in [[jeon-isd-agent-bench-2026|ISD-Agent-Bench]], agents combining classical ISD frameworks with reasoning outperformed both theory-only and technique-only configurations, showing that pedagogical grounding is an architectural advantage rather than a prompting style.
- **Pedagogy determines AI's effect.** A recurring finding is that *how* AI is used matters as much as *whether* it is used. [[instructional-guidance-genai-learning|Instructional-guidance research]] and [[generative-ai-guardrails-harm-learning|guardrailed-tutor RCTs]] show the same AI can harm or help depending on the pedagogical wrapper (hints vs. answers, structured vs. open use).
- **Pedagogical knowledge outweighs technical knowledge.** Across 46 teachers and 2,832 students, teacher pedagogical AI knowledge predicted students' perceptions of AI for social good and their intention to learn AI, while technical knowledge alone was insufficient — and neither predicted students' AI knowledge ([[pedagogy-first-technology-second-teacher-knowledge-2026|Shen et al. (2026)]]).
- **Offloading administrative work is where AI contributes most clearly.** A PRISMA review of 28 studies found AI most often enhanced instructional planning and [[assessment|assessment design]], with its most reported benefit the automation of grading, [[feedback|feedback]] and progress monitoring (18 studies, 64.2%) — while pedagogical alignment was the most cited challenge (14) ([[kibar-ilgaz-ai-instructional-design-review-2026|Kibar & Ilgaz (2026)]]).
- A 108-school cluster [[rct]] bounds that claim: Aila cut planning time by 0.81 hours a week at 7% lesson coverage, with use declining over ten weeks and no pupil outcome measured ([[roy-aila-lesson-planning-teacher-choices-2026|Roy et al. (2026)]]).
**Automation and learning trade off directly.** [[agentic-ai-pedagogical-best-practice-2026|Woollaston et al. (2026)]] walk six pedagogical principles — [[prior-knowledge|prior knowledge]] activation, [[collaborative-learning|collaborative learning]], [[problem-based-learning|problem-based learning]], [[formative-assessment|formative assessment]], [[scaffolding|scaffolding]], [[metacognition|metacognition]] — through what proactive agentic initiative does to each, arguing the more an agent automates, the less cognitive work the learner does unless friction, dynamic fading, and [[human-in-the-loop-ai|human oversight]] are designed in.
- **Reflection is a pedagogy that AI both enables and threatens.** Structured prompts, journals and [[eportfolio|portfolio]] commentaries are the mechanism by which experience becomes learning, and the [[reflection|reflection]] page carries the evidence. One preregistered experiment found prompts that doubled time on feedback and cut practice volume by 40% without lifting per-problem gain. A coded audit of an AI reflection partner found it broke every behavioral instruction without leaving a visible trace. Design the prompt around a completed attempt, and require the trail rather than the polished entry.
- **Teaching strategies for AI literacy.** Teaching students *to use AI well* is itself a pedagogical task — [[ai-literacy|AI literacy]] and [[reducing-ai-misuse|reducing AI misuse]] research develops strategies (think-first/AI-second/reflect, AI-declaration, calibration training) that belong to this umbrella.
- **Metaphor and analogy as teaching technique.** [[metaphors-and-analogies|Metaphors and analogies]] collects the evidence on how analogies explain AI, where they break, and how students can audit them as a form of [[critical-thinking|critical thinking]].

- **AI-literacy instruction moves knowledge fastest.** A three-level [[meta-analysis-systematic-review|meta-analysis]] of 59 studies (172 effect sizes) found knowledge-focused interventions (g ≈ .97) clearly outperformed those targeting skills (≈ .67), attitudes (≈ .68), or [[ethics|ethics]] (≈ .64), so pairing concept teaching with sustained practice targets the outcomes that resist instruction ([[liu-ai-literacy-interventions-meta-analysis-2026|Liu et al. (2026)]]).
- **Pedagogy in teacher practice.** [[teacher-role|Teacher role]] and [[teacher-ai-competency|teacher AI competency]] examine how teachers adopt AI within their existing pedagogical repertoire, and [[llm-training-and-fine-tuning|LLM training and fine-tuning]] / [[pedagogical-agent|pedagogical agent]] study AI tools trained to follow pedagogical principles.

## Relationship to learning theories

Pedagogies and learning theories are closely linked: each pedagogy operationalizes one or more theories. For example, [[project-based-learning|project-based learning]] operationalizes [[constructivist|constructivism]] and [[experiential-learning|experiential]] theories; [[socratic-method|socratic method]] draws on [[sociocultural-learning|sociocultural learning]] and [[metacognition|metacognition]]; [[scaffolding|scaffolding]] stems from the [[sociocultural-learning|Zone of Proximal Development]]. [[learning-theories|Learning theories]] is the conceptual foundation, and pedagogy is the instructional-practice umbrella; see also [[learning-design|learning design]], which concerns the systematic process of selecting and sequencing strategies. The [[learning-sciences|learning sciences]] sit one step further out again: pedagogy covers the practice of teaching and the strategies educators choose, while the learning sciences study that practice empirically, describing, modeling and evaluating designs to establish which ones change learning.

## Learning gains across pedagogical strategies

Different pedagogical strategies produce different kinds and sizes of [[learning-gains|learning gains]], and the evidence lets us compare them:

- **Active and experiential strategies** generally produce stronger durable learning than passive reception, though they feel more effortful — [[active-learning|active learning]], [[experiential-learning|experiential learning]], [[project-based-learning|project-based learning]], and [[learning-by-teaching|learning by teaching]] build understanding through doing. [[generative-ai-reduced-study-time-math|Research]] shows that strategies preserving effortful practice (rather than AI shortcutting it) protect [[learning-gains|learning gains]].
- **Structured, guided strategies** ([[scaffolding|scaffolding]], [[self-regulated-learning|self-regulated learning]], [[learning-design|learning design]]) produce reliable but more modest gains — the guardrail evidence ([[generative-ai-guardrails-harm-learning|PNAS 2025]]) shows [[guardrails|hint-not-answer]] scaffolding preserves learning that unguarded answer-giving destroys.
- **[[game-based-learning|Game-based learning]]** produces engagement and skill gains that are real but often modest and context-dependent — [[genai-educational-outcomes-meta-analysis|meta-analytic evidence]] finds game-assisted GenAI shows no significant added benefit over other formats, so games are best used for motivation and practice, not as a shortcut to gains.
- **Collaborative and sociocultural strategies** ([[collaborative-learning|collaborative learning]], [[sociocultural-learning|sociocultural learning]]) show gains mediated by interaction quality, increasingly studied with AI as a partner or peer.
- **Socratic and dialogue-based strategies** ([[socratic-method|socratic method]]) target higher-order thinking and reasoning — gains that are harder to measure than skill gains but central to [[critical-thinking|critical thinking]].

The key cross-cutting finding, consistent with the [[learning-gains|learning gains]] research, is that **the strategy's effect on learning depends more on how it preserves learner effort and productive struggle than on which label it carries**. Any pedagogy, even a "good" one, fails if AI is configured to bypass the cognitive work it was meant to elicit (see [[cognitive-offloading|cognitive offloading]], [[desirable-difficulties|desirable difficulties]]).

A tutor engineered from the same seven research-based practices as the in-class lesson outperformed that lesson: in Harvard's introductory [[physics-education|physics]] course, 194 students' median learning gains were more than double the active-learning class's, in less time, with the authors crediting on-demand personalized feedback and self-pacing ([[kestin-ai-tutoring-outperforms-active-learning-rct-2025|Kestin (2025)]]).

Student–[[student-ai-interaction|AI interaction]] is better read as a shifting process of cognitive distribution than as fixed dependence: across 53 ChatGPT conversations from a transdisciplinary [[engineering-education|engineering]] course, extension (tight, iterative co-thinking) was the most frequent interaction type at 53.3% of 321 prompt-level codes, ahead of outsourcing at 29.6% ([[cognitive-distribution-student-genai-interaction-2026|Willcox, Lane & Arikan (2026)]]).

That emphasis on preserved effort is not absolute: a four-study [[mixed-methods-research|mixed-methods]] design (N = 912) found that framing GenAI as a pedagogical partner activated both critical vigilance and strategic offloading, with offloading above a threshold freeing capacity for higher-order reflection rather than eroding it ([[wang-zhang-pedagogical-partnerships-genai-2026|Wang and Zhang (2026)]]).

## Implications for Practice

- **Select pedagogy deliberately with AI:** the teaching strategy determines whether an AI tool supports or undermines learning, so pedagogical intent should drive AI tool selection and configuration.
- **Keep learner agency central:** active, Socratic, and scaffolding pedagogies preserve the productive struggle and [[agency|agency]] that AI can otherwise erode (see [[cognitive-offloading|cognitive offloading]], [[desirable-difficulties|desirable difficulties]]).
- **Design AI to enact good pedagogy:** AI agents and tutors should be grounded in established instructional frameworks, not default answer-generation.
- **Teach with and about AI:** pedagogies should both use AI to teach and teach learners how to use AI responsibly.

## Common Misconceptions

- **"Technical AI knowledge is what teachers need most."** Across **46 teachers and 2,832 students**, **teacher pedagogical AI knowledge** predicted students' perceptions of AI for social good. Pedagogical knowledge outperformed technical knowledge, which inverts where most training investment goes.
- **"AI's main contribution in education is instructional."** A **PRISMA review of 28 studies** found AI most often enhanced **instructional planning and assessment design** — the clearest contribution is **offloading administrative work**, not teaching. A case built around instructional gains is building on the weaker branch of the evidence.
- **"AI literacy instruction transfers automatically to better teaching."** A three-level meta-analysis of **59 studies (172 effect sizes)** found **knowledge-focused interventions (g ≈ .97)** clearly outperformed other approaches at moving knowledge. Moving knowledge is the measured outcome; whether it reached practice is the next question.
