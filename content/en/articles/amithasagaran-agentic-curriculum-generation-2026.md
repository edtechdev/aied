---
title: "Agentic Curriculum Generation for Personalized Learning Pathways in Computing and IT Education"
created: "2026-12-27T05:35:00-05:00"
updated: "2026-12-27T05:35:00-05:00"
published: "2026"
type: article
sources: ["raw/papers/amithasagaran-agentic-curriculum-generation-2026.md"]
authors: ["Akilan Amithasagaran", "Sagnik Dakshit"]
venue: "Proceedings of the 27th Annual ACM Conference on Cybersecurity and Information Technology Education (SIGCITE '26)"
doi: "10.1145/3857770.3858268"
source_url: "https://doi.org/10.1145/3857770.3858268"
evidence_context: educational
page_kind: [evaluation]
research_method: [user study, survey]
methods: [mixed-methods-research, qualitative-research, quantitative-research]
discipline: [cs education, information technology]
level: [higher ed]
audience: [instructors, instructional designers, educational technology developers, researchers]
foundations: [agentic-ai, curriculum-design]
pedagogy: [bloom-taxonomy, mastery-learning, prerequisite-skills]
technology: [personalized-learning, rag, llm, intelligent-tutoring]
assessment: [self-report-measures]
ethics: [trust, explainable-ai]
institutions: []
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-27"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Amithasagaran and Dakshit (2026) present ACTS, a two-agent [[agentic-ai|agentic]] system that turns an open-ended computing or IT goal into a [[bloom-taxonomy|Bloom's Taxonomy]]-ordered learning tree and then quizzes the learner on each topic. The planning agent builds the pathway with [[rag|retrieval-augmented generation]] over uploaded course materials; a second agent administers a six-question quiz and inserts remedial subtopics when a learner misses the [[mastery-learning|mastery]] threshold. In an exploratory [[mixed-methods-research|mixed-methods]] evaluation with 19 participants, ratings of plan helpfulness, navigability, and overall satisfaction all sat above the scale midpoint. The study measured perceptions, not learning, and participants named session persistence and instructor control as the main gaps.

## Key Findings

1. Participants rated the generated learning plans as helpful, navigable, and satisfying, with every ACTS-specific survey item above the scale midpoint.
2. The most valued feature was goal-based structure: a broad goal became an ordered pathway participants could follow.
3. Participants rated quiz usefulness and comfort with AI curriculum decisions lowest, though both remained above neutral.
4. Eighteen of nineteen said the plan matched their chosen goal, while fewer saw quiz difficulty clearly adapting to their pace.
5. Faculty and instructors asked to override AI decisions, edit generated pathways, and restrict retrieval to uploaded course materials.
6. Pathway progress did not persist between sessions, which participants tied to limited value for long-term goals.
7. Participants saw the strongest fit in STEM goals, with professional training and humanities chosen by about half.

## What ACTS builds

ACTS splits the work between a planning agent and a tutoring agent. The Curriculum Generation Agent clarifies an underspecified request, gathers material from instructor-uploaded documents and optional web searches, and organizes concepts into a two-level tree of topics and subtopics. It assigns each topic one level of the six-level revised Bloom's Taxonomy, placing recall-level topics early and design tasks later, and parent-child links encode [[prerequisite-skills|prerequisite skills]]. The Conversational Tutoring Agent then generates six questions matched to the topic's Bloom level, gives feedback after each response, and marks a topic complete at five correct answers out of six. Below that 80% threshold it inserts three to five remedial subtopics under the parent, with a narrower objective drawn from the missed responses. Both agents retrieve from a shared store built on LangChain and Gemini 2.5 Pro with 500-character chunks; the authors contrast the inspectable tree with [[intelligent-tutoring|intelligent tutoring]] systems built on pre-authored domain models and [[personalized-learning|personalized learning]] platforms that serve fixed sequences.

## What the evaluation measured

Nineteen participants completed the IRB-approved study: six graduate students, four undergraduates, four faculty or instructors, two researchers, and three in technical or curriculum roles. They gave a short interview about learning challenges, then used the system without a time limit, choosing a topic, generating a pathway, and taking quizzes. A post-study questionnaire combined Likert items, binary items, and open-ended prompts. One-sided Wilcoxon signed-rank tests compared each ACTS item with the neutral midpoint of 3, and one researcher coded the open responses inductively with a second reviewing the themes.

[[self-report-measures|Self-reported]] ratings put plan helpfulness at 4.42 and overall satisfaction at 4.47 on a five-point scale. Navigability and in-quiz explanations each scored 4.26; topic progression and likelihood of future use scored 4.11. Quiz usefulness in assessing understanding and comfort with AI curriculum decisions scored lowest at 3.84. On binary items, 18 of 19 said the plan aligned with their goal, while 12 said yes and 7 said maybe on quiz difficulty adapting to their pace. The analysis set the [[quantitative-research|quantitative]] ratings beside [[qualitative-research|qualitative]] themes, and the authors read the lower pair as a request for more transparency about how mastery and sequencing decisions were made.

## What participants valued and what they wanted

Open-ended responses named goal-based structure most often, followed by automatic plan generation, Bloom-based sequencing, and topic-level quizzes. Objections concerned depth: participants wanted more worked examples, hands-on activity, and applied context. Several raised session persistence, noting that progress was lost between visits, which limited the system's value for long goals. Instructor participants asked for controls the prototype lacked: overriding an AI decision, editing the generated pathway, and restricting retrieval to course materials. Those requests bear on [[trust|trust]] and [[explainable-ai|explainability]] as much as on feature coverage.

Pre-study interviews had already located the problem: finding where to start was the most common challenge, named by 12 participants. On domain fit, 17 of 19 chose STEM, with professional training and humanities at 9 each.

## What the results do and do not show

The authors frame the evaluation as an exploratory feedback study, not a test of learning gains, and the sample was technologically confident: all 19 participants had used large language models, 16 had used AI learning tools, and mean comfort with technology for learning was 4.53. The ratings therefore describe how receptive users respond to an agentic pathway planner, not how much learners gain. The work is [[curriculum-design|curriculum design]] rather than answer generation.

Two tensions follow. Adaptivity must be legible, since some participants could not tell whether quiz difficulty adjusted to them even though the system gated topics on mastery. Learner and instructor agency must also be preserved. The authors state that a direct comparison with a single-agent [[llm|large language model]] chatbot remains future work.

## What this means for practice

- **Instructors.** Treat a generated pathway as a draft to review: faculty in this study asked to override decisions, edit paths, and limit retrieval to their own materials.
- **Instructional designers.** Pair Bloom-level sequencing with an explicit mastery rule and written remediation steps, then show learners why a topic or remedial subtopic appeared.
- **Educational technology developers.** Save pathway state between sessions and expose why a quiz was selected. Participants wanted persistence and legible adaptation, not just adaptivity.
- **Researchers.** Treat helpfulness ratings as a precondition, not an outcome: measure mastery gains, completion, and trust against a usual-instruction or chatbot baseline.

## Limitations

- The evaluation measured perceptions on a five-point Likert scale, with no knowledge test, control condition, or comparison against a single-agent chatbot.
- The sample was 19 technologically confident participants who had all used large language models, and they chose their own topics, so difficulty and prior knowledge were uncontrolled.
- Pathways were not validated against instructor-authored curricula, and outputs depend on the quality of retrieved source documents.
- No session persistence meant long-term use went untested, and the study was short, single-site, and not deployed in a real course.
- The system was evaluated by the authors who built it, and the coding of open responses used one coder with a second reviewer rather than independent coding.

## Citation

Amithasagaran, A., & Dakshit, S. (2026). [*Agentic Curriculum Generation for Personalized Learning Pathways in Computing and IT Education*](https://doi.org/10.1145/3857770.3858268). In *Proceedings of the 27th Annual ACM Conference on Cybersecurity and Information Technology Education (SIGCITE '26)* (pp. 144–150). https://doi.org/10.1145/3857770.3858268
