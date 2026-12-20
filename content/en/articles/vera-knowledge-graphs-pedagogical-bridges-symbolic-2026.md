---
title: "Knowledge graphs as pedagogical bridges for symbolic reasoning in hybrid AI systems: a perspective"
created: "2026-12-20T18:40:57-05:00"
updated: "2026-12-20T18:40:57-05:00"
published: "2026-06-12"
type: article
authors: ["Carlota Delgado Vera", "Andrea Sinche-Guzmán"]
venue: "Frontiers in Artificial Intelligence"
doi: "10.3389/frai.2026.1739692"
source_url: "https://doi.org/10.3389/frai.2026.1739692"
evidence_context: educational
page_kind: [framework]
research_method: [theoretical analysis]
discipline: [cs education, learning sciences]
level: [higher ed, undergraduate, graduate]
audience: [administrators, curriculum designers, faculty developers, instructors, researchers]
foundations: [curriculum-design, philosophy-of-ai-in-education]
pedagogy: [scaffolding, reflection, metacognition]
technology: [knowledge-graph, machine-learning, llm]
ethics: [explainable-ai, trust]
institutions: [educational-policy-ai]
sources: ["raw/papers/vera-knowledge-graphs-pedagogical-bridges-symbolic-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [assessment, curriculum-design, educational-policy-ai, explainable-ai, higher-ed, intelligent-tutoring, knowledge-graph, llm, machine-learning, metacognition, philosophy-of-ai-in-education, reflection, scaffolding, transfer-of-learning, trust, visualization]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Vera and Sinche-Guzmán (2026) argue that [[knowledge-graph|knowledge graphs]] can bridge symbolic and neural traditions in artificial intelligence, and that [[higher-ed|university]] [[curriculum-design|curriculum design]] should restore symbolic reasoning to advanced AI programs for future developers and auditors. The article is a perspective, not an empirical study: it combines historical and theoretical analysis with teaching experience to propose a three-layer framework of representation, reasoning, and explanation. In that framework, graphs act as [[scaffolding|cognitive scaffolds]]: students map concepts and relations, trace inferential pathways through [[machine-learning|machine learning]] topics, and justify conclusions with logic-based or query languages. The authors connect this pedagogy to [[explainable-ai|explainable AI]], treating opacity as a failure of [[philosophy-of-ai-in-education|epistemic formation]], and to [[reflection|reflective]] [[metacognition|metacognitive]] habits that make explanation an intellectual virtue rather than a compliance task. They also argue that [[llm|large language models]] and hybrid systems need explicit symbolic structures to make outputs auditable, that [[trust]] in such systems depends on reasoning students can inspect, and that [[educational-policy-ai|policy]] frameworks cannot substitute for pedagogical reform. The proposal rests on conceptual argument and classroom observation, not evaluated intervention.

*This page summarizes a conceptual paper. It reports no new data: it proposes a three-layer pedagogical framework for using knowledge graphs to teach symbolic reasoning and a curricular reform agenda for advanced university AI programs.*

## Key Findings

1. Knowledge graphs encode facts as subject-predicate-object triplets and make relationships explicit for machines and people alike.
2. Symbolic AI once made reasoning auditable through rule-based systems, while neural networks predict fluently but hide their inferential paths.
3. University AI programs have marginalized symbolic reasoning, leaving students able to train models they cannot explain.
4. Knowledge graphs can serve as cognitive scaffolds through a three-layer pedagogy of representation, reasoning, and explanation.
5. Representation turns course concepts into visible maps, reasoning asks students to trace pathways, and explanation requires them to justify conclusions.
6. Relational structures in medicine, cybersecurity, and educational recommendation support accuracy and accountability.
7. Curricular reform requires logic and graph-based courses, assessment that rewards explanation, and institutional investment.

## From symbolic certainty to neural opacity

The authors describe AI as a pendulum between precision and adaptability. Early systems such as MYCIN for infectious-disease diagnosis and DENDRAL for molecular structure exposed the rules behind a recommendation, making their reasoning auditable. Rule-based systems, however, struggled with ambiguity, uncertainty, and the combinatorial explosion of large rule bases. The connectionist turn brought deep learning and models such as GPT and BERT, which achieve striking [[transfer-of-learning|generalization across domains]] but represent knowledge opaquely. Because such models predict confidently without exposing their reasoning path, the shift from logic to learning has changed how intelligence is taught. University programs reward accuracy while offering few opportunities to examine representation, justification, and inference, so interpretability looks like an external constraint rather than part of responsible design.

## A three-layer framework for teaching with knowledge graphs

The proposed framework builds on Yang and colleagues and organizes instruction into representation, reasoning, and explanation. In the representation layer, a knowledge graph works as a cognitive map: nodes stand for concepts and edges for relations, and students see how calculus connects to differential equations and onward to machine learning. [[visualization|Visualizing]] that topology invites questions about why concepts connect. In the reasoning layer, students traverse the graph as an inference engine would, practicing guided discovery and relational thinking. In the explanation layer, they reconstruct and justify inferences through SPARQL queries or logic-based representations, which the authors say cultivates accountability and epistemic awareness. The progression aligns with assessment that separates recall from strategic reasoning, as in Webb's depth-of-knowledge framework, and with earlier hybrid systems such as AutoTutor, which paired explicit dialogue control with statistical language processing. [[intelligent-tutoring|Intelligent tutoring]] thus offers a precedent for interpretable evaluation alongside neural components.

## The invisibility of symbolic knowledge and the reform agenda

Symbolic methods remain structurally invisible in many curricula because it is easier to teach libraries than logics and to train models than to interpret them. High-level APIs and automated pipelines can reduce a course to workflow execution, and some educators dismiss RDF or OWL as too abstract though these frameworks carry the lineage that makes AI interpretable. The authors describe classrooms where students can fine-tune GPT-based systems but cannot explain what an ontology is. They attribute this gap to institutional costs, teacher retraining, and industry incentives favoring speed over understanding, and call on educators to act as stewards of epistemic integrity. Their reform agenda places logic, ontological modeling, and graph-based reasoning alongside machine learning, uses open knowledge graphs such as ConceptNet and Wikidata in assignments, and asks [[assessment]] to reward explanation and critique of model decisions. Policy instruments such as the EU AI Act and UNESCO's AI ethics principles recognize the stakes, but pedagogy, not policy alone, builds trustworthy AI.

## What this means for practice

- **Curriculum designers.** Add required modules in logic, ontological modeling, and graph-based reasoning to advanced AI programs, sequenced from concept maps to inference tracing to justification.
- **Instructors.** Use knowledge graphs as classroom scaffolds for relational thinking, then have students explain an inference path in a query or logic-based language.
- **Faculty developers.** Train instructors to teach representation and inference, not only libraries and workflows, and treat explainability as its own pedagogy.
- **Administrators.** Fund retraining and curriculum redesign, and recognize the teaching investment a reasoning-centered program requires.
- **Researchers.** Test whether graph-based instruction improves students' ability to explain and critique model decisions, since the proposal rests on conceptual argument.

## Limitations

- The article is a perspective with no empirical data, sample, or outcome evaluation; its claims rest on historical synthesis and classroom experience.
- The three-layer framework is illustrated through teaching examples but not tested against student learning outcomes or comparison conditions.
- The authors write from teaching experience in Ecuador and report no systematic evidence about implementation across programs or institutions.
- Several examples, such as medical ontology reasoning and conversational assessment, come from other contexts and serve as analogies rather than direct evidence.

## Citation

Vera, C. D., & Sinche-Guzmán, A. (2026). [Knowledge graphs as pedagogical bridges for symbolic reasoning in hybrid AI systems: a perspective](https://doi.org/10.3389/frai.2026.1739692). Frontiers in Artificial Intelligence, 9, 1739692.
