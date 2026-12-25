---
title: "Designing Interfaces for GenAI in Education: A Systematic Survey of Interactive Systems in HCI and AIED Research"
created: "2026-12-25T07:39:28-05:00"
updated: "2026-12-25T07:39:28-05:00"
published: "2026-12-24"
type: article
authors: ["Sizhe Cheng", "Black Sun", "Fengyan Lin", "Zhilan Zhou", "Yong Wang"]
venue: "arXiv"
doi: "10.48550/arXiv.2612.40831"
source_url: "https://arxiv.org/abs/2612.40831"
evidence_context: educational
page_kind: [synthesis]
research_method: [literature review]
methods: [meta-analysis-systematic-review]
level: [k 12, higher ed]
audience: [researchers, educational technology developers, instructional designers, instructors]
foundations: [learning-design, human-ai-collaboration]
pedagogy: [self-regulated-learning, student-ai-interaction, scaffolding, student-engagement]
technology: [generative-ai, llm, conversational-ai, rag, pedagogical-agent]
ethics: [privacy, trust]
sources: ["raw/papers/cheng-genai-interfaces-education-systematic-survey-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-24"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Cheng et al. (2026) synthesize 111 evaluated [[generative-ai|generative AI]] systems for learning, drawn from HCI and learning-technology venues, and organize them by what they do for users, not by model or subject. Each system is read for who uses it, how the interface works, and which need it answers: regulation, agency, emotion, or behavior. Those needs are mapped onto 21 observable interface mechanisms, from gating hints behind a plan to replacing open chat with structured controls. The lens comes from theories of learning and [[self-regulated-learning|self-regulated learning]]. The result is a [[learning-design|learning design]] vocabulary linking interaction patterns to learner and educator needs, plus a diagnosis of thin areas: long-term use, open models, advanced learners, and coordinated educator views.

## Key Findings
1. **Interface structure carries much of the pedagogical work, not model quality.** Systems that depart from plain chat control when output arrives, what stays inspectable, and who keeps the decision.
2. **Regulation needs dominate the field.** 94 papers address planning, monitoring, or cognitive load.
3. **Commercial closed models are near-universal.** 104 systems call proprietary APIs, most often the GPT family, and few describe data handling.
4. **Most evaluations end within a single session or a few days.** 82 papers report neither sustained use of at least a week nor a delayed retention test.
5. **Design attention concentrates on novices and easily checked tasks.** Only 9 papers target or evaluate advanced proficiency levels.
6. **Dual-role systems rarely close the loop.** Of the papers serving both learners and educators, only 5 report a live loop where learner activity signals educator action.
7. **Grounding is claimed more often than it is engineered.** Only a minority tie generation to an external reference corpus; the rest depend on direct model output.

## Coding the interaction layer
The authors followed PRISMA, searching ten HCI and learning-technology proceedings from 2022 to 2025 through DBLP with a Boolean query and manual checks. Of 588 retrieved records, 282 duplicates and irrelevant items were removed; two authors then screened the rest for generative AI, an explicit educational goal, a custom interface, and empirical evaluation with human users. The cut left 111 papers, weighted toward CHI and AIED and mostly published in 2025. Coding was hybrid: stakeholder, modality, and need were fixed categories, while mechanisms were open-coded on a 40-paper seed set into 21 tags, with pooled agreement of κ = 0.88.

Earlier reviews sort the field by task, model, or modality; only one prior survey codes interface patterns, without tying them to educational needs. Reading by need puts [[student-ai-interaction|student–AI interaction]] first, then asks which mechanism and which stakeholder go with it.

## Four needs, many mechanisms
Regulation needs were the most pervasive. Planning-first workflows hold help behind a planning step, as in AIMS, where students request planning hints before debugging support. Deliberate friction prints output on thermal paper so it cannot be pasted, and metacognitive self-reflection turns the AI into a mirror through open learner models and step checks. Visual decomposition turns long videos or chat logs into trees, as in DBox and StuGPTViz, while informational constraints bound generation to verified course material.

Emotional and behavioral mechanisms target [[student-engagement|student engagement]] more directly, and [[scaffolding|scaffolding]] runs through both. Recasting the [[llm|large language model]] as a tutee, as in HypoCompass and TeachYou, returns diagnosis and explanation to the learner. The non-judgmental buffer was the most common emotional mechanism, with voice practice such as KELLY lowering evaluation pressure, while behavioral designs move interaction off the screen through smart glasses, VR craft, and generative games. Most systems exist to fix the default [[conversational-ai|conversational AI]] pattern of immediate, polished answers, and treating the model as a [[pedagogical-agent|pedagogical agent]] rather than an oracle underlies [[human-ai-collaboration|human–AI collaboration]] here.

## Gaps the corpus has not closed
Long-term evidence is thin. In two semester-long studies, students skipped reflective prompts and drifted toward surface-level debugging as coursework intensified. The authors call the absence of reported decay elsewhere false prosperity, an artifact of measuring early enthusiasm as durable motivation. Most systems also depend on proprietary APIs, report little on [[privacy|privacy]], and rarely ground outputs in [[rag|retrieval]]; fluent text inflates judgments of correctness. Evaluations lean on satisfaction and perceived helpfulness, which conflate plausibility with [[trust|trustworthiness]].

Personalization is shallower than claimed. Most papers adapt a task's context rather than its instructional strategy, rarely carry a learner model across sessions, and route paths with fixed rules; only four let generative models reshape path structure. Advanced learners are largely absent, risking the expertise reversal effect when novice-style help reaches experts. Only a minority of systems serve learners and educators together, and fewer synchronize them. Text dominates primary input in every domain except language and practical skills; educator emotional needs are almost untouched.

## What this means for practice
- **Educational technology developers.** Start from the educational need, then pick the mechanism, and build planning gates or constrained controls into the interface rather than relying on prompt wording.
- **Assessment designers.** Treat fluency as a design risk: add objective checks on reasoning and retention instead of satisfaction ratings, and plan a delayed retest.
- **Institutional leaders.** Ask vendors what data protections are in place and whether the system can run on an open or local model.
- **Researchers.** Log voluntary use and help-seeking over weeks, include advanced learners, and report how educator and learner views connect in real time.

## Limitations
- The corpus covers premier HCI and learning-technology proceedings from 2022 to 2025 only, excluding education journals, so findings describe a design space, not learning effectiveness.
- Two searched venues yielded no eligible systems, only English-language work was included, and a broad "learning" token was dropped, so relevant systems may be missing.
- Category assignments rest on interpretive judgment; counts describe the reviewed papers, not prevalence across GenAI in education.
- Conclusions are tied to the 2022–2025 model generation.
- This is an arXiv preprint accepted at IUI '27; its counts and design space are the authors' synthesis, not independently replicated findings.

## Citation

Cheng, S., Sun, B., Lin, F., Zhou, Z., & Wang, Y. (2026). [*Designing Interfaces for GenAI in Education: A Systematic Survey of Interactive Systems in HCI and AIED Research*](https://arxiv.org/abs/2612.40831). arXiv:2612.40831. https://doi.org/10.48550/arXiv.2612.40831
