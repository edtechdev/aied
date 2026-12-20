---
title: "Artificial intelligence as the More Knowledgeable Other (MKO) 2.0: metadata-driven adaptive scaffolding for narrative comprehension"
created: "2026-12-20T10:47:06-05:00"
updated: "2026-12-20T12:25:00-05:00"
published: "2026"
type: article
authors: ["Patrick O. Akinwumi", "Meihua Qian", "Itunu Olaniran Akande", "Oyinkansola A. Babatope"]
venue: "Frontiers in Artificial Intelligence"
doi: "10.3389/frai.2026.1933178"
source_url: "https://doi.org/10.3389/frai.2026.1933178"
evidence_context: educational
page_kind: [evaluation]
research_method: [design and evaluation study]
methods: [quantitative-research]
discipline: [reading education]
level: [primary education]
audience: [instructors, researchers, instructional designers]
pedagogy: [scaffolding]
technology: [generative-ai]
sources: ["raw/papers/akinwumi-mko-2-adaptive-scaffolding-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [higher-ed, reading-education, scaffolding, sociocultural-learning]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Akinwumi et al. (2026) introduce a framework they call AI as the [[sociocultural-learning|More Knowledgeable Other]] (MKO) 2.0, which generates task-sensitive [[scaffolding|scaffolds]] from structured question metadata for narrative comprehension. Using the Quest Dataset of 6,989 questions, they operationalize three dimensions—comprehension attribute, explicit or implicit evidence status, and local or summary scope—into seven primary scaffold families and 28 surface realizations. A sample of 140 questions was then used to compare rule-based scaffolds with generic narrative-grounded and MKO-conditioned large-language-model scaffolds. The MKO-conditioned scaffolds were more elaborated, averaged more words, and contained more narrative-evidence and inference-oriented cues. The paper is a design and evaluation study of scaffolding prompts, not a test of student learning. The authors present the framework as a way to align AI scaffolds with established comprehension theory while acknowledging that the learning effect remains to be tested. The study's contribution is the metadata layer rather than a new model. It gives reading researchers a way to compare scaffold types systematically.

## Key Findings
1. The study turns question metadata into a rule-based system for generating task-sensitive narrative-comprehension scaffolds.
2. The framework covers seven primary scaffold families and 28 surface realizations.
3. MKO-conditioned LLM scaffolds were more elaborated than generic scaffolds and included more narrative-evidence cues.
4. Among implicit questions, inference-oriented cues appeared more often in MKO-conditioned than in generic scaffolds.
5. The metadata-driven approach gives the LLM a structured representation of the task rather than relying only on a generic prompt.
6. The paper evaluates the scaffold outputs, not whether students learn more from them.

## How the framework works
The study builds on Vygotsky's idea of the More Knowledgeable Other, but it does not treat the AI as a person. The "MKO 2.0" is a design metaphor for a system that is supposed to provide the kind of support a more knowledgeable peer or teacher would offer: a hint about where to look, a prompt to use evidence, or a question that pushes beyond literal recall. The contribution is the intermediate layer. Rather than asking an LLM to produce a scaffold from a bare question, the system first labels the question's comprehension demand, evidence status and scope, then uses that metadata to choose a scaffold family. The LLM is then conditioned on the structured representation.

That matter for [[reading-education]] and [[scaffolding]] because generic prompts tend to produce generic help. A generic model may say "look for clues" whether the question asks for an explicit fact or an inference, and it may not distinguish a local detail from a summary judgment. A metadata-driven scaffold can be more specific: it can point to the relevant part of the story, name the type of inference required, or ask the reader to connect two pieces of evidence. The study's output measures—elaboration, lexical variation and cue frequency—are proxies for that specificity. They show that the structured conditioning changes the text; they do not yet show that the text changes comprehension.

## What the approach can and cannot establish
For [[higher-ed]] or school educators, the framework suggests a design principle that applies beyond narrative comprehension: the quality of an LLM scaffold depends heavily on the task representation supplied to the model. A teacher who supplies a comprehension taxonomy, a rubric or an explicit evidence category may get a more useful hint than one who asks for "help." The paper's seven families and 28 realizations are a concrete starting point, but they were developed for one dataset and one genre. A different subject, age group or language would need a new validation of the metadata scheme.

The study also leaves the learning question open. It compares model-generated scaffold texts, not student outcomes. A more elaborated scaffold could help a reader, or it could provide too much information and reduce the need to think. The next step would be a classroom or experimental study that holds the task constant and compares MKO-conditioned scaffolds with generic scaffolds on comprehension, transfer and independent reading. Until then, the paper is best read as evidence that task metadata can make scaffolding prompts more specific, not as evidence that AI tutoring improves reading.

## What this means for practice
- **Reading instructors.** Pair an AI hint with a structured question type and the evidence needed; do not ask for a generic explanation of the whole text.
- **Instructional designers.** Build a task taxonomy before choosing an LLM prompt, then test whether the taxonomy produces useful support.
- **Researchers.** Measure student comprehension and independence, not only the elaboration or lexical diversity of the generated scaffold.
- **Curriculum leaders.** Treat the scaffold as a teaching resource that still needs a teacher's review for accuracy and appropriateness.

## Limitations
- The evaluation compares scaffold text characteristics rather than student learning outcomes.
- The dataset is limited to narrative-comprehension questions and may not generalize to other domains or question types.
- The metadata categories are researcher-designed and need validation across populations and instructional contexts.
- The study does not examine how students use the scaffolds or whether the additional elaboration creates cognitive overload.

## Citation

Akinwumi, P. O., Qian, M., Akande, I. O., & Babatope, O. A. (2026). [Artificial intelligence as the More Knowledgeable Other (MKO) 2.0: metadata-driven adaptive scaffolding for narrative comprehension](https://doi.org/10.3389/frai.2026.1933178). Frontiers in Artificial Intelligence, 9, 1933178.
