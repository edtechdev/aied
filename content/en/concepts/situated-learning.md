---
title: Situated Learning
created: "2026-08-16T09:22:41-04:00"
updated: "2026-12-15T07:57:47-05:00"
source_updated: "2026-12-09T12:30:00-05:00"
type: concept
foundations: [ai-education, learning-design]
pedagogy: [constructivist, experiential-learning, learning-theories, situated-learning, sociocultural-learning]
confidence: high
reviewed_by: [editor]
connected_concepts: [learner-identity, learning-theories, constructivist, experiential-learning, embodied-learning, distributed-cognition, collaborative-learning, adaptive-learning, personalized-learning, teacher-role, learning-design, ai-education, virtual-and-augmented-reality]
connected_articles: [ai-cosmos-agentic-infrastructure-situated-learning-2026, vargas-situated-learning-ai-review-2024, genai-educational-outcomes-meta-analysis, li-ai-science-situated-learning-teachers-2025, raffaghelli-situated-ai-ethics-2026, vargas-ai-catalyst-situated-learning-2026, panciroli-ai-literacy-episodes-situated-learning, yasar-llms-iterative-pedagogical-design-2026, yan-domain-grounded-heritage-chatbot-2026, sun-responsibility-orientations-professional-judgment-2026]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
---

> **Situated Learning** — the theory, rooted in the early-1990s work of Lave and Wenger (1991), that learning is not an isolated, decontextualized act but occurs through participation in authentic activities, contexts, and cultures. Knowledge is co-constructed by [[learners|learners]] and peers within [[collaborative-learning|communities of practice]], and novices learn through legitimate peripheral participation — absorbing the culture, language, and practices of expert members as they move from the periphery to the center of a community. Emphasis falls on learning by doing in real-world situations, where [[assessment|assessment]] emerges from the task itself rather than being separated from it.

## Questions to Consider

- Think of something you genuinely know how to do well — a skill, a trade, a craft. Did you learn it mostly from abstract instruction or from participating in a real community that did that thing? What does that suggest about where knowledge actually lives?
- Lave and Wenger describe novices learning through 'legitimate peripheral participation' — starting at the edge of a community of practice and moving inward. Where have you watched (or been) such a newcomer, and what let them move from the periphery to the center?
- If knowledge is 'situated' in authentic contexts, what does that imply for the traditional classroom, which deliberately separates learning from real-world situations — and for AI tools designed to deliver decontextualized content?
- How might an adaptive system or simulation ground learning in authentic practice rather than pulling it out of context?
- What obstacles does the [[research-methods-aied|research]] say stand in the way of situating AI-driven learning in real contexts, and which of those have you seen in your own institution?

## Introduction

Situated learning is one of the activity-and-context theories within [[learning-theories|learning theories]]. It takes up Vygotskian themes of social construction but adds a strong emphasis on the intimate integration of "doing" and "learning" and on the importance of communities of practice. As an educational stance it confronts traditional, standardized schooling by foregrounding the learner's [[sociocultural-learning|sociocultural]] context as a key element for acquiring skills and appropriating knowledge relevant to their reality.

In the [[ai-education|AI-in-education]] literature, situated learning matters because it provides a design lens for AI: [[adaptive-learning|adaptive systems]], [[intelligent-tutoring|intelligent tutoring]] in authentic scenarios, and [[virtual-and-augmented-reality|immersive]] [[simulation|simulations]] can ground AI-driven education in real-world contexts, while situated learning in turn offers AI a meaningful anchor in authentic practice and complexity. The two are widely treated as complementary, with human guidance remaining essential for [[ethics|ethical]] grounding.
- **Contextualizing the material itself is a situated-learning move.** DagFlow-AI generates a statistics dataset built around a student's own stated interest — one case study used a student's concern about climate change and health — while holding the learning objectives and skill level fixed ([[arthur-dagflow-agentic-synthetic-data-statistics-2026|Arthur et al., 2026]]). Matching the *data* to the learner, rather than matching the explanation, treats the context of practice as the thing that needs situating. The authors concede the limit: synthetic data cannot teach data collection, measurement or study design, so the context is real to the learner but not to the world.

## Situated learning as a design lens for AI

The research treats situated learning not merely as an abstract theory but as a concrete design and evaluation framework for AI in education:

- **Opportunities and obstacles.** A PRISMA [[meta-analysis-systematic-review|systematic review]] of 60 articles (three decades) finds that AI can augment situated learning — through adaptive systems tailored to students' evolving needs, intelligent tutoring situated in authentic scenarios, automation of administrative tasks, and data-driven teacher support. The main obstacles are the traditional school's one-way passive learning, an over-emphasis on predefined outcomes, and teachers' limited contextual knowledge. Human guidance remains essential for ethical grounding.([[vargas-situated-learning-ai-review-2024|Vargas et al., 2024]])
- **AI as a catalyst connecting education to reality.** AI can act as a *catalyst* for situated learning by connecting education with reality and authentic contexts, enabling learning grounded in real-world scenarios.([[vargas-ai-catalyst-situated-learning-2026|Vargas et al., 2026]])
- **Mediational artifacts in authentic inquiry.** In [[science-education|science learning]], AI tools ([[virtual-labs|virtual labs]], simulations, intelligent tutoring) function as "mediational artifacts" that extend situated learning by enabling digital communities of practice and boundary-crossing between school, real-world, and interdisciplinary contexts — transforming students from "knowledge learners" into "scientific practitioners."([[li-ai-science-situated-learning-teachers-2025|Li, 2025]])
- **Situated [[curriculum-design|curriculum]] devices.** [[ai-literacy|AI literacy]] can be developed through *Episodes of Situated Learning* — active [[teacher-role|teaching]] instruments (anticipate, produce, reflect) that build AI competencies through real-world [[problem-solving|problem-solving]] rather than abstract instruction.([[panciroli-ai-literacy-episodes-situated-learning|Panciroli et al., 2023]])
- **Situated evaluation in [[design-based-research|design-based]] learning.** [[yasar-llms-iterative-pedagogical-design-2026|Yaşar et al. (2026)]] grounded their study in situated-learning theory and iterative design [[pedagogy|pedagogy]], evaluating 80 student design posters across instructor, peer-reviewer, and grant-reviewer roles. Role-aware [[prompt-engineering|prompting]] produced qualitatively different evaluative [[feedback|feedback]] — instructors encouraging and process-oriented, peers supportive and conversational, grant reviewers formal and outcomes-oriented — differences that were epistemic, not merely stylistic, foregrounding different aspects of design practice. This shows how situated, role-specific evaluation can be emulated by an [[llm|LLM]] when scaffolded with a semantically precise [[rubrics|rubric]], and how assessment in design-based learning emerges from the authentic task and its roles rather than being separated from them.
- **Situated AI ethics.** Ethical reasoning about AI is itself best treated as *situated* — grounded in cultural-historical and ecological context rather than abstract principles.([[raffaghelli-situated-ai-ethics-2026|Raffaghelli et al., 2026]])
- **Professional judgment behaves as a situated act rather than a stable trait.** Sun (2026) had 487 K-12 teachers judge four GenAI teaching vignettes for professional appropriateness, then for intention to act, producing 1,948 paired observations. In that sample 453 teachers (93.0 percent) changed their judgment at least once, with variance of 0.693 between teachers and 0.628 within them ([[sun-responsibility-orientations-professional-judgment-2026|Sun, 2026]]). A general accountability orientation failed to predict case-level judgment (b = −0.033) while professional integrity predicted it (b = 0.289), which supports teaching judgment through cases rather than through dispositions.

Situated learning connects closely to [[embodied-learning|embodied learning]] (both stress the grounding of cognition in context and action), [[distributed-cognition|distributed cognition]] (learning distributed across people, tools, and contexts), [[experiential-learning|experiential learning]], and [[constructivist|constructivism]] theory. In AI education it grounds the critique of decontextualized, disembodied learning: AI design that keeps learners anchored in authentic practice preserves the situatedness that durable learning requires.

- **Scenarios and reusable assets as infrastructure.** [[ai-cosmos-agentic-infrastructure-situated-learning-2026|AI Cosmos (2026)]] operationalizes situated learning as a scenario — objective, role-specialized agents, queryable knowledge and a stateful workbench — plus an asset memory that preserves process records and experience traces with their provenance so later scenarios can retrieve prior practice. Two preregistered three-arm randomized trials found a 7.0-point learning-gain advantage over a vanilla assistant in legal reasoning (d = 0.56) and a larger share reaching criterion mastery in competitive programming (68% against 45%), while prompting the same model to act as a teacher produced no detectable benefit. It is a rare test of the claim that situation and workspace carry more of the learning than conversational explanation does.

- **Place knowledge as the situated layer of a conversational guide.** A GPT-4o [[conversational-ai|chatbot]] grounded in a curated database of Huwei Sugar Town's industrial heritage — landmark features, historical summaries and interview material — was rated above the ChatGPT mobile app by 186 [[higher-ed|university]] students. It beat the general-purpose system on cultural grounding and credibility (ΔM = 0.65, dz = 0.78), local interpretation (ΔM = 0.56, dz = 0.77) and perceived heritage learning (ΔM = 0.51, dz = 0.66), with no significant [[usability-research|usability]] difference ([[yan-domain-grounded-heritage-chatbot-2026|Yan, 2026]]). What the situated layer bought was interpretive connectedness in a place whose meaning lives in relations between a factory, its narrow-gauge railway and the town's residential quarters. The study measured perception rather than learning, though, and compared two deployed applications rather than isolating the grounding itself.

## Implications for Practice

- Instructors can test a task's authenticity by asking whether the people who do the work would accept the result, not by how elaborate the scenario or its framing looks.
- Assessment designers can write the success criterion around what practitioners in that community would accept, which differs from a classroom rubric.
- Curriculum designers can sequence classroom tasks so a learner's contribution is actually used by someone beyond the grade, which is what separates participation from a simulated periphery.
- Faculty developers can build case-based sessions where teachers judge concrete dilemmas and see how their judgments shift, rather than screening for a general accountability orientation.
- Instructional designers can build activities that require learners to move around the full cycle of choosing, building, and testing a model, rather than stopping at one stage.
- Researchers can treat the scenario and its workspace as the intervention, because a controlled trial found the situated environment carried more learning than prompting the same model to act as a teacher.

## Common Misconceptions

- **"Situated learning means adding a realistic scenario to an abstract lesson."** The theory's claim is stronger than context-dressing: learning is constituted by participation in a community of practice, and what is learned is what that participation affords. A worked example with a workplace framing attached still teaches the example, not the practice.
- **"Authenticity is a property of the task."** Authenticity is a relation between the activity and a real community's legitimate work. A task can be elaborate and still be school-shaped — assessed by a teacher, for a grade, with no consequence in the world it claims to represent.
- **"Assessment emerging from the task means no assessment."** It means the criterion is the community's, not the classroom's: whether the work is acceptable to people who do the work. That is a different and usually stricter standard than a rubric.
- **"Apprenticeship requires a physical setting."** The mechanism is legitimate peripheral participation — moving from the edge of a practice toward its center with real responsibility. Online and simulated settings can support it or can simulate the periphery without ever granting participation, and the difference is whether the learner's contribution is actually used.
