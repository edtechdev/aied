---
title: "Redistributing Epistemic Labor: Prior Knowledge Shapes How Effectively Students Use Large Language Models"
created: "2026-12-24T13:30:04-05:00"
updated: "2026-12-24T13:30:04-05:00"
published: "2027-02-15"
type: article
authors: ["Matthias Stadler", "Raisa Kiriakidou", "Michael Sailer", "Maria Bannert", "Constanze Richters"]
venue: "The European Educational Researcher"
doi: "10.31757/euer.1011"
source_url: "https://eu-er.com/article/chatgpt-vs-google-in-medical-student-scientific-inquiry-cognitive-load-justification-quality-and-20147"
evidence_context: educational
page_kind: [evaluation]
research_method: [experiment]
methods: [quantitative-research]
discipline: [medical education, social sciences education]
level: [higher ed]
audience: [medical educators, assessment designers, curriculum designers, instructors, researchers]
foundations: [ai-literacy, reducing-ai-misuse, theories-and-frameworks]
pedagogy: [prior-knowledge, cognitive-load-theory]
technology: [generative-ai, llm, conversational-ai]
assessment: [assessment]
ethics: [trust-calibration]
sources: ["raw/papers/stadler-prior-knowledge-llm-medical-scientific-inquiry-2027.md"]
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
> **Synthesis:** Stadler et al. (2027) tested whether [[prior-knowledge|prior knowledge]] shapes how effectively students use [[llm|large language models]] when researching an unsettled medical question. In an experiment with 30 medical and 91 social science students, participants researched the safety of nanoparticle sunscreen using either ChatGPT or Google, then wrote a justified recommendation from memory. Both groups reported lower [[cognitive-load-theory|cognitive load]] with the [[conversational-ai|chatbot]] on every subscale. Justification quality, however, showed an interaction: medical students wrote stronger arguments with the chatbot, while social science students wrote stronger arguments with the search engine. The authors read this as preliminary evidence that AI's cognitive ease costs less for learners with domain knowledge to check its output against. They argue that AI use redistributes epistemic labor, and that students need deliberate preparation to evaluate, challenge and take ownership of [[generative-ai|machine-generated]] claims rather than deferring to them.

## Key Findings
1. **Chatbot use lowered reported cognitive load in both groups.** Students rated all three load types lower after ChatGPT than after Google.
2. **Justification quality showed a significant group-by-tool interaction.** The groups moved in opposite directions, with no overall effect of group or tool alone.
3. **Social science students wrote stronger justifications with the search engine.** They drew on more relevant arguments after Google than after ChatGPT.
4. **Medical students reversed that pattern.** They drew on more relevant arguments after ChatGPT than after Google.
5. **Final recommendations did not differ by tool or group.** The chatbot did not push students toward one conclusion.
6. **Medical students held more nanotechnology knowledge than the comparison group.** The authors treat that knowledge and verification norms as the plausible moderator.
7. **The authors call the interaction exploratory.** They ask for replication with adequate power and process measures of verification.

## Why prior knowledge might change what a chatbot costs
An earlier experiment found that social science students using a chatbot reported less effort but wrote thinner justifications than students using a search engine; this study asks whether that trade-off holds for learners with more domain knowledge. [[cognitive-load-theory|Cognitive load theory]] separates intrinsic, extraneous and germane load and assumes that effort spent building schemas drives learning. Epistemic cognition adds that a chatbot hides the provenance and errors a ranked search list exposes, so students must [[trust-calibration|calibrate trust]] without cues of source identity and venue.

The authors call this disposition epistemic responsibility: treating a fluent answer as a claim to evaluate rather than a product to adopt. Such judgment depends on knowledge: implausibility shows only against an existing base. Clinical reasoning research agrees: medical students hold partial illness scripts and norms requiring verification, giving them leverage against a confident synthesis. Unlike expertise reversal, where supports that help novices become redundant for experts, a synthesized answer may serve the knowledgeable learner as a checkable claim.

## What the experiment measured
Medical students in their third year or later were recruited at LMU Munich and randomly assigned to research with ChatGPT or Google. Their data were combined with an existing social science sample, screened to exclude medicine, that completed the same task. Students had limited time to search, then wrote a recommendation and justification without notes. Cognitive load was measured immediately after research with a seven-item self-report scale. Two coders rated each justification for the number of relevant arguments, using categories agreed with nanotechnology specialists.

## A disordinal interaction, read cautiously
ChatGPT reduced reported effort across all three load subscales, with no group-by-tool interaction, replicating the ease effect. Medical students using the chatbot produced more arguments than those using Google, while social science students showed the reverse. Because no simple-effects tests were run, the authors call these within-group differences descriptive. The interaction held under heteroscedasticity-consistent standard errors, a Poisson model and a permutation test, yet rests on a small medical sample.

The mechanism was not observed. The design included no measure of verification, and the knowledge test came after the task, so scores may partly reflect learning during research. Student group was also confounded with chatbot version, data collection period and disciplinary background. The authors treat these as theoretical interpretations, including the suggestion that medical students treated the chatbot as a colleague worth consulting. Their practical claim is narrower: if AI's value depends on a learner's capacity to verify it, generic [[ai-literacy|AI literacy]] taught apart from content is insufficient.

## Designing inquiry that keeps the epistemic work visible
The authors propose verification exercises in which students check a factual claim from a chatbot response against a primary source. Prompting curricula could teach students to request sources, flag uncertainty, or generate counterarguments to offset missing domain knowledge. [[assessment|Assessment]] rubrics could reward evidence of critical engagement, such as spotting an error or omission in a generated response, rather than only the correctness of the final answer. They suggest introducing unrestricted chatbot use progressively, alongside the knowledge students need to interrogate it. This reframes tools as epistemic interfaces, echoing work on [[reducing-ai-misuse|reducing AI misuse]] and [[theories-and-frameworks|AI theories]].

## What this means for practice
- **Medical educators.** Sequence AI use with the biomedical knowledge students need to check it, and require verified claims, not polished answers.
- **Assessment designers.** Reward documented verification, such as annotated claims checked against primary sources, instead of grading only the final product.
- **Curriculum designers.** Embed AI literacy in clinical reasoning courses and teach prompting for sources, uncertainty and counterarguments.

## Limitations
- The medical sample was small (13 chatbot, 17 search students), so only large within-group effects could be detected.
- The interaction was exploratory: no simple-effects tests were run, no correction was applied across four outcomes, and replication is needed.
- Student group was confounded with chatbot version, data collection period and disciplinary background, so prior knowledge is not isolated.
- Justification quality counted relevant arguments rather than depth of reasoning, no process data captured verification, and the knowledge test came after the task from a public-understanding instrument not validated for clinical use.
- The single topic and no-notes writing condition limit transfer to clinical decisions.

## Citation

Stadler, M., Kiriakidou, R., Sailer, M., Bannert, M., & Richters, C. (2027). [*Redistributing Epistemic Labor: Prior Knowledge Shapes How Effectively Students Use Large Language Models*](https://eu-er.com/article/chatgpt-vs-google-in-medical-student-scientific-inquiry-cognitive-load-justification-quality-and-20147). *The European Educational Researcher, 1*(1), 1–20. https://doi.org/10.31757/euer.1011
