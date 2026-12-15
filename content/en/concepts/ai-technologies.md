---
title: Technologies
created: "2026-08-19T18:10:00-04:00"
updated: "2026-12-15T17:05:00-05:00"
type: concept
foundations: [agentic-ai]
technology: [ai-technologies, educational-nlp, educational-robotics, generative-ai, knowledge-graph, llm, multimodal, prompt-engineering, rag, reinforcement-learning, simulation]
confidence: high
reviewed_by: [editor]
connected_concepts: [llm, generative-ai, multimodal, reinforcement-learning, educational-nlp, knowledge-graph, simulation, educational-robotics, agentic-ai, prompt-engineering, vibe-coding, rag, llm-training-and-fine-tuning, ai-ed-evaluation, benchmark, pedagogy, learning-theories, ai-literacy, adaptive-learning, personalized-learning]
connected_articles: [beyond-chatgpt-stem-ai-tool-mapping-2026, agentic-ai-education-scoping-review, genai-meta-analysis-programming-learning, cstutorbench-slm-tutors, educational-llm-alignment, eduguard-safe-rag-llm-tutor, hazra-safetutors-pedagogical-safety-2026, elbench-education-llm-benchmark-2026, teachy-mini-generative-social-robot-higher-ed-2026, benzion-ai-physics-simulations-virtual-lab, jaksic-engaging-high-school-teachers-ai-2025]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
---
> **Technologies** — the models, architectures, and methods that power AI education systems, and the umbrella concept for the technical layer. Where [[pedagogy|pedagogy]] and [[learning-theories|learning theories]] concern *how teaching and learning happen*, and [[ai-ed-evaluation|AI ed evaluation]] concerns *whether AI works*, the *technical* strand covers the AI systems ([[llm|large language models]], [[generative-ai|generative AI]], [[multimodal|multimodal models]], [[educational-robotics|robots]]) and the techniques used to build, control, and deploy them ([[prompt-engineering|prompt engineering]], [[rag|retrieval-augmented generation]], [[reinforcement-learning|reinforcement learning]], [[educational-nlp|educational NLP]], [[knowledge-graph|knowledge graphs]], [[agentic-ai|agentic orchestration]]).

## Questions to Consider

- Teaching well does not require building an LLM, but the model and retrieval choices underneath an AI tool still decide what it can do in your classroom. What is one way the underlying technology of an AI tool might quietly change how your students learn, even if you never see the code?
- A common assumption is that the model is the whole story — but techniques like retrieval-augmented generation (RAG) and prompt engineering exist precisely to control and ground LLM output. Before reading further, when you ask an AI to 'be more accurate' or 'use this source', what do you think is actually happening under the hood?
- RAG is described as a core technique for reducing hallucination and improving safety. Why do you think fetching relevant knowledge to 'ground' an AI's answer would matter more for education than for, say, casual chat — and what could go wrong if that grounding fails?
- Technical choices embody pedagogical assumptions: a tutor built on Socratic prompting reasons with [[learners|learners]], while an answer-generating model may just hand over solutions. Can you recall an AI tool you've used that seemed to 'assume' a particular teaching philosophy — and did that align with how you actually wanted to teach or learn?
- Beyond raw accuracy, AI systems should be evaluated on reliability, pedagogy, and equity. What headline metric do you suspect most people (including many educators) default to when judging whether an AI tool 'works', and why might that metric hide more than it reveals?
- Agentic AI is described as shifting AI 'from a prompt-responding tool into a proactive collaborator.' How might a system that initiates and orchestrates multi-step workflows on its own change what you, as an instructor or learner, are responsible for — and who holds it accountable?

## Introduction

[[ai-education|AI in education]] runs on a specific technical stack, and understanding it matters for [[teacher-role|educators]] and researchers even when they do not build systems themselves — because technical choices shape what AI can and cannot do in the classroom, the risks it carries, and how to evaluate it. The technical layer covers the AI systems, the techniques that adapt and control them, and how it connects to pedagogy, assessment, and evaluation.

**What the term covers.** Artificial intelligence names both a field and a class of systems: software that performs tasks associated with human cognition — classifying, predicting, generating, deciding — by learning statistical patterns from data rather than by following rules written for each case. The words nest, and the nesting is what a practitioner needs. Artificial intelligence is the umbrella; [[machine-learning|machine learning]] is the subset that improves from data; deep learning is machine learning built on many-layered neural networks; [[generative-ai|generative AI]] is the subset that produces text, images, audio or code; and [[llm|large language models]] are the text-producing members of that subset. A claim about "AI" in a classroom almost always means an LLM-backed tool, while artificial general intelligence — systems that would match or exceed human performance across domains — describes a hypothetical that current education research does not test.

## AI systems in education

- **Large language models (LLMs).** The computational backbone of most modern [[ai-education|AIED]] — [[llm|LLMs]] generate human-like text for tutoring, assessment, and content generation, and are the most-referenced technology in the field. [[llm-training-and-fine-tuning|Training and fine-tuning]] adapts general LLMs for educational use.
- **Generative AI.** The broader category of systems that produce text, code, images, and other content — [[generative-ai|generative AI]] (driven chiefly by LLMs) is the technology behind the current wave of [[ai-education|AIED]] research. See also [[multimodal|multimodal models]] (text, image, audio) and [[simulation|simulation]].
- **Robots and [[embodied-learning|embodied]] systems.** [[educational-robotics|Robots in education]] add an embodied and often [[community-of-inquiry|social presence]] — programmable kits for [[computational-thinking|computational thinking]] and humanoid/social robots for tutoring, [[storytelling-in-education|storytelling]], and role-play. Robotics is a distinct technical strand that overlaps [[agentic-ai|agentic AI]] and [[human-in-the-loop-ai|human-in-the-loop]] design.
- **Simulated environments and remote labs.** [[simulation|Simulations]] and [[virtual-and-augmented-reality|immersive environments]] supply practice that is otherwise expensive, unsafe or unavailable; [[virtual-labs|virtual and remote labs]] are the laboratory case, where the software has to reproduce both the apparatus and the reasoning the apparatus is meant to teach.
- **Knowledge-based systems.** [[knowledge-graph|Knowledge graphs]] and [[educational-nlp|educational NLP]] represent and process domain knowledge, increasingly combined with LLMs for grounded, explainable tutoring.

A function-based taxonomy travels further into teacher [[educational-development|professional development]] than a list of model architectures. [[jaksic-engaging-high-school-teachers-ai-2025|Jaksic, Ansaf, and Massey (2025)]] organized a one-day workshop for nine [[secondary-education|high school]] teachers around six families of AI application — classification, recognition, memory, decision-making, optimization and prediction — each paired with an application the teachers already used, from spam filtering to credit scoring. Teachers arrived split on whether AI was a threat, with 40% saying so and 40% undecided, and every participant reported learning something new. The organizing unit is what the system does, which a teacher can recognize in a classroom tool without knowing how it was trained.

## Techniques and methods

- **Prompt engineering.** [[prompt-engineering|Prompt engineering]] is how educators and developers shape LLM outputs — the primary mechanism through which offloading and control are enacted in LLM interactions.
- **Retrieval-augmented generation (RAG).** [[rag|RAG]] grounds LLM outputs in retrieved knowledge, reducing hallucination and improving accuracy — a core technique for [[pedagogical-safety|safe]] educational deployment.
- **Reinforcement learning.** [[reinforcement-learning|Reinforcement learning]] trains agents to optimize behavior over time, used in [[adaptive-learning|adaptive systems]] and [[game-based-learning|game-based learning]].
- **Agentic orchestration.** [[agentic-ai|Agentic AI]] systems plan and execute multi-step workflows — often orchestrating multiple specialized agents (see [[agentic-ai|multi-agent systems]]) — and are reshaping AI from a prompt-responding tool into a proactive collaborator.
- **The educational agent stack lags the frontier.** [[agentic-ai-education-scoping-review|Wang et al. (2026)]] mapped 474 studies and found GPT-series models and LangChain dominant while governed tool orchestration, persistent memory, and long-horizon planning were largely absent — and only 138 of 474 (29%) drew on educational theory.
- **Model training and adaptation.** [[llm-training-and-fine-tuning|LLM training and fine-tuning]], [[educational-llm-alignment|educational alignment]], and [[cstutorbench-slm-tutors|small-language-model adaptation]] make general models education-specific — though the evidence puts [[rag|retrieval]] and [[prompt-engineering|prompting]] ahead of training in the decision order, since a well-grounded prompt is cheaper than an adapted model.

## How the technical layer connects to the field

The technical strand is inseparable from the field's other themes:

- **Pedagogy:** technical choices embody pedagogical assumptions — a [[intelligent-tutoring|tutor]] built on [[socratic-method|Socratic prompting]] reasons with learners, while an answer-generating model may default to direct provision (see [[pedagogy|pedagogies and teaching strategies]]).
- **Assessment and evaluation:** [[ai-ed-evaluation|AI ed evaluation]] and [[benchmark|benchmarks]] determine whether AI systems actually work; [[assessment|assessment]] and [[automated-assessment|automated assessment]] use the technical stack to grade and generate.
- **Responsible use:** technical techniques are central to [[reducing-ai-misuse|reducing AI misuse]] — [[rag|RAG]] grounding, [[guardrails|guardrails]], [[prompt-engineering|prompt engineering]] [[scaffolding|scaffolding]], and [[human-in-the-loop-ai|human oversight]] shape whether AI supports or undermines learning ([[cognitive-offloading|cognitive offloading]], [[hallucination-risk|hallucination risk]]).

**Research attention is concentrated on a narrow slice of the tool ecosystem.** Mapping 85 AI tools against the STEM and engineering literature, [[beyond-chatgpt-stem-ai-tool-mapping-2026|Terkowsky et al. (2026)]] found only 36 research-visible at all and [[conversational-ai|conversational AI]]/LLMs accounting for 73.7% of 927 paper–tool connections, with 23 publications in an established laboratory context.

## Implications for Practice

- **Technical literacy supports critical use:** understanding the underlying models and techniques helps educators and learners use AI well and evaluate it critically (see [[ai-literacy|AI literacy]]).
- **Choose technology by pedagogical intent:** the AI system and technique should follow the [[pedagogy|teaching strategy]], not the reverse.
- **Evaluate the technical layer:** [[ai-ed-evaluation|AI ed evaluation]] and [[benchmark|benchmark]] research assess AI systems on reliability, pedagogy, and [[equity-in-ai-education|equity]], not just headline accuracy.
- **Robots and agents are part of the stack:** [[educational-robotics|embodied]] and [[agentic-ai|agentic]] systems extend the technical repertoire beyond text — and bring their own design and safety considerations.

## Common Misconceptions

**"The model is the whole story."** Techniques such as retrieval-augmented generation and prompt engineering exist precisely to control and ground an LLM's output, and the architecture around the model often determines whether it is usable in a classroom. Two systems on the same model can differ entirely in reliability because of what surrounds it.

**"The field's technical maturity is established."** The mapping is thin where it matters: across **474 studies**, GPT-series models and LangChain were dominant while **governed tool orchestration, persistent memory, and long-horizon planning were largely absent**, and only **138 of 474 (29%)** drew on educational theory. The stack being used is far narrower than the stack the field needs.

**"Technical choices are the technologist's business, not the educator's."** You can be an excellent educator without being able to build an LLM and your technical choices still shape what AI can and cannot do in your classroom. Whether a system grounds its answers in course material is a decision with pedagogical consequences that someone has to make.

**"A more capable model will resolve the field's gaps."** Orchestration, memory and long-horizon planning are architectural rather than capability problems — the documented absence is of systems that govern their own tool use over time, which a better model does not supply on its own.
