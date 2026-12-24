---
title: Transfer of Learning
created: "2026-05-07T18:02:28-04:00"
updated: "2026-12-24T09:19:38-05:00"
type: concept
foundations: [cognitive-offloading]
pedagogy: [desirable-difficulties, metacognition, scaffolding, transfer-of-learning]
technology: [intelligent-tutoring]
level: [k 12]
confidence: high
reviewed_by: [editor]
connected_concepts: [pedagogical-patterns, metacognition, desirable-difficulties, cognitive-offloading, scaffolding, sociocultural-learning, intelligent-tutoring, k-12, self-regulated-learning, learning-theories, productive-failure, feedback-uptake]
connected_articles: [ai-particle-physics-education-redesign-2026, ai-speaking-practice-communicative-readiness-2026, aifred-desk-robotic-ai-guidance-2026, awosiji-residual-competence-transfer-ai-mediated-learning-2026, chen-communicative-readiness-llm-language-teaching-2026, cognitive-offloading-speedup-illusion, cognitive-washout-ai-skill-decay-2026, educational-llm-alignment, error-based-instruction-challenge-ai-stem-2026, huang-structured-genai-l2-writing-transfer-2026, layer-sensitive-cognitive-offloading-writing-2026, learnity-graphs-lifelong-learning-framework-2026, lu-ai-mediated-feedback-feedbackwriter-rct-2026, puech-pedagogical-steering-llm-productive-failure-2025, rachatasumrit-example-problem-ratio-2026, sheeba-sisly-affective-preparation-l2-writing-2026, shi-genai-experiential-learning-management-education-2026, stanford-evidence-base-ai-k12-2026, vibe-compiler-metacognition-genai-agency-2026, wan-ai-radiology-education-meta-analysis-2026, yan-agentivism-learning-theory-ai-2026, young-people-learning-generative-ai-rapid-review-2026]
ai_assist:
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
    date: "2026-12-20"
    agent: hermes-agent
  - model: "openai/gpt-6"
    role: revision
    date: "2026-12-21"
    agent: "Codex"
  - model: "openai/gpt-6"
    role: revision
    date: "2026-12-22"
    agent: "Codex"
connected_faqs: [introduce-and-fade-ai-assistance, check-learning-after-ai-feedback]
assessment: [feedback-uptake]
---

> **Transfer of Learning** — the extent to which knowledge or skills acquired in one context (e.g., practice with an AI tool) persist and apply in a different context (e.g., independent performance without the tool). In [[ai-education|AI in education]], transfer is the central open question: whether performance gains students show *with* AI tools translate into durable learning they can demonstrate *without* them.

## Questions to Consider

- Here's a striking pattern: students often show immediate gains on AI-assisted tasks, yet those gains can vanish — or even reverse — when the AI is removed. Before reading the explanations, why do you think a tool that clearly helps in the moment could end up leaving students worse off without it?
- Recall something you learned to do with a tutor, calculator, or assistant and then had to do alone. Did the skill carry over, or did you feel dependent on the aid? What was different about the experiences that transferred well versus those that didn't?
- A common intuition is that 'practice is practice' — that doing a task with help builds the same skill as doing it alone. Where might that intuition mislead, especially when the help is an AI that completes the reasoning for you rather than guiding you through it?
- The distinction is between 'effects with' a technology and 'effects of' it: performing better while using the tool versus becoming more capable without it. If you're an instructor, designer, or student, which of these is your real goal, and how would you know you'd achieved it?
- The evidence suggests that how much cognitive work you delegate matters: offloading surface tasks like grammar hurt transfer less than offloading deep reasoning and structure. Think about the last time you used AI on an assignment. Which 'layer' did you delegate, and what does your choice predict about what you'd retain?
- Several conditions might support positive transfer: [[pedagogy|pedagogical]] [[guardrails|guardrails]], fading support, calibration to the learner's readiness. If you were designing (or were the user of) an AI learning tool, what would you insist on so that gains while using it become durable ability without it?

## Introduction

Transfer of learning is a foundational concern in education [[research-methods-aied|research]], and AI tools have made it urgent. The defining empirical pattern documented across AI in education studies is a **transfer paradox**: students using AI typically show immediate, measurable gains on tasks where AI is available, but those gains often fail to persist — or even reverse — when AI is removed and students must demonstrate understanding independently. This pattern implicates [[cognitive-offloading|Over-Reliance]], Cognitive Load Theory, and [[metacognition|metacognition]] as the mechanisms at work, and connects directly to debates about [[intelligent-tutoring|AI Tutoring]] design.

Readiness is not transfer: AI-assisted spoken practice was associated with lower speaking [[anxiety-and-stress|anxiety]] and higher willingness to communicate with humans, yet neither study observed human speaking, leaving the route from AI rehearsal to human communicative ability an untested pedagogical proposal ([[ai-speaking-practice-communicative-readiness-2026|Wang & Li (2026)]]).

### The transfer paradox

Students using AI typically show **immediate, measurable gains** on the tasks where AI is available. Yet when AI is removed:

- Effects become **mixed or negative**
- Gains often **fail to transfer** to unassessed settings
- Students may become **dependent on the tool** at the expense of independent reasoning

The evidence base, synthesized in the [[stanford-evidence-base-ai-k12-2026|Stanford Evidence Base on AI in K-12]] review, is consistent across domains:

| Study | Context | Immediate Effect | Transfer Effect | Mechanism |
|---|---|---|---|---|
| Bastani et al. (2025) | [[secondary-education|High school]] math | Higher practice grades | **~17% worse** on closed-book finals | General-purpose chatbot did the work |
| Chen et al. (2025) | [[cs-education|Programming]] homework | Higher homework scores | **No improvement** on unassisted exams | [[llm|LLM]]-Tutor solved problems for students |
| Lehmann et al. (2025) | Programming | More topics covered | **Harmed understanding**; widened gaps | General AI for low-prior learners |
| Stadler et al. (2024) | Academic research | Faster task completion | **Lower-quality reasoning** vs. search | Reduced cognitive [[student-engagement|engagement]] |
| Kosmyna et al. (2025) | Essay writing | Higher essay quality | **83% failed to recall** their own quotes | Outsourced authorship |

All five studies show a **negative or null transfer** pattern when general-purpose AI is the intervention.

### Mechanisms undermining transfer

**Metacognitive displacement.** AI completing reasoning reduces opportunities for students to monitor their own understanding and select strategies. Students who used AI were less able to explain their answers when queried. This connects to [[metacognition|metacognition]] research on self-monitoring and the [[vibe-compiler-metacognition-genai-agency-2026|evidence that structured courses increase metacognitive competence while raw LLM assistants do not]].

**Germane load suppression.** General-purpose AI reduces not just extraneous (distracting) cognitive load but also *germane* load — the productive mental effort that encodes durable knowledge. Easier practice feels better but stores weaker traces. See [[cognitive-load-theory|Cognitive Load Theory]] and the distinction between [[stanford-evidence-base-ai-k12-2026|tutoring-specific vs general AI]].

**Over-reliance / expertise reversal.** Novices given answers do not build schemas. General AI provides answers; effective tutoring provides structured guidance. When novices are given expert-level shortcuts, learning is disrupted — the [[desirable-difficulties|desirable difficulties]] principle in reverse.

**Tool-dependent performance.** Students may optimize for the specific affordances of the AI tool ([[prompt-engineering|prompt engineering]], reliance on generated code structure) rather than building domain generalization — a form of [[cognitive-offloading-speedup-illusion|cognitive offloading]] that feels productive but displaces durable learning.

**Social decoupling.** An LLM partner can sustain a topic, ask follow-ups and simulate a role without holding aims, relationships or accountability beyond the next turn, so [[chen-communicative-readiness-llm-language-teaching-2026|Chen and Faya-Ornia (2026)]] call AI conversation semi-authentic and treat social context as a transfer dimension separate from modality, setting and time. A task matched on content is therefore still a long transfer distance to a person.

A protected classroom can also teach the wrong habit: [[shi-genai-experiential-learning-management-education-2026|Shi, Dai & Zhang (2026)]] warn that [[simulation|simulations]] with rules fixed in advance filter out uncertainty and reinforce rule-following, so decision habits formed inside them can become a cognitive liability once students meet competing interests and incomplete information in real settings.
**Layer-sensitive offloading and transfer.** [[layer-sensitive-cognitive-offloading-writing-2026|Chen (2026)]] directly tests Salomon, Perkins & Globerson's "effects with vs. effects of technology" distinction in [[generative-ai|GenAI]]-assisted writing: an eight-week quasi-experiment found open AI collaboration maximized supported-writing performance but produced the *lowest* independent no-AI near-transfer outcomes, while bounded support with reflection preserved independent competence. Deeper offloading layers (reasoning, structure) predicted worse transfer than surface layers (grammar). This is direct classroom evidence that AI's *with*-support performance gains do not transfer to *of*-support independent performance — and that the depth of delegation, not just whether AI is used, shapes transfer.

**A second quasi-experiment replicates the pattern in second-language writing.** [[huang-structured-genai-l2-writing-transfer-2026|Huang (2026)]] found that 373 university students who followed a four-stage AI writing package outscored unstructured AI users on a delayed, AI-free argumentative essay, while unstructured access produced no delayed advantage.

A complementary, if confounded, instance comes from [[physics-education|physics]]: the Ruhr University Bochum redesign of an introductory nuclear and particle physics course ([[ai-particle-physics-education-redesign-2026|Mikhasenko et al., 2026]]) had students successfully complete collaborative, resource-rich research problems with AI assistance. Yet those same students averaged 20.6/80 on a conventional unaided written exam, with several serious attempts unable to complete standard calculations. The authors read this as evidence that assisted performance does not automatically transfer to unprompted performance, and their remedy is deliberate design: making the written exam the sole grade determinant, releasing tutorial problems in advance so class time becomes prepared discussion, and adding prerequisite preparation, [[worked-examples|worked examples]] and consolidation around the exploratory AI-permitted work.

Its mirror image is [[deskilling|deskilling]], where a capability never forms or fades for want of use.

## Conditions supporting positive transfer

The limited evidence suggests transfer is possible when:

- **Pedagogical guardrails are present** — step-by-step hints, [[misconceptions|misconception]] targeting, [[socratic-method|Socratic questioning]] (Bastani et al., 2025 tutoring variant)
- **Traditional strategies are preserved** — note-taking paired with AI use improved retention (Kreijkes et al., 2026)
- **AI is used for [[formative-assessment|formative]], not [[summative-assessment|summative]], practice** — scaffolding during learning, not during assessment
- **The practice format is matched to the knowledge being transferred.** [[rachatasumrit-example-problem-ratio-2026|Rachatasumrit, Koedinger & Carvalho (2025)]] find that retrieval-practice gains frequently fail to transfer to unfamiliar problems — they strengthen memory for a procedure without enabling its use in new contexts — and that durable generalization to novel applications requires pairing practice with worked examples that support skill induction. The optimal example–problem ratio therefore depends on whether the content is a verbatim fact or a generalizable skill.
- **Learner expertise is calibrated** — the tool adapts support to readiness rather than defaulting to full assistance

- **Transfer as the criterion that separates learning from assistance.** [[yan-agentivism-learning-theory-ai-2026|Yan and Gašević (2026)]] build their theory of human-AI learning around transfer under reduced support: assisted performance counts as learning only if the capability persists once the support is withdrawn, which makes transfer the test rather than one outcome among several. Their proposition is directional, that requiring source checking or justification during AI-supported work should improve delayed performance, while repeated low-friction delegation without reconstruction should weaken learners' calibration of their own competence.

- **Guidance is co-located with the work.** Against the negative-transfer pattern in the table above, a 36-participant comparison found [[learners|learners]] assisted by a [[educational-robotics|desk robot]] held their score at 7.0/10 once help was withdrawn while ChatGPT-assisted learners fell to 4.4/10, a 60% higher short-term transfer score ([[aifred-desk-robotic-ai-guidance-2026|Orlando et al. (2026)]]). The result is short-term transfer measured about 35 minutes after the task, with no delayed retention test, in 36 participants at one campus.

This aligns with [[intelligent-tutoring|AI Tutoring]] research showing that tutoring-specific tools with pedagogical guardrails outperform general-purpose [[conversational-ai|chatbots]], and with [[scaffolding|scaffolding]] principles about fading support as competence grows.

### Unanswered questions

1. **Time scale:** Does transfer improve over weeks/months of use, or does dependence deepen?
2. **Domain differences:** Is transfer better in well-structured domains (math) vs. ill-structured domains (writing)?
3. **Individual differences:** Do high-[[prior-knowledge|prior knowledge]] students suffer less transfer loss than novices?
4. **Skill remediation:** Can explicit "AI-off" practice sessions reverse tool dependence?

The time-scale question now has a formalization. [[cognitive-washout-ai-skill-decay-2026|Yajee (2026)]] names the post-withdrawal interval cognitive washout and gives it four candidate outcomes: elastic rebound, partial plateau, latent scaffold and over-recovery. Reversibility, the paper argues, is what determines severity, and it proposes a preregistrable three-arm, twenty-two-week protocol to measure it. The studies above tested transfer hours after assistance ended, so the weeks afterward are the part of the first open question that remains genuinely unmeasured.

Nor is the gap confined to the studies above. A review of 41 ESL/EFL studies of GenAI-assisted [[writing-education|academic writing]] found one, Tekir, that used delayed post-testing to check whether reflective gains persisted, and none that demonstrates gains surviving withdrawal of the tool. No other included study returns to the same writers once the model is gone, so in this domain the post-withdrawal interval is not thinly measured but unmeasured ([[indongo-ithindi-srl-genai-academic-writing-review-2026|Indongo and Ithindi, 2026]]).

A 60-student L2 writing quasi-experiment does return to the same writers after withdrawal: a class given two weeks of affective preparation before ChatGPT and Grammarly access retained about 94% of its post-test writing score four weeks after the tools were removed ([[sheeba-sisly-affective-preparation-l2-writing-2026|Sheeba Sisly et al., 2026]]). The design bundled affective preparation with tool access and assigned intact classes, so the retained level describes a package rather than the contribution of AI alone.

**Withdrawing the tool changes the conditions rather than the task, so a same-task retest measures independence and not transfer.** [[awosiji-residual-competence-transfer-ai-mediated-learning-2026|Awosiji (2026)]] proposes scoring AI-mediated learning by residual competence: independent performance after the AI is removed, referenced to a baseline and reported at one of four levels. Only the outer two, near and far transfer, are transfer in the strict sense, while the first two test withdrawal and delay. The same accounting turns dependence into something measurable, since two learners can show the same assisted-to-independent drop while one gained far more on the unassisted measure. It is a theoretical paper with no data, and its contribution is the bookkeeping rather than evidence that any program produces residual competence.

Transfer across languages is the thinnest form in the record. In a fifteen-week [[english-education|EAP]] study in Saudi Arabia, the claim that argument strategies carried into Arabic rested on 18 [[self-report-measures|self-reported]] segments out of 330 coded [[reflection|reflections]], and no argumentation task was run in the first language to check it; the same logs that supplied the evidence also supplied the instruction to reflect. Self-reported transfer is a statement about what learners believe they did, and it cannot separate generalization from a student learning what a reflection should contain ([[ahmed-ai-supported-argumentation-saudi-english-2026|Ahmed et al., 2026]]).

**Assistance that raises the score may not survive its own removal.** [[wan-ai-radiology-education-meta-analysis-2026|Wan et al. (2026)]] pooled 23 randomized trials of AI-supported radiology instruction and found a large gain on short-term test performance (g = 0.96, 95% CI 0.75–1.16), but only four trials with 252 learners assessed interpretation without the tool, and those were too heterogeneous to pool (I² = 89.5%; prediction interval −0.60 to 3.07). The authors name retention and unaided transfer as the outcome the field has not measured.

### Connections to related concepts

Transfer of learning connects to [[metacognition|metacognition]] (self-monitoring of understanding), Cognitive Load Theory (germane vs extraneous load), [[desirable-difficulties|desirable difficulties]] (productive struggle), [[scaffolding|scaffolding]] (fading support), [[cognitive-offloading|Over-Reliance]] (tool dependence), and [[sociocultural-learning|sociocultural learning]] (general-purpose AI operates outside the ZPD by completing work for students). It is the bridge between assisted performance and genuine learning — the distinction between [[stanford-evidence-base-ai-k12-2026|Walker et al. (2026)]] and the central question for [[intelligent-tutoring|AI Tutoring]] effectiveness.

**The second AI-free test comes from a classroom study, not a review.** [[error-based-instruction-challenge-ai-stem-2026|Agastine and Badhri Narayanaa (2026)]] measured delayed transfer with the AI removed across 12 preassigned physics classrooms: 459 of 480 students completed the AI-free test, and the error-critique condition retained a classroom-level advantage that held when any single classroom was excluded. The design is non-randomized, so the estimate leans on baseline adjustment and classroom-level modeling, but it is one of the few attempts to test whether error-critique work travels past the tool.

## Change the example and remove the hint separately

A strong revision shows [[feedback-uptake|how a learner used advice]] under the original conditions. In an economics trial, [[lu-ai-mediated-feedback-feedbackwriter-rct-2026|Lu and colleagues (2026)]] found an advantage for AI-assisted instructor comments on revisions that did not appear on the posttest.

If a student struggles on a [[check-learning-after-ai-feedback|fresh problem]], restore just the hint. Success may point to difficulty recognizing when the principle applies. If the hint does little, return to a familiar problem without help. A student who also struggles there may need more practice with the principle itself.

## Implications for Practice

Instructors can make an unaided task a graded component of the course rather than an afterthought. The physics course that made the written exam the sole grade determinant is the design move, because assisted work had not carried into unprompted calculation.

Assessment designers can keep a no-tool version of every key task and score it separately, since a retest after withdrawal measures independence rather than transfer. Near and far transfer, delay, and simple withdrawal are distinct claims about what a student retained.

Instructional designers can bound what the tool is allowed to do inside a practice sequence. Let learners ask for grammar checks and hints while the tool stays out of the reasoning and structure, since depth of delegation tracked worse independence in the writing study.

Teacher educators can make student self-monitoring an explicit object of instruction, since displaced metacognition is a named mechanism behind the fade. Prompting students to reconstruct an answer before consulting a tool exercises the monitoring that assisted work removes.

Researchers can design a delayed post-test and a withdrawal interval rather than stopping at a score taken while the tool is present. In the writing review, no included study returned to the same writers after the model was gone.

## Common Misconceptions

**"Gains on AI-assisted tasks demonstrate transferable learning."** The opposite pattern is what the evidence finds: **all five studies** in the synthesis reported here show **negative or null transfer** when general-purpose AI is the intervention — high school [[math-education|mathematics]] students with higher practice grades scoring **about 17% worse** on closed-book finals, and an essay-writing study in which **83% failed to recall their own quotes**. Immediate assisted performance is the least transferable measure available.

**"If a student can do it with the AI, they can do it."** That is the definition of the failure rather than its absence. Transfer requires that the capability survives removal of the support, and the studies that test removal find the capability was in the tool. A learner who can produce an artifact while the reasoning is performed elsewhere has been trained in a different skill: operating the tool.

**"Transfer comes from more capable models."** Transfer comes from conditions that produce it — the generality of the practice, the variability of the contexts, and the extent to which the learner generated the reasoning themselves. Model capability raises the ceiling on assisted performance and does nothing in particular for what remains when the model is gone.

**"Guidance always supports transfer, so more guidance is better."** Guidance that performs the reasoning substitutes for the process transfer depends on. The distinction is between help that keeps the learner generating the next step and help that generates it for them — and only the first is on the transfer side of that line.
