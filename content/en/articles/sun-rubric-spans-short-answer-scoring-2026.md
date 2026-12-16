---
title: "Rubric Spans are Label Representations: Joint LLM Encoding for Short Answer Scoring"
created: "2026-12-16T15:39:00-05:00"
updated: "2026-12-16T15:39:00-05:00"
type: article
authors: ["Zhifan Sun", "Sebastian Gombert", "Fabian Zehner", "Leon Camus", "Longwei Cong", "Hendrik Drachsler"]
venue: "Proceedings of the 2026 Conference on Empirical Methods in Natural Language Processing"
published: "2026-10"
doi: "10.18653/2026.emnlp-main.662"
source_url: "https://aclanthology.org/2026.emnlp-main.662/"
sources: ["raw/papers/sun-rubric-spans-short-answer-scoring-2026.md"]
confidence: high
evidence_context: educational
technology: [llm]
assessment: [automated-assessment, educational-measurement]
methods: [benchmark, quantitative-research]
audience: [assessment designers, assessment professionals, researchers]
page_kind: [evaluation, framework]
research_method: [system development]
contributors: [editor]
source_depth: full text
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-16"
    agent: hermes-agent
verified: [citation, numbers]
---

> **Synthesis:** Sun et al. (2026) propose RUSPAN, a rubric-conditioned approach to [[automated-assessment|automatic short answer scoring]] that treats the text of each rubric level as a learnable label representation. Instead of training a fixed classification head for each question or generating a score token by token, RUSPAN places the question, student answer, and candidate rubric descriptions in one sequence and scores the levels jointly in a single language-model pass. It adds a Rubric-Independent Mask so that rubric spans cannot attend to one another, which the authors argue prevents overfitting to rubric patterns and helps transfer to new benchmark rubrics. Across six [[benchmark|benchmark]] datasets in English, German, and Portuguese, the method is competitive within benchmarks and shows gains under cross-benchmark shift. The work is a method and evaluation contribution for [[educational-measurement|educational measurement]], not evidence that automated scores are ready to replace teacher judgment.

## Key Findings

1. **Rubrics can serve as label representations.** Natural-language descriptions of score levels can be encoded directly rather than collapsed into question-specific class indices.
2. **One pass scores all levels.** RUSPAN compares the answer with every rubric span jointly, avoiding pairwise answer–rubric expansion and autoregressive score generation.
3. **The mask reduces cross-rubric dependence.** Preventing rubric spans from attending to each other makes their representations depend only on the answer and question context, which helps under rubric-structure shift.
4. **Results are competitive across languages.** On six ASAS benchmarks spanning English, German, and Portuguese, RUSPAN performs competitively against discriminative and generative baselines.
5. **Transfer improves with position reindexing.** The masked variant with position reindexing delivers consistent gains on PT-ASAG, the held-out benchmark with the strongest simultaneous language and rubric-structure shift.
6. **Rubric quality remains a constraint.** The augmentation rubrics are generated, not written by teachers, so the study tests the model's use of rubric text rather than the quality of pedagogically optimal rubrics.

## What the method does

[[automated-assessment|Automatic short answer scoring]] usually comes in two forms. A fixed-head classifier learns one score label per question, which is efficient but cannot easily transfer to a new question or rubric. A generative approach prompts a [[llm|language model]] to produce a score and rationale, which is flexible but slower and can be unstable across label sets. RUSPAN takes a third route: it serializes the question context, the student answer, and all candidate rubric descriptions into a single input sequence, lets the language model encode each rubric span, and produces a list of scores for the candidate levels in one forward pass.

The design has two parts. The base model computes both a whole-sequence representation and span-level representations for each rubric level, then scores the levels jointly. The Rubric-Independent Mask (RIM) is a block-sparse attention mask that prevents one rubric span from attending to another. The authors reason that if rubric descriptions look at each other during training, the model can fit benchmark-specific rubric patterns and lose the ability to score answers against an unfamiliar rubric set. The position-reindexed variant adjusts positional information so that the masked representation remains usable across benchmark shifts. The approach is evaluated on ASAS tasks where the score space varies by question and benchmark; this flexibility is the main claimed advantage over fixed classification heads.

## What the evaluation shows

The study collects six public ASAS benchmarks in English, German, and Portuguese. Some benchmarks provide native rubric descriptions; others are augmented with generated rubric text so that all can be evaluated in the same rubric-conditioned format. In mono-benchmark experiments, RUSPAN is competitive with discriminative and generative baselines while avoiding pairwise expansion. The pattern is not that RUSPAN wins every dataset by a wide margin. Rather, it stays close to strong baselines across settings while retaining a single model interface for variable score spaces.

The more distinctive result appears in cross-benchmark transfer. When a model trained on one set of rubrics is evaluated on another, standard RUSPAN can degrade, especially on PT-ASAG, where both language and rubric structure shift strongly. The RIM variants mitigate this dependence and produce consistent gains on PT-ASAG. This matters for [[assessment-validity|validity]] and practical deployment: a school may use one rubric format for formative quizzes and another for end-of-unit exams, and a scoring model should not require retraining from scratch whenever the rubric wording changes. The result is still bounded by benchmark data; the paper does not test operational scoring in a live classroom.

## Scope and open questions

The largest limitation is the rubric text itself. For benchmarks without native rubric descriptions, the authors generate rubric annotations rather than collecting them from teachers. They explicitly say the study is about whether a model can use natural-language label descriptions, not about whether those generated rubrics are pedagogically ideal. Real rubrics include curriculum goals, instructional context, and grading policies that public benchmarks usually lack. The six benchmarks also cover controlled short-answer tasks rather than multi-trait classroom writing, richer feedback, or reasoning over long student work. The authors list robustness to noisy or underspecified rubrics and multi-trait scoring as future work. Therefore, results should be read as evidence about representation and transfer in ASAS, not as a validated classroom scoring system.

## What this means for practice

- **Assessment designers.** Write rubric levels as clear, self-contained descriptions; the method shows those descriptions can carry scoring information across questions.
- **Educational technology developers.** Consider a rubric-conditioned model when score spaces vary and adding a new fixed classification head per question is impractical.
- **Assessment professionals.** Treat cross-benchmark gains as promising but not sufficient for high-stakes use; check rubric wording, score distribution, and answer quality in the local context.
- **Researchers.** Test noisy or teacher-written rubrics and multi-trait scoring rather than relying only on generated rubric annotations.

## Limitations

- Rubric annotations for some benchmarks are generated rather than written by trained educators.
- Evaluation covers six controlled ASAS benchmarks, not live classroom scoring or richer feedback.
- The study does not test multi-trait scoring, noisy rubrics, or robustness to underspecified criteria.
- Results depend on the benchmark mix and generated rubric wording; local transfer requires validation.

## Citation

Sun, Z., Gombert, S., Zehner, F., Camus, L., Cong, L., & Drachsler, H. (2026). [*Rubric Spans are Label Representations: Joint LLM Encoding for Short Answer Scoring*](https://aclanthology.org/2026.emnlp-main.662/). In *Proceedings of the 2026 Conference on Empirical Methods in Natural Language Processing*, 15246–15266. Association for Computational Linguistics.
