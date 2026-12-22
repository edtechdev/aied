---
title: "DataSpark Assistant - An Agentic AI Powered Multimodal RAG Learning System"
created: "2026-12-22T06:03:28-05:00"
updated: "2026-12-22T06:03:28-05:00"
published: "2026-12-10"
type: article
authors: ["Supriya", "Likitha R", "Madhan N", "Raksha D O", "Shylashree E"]
venue: "International Journal of Research and Scientific Innovation, 13(11), 3722-3734"
doi: "10.51244/IJRSI.2026.1311000276"
source_url: "https://doi.org/10.51244/IJRSI.2026.1311000276"
evidence_context: educational
page_kind: [framework]
research_method: [system development]
level: [higher ed]
audience: [software developers, instructors]
foundations: [agentic-ai, misconceptions]
pedagogy: [self-regulated-learning]
technology: [rag, llm, multimodal, personalized-learning]
assessment: [automated-question-generation]
sources: ["raw/papers/supriya-dataspark-agentic-rag-learning-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-22"
    agent: hermes-agent
connected_concepts: [agentic-ai, automated-question-generation, formative-assessment, knowledge-graph, learning-analytics, llm, misconceptions, multimodal, personalized-learning, rag, self-regulated-learning, speech-and-voice-technologies, video-education]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Supriya et al. (2026) describe the DataSpark Assistant, an [[agentic-ai|agentic]] [[rag|retrieval-augmented generation]] platform that pairs an [[llm|LLM]] with [[multimodal|multimodal]] indexing of learner-supplied material so answers stay tied to the uploaded course content. The design runs five stages, from user profiling through [[automated-question-generation|AI-generated quizzes]], response analysis, [[personalized-learning|personalized]] content generation, and a feedback loop for [[self-regulated-learning|self-paced study]]. Its distinguishing piece is a [[misconceptions|misconception]] tracker: a wrong quiz answer is tied to a named confusion and followed by an explanation and practice questions, which the authors treat as the piece prior systems leave out. The paper reports no measured evaluation; its evidence is the implemented interface, a walkthrough of the pipeline, and a comparison with prior systems, so it establishes the design's scope rather than its effects. The authors add that performance is bounded by the quality of the learning materials and the accuracy of retrieval, and they list evaluation with students as future work.

*This page summarizes a conceptual paper. It reports no new data: it describes the architecture, interface and module set of the DataSpark Assistant, with no sample, instrument or measured learning outcome.*

## Key Findings
1. **A five-stage loop carries one learner from profile to remediation,** running profiling, quiz generation, response analysis, content generation and feedback in sequence.
2. **Misconception tracking separates this design from a quiz chatbot,** because a wrong answer resolves to a named confusion and then to an explanation, study material and practice questions.
3. **Retrieval runs over learner-supplied sources instead of a fixed corpus,** taking PDF, DOCX and TXT files, images, YouTube links and selected web pages.
4. **Retrieval is hybrid rather than vector-only,** combining a FAISS vector index with a knowledge graph so an answer can draw on relations between concepts, not only on similar passages.
5. **Generated answers are checked against the retrieved context,** with unsupported answers halted or ranked lower and supporting citations attached.
6. **Multimodal output layers sit beside the text answer,** adding visual architecture diagrams, text-to-speech narration, an index of YouTube transcripts and an index of selected web pages.
7. **Adaptive difficulty and sentiment analysis belong to the prior systems the paper compares against,** which the authors say show question-by-question scoring and misconception feedback, not dynamic difficulty adaptation or automated sentiment analysis.

## The five stages and the misconception tracker
Profiling begins from uploaded documents and learner interactions, capturing level, goal and learning profile. A quiz generator writes topic-related multiple-choice questions from the indexed material, with quiz sizes of five, ten or fifteen questions, and response analysis reports the percentage score and a question-by-question evaluation. The misconception tracker then organizes remediation into sections: What Went Wrong?, Correct Concept, Why This Matters, Study Material and Practice Questions. Its worked example is a learner who confuses Available Transfer Capability with fixed costs of power generation. The feedback loop reports performance, average, best, quizzes taken and questions answered, and the learner takes a remediation quiz and checks the misconception off, a chain the authors offer as the design's contribution to [[formative-assessment]].

## Retrieval over documents, graphs, video and web
Uploaded files are deduplicated, extracted, chunked and embedded into a FAISS index; a learner question retrieves the closest passages, which an OpenAI model acting as Answer Agent turns into a cited explanation. A GraphRAG module queries a [[knowledge-graph|knowledge graph]] built with Neo4j or NetworkX, and hybrid retrieval fuses vector and graph signals. The stack is React with a FastAPI backend. Video Learn indexes transcripts from educational YouTube videos, a route into [[video-education|video-based study]], and Web Learn crawls chosen pages into a separate index; text-to-speech narration through [[speech-and-voice-technologies]] and a visual architecture diagram restate the explanation in other modes. A [[learning-analytics|learning analytics]] view shows the same quiz measures for monitoring.

## What the comparison establishes and what it leaves open
The related-work section lines up prior systems: a personalized platform built on LangChain and Gemini, an institutional RAG chatbot, a locally hosted assistant on Ollama and LangChain, and a comparison of 4 different RAG chatbots answering 75 questions scored with BLEU, ROUGE and BERT, which concluded that no model is simply best because quality depends on the corpus and evaluation. The paper's contribution is the combination of grounded question answering, visual and spoken output, video and web retrieval, assessment and remediation in one application, not a measured gain. The authors also note that the demonstrated quiz module lacks the dynamic difficulty adaptation of the system they compare with.

## What this means for practice
- **Instructors.** Ask for the misconception behind a wrong answer, not only the score: the What Went Wrong?, Correct Concept and Practice Questions sequence is the part a course could copy on its own.
- **Instructional designers.** Tie generated quiz items to the uploaded material and make remediation follow the specific error, since a percentage score alone does not show what was misunderstood.
- **Educational technology developers.** Run the grounding check as a separate step that can halt or demote an unsupported answer, keep citations attached, and treat the graph index as an optional second retriever.
- **Researchers.** Treat the description as a design hypothesis: with no sample, instrument or outcome reported, a study with learners is still needed before any claim about learning.

## Limitations
- No sample, instrument, comparison or measured learning outcome: the conclusion places evaluation with a larger group of students in future work.
- The implementation does not demonstrate the adaptive difficulty or sentiment analysis of the systems it is compared with; the paper says so.
- Performance is bounded by learning-material quality and retrieval accuracy, and the paper offers no test of that sensitivity.
- The knowledge graph component is described with Neo4j or NetworkX as alternatives; the paper does not say which was deployed.
- The comparison is a narrative reading of a small set of prior systems with no systematic search protocol, and no cost, latency, reliability or data-handling evidence is reported.

## Citation

Supriya, Likitha R, Madhan N, Raksha D O, & Shylashree E (2026). [DataSpark Assistant - An Agentic AI Powered Multimodal RAG Learning System](https://doi.org/10.51244/IJRSI.2026.1311000276). International Journal of Research and Scientific Innovation, 13(11), 3722-3734.
