---
title: "Using Large Language Models for Automated Coding of Self-Regulated Learning Think-Aloud Protocol Data"
created: "2026-12-21T05:50:38-05:00"
updated: "2026-12-21T05:50:38-05:00"
published: "2026-06-25"
type: article
authors: ["Sirui Ren", "Ha Nguyen", "Matthew Bernacki", "Linyu Yu", "Jeffrey Greene"]
venue: "Journal of Learning Analytics"
doi: "10.18608/jla.2026.9025"
source_url: "https://doi.org/10.18608/jla.2026.9025"
evidence_context: educational
page_kind: [evaluation]
research_method: [experiment]
methods: [quantitative-research, ai-assisted-educational-research]
discipline: [learning sciences]
level: [higher ed, undergraduate]
audience: [researchers, instructors, learning analytics designers, assessment designers, educational technology developers]
pedagogy: [self-regulated-learning, metacognition]
technology: [generative-ai, llm, prompt-engineering]
assessment: [educational-measurement, assessment-validity]
sources: ["raw/papers/ren-automated-coding-self-regulated-learning-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [ai-assisted-educational-research, assessment-validity, educational-measurement, educational-nlp, generative-ai, learning-analytics, llm, metacognition, prompt-engineering, qualitative-research, quantitative-research, self-regulated-learning]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Ren et al. (2026) report a [[quantitative-research|factorial experiment]] testing whether [[generative-ai|generative AI]] can automate the coding that makes think-aloud research on [[self-regulated-learning|self-regulated learning]] costly. Across 600 utterances from undergraduate mathematics and biology tasks, three [[llm|large language models]] classified six cognitive and [[metacognition|metacognitive]] codes under six [[prompt-engineering|prompt engineering]] conditions, with human labels as the reference. Accuracy was markedly higher for mathematics than for biology, Claude 3.5 Sonnet and GPT-4o outperformed Gemini 1.5 Pro, and few-shot prompting was tied to better accuracy for one monitoring code but worse accuracy for subgoal setting. Task and course context added no significant improvement. The authors present the work as a test of [[educational-measurement|educational measurement]] quality and as the third step in an [[ai-assisted-educational-research|AI-assisted research]] pipeline from theory to reliable coding. The qualification is that performance is code- and task-specific: procedural reasoning coded consistently, while [[assessment-validity|validity]] for metacognitive monitoring depended heavily on the subject.

## Key Findings

1. **Mathematics verbalizations were coded more accurately than biology verbalizations, and the gap held across every prompt condition.**
2. **Claude 3.5 Sonnet achieved the highest accuracy, ahead of GPT-4o and well ahead of Gemini 1.5 Pro.**
3. **Few-shot prompting had code-specific effects, with higher accuracy for negative judgments of learning and significantly lower accuracy for subgoal setting.**
4. **Adding task-level or course-level context to prompts did not improve accuracy for any code in either task.**
5. **Procedural problem solving held up across subjects most reliably, showing the smallest task gap of the six codes.**
6. **Metacognitive monitoring was the most task-dependent process, with negative judgments of learning showing the largest mathematics advantage.**

## The design: 600 utterances under a factorial grid

Ren et al. drew on think-aloud data from 49 [[undergraduate-education|undergraduates]] in a pre-calculus course and 49 in introductory biology. Three research assistants applied deductive [[qualitative-research|qualitative coding]] with over 50 micro-level codes; agreement was moderate (Cohen's κ = 0.65 for mathematics, κ = 0.66 for biology). The authors sampled 50 utterances per code and task, 25 positive and 25 negative, giving 600 utterances. GPT-4o, Claude 3.5 Sonnet and Gemini 1.5 Pro classified each under six prompt conditions crossing zero-shot and few-shot with no context, task-aligned context or course-aligned context. Every prompt carried a coding rubric, a five-step reasoning framework and the five previous utterances. Accuracy was modeled with generalized linear mixed models.

## Why biology was harder to code

Mathematics achieved mean accuracy of .78 and biology .56, with odds about 11 times higher for mathematics (OR = 10.93, 95% CI [6.04, 19.78], p < .001). Relative to Forming New Conclusions, Ruling Out Answers and Mathematical Problem Solving were classified more accurately. Across tasks, MPS showed the smallest gap (Δ = .13) and JOU- the largest (Δ = .33), and the Task × TAP Code interaction was significant only for JOU- (OR = 9.49, 95% CI [1.21, 74.62], p = .033). The authors attribute the mathematics advantage to procedural, step-like language and the biology difficulty to utterances bundling conceptual application with stance, such as "No this doesn't seem right because natural selection would take longer." In Claude's few-shot condition, JOU- in biology had 20 false negatives against 5 true positives; mathematics had 1 false negative and 24 true positives. Multi-layered verbalizations matter more than unfamiliar vocabulary, and the task sensitivity echoes [[educational-nlp|educational NLP]] work on how performance varies with linguistic structure.

## Prompt engineering is not a general lever

The overall few-shot effect was not significant (β = -0.10, OR = 0.90, p = .111), nor was the Task × Few-shot interaction (OR = 0.84, p = .189). Post-hoc contrasts showed the pattern: for JOU-, few-shot reached 90.1% against 85.9% for zero-shot (OR = 1.48, p_adj = .054), while for SG zero-shot was significantly better, 81.6% against 71.2% (OR = 0.56, p_adj < .001). Context had no measurable effect: neither no-context (OR = 0.97, p = .719) nor task-aligned context (OR = 0.88, p = .102) differed from course-aligned prompts. Model identity mattered more. Claude 3.5 Sonnet led (M = .71), GPT-4o followed (M = .69; OR = 0.81, p = .016), and Gemini 1.5 Pro trailed (M = .62; OR = 0.39, p < .001). Gemini 1.5 Pro had a higher false positive rate (17.7%) than GPT-4o (9.5%) or Claude 3.5 (8.1%). Prompt design must therefore follow each code's theory and linguistic regularity; model choice is itself a validity decision for [[learning-analytics|learning analytics]].

## What this means for practice

- **Researchers.** Use LLM coding as a first pass for codes with stable surface markers, validate against a human-coded sample on every new task, and report agreement by code, not only overall accuracy.
- **Learning analytics designers.** Wire automated SRL detection into pipelines only after task-specific validation; a pipeline tuned on one subject may misclassify another.
- **Assessment designers.** Keep human coding as the reference for metacognitive categories, where task dependence was strongest, and reserve fully automated classification for procedural codes such as MPS.
- **Instructors.** No classroom-tested feedback tool was evaluated, but tools flagging procedural steps look closer to deployable than ones interpreting subtle judgments of learning.
- **Educational technology developers.** Build prompts around the theory codebook and a short history of prior utterances, and test whether examples help or constrain each code rather than adding them by default.

## Limitations

- The evaluation used 600 utterances from two laboratory tasks at one institution, with 50 per code and task and balanced classes, so performance under realistic class prevalence is untested.
- Human labels were the ground truth, yet inter-rater agreement was only moderate (κ = 0.65 and 0.66), which bounds claims about model accuracy against human judgment.
- Three 2024 models and six micro-level codes were tested; newer models, other SRL codes and other subjects may behave differently.
- Think-aloud data required laboratory sessions, prompting after silence and trained coders, so the method reduces coding labor but not the collection bottleneck.
- The study fixed the context window at five previous utterances and did not test hierarchical prompting, multimodal data or downstream scaffolding effects.

## Citation

Ren, S., Nguyen, H., Bernacki, M., Yu, L., & Greene, J. (2026). [Using Large Language Models for Automated Coding of Self-Regulated Learning Think-Aloud Protocol Data](https://doi.org/10.18608/jla.2026.9025). Journal of Learning Analytics, 13(2), 1-24.
