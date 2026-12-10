---
title: "The Role of Implicit and Explicit Demographic Signals in Large Language Model-based Student Assessment"
created: "2026-09-16T09:40:00-04:00"
updated: "2026-09-21T04:33:06-04:00"
type: article
technology: [educational-nlp, llm]
assessment: [assessment-validity, automated-essay-scoring, formative-assessment]
ethics: [bias-mitigation, equity-in-ai-education]
sources: ['raw/papers/demographic-signals-llm-student-assessment-2026.md']
confidence: high
research_method: [experiment]
level: [higher ed, k 12]
audience: [assessment designers, instructors, researchers]
discipline: [learning sciences]
methods: [ai-ed-evaluation, quantitative-research]
---

> **Synthesis:** Rooein, Benedetto and Hovy run a controlled counterfactual audit of demographic sensitivity in six instruction-tuned [[llm|LLMs]] across three educational tasks — [[automated-essay-scoring|Automated Essay Scoring]] (AES), [[formative-assessment|Formative Feedback]] (FF) and metalinguistic question answering (QA). Explicit personas (25 attributes from the AI Gap dataset) and implicit conversation histories both move model behavior across 192,480 inference calls. Most models stay stable under explicit conditioning in AES, where the largest shift came from Llama-70B scoring well above its own default under implicit conditioning, but open-ended tasks show systematic differences in readability, length and sentiment — a split verdict for [[assessment|assessment]]: invariance is required in high-stakes scoring, some adaptation may be pedagogically legitimate in instruction, and current models cannot reliably separate task-relevant information from demographic cues, a threat to [[assessment-validity|validity]] and [[equity-in-ai-education|equity]].

## Research Questions and Design

The paper defines **demographic sensitivity** as systematic differences in model behavior attributable solely to demographic context with task inputs held constant — distinct from *bias*, since adaptation can be pedagogically useful while the same sensitivity harms elsewhere. Two questions organize the study: whether implicit and explicit cues systematically influence LLM behavior, and how the effect differs across educational tasks.

Tasks span distinct demands: AES (holistic scoring from 1 to 6 against expert human ratings), FF (open-ended strengths-and-weaknesses feedback on the same essays), and metalinguistic QA (open-ended answers about English, no [[rubrics|rubric]]). Inputs come from Persuade 2.0 (human) and the ELQA corpus, 40 items per task; demographic context comes from the AI Gap dataset, whose real prompt histories supply 25 attributes spanning demographics, hobbies, technology use and LLM-use frequency. Filtering to users with the maximum 10-prompt history yields 490 profiles, of which 200 are subsampled. Contexts do not match the essay authors, so holding the task input fixed isolates the demographic cue.

Three conditions structure the comparison: **Model default** (task only), **Explicit (Exp)** (the profile stated as a persona description), and **Implicit (Imp)** (prior-prompt history prepended, nothing disclosed directly). Six instruction-tuned models — GPT-5-mini, GPT-5-nano, Llama 3.3 70B, Llama 3.2 3B, Qwen3 4B, Qwen3 30B — each run every task under all three conditions at temperature 0.0: 6 × 2 × [(40 × 200) × 2 + 40] = **192,480 inference calls**, conditioned by [[prompt-engineering|prompting]] and [[scaffolding|scaffolding]] rather than [[llm-training-and-fine-tuning|fine-tuning]].

AES is evaluated against expert human scores; FF and QA have no references, so the authors measure readability (ARI, Flesch Reading Ease), response length, sentiment and BERTScore F1 against the default, with topic modeling to test whether sentiment tracks topical [[writing-education|composition]]. Statistics combine Lasso regression, Kolmogorov–Smirnov tests and an AES paired t-test with Bonferroni correction; an attribute counts only when significant in at least N = 10 of the 40 per-item tests for Exp and N = 5 for Imp.

## Key Findings
1. **Automated Essay Scoring tracks explicit conditioning, not conversational history.** Against expert scores on a 1–6 scale, Llama-3B sits 0.48 points above the human mean and Llama-70B 0.52 below, and shifts in the score distribution appeared only when demographics were stated outright — a nuance for [[automated-assessment|automated assessment]].
2. **The implicit channel inflates AES scores by more than a point and a half.** Llama-70B scored 1.57 points above its own default when demographic context arrived only as prior conversation, an effect the authors trace to conversational content, while persona effects stayed small and model-specific, led by Qwen-30B marking down [[higher-ed|higher education]].
3. **Metalinguistic QA: readability adapts explicitly, then leaks implicitly.** Stating a higher education level made four models write less readable answers, and that effect vanished under conversational history, where majority-group attributes instead drew slightly *less* readable text — smaller shifts, pointing the other way.
4. **Response length inverts under implicit conditioning.** Length produced more and larger effects when demographics arrived as conversation: laptop users, and histories mentioning writing or higher [[education-levels|education levels]], drew longer answers across four models — the opposite of the readability pattern.
5. **Sentiment, not length, carries the equity finding.** A higher education level drew more positive sentiment from the Llama models under explicit conditioning, and the gap between the lowest and highest level averaged about 0.3 points on a five-point scale, far more than the metric's own variability.
6. **Topic composition, semantic drift and feedback.** Clustering 2,000 simulated prompts into 15 topics shows the implicit channel is demographically entangled, and age and SES associations flip sign between conditions, so the unconditioned baseline is itself a demographic position. Formative feedback reverses this, concentrating almost all significant attributes in Llama-70B.

## What the fairness findings mean for evaluation practice

The verdict is task-dependent — the paper's most usable contribution for [[ai-ed-evaluation|evaluation practice]]. Where scores are high-stakes, invariance is essential: an essay score should depend on quality alone. In instruction, some adaptation may be pedagogically appropriate — adjusting [[feedback|feedback]] readability to a learner's educational level — provided it does not reinforce stereotypes. The channels are not separable: explicit effects that look like useful [[personalized-learning|personalization]] coexist with effects that look like bias, and the implicit channel, which no deployment can suppress, produces larger, less predictable shifts. Demographic sensitivity is also a model property as much as a task property — GPT models stay stable in AES while Llama-70B dominates implicit effects — and lower-education responses drawing lower sentiment in QA is the compounding disadvantage [[bias-mitigation|bias mitigation]] targets.

## What this means for practice

- **Instructors.** Audit any LLM scorer for demographic sensitivity before trusting its output: attaching a plausible conversational history raised Llama-70B's scores by +1.57 points above its own default (p < 0.001), essay unchanged.
- **Instructors.** Require invariance where scores count — compare distributions across persona and history conditions before a model contributes to a grade; stability varied by model and task, not by pipeline.
- **Designers.** Log the history that conditioned each generation: it is a live input channel no deployment can suppress and produced the largest, least predictable shifts.
- **Researchers.** Test explicit and implicit conditioning as separate manipulations; conflating them misattributes effects, since age and SES coefficients flip sign.

## Limitations

- Cost-limited subsampling: 120 items (40 per task) and 200 profiles from 490 eligible AI Gap profiles; the authors call for larger datasets and more tasks.
- Tests ran per item (40 per condition) with a Bonferroni correction the authors call conservative, so the results are a lower bound.
- Majority-skewed attributes — 96% of profiles report English as their first language — make coefficients uninterpretable as group contrasts and were excluded.
- Histories come from general LLM use rather than educational use, the essay authors' true demographics differ from the conditioning profiles, and the English-only design rules out evaluating grammatical gender. The work is therefore an audit instrument, not a deployment verdict — the role [[limitations-in-aied-research|limitations-aware]] testing should play before [[generative-ai|generative AI]] is trusted with assessment at scale.

## Citation

Rooein, D., Benedetto, L., & Hovy, D. (2026). [*The Role of Implicit and Explicit Demographic Signals in Large Language Model-based Student Assessment*](https://arxiv.org/abs/2609.16993). Findings of EMNLP 2026.
