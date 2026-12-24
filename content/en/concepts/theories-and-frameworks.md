---
title: Theories and Frameworks
created: "2026-09-19T05:40:00-04:00"
updated: "2026-12-24T07:35:56-05:00"
type: concept
foundations: [ai-education, theory-development-aied, philosophy-of-ai-in-education]
pedagogy: [learning-theories]
assessment: [assessment-validity, item-response-theory]
methods: [research-methods-aied]
confidence: high
reviewed_by: [editor]
connected_concepts: [bloom-taxonomy, item-response-theory, learning-sciences, learning-theories, limitations-in-aied-research, philosophy-of-ai-in-education, research-methods-aied, technology-acceptance-model, theory-development-aied, tpack, universal-design-for-learning]
connected_articles: [genai-chatbots-language-learning-affordances-review-2026, ai-game-based-learning-systematic-review-2026, rismanchian-ai-education-four-decades-aixed-2026, educating-minds-generative-ai-2026, activity-theory-teacher-pd-ai-agent-design-2026, activity-theory-teachers-adoption-ai-sem-2026, generativism-learning-theory, learning-with-machines-toward-a-theory-of-epistemic-co-agency, absent-cognitive-baseline-2026, yan-agentivism-learning-theory-ai-2026, ai-literacy-instrument-development-systematic-review-2026, mishra-control-vs-agency-history-2025, wells-genai-research-assistant-sociology-2026, gavrilas-kotsis-ai-frameworks-integrative-review-2026, dawson-owl-assessment-frameworks-tasks-ai-2026, boyd-ai-psychology-human-connection-2026]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-24"
    agent: hermes-agent
---


> **Theories and frameworks** — the working inventory of explanatory and organizational structures AI-in-education research actually uses. Theories explain why learning happens ([[learning-theories|learning theories]], [[self-determination-theory|self-determination theory]], [[sociocultural-learning|sociocultural learning]], [[activity-theory-aied|activity theory]]); frameworks organize design, teaching, and adoption decisions ([[tpack|TPACK]], [[samr-model|SAMR]], [[technology-acceptance-model|technology adoption models]], [[icap-framework|ICAP]], [[universal-design-for-learning|universal design for learning]]); models make learning claims testable and computable ([[item-response-theory|item response theory]], [[assessment-validity|assessment validity]], [[knowledge-tracing|knowledge tracing]]). Use the inventory to find the lens a study rests on, or to pick one for your own work.

## Questions to Consider

- A theory predicts what happens when something changes; a framework tells you what to attend to. When a study reports a gain under a framework's banner but makes no prediction that could have failed, what has actually been learned?
- [[tpack|TPACK]], [[samr-model|SAMR]], [[universal-design-for-learning|UDL]], the [[technology-acceptance-model|adoption models]] and [[icap-framework|ICAP]] all predate [[llm|large language models]]. Which parts of them still hold when the tool can write, explain, and adapt on its own, and how would you tell?
- Several of the theories catalogued below were coined for AI within the last few years. What would it take for one of them to be wrong, and has anyone tried to show that?
- Adoption is often reported as movement through stages. If a colleague reports that their course moved "from substitution to redefinition" this year, what independent evidence would you ask for before believing it?
- Much of this field applies borrowed theory rather than testing it. Pick a finding you rely on: could it be reframed as a test of [[self-determination-theory|a theory]], and what measurement would that require?

## Introduction

Every AI tutor, [[feedback|feedback]] system, and dashboard embeds assumptions about how people learn, whether or not the designers state them. The inventory collects the theories, frameworks, and models those assumptions come from, ordered loosely by how much of the current research literature leans on them, and says briefly what each one is good for. The distinctions among the three labels are real but minor, and they are summarized near the end rather than treated as the subject. What matters practically is which lens a claim rests on, and whether that lens can support the claim.

## Learning theories the literature applies

These explain mechanisms: they name the parts that do the work and predict what follows when those parts change. In the AI literature they are mostly borrowed from psychology and the [[learning-sciences|learning sciences]], and used as interpretive frames around a new tool.

- **[[learning-theories|Learning theories (umbrella)]]** — the family as a whole, including the classical poles of [[behaviorism|behaviorism]] and [[constructivist|constructivism]] and the "constructivism in name, behaviorism in practice" gap that recurs in AI implementations. Connectivism and [[cognitive-load-theory|cognitive load theory]] are covered here too.
- **[[constructivist|Constructivism]]** — learning as active knowledge construction. It underwrites [[project-based-learning|project-based]] work, dialogue-based [[intelligent-tutoring|AI tutoring]], and the critique that drill-and-feedback systems violate their own stated pedagogy.
- **[[sociocultural-learning|Sociocultural theory]]** — learning as mediated by tools and social interaction, which is why AI gets theorized as a mediating artifact rather than a mere aid.

- **[[mindset|Mindset]] and [[belonging|Belonging]]** — two beliefs about the self that explain persistence: whether ability is treated as developable, and whether the student counts as a member of the group whose knowledge is on offer. Neither is a property of a tool, so both apply whatever technology is in use.
- **[[activity-theory-aied|Activity theory]]** — takes the whole activity system, contradictions included, as the unit of analysis. Common in teacher-facing AI studies, where the interesting finding is usually the tension among tools, rules, and community.
- **[[situated-learning|Situated learning]]** and **[[embodied-learning|Embodied learning]]** — learning as tied to context and to the body, the counterweight to treating AI as a purely linguistic medium.
- **[[distributed-cognition|Distributed cognition]]** — thinking spread across people and artifacts, which frames AI assistance as a redistribution of cognitive labor rather than a substitution for it.
- **[[community-of-inquiry|Community of inquiry]]** — the social, cognitive, and teaching presences that make an online experience work; a theory of the experience and a design frame at once.
- **[[self-determination-theory|Self-determination theory]]** — autonomy, competence, and relatedness as motivational preconditions. Often the explanation offered when AI use raises engagement without raising learning.
- **[[cognitive-psychology|Cognitivism]]** — information processing, working memory, and the divergence between the feeling of learning and actual learning.
- **Social perception theory (warmth and competence)** — imported from social cognition and service-robot research, it frames how users judge an [[agentic-ai|AI agent]]'s credibility: perceived competence predicted ChatGPT's feedback credibility directly while warmth worked only through human-like [[empathy]] (SEM, 230 students; [[chatgpt-feedback-credibility-perceived-learning|Pérez-López et al. (2026)]]).
- **A fourth affordance category was proposed, not tested.** Coding 24 studies against a three-part affordance scheme, the reviewers found engagement, safety and self-efficacy did not fit the technological, [[pedagogy|pedagogical]] or social categories, and proposed emotional affordances grounded in Bandura's reciprocal determinism ([[genai-chatbots-language-learning-affordances-review-2026|Lopez & Arabadzhy (2026)]]).

## Models of the learner and of the learning process

- **[[self-regulated-learning|Self-regulated learning]]** — planning, monitoring, and evaluating one's own learning. The workhorse construct for asking whether AI support reaches the phases that matter or only execution.
- **[[metacognition|Metacognition]]** — thinking about one's own thinking, and the construct most often named when AI is accused of doing the thinking for students.
- **[[motivation|Motivation]]** — why [[learners|learners]] engage, and the construct that separates engagement from learning in AI studies.
- **[[self-efficacy|Self-efficacy]]** — belief in one's capability, distinct from competence, and a frequent mediator between AI use and outcomes.
- **[[agency|Agency]]** — who directs the work: the construct behind the field's control-versus-autonomy tension, and behind the delegated-agency mechanism in the newest theory.
- **[[desirable-difficulties|Desirable difficulties]]**, **[[retrieval-spacing-interleaving|retrieval, spacing, and interleaving]]**, and **[[refutation-text|refutation text]]** — findings that make friction pedagogically valuable, applied to decisions about how much an AI should do.
- **[[transfer-of-learning|Transfer of learning]]** — whether capability persists once support is withdrawn, which recent theory treats as the criterion separating learning from assistance rather than one outcome among several.

## Teaching, integration, and adoption frameworks

- **[[tpack|TPACK]]** — the teacher knowledge that blends technology, pedagogy, and content; the default framework for teacher-facing AI studies.
- **[[bloom-taxonomy|Bloom's Taxonomy]]** — the shared vocabulary for the cognitive demand of tasks, used both to code items and to sequence them; in AI in education it has become as much a measurement problem as a design one.
- **[[technology-acceptance-model|Adoption models]]** — intention as a function of perceived usefulness and ease of use. Used widely enough that the field's reliance on intention rather than behavior is a standing critique. [[theory-of-planned-behavior|The theory of planned behavior]] is the other half of that family: it keeps the social expectation that adoption models drop, and it explains intention–behavior gaps that perceived usefulness alone cannot.
- **Expectation-confirmation model (ECM)** — satisfaction as the confirmation of prior expectations, with continuance rather than initial adoption as the outcome. In a one-semester sociology methods pilot with 24 [[undergraduate-education|undergraduates]], 87% rated Copilot good or excellent and 91% would recommend it, but only 57% intended to keep using it ([[wells-genai-research-assistant-sociology-2026|Wells, 2026]]). The gap is the model's point: a satisfied user can still decline to return, so satisfaction and continuance need separate measures.
- **[[icap-framework|ICAP]]** — ranks engagement as passive, active, constructive, interactive; useful for asking what mode an [[student-ai-interaction|AI interaction]] actually affords.
- **[[samr-model|SAMR]]** — substitution through redefinition. Popular as a maturity story, weak as a measurement instrument.
- **[[universal-design-for-learning|Universal design for learning]]**, **[[inclusive-learning|inclusive learning]]**, and **[[accessibility|accessibility]]** — design frames for who gets served, and the ones most often invoked in disability and [[equity-in-ai-education|equity]] work.
- **[[learning-design|Learning design]]**, **[[curriculum-design|Curriculum design]]**, and **[[design-thinking|Design thinking]]** — how tasks, sequences, and programs are structured before any tool is chosen.
- **[[change-management|Change management]]** — whether a system is taken up at all, which is usually an institutional question rather than a pedagogical one.

## Measurement and computational models

- **[[item-response-theory|Item response theory]]** — item and ability estimation, and the model that makes a test's numbers interpretable.
- **[[educational-measurement|Educational measurement]]** — the instrument landscape, including the measures built specifically for [[ai-literacy|AI literacy]].
- **[[assessment-validity|Validity]]** — whether an instrument measures the construct it claims, which decides whether a reported outcome supports the theoretical claim attached to it.
- **[[self-report-measures|Self-report measures]]** — the dominant and most fragile source of evidence in this literature; several constructs above are known to diverge sharply between self-report and performance.
- **[[knowledge-tracing|Knowledge tracing]]** and **[[student-modeling|Student modeling]]** — estimating a learner's state over time from interaction data.
- **[[cognitive-diagnosis|Cognitive diagnosis]]** — attributing performance to specific skill components, the modeling counterpart to diagnostic teaching.
- **[[benchmark|Benchmarks]]**, **[[ai-ed-evaluation|AI education evaluation]]**, and **[[psychometrically-aware-ai|psychometric awareness in AI design]]** — how systems and interventions are scored, compared, and audited.
- **[[design-based-research|Design-based research]]** — the method that generates theory from designed interventions rather than testing it in advance.

## Theories coined for the AI era

Five proposals build theory rather than borrow it. They are article pages rather than concept nodes, because each one is a single argument:

- **[[generativism-learning-theory|Generativism]]** — a new learning theory arguing that the classical four show significant conceptual limitations as [[generative-ai|generative AI]] proliferates.
- **[[learning-with-machines-toward-a-theory-of-epistemic-co-agency|Epistemic co-agency]]** — a model of how learners and AI systems jointly produce knowledge and understanding.
- **[[absent-cognitive-baseline-2026|The absent cognitive baseline]]** — theorizes why AI-native students overestimate their own learning when AI inflates performance.
- **[[yan-agentivism-learning-theory-ai-2026|Agentivism]]** — a mid-range theory naming four mechanisms (delegated agency, epistemic monitoring and verification, reconstructive internalization, and transfer under reduced support) and stating six testable propositions.

- **[[boyd-ai-psychology-human-connection-2026|Machine-integrated relational adaptation (MIRA)]]** — a middle-range model of AI as relational partner and relational mediator, built from attachment, social exchange, and epistemic trust research; its four principles (linguistic reciprocity, psychological proximity, interpersonal trust, substitution versus enhancement) predict when a system feels like a confidant rather than a tool.

## Telling the three labels apart

The words are used loosely in the literature, and the difference is worth one paragraph rather than a whole page:

- **A theory explains a mechanism** and predicts what happens when its parts change. It can fail, which is why studies that test one can report effect sizes.
- **A framework organizes or prescribes.** It names the components to attend to, usually without predicting magnitudes, and it cannot be falsified.
- **A model is a formal representation**, most often of measurement or of the learner's state. It can be fitted, compared, and shown to be wrong in a way a framework cannot.
- **The labels overlap.** [[community-of-inquiry|Community of inquiry]] is a theory and a design frame at once; [[activity-theory-aied|activity theory]] is explanatory and analytic. Treat the label as a clue about what a source claims, not as a filing category.

## Related layers

Two neighbouring pages are deliberately about something else. [[philosophy-of-ai-in-education|Philosophy of AI in education]] asks normative and conceptual questions — what education is *for*, whether a machine can teach — and does not predict effect sizes; a study can be philosophically naive and theoretically sound, or the reverse. [[theory-development-aied|Theory development]] is the meta-activity of building, borrowing, and revising theory, including the standing critique that much [[ai-education|AIED]] work applies existing theory rather than testing it. Collecting frameworks is a cataloging job; theory development is about producing and revising them. [[learning-environments-as-systems|Learning environments as systems]] is a third neighbour. It is not a theory of learning and predicts no effect sizes, but a stance about the unit of analysis: a learning environment is a multi-level system whose parts interact, so the level a study measures is a theoretical decision, not a sampling convenience.

## Implications for Practice

- **Instructors** starting from a problem can work backwards: if learners are not engaging, [[icap-framework|ICAP]] and [[self-determination-theory|SDT]] name different causes and suggest different fixes; if the question is whether to adopt a tool at all, [[technology-acceptance-model|adoption models]] and [[samr-model|SAMR]] ask different things about it.
- **Learning designers** get the most from the design frames — [[universal-design-for-learning|UDL]], [[learning-design|learning design]], and [[scaffolding|scaffolding]] — paired with a theory that predicts what happens when the scaffolding is removed.
- **Researchers** should state which node a study claims and whether the design can actually test it; the measurement models ([[item-response-theory|IRT]], [[assessment-validity|assessment validity]], [[self-report-measures|self-report measures]]) decide whether a reported outcome supports that claim.
- **Administrators** meet these frameworks as adoption and change questions, where a stage model is often used as a maturity story rather than an instrument.

## What frameworks cannot do

Frameworks are not evidence. They are usually borrowed from pre-LLM contexts and localized by whoever applies them, they can function as branding, and stage models invite checkbox adoption that reports movement through levels rather than learning. Claims resting on a framework should be read alongside [[limitations-in-aied-research|the field's cross-cutting limitations]], the [[assessment-validity|validity]] of whatever measured the outcome, and the known limits of [[self-report-measures|self-report]].

**Frameworks do not translate themselves into tasks.** [[dawson-owl-assessment-frameworks-tasks-ai-2026|Dawson et al. (2026)]] coded 33 [[higher-ed|university]] [[assessment|assessment]] designs against Australia's national AI-assessment framework and found alignment pooled where demands matched familiar task routines and all but vanished where portable terms needed local interpretation or program authority. They call for worked translations, not tighter definitions.

Mechanism-to-theory alignment can nonetheless be decisive: a thematic synthesis of 55 AI-supported [[game-based-learning|game-based learning]] studies found effectiveness turned on whether the AI mechanism enacted the pedagogy it was meant to serve rather than on algorithmic sophistication ([[ai-game-based-learning-systematic-review-2026|Kaşarcı and Yurt (2026)]]).

A critical integrative review sorts how educational frameworks absorb AI into five modes: application, contextual specification, construct extension, relational reconfiguration and AI-specific synthesis [[gavrilas-kotsis-ai-frameworks-integrative-review-2026|Gavrilas and Kotsis]]. Support thins as the claim grows. The first two rest on demonstrations and redefinitions, extension on scale development and expert consensus, and the last two on argument alone.

## Common Misconceptions

**"Applying a borrowed theory to an AI tool is using theory."** Much of this field applies borrowed theory rather than testing it, and the difference is whether the framework made a prediction that could have failed. When a study reports a gain under a framework's banner while committing to no falsifiable prediction, nothing has been learned about the framework — an outcome consistent with every theory in the catalog is evidence for none of them.

**"A framework's value is how well it describes a system you have already built."** That is post-hoc labeling. A taxonomy that accommodates any design has no discriminating power, which is why descriptive frameworks should be judged on what they exclude. The evaluation question is not "does my system fit this?" but "what kind of system would this framework say is wrong?"

**"Learning theories, models of the learner, and adoption frameworks are interchangeable lenses."** They answer different questions — how learning happens, what the learner's state is, and why a practice spreads — and their evidence types differ accordingly. Choosing the wrong layer produces a study that measures the right variable against the wrong prediction, which reads as a null result when it is a category error.

**"More frameworks means a more mature field."** Coined-for-the-AI-era frameworks accumulate faster than they are tested, and accumulation without falsification is a symptom rather than progress. Maturity shows up as competing predictions being resolved, not as vocabulary growth.
