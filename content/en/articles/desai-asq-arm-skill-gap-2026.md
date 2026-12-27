---
title: "ASQ-ARM: An Agentic RAG Framework for Semantic Skill Gap Analysis and Personalized Career Roadmap Generation"
created: "2026-12-27T05:35:00-05:00"
updated: "2026-12-27T05:58:00-05:00"
published: "2027"
type: article
sources: ["raw/papers/desai-asq-arm-skill-gap-2026.md"]
authors: ["Arun Desai", "Anagha Kulkarni"]
venue: "Computer and Decision Making: An International Journal"
source_url: "https://www.comdem.org/index.php/comdem/article/download/19648/13048"
evidence_context: educational
page_kind: [framework]
research_method: [system development]
methods: []
discipline: [vocational education]
level: [adult learning]
audience: [researchers, educational technology developers, administrators]
foundations: [agentic-ai]
pedagogy: [career-development-and-readiness]
technology: [rag, llm, personalized-learning, recommender-systems-and-learning-paths]
assessment: []
ethics: [hallucination-risk]
institutions: []
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-27"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-27"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Desai and Kulkarni (2027) present ASQ-ARM, an [[agentic-ai|agentic AI]] framework that combines [[rag|retrieval-augmented generation]], [[llm|large language model]] extraction, and vector search to link live job postings to individual [[career-development-and-readiness|career development]]. Postings scraped from the Indian job portals Naukri and Foundit are embedded and queried by a corrective chatbot, an eight-node resume skill-gap pipeline, and a company-specific roadmap generator that assembles [[personalized-learning|personalized learning]] plans. A RAGAS evaluation of seven queries reports mean faithfulness of 0.8414 and context recall of 0.9957, and the query loop grades documents and checks answers for [[hallucination-risk|hallucination risk]]. No learners were studied and no learning outcome was measured.

## Key Findings

1. ASQ-ARM joins job scraping, semantic retrieval, a corrective RAG chatbot, resume-based skill-gap analysis, and company-specific roadmap generation in one LangGraph-orchestrated pipeline.
2. The chatbot routes each query to the job vector store or to external web search, grades retrieved documents for relevance, and rewrites weak queries before answering.
3. An eight-node pipeline parses a resume, infers implied skills, matches live postings, ranks gaps by frequency, validates each gap, and fetches learning resources.
4. A separate roadmap workflow ranks up to 15 postings for a chosen company and returns weekly learning steps, exercises, and a capstone tied to the applicant's own projects.
5. RAGAS scores on seven queries show near-ceiling context recall and precision but lower, uneven faithfulness, which the authors treat as room for improvement in grounding.
6. The paper reports retrieval and response-quality metrics only, with no human rating of gap reports or roadmaps and no measured learning outcome.

## How the pipeline is organized

The system separates periodic job-market collection from on-demand [[career-development-and-readiness|career assistance]]. A scraping agent drives Selenium through Naukri and Foundit, stores titles, companies, locations, and descriptions, and passes each description to Llama 3.3 70B for skill extraction and a short summary. Qwen3-Embedding:0.6b, run through Ollama, turns the records into vectors stored in MongoDB Atlas Vector Search. In the paper's own comparison, embeddings are preferred for semantic retrieval and contextual similarity, while ontology-style structure is reserved for explicit skill hierarchies.

The corrective chatbot is a LangGraph state graph. A routing agent classifies the query as a job-repository lookup or an external web search, and the vector branch embeds the query and pulls the five most similar job records. An LLM grader rejects weak passages, a transformation node rewrites the query and retries, and the retry count is capped at two attempts. Answers from Llama 3.3 70B are then checked for grounding and relevance, and a failure returns to the rewrite node. Off-domain questions fall back to Tavily, with DuckDuckGo as backup. The authors present this bounded loop as the safeguard against uncontrolled retrieval cycles.

## What the evaluation measured

Evaluation uses the RAGAS framework with four metrics: faithfulness, answer relevancy, context precision, and context recall for the [[rag|retrieval-augmented]] pipeline. Each case supplies a user query, the system's answer, an independently prepared expected answer, and the retrieved documents. Across seven queries the means are 0.8414 for faithfulness, 0.8443 for answer relevancy, 0.9471 for context precision, and 0.9957 for context recall. The authors read this as strong contextual retrieval with promising response relevance and room to improve grounding.

The per-query table is less uniform. The Python Backend Engineer query scored 0.42 on faithfulness and 0.63 on context precision, and the React query scored 0.53 on faithfulness and 0.7 on answer relevancy. Elsewhere the same metrics reach 1. These cases show the retriever can miss the evidence an answer needs while the recall average stays near ceiling, so the mean hides the failure. The paper describes no baseline, no ablation of the corrective loop, no human judge, and no procedure for preparing or checking reference answers. What the evaluation supports is narrow: for the tested queries, retrieved postings matched the reference answers and the generator usually stayed inside its context.

## Skill-gap analysis and company roadmaps

Resume analysis runs eight LangGraph nodes: a PDF loader, an analyzer that returns a structured profile with skills and evidence, a skill expander, a matcher, a gap analyzer, a gap validator, a resource fetcher, and a roadmap generator. The expander infers implied skills from a technology taxonomy, with GitHub to Git and Spring Boot to Java as the paper's examples, and keeps an audit trail. The matcher embeds the resume summary and retrieves the five nearest live postings. The gap analyzer compares the expanded skill set against every required skill and labels each miss as a critical gap or a nice-to-have by how often it recurs. A second LLM pass then removes false positives, such as flagging Java when Spring Boot already appears. Tavily supplies live courses, documentation, and videos for each validated gap, and the roadmap returns a weekly breakdown, a capstone linked to existing resume work, and a resume bullet.

The company workflow starts from an organization instead of a resume. A company name and role are embedded, matched case-insensitively against stored postings, ranked by cosine similarity, and the top 15 records are prompted into a structured plan. The paper calls the output interest-based, but the specified inputs are the resume, the chosen company, and the target role; no separate interest elicitation is described. This is where the system most resembles [[recommender-systems-and-learning-paths|recommender systems and learning paths]], and where its claims remain untested.

## What the system assumes about learners and work

ASQ-ARM addresses job seekers, students, and early-career professionals navigating IT roles in the Indian market, which is the only market its two portals cover. The introduction cites the World Economic Forum's Future of Jobs Report 2023 for the claim that 44% of workers' skills would be disrupted within five years and that six in ten workers would need training by 2027. Those are labor-market projections, not findings of this study. The design responds to real limits of keyword-based job sites: they miss semantic overlap between a resume and a posting, and career services rarely combine gap diagnosis with a learning plan tied to an employer.

The authors chose a zero-shot Llama 3.3 70B over fine-tuned BERT-style models because labeled job data is scarce and they wanted explanations for extraction and gap decisions. That choice puts the weight on prompt design and on corrective checks, neither of which is ablated. The outputs are planning artifacts: a prioritized gap list, a weekly schedule, a capstone, and a resume line. The paper never tests whether anyone completes them or learns from them. For education, the contribution is an architecture and a demonstration that retrieval can be tied to named skill gaps; evidence about guidance quality, student trust, or outcomes would need studies the paper does not run.

## What this means for practice

- **Educational technology developers.** Keep acquisition and use separate: scheduled scraping into a shared vector store, then on-demand retrieval. The paper's design also caps query rewrites at two and grades documents before generation, which are cheap guards worth copying.
- **Researchers.** Treat RAGAS means on seven queries as a retrieval check, not an evaluation of guidance. A useful next study would add expert ratings of gap reports and compare roadmap quality against a non-corrective baseline.
- **Administrators.** Weigh the corpus before the chatbot: two job portals, an unreported collection window, and a roadmap whose resources come from live web search. Career services should check coverage of local employers and verify suggested courses.
- **Instructors.** Use a gap report as a conversation starter about target roles and evidence, not as an assessment of a person, since the pipeline infers skills from a resume and never confirms them with the candidate.

## Limitations

- No learners or learning outcomes; the only evaluation is seven chatbot queries scored with RAGAS.
- Reference answers are called independently prepared, but no preparation procedure, rater, or agreement check is reported, and no baseline or ablation isolates the corrective loop.
- The corpus covers two Indian job portals over an unstated period, so coverage, recency, and transfer to other labor markets are unknown.
- Accuracy of skill expansion and gap classification is not tested against expert judgment; the validation step is an LLM pass with no reported agreement.
- Learning resources come from live web search, and nothing checks that suggested courses are current or match the named gap.

## Citation

Desai, A., & Kulkarni, A. (2027). [*ASQ-ARM: An Agentic RAG Framework for Semantic Skill Gap Analysis and Personalized Career Roadmap Generation*](https://www.comdem.org/index.php/comdem/article/download/19648/13048). *Computer and Decision Making: An International Journal, 4*(1.1), 1–10. https://www.comdem.org/index.php/comdem/article/download/19648/13048
