---
title: "Effects of Varying LLM Access on Essay Writing Behavior"
created: "2026-12-16T15:50:00-05:00"
updated: "2026-12-16T15:50:00-05:00"
type: article
authors: ["Julia Christenson", "Karin de Langis", "Shirley Anugrah Hayati", "Dongyeop Kang"]
venue: "Proceedings of the 21st Workshop on Innovative Use of NLP for Building Educational Applications (BEA 2026)"
published: "2026-07"
doi: "10.18653/v1/2026.bea-1.48"
source_url: "https://aclanthology.org/2026.bea-1.48/"
sources: ["raw/papers/christenson-varying-llm-access-essay-writing-2026.md"]
confidence: medium
evidence_context: educational
technology: [llm, generative-ai]
assessment: [feedback]
methods: [quantitative-research]
discipline: [writing education]
level: [higher ed, undergraduate]
audience: [instructors, researchers, administrators]
page_kind: [evaluation]
research_method: [experiment]
contributors: [editor]
source_depth: full text
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-16"
    agent: hermes-agent
verified: [citation, numbers]
---

> **Synthesis:** Christenson et al. (2026) report a small randomized pilot on how the amount of [[llm|LLM]] access changes college students' essay writing. Twenty-four students wrote a short opinion essay under one of three conditions: no AI, limited access with a cap on prompts and response length, or unlimited access. Overall essay quality was statistically indistinguishable across groups, but the experience of writing was not. Students with limited access were more likely to say they would submit the essay as independent work and reported stronger organizational gains; the unlimited group spent more time, produced text more similar to the model's output, and reported reduced creative expression. The study is an experiment in [[writing-education|writing education]] with a small sample and a single task, so it supports a design hypothesis about constrained access rather than a general rule.

## Key Findings

1. **Essay quality did not differ by condition.** The pilot found no statistically significant difference in overall essay quality across no, limited, or unlimited LLM access.
2. **Authorship confidence varied sharply.** 62.5% of the limited-access group said they would submit the essay as independent work, compared with 25% in the unlimited group.
3. **Limited access supported strategic revision.** Students with limited access reported more organizational gains and focused their prompts on argument development and major revisions.
4. **Unlimited access was associated with more reliance.** The unlimited group spent more time writing and produced essays with higher similarity to LLM output.
5. **Experience and ownership diverged from quality.** Even when quality was similar, students reported different levels of creative expression and ownership.
6. **The evidence is a pilot.** The sample was 24 students at one university writing one short opinion essay, so the results are exploratory and need larger, longer studies.

## What the experiment tests

The study randomly assigned 24 college students to three writing conditions. In the no-access condition, students wrote without an LLM. In the limited-access condition, they could send at most three prompts and model responses were capped at 100 words. In the unlimited condition, they could prompt freely, though the system prompt prohibited asking the model to write the entire response. Students wrote a short opinion essay in a timed session and completed surveys about their experience, ownership, and perceptions of AI use. The researchers also logged prompts and writing behavior, including time spent and similarity between the final essay and LLM output.

The design matters because much of the debate over AI in [[writing-education|writing education]] assumes that more access either improves or degrades quality in a simple way. This study tests a middle option: constrained access that keeps the model in a feedback or brainstorming role rather than a ghostwriting role. The conditions differ in both the number of prompts and response length, so the study cannot isolate which constraint produced the effect. The survey measures are also self-reported perceptions of ownership and engagement, while the behavioral and similarity measures are observational. The authors use an IRB-approved protocol and report the random assignment, but the small pilot leaves many sources of variability.

## What the experiment shows

The headline result is a dissociation between product quality and the writing experience. Overall essay quality did not differ significantly across the three conditions. Yet students in the limited-access condition reported stronger ownership: 62.5% would submit the essay as independent work, compared with 25% in the unlimited group. They also reported greater gains in organizational ability. Their prompt logs suggest a revision-focused pattern: they used the model for argument-development help and major restructuring rather than minor mechanical edits.

The unlimited-access group spent more time writing and had higher semantic similarity to LLM output. The authors interpret this as greater reliance on the model or a slower, more iterative integration of AI text, consistent with concerns about [[cognitive-offloading|cognitive offloading]]. Survey correlations within the limited group were exploratory: students comfortable with AI reported higher critical-thinking demands and focused prompts on argument development. The study also found a negative correlation in the unlimited group between perceived need for critical thinking and similarity to LLM output, suggesting that students who evaluated responses more rigorously produced more original work. These patterns are suggestive, not causal tests of critical thinking.

## Scope and open questions

The sample is 24 native-English-speaking students at the authors' university, recruited over two weeks, writing one short opinion essay. The authors note that the small sample, single prompt, lack of conversational memory in the model, and limited capture of Google Docs editing histories constrain the findings. They used Gemini-2.5-Flash rather than ChatGPT, which may differ from students' everyday tools. The similarity measure captures surface semantic overlap rather than deep originality. Alternative explanations, such as low confidence rather than AI-induced ambiguity, cannot be ruled out. The authors call for larger samples, multiple genres and lengths, multi-institution samples, and stronger logging. For practitioners, the practical implication is a hypothesis to test locally: constraining access may preserve authorship without hurting quality, but the study does not prove that across writing tasks.

## What this means for practice

- **Instructors.** Consider structured, limited AI access with prompt and length caps as a design option, and discuss authorship expectations with students rather than treating all use as equivalent.
- **Writing program administrators.** Evaluate assignments with both product and ownership measures; similar essay quality can conceal very different student experiences.
- **Educational technology developers.** Design logs and prompt limits that make the student's contribution visible, and distinguish brainstorming or revision support from text generation.
- **Researchers.** Replicate the pilot with larger samples, longer tasks, multiple genres, and better process measures before making policy claims.

## Limitations

- The pilot has 24 participants from one university writing one short opinion essay.
- Prompt and response caps were combined, so their separate effects are unknown.
- Self-reported ownership and engagement measures are subjective, and similarity scores capture surface overlap.
- The model lacked conversational memory, and editing histories captured only major revisions.

## Citation

Christenson, J., de Langis, K., Hayati, S. A., & Kang, D. (2026). [*Effects of Varying LLM Access on Essay Writing Behavior*](https://aclanthology.org/2026.bea-1.48/). In *Proceedings of the 21st Workshop on Innovative Use of NLP for Building Educational Applications (BEA 2026)*, 685–701. Association for Computational Linguistics.
