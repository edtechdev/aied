---
title: "Evaluating 21st-Century Competencies in Postsecondary Curricula with Large Language Models"
created: "2026-12-21T17:03:34-05:00"
updated: "2026-12-21T17:03:34-05:00"
published: "2026-02-25"
type: article
authors: ["Zhen Xu", "Xin Guan", "Chenxi Shi", "Qinhao Chen", "Renzhe Yu"]
venue: "Journal of Learning Analytics"
doi: "10.18608/jla.2026.9127"
source_url: "https://doi.org/10.18608/jla.2026.9127"
evidence_context: educational
page_kind: [evaluation]
research_method: [design and evaluation study]
methods: [benchmark]
discipline: [learning sciences]
level: [higher ed]
audience: [administrators, assessment designers, curriculum designers, researchers]
foundations: [curriculum-design]
technology: [llm, prompt-engineering]
assessment: [assessment]
sources: ["raw/papers/xu-evaluating-21st-century-competencies-postsecondary-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [assessment, benchmark, curriculum-design, educational-nlp, generative-ai, hallucination-risk, learning-analytics, llm, prompt-engineering]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Xu and colleagues (2026) ask whether the curriculum documents that [[higher-ed|postsecondary]] institutions already keep can support [[curriculum-design|curriculum]] analytics of 21st-century competencies, and how far general-purpose [[llm|large language models]] can carry that work. The study pairs a human-annotated [[benchmark]] of curriculum-competency alignment scores, drawn from five document types and three competency frameworks, with a comparison of four models under zero-shot and reasoning-based prompts. Learning activity descriptions supplied the richest pedagogical evidence for judging coverage, while instructional schedules often left raters without enough information. At coarse grain, open-weight models matched proprietary ones, yet no model reached human precision on fine-grained judgments, and errors clustered around over-interpreting keywords and missing evidence in long text. A curricular chain-of-thought strategy, a form of [[prompt-engineering|prompt engineering]], produced modest, consistent gains, mainly by reducing overestimation, with benefits concentrated in the stronger models. The authors present this as a feasibility and benchmarking study for [[assessment]] rather than a finished instrument.

## Key Findings

1. Learning activity descriptions carry the richest pedagogical evidence for judging competency coverage, while instructional schedules most often provide too little detail to support an inference.
2. Finer-grained competency frameworks produce more insufficient-information judgments than broad frameworks, because closely related constructs become hard to separate from limited curriculum text.
3. Model accuracy falls as classification becomes finer, sitting near chance on the finest distinctions but agreeing with human annotators on most broad binary judgments.
4. Zero-shot models systematically overestimate competency coverage, most strongly for instructional schedules and for longer, content-rich documents.
5. Models over-interpret surface keywords, such as reading an exam mention as evidence of writing skill, and they miss subtle evidence embedded in long activity records.
6. Open-weight models perform close enough to proprietary ones for large-scale use, though the strongest models retain an advantage on fine-grained judgments.
7. A curricular chain-of-thought prompt that first extracts instructional elements modestly raises accuracy and reduces overestimation, mainly with stronger models.

## How the study was built

The design sits within the curricular analytics strand of [[learning-analytics|learning analytics]], which treats institutional records as evidence about curriculum design. Xu and colleagues assembled 200 course documents, 40 in each of five types: concise and detailed course descriptions, learning objectives, instructional schedules, and learning activity content taken from a learning management system. The material came from Open Syllabus, general catalogs of two United States institutions, and Canvas records from a public four-year university. Three frameworks yielded 38 competencies: O*NET contributed 21, the EU Key Competences 8, and the ESDC Success Model 9. Two graduate annotators scored every course-competency pair, with a label reserved for insufficient information. Calibration exposed weak agreement on two frameworks, with kappa values of 0.288 and 0.168, until the coding guide clarified how course context should resolve borderline cases; agreement then reached 0.94 and 0.92.

## What the models got wrong

In binary judgments of whether a competency is covered at all, zero-shot accuracy ranged from 71.5% for Llama3-70B to 72.9% for GPT-4o. At the finest level every model hovered near chance. Regression estimates put instructional schedules furthest below learning objectives, with an accuracy penalty of 0.114 in the five-class setting and 0.216 in the binary task, and finer frameworks also scored below the EU framework. The errors were directional: positive score differences indicate overestimation, with positive intercepts at every granularity, and longer documents attracted more overestimation. Qualitative review found over-interpretation of keywords, missed evidence in dense activity text, [[hallucination-risk|hallucination]] in sparse documents, and occasional empty responses from the smallest model.

## What the prompting strategy changed

Their curricular chain of thought asks a model to extract instructional elements with guided questions (course focus, target knowledge and skills, activity type, assessment method) and rewrite them as a summary before judging alignment. Four variants vary which of raw document, questions, and summary the model sees. Gains over zero-shot are small but consistent: GPT-4o at the five-class level moves from 0.334 to 0.347 under the answers-only variant, and accuracy improves in the document types that performed worst. The strategy also shrinks systematic overestimation, especially for long inputs. A definition-only prompt does the opposite, and in places lowers accuracy. The reason appears in the intermediate summaries: GPT-4o writes accurate structured extracts, GPT-3.5-turbo invents unsupported elements, and Llama3-70B adds redundant noise, so the method depends on model capacity. The authors read this as a limit of general-purpose [[generative-ai|generative AI]], where definitions cannot supply the contextual judgment reviewers bring, and as evidence that [[educational-nlp|educational NLP]] must move from retrieval and classification toward pedagogical reasoning.

## What this means for practice

- **Curriculum designers.** Treat learning activity descriptions as the primary evidence and combine them with objectives and course descriptions; an instructional schedule on its own rarely says enough.
- **Instructors.** Write learning activities so the skill being practiced and the deliverable are named, since the annotation guide showed that contextual clues drive defensible judgments.
- **Educational technology developers.** Export activity prompts and instructions from the learning management system in a form that analytics can read; this is where detailed pedagogical content already lives.
- **Administrators.** Use LLM mapping for coarse screening and program review, and budget human review for fine-grained claims; no tested model matched expert precision.
- **Researchers.** Report performance by granularity and framework, because conclusions about model competence reverse between broad and fine distinctions.

## Limitations

- The corpus is 200 documents, 40 per type, drawn from Open Syllabus and a handful of United States institutions, so the document hierarchy may not hold in other systems.
- Annotation agreement was weak on two of the three frameworks before the coding guide was revised, which shows how much the reference scores depend on interpretive conventions.
- Prompts were not tuned on a separate validation set, so a better prompt design might raise or shrink the reported gains.
- Document types were scored in isolation, whereas institutions usually read several together, leaving combined-source performance untested.
- Only prompting was compared; fine-tuning, retrieval, and hybrid model pipelines were discussed but not evaluated.

## Citation

Xu, Z., Guan, X., Shi, C., Chen, Q., & Yu, R. (2026). [Evaluating 21st-Century Competencies in Postsecondary Curricula with Large Language Models](https://doi.org/10.18608/jla.2026.9127). Journal of Learning Analytics, 13(1), 7-30.
