---
title: "Automating Constructive Assessment with Large Language Models: Toward Scalable and Repeated Evaluation of Practical Competence"
created: "2026-09-23T09:16:20-04:00"
updated: "2026-12-15T17:42:00-05:00"
type: article
published: "2026-09-22"
sources: ['raw/papers/automated-constructive-assessment-hdr-llm-2026.md']
confidence: high
page_kind: [framework]
research_method: [experiment]
discipline: [business education]
level: [adult learning]
audience: [instructors, assessment designers, researchers]
foundations: [critical-thinking, theories-and-frameworks]
pedagogy: [constructivist, professional-training, situated-learning]
technology: [llm, prompt-engineering, generative-ai, samr-model]
assessment: [automated-assessment, assessment-validity, formative-assessment]
methods: [quantitative-research, mixed-methods-research]
ethics: [explainable-ai]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash
    role: drafting
    date: "2026-09-23"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
---

> **Synthesis:** Takahashi and colleagues automate hierarchical diagnostic reasoning (HDR), an [[authentic-assessment|applied-competence task]] in which learners find and explain deliberately embedded errors in a short case. Using GPT-4o and [[prompt-engineering|prompt design]] alone, with no [[llm-training-and-fine-tuning|fine-tuning]], the team generated new problems, [[automated-assessment|scored descriptive answers]], and produced structured [[feedback|feedback]]. Model-written problems matched human-authored ones on internal consistency (Cronbach's α = 0.78) and difficulty, and human–model scoring agreement reached 98%–100% once the prompt carried worked examples from human grading. Model feedback matched instructors on persuasiveness and usefulness, though usefulness ran lower.

## Key Findings
1. **Generated problems reproduced human difficulty.** GPT-4o-created and original HDR problems showed comparable reliability and no significant difference in score distributions across the participant sample.
2. **HDR measured applied judgment, not reading.** Correlation with the reading-comprehension control was low, against a substantially higher correlation between the two HDR problems.
3. **Scoring accuracy hinged on worked examples in the prompt.** Without hints, precision on the second question fell; with human-scored correct and incorrect examples added, agreement reached near ceiling on every question.
4. **Separate questions reached perfect agreement.** Under the hint condition two questions both hit full accuracy, and GPT scoring its own generated problem gave perfect agreement for both.
5. **Human grading carried a measurable cost.** Expert graders spent over two hours scoring responses plus consensus time, about a minute and a half per learner, against near-instant model scoring.
6. **Feedback matched instructors on both rated dimensions.** Human and [[generative-ai|ChatGPT]] feedback scored at similar levels for persuasiveness and usefulness, with no significant difference on the Wilcoxon signed-rank test.
7. **Feedback creation dominated the human workload.** Preparing, drafting, and re-checking feedback for the full question set took hours, and the full human loop reached over ten minutes per learner.

## The task structure that makes automation possible
HDR asks learners to read a scenario, identify the embedded error, and explain why it is wrong. The original problem is a seven-paragraph Segmentation-Targeting-Positioning case about an electronics manufacturer carrying three embedded errors. Each of the three questions scores one point for the multiple-choice selection and one for the description, for a 0–6 total. Because answers are anchored to a predefined frame, learner responses converge and grading becomes reproducible. The authors argue that pairing a [[critical-thinking|higher-order thinking]] demand with a constrained response format gives HDR its affinity with a general-purpose [[llm|LLM]]: it yields structured prose about identifiable [[misconceptions|misconceptions]], exactly the material a language model handles well.

## Prompt design, not retraining, decided scoring quality
Two conditions were compared. Without hints the prompt carried only the scoring criteria; with hints it also carried multiple human-scored correct and incorrect examples. Each answer was scored nine times and the final label taken by majority vote. The failure mode without hints was instability rather than ignorance: a Q2 answer about weight-loss users was over-interpreted as correct when humans judged it incorrect, while a Q1 answer mentioning user attributes was judged too strictly. Adding examples aligned model judgments with expert consensus and raised Q1 accuracy to 1.00. For teams doing [[prompt-engineering|prompt engineering]], criteria alone under-determine the boundary of a correct answer; boundary cases have to be shown. The prompts also output a rationale, which the authors treat as serving [[explainable-ai|transparency]].

## Feedback that persuaded, and where it was less useful
Feedback was standardized to address the reason for an error and the learner's good points, with an MBA instructor's version for comparison. Seventy-four of 80 respondents with no missing data rated both variants on a 5-point Likert scale, blinded to source and with order randomized. Persuasiveness averaged 3.67–4.05 and usefulness 2.95–3.54 for both sources, with no significant difference. Since both measures are [[self-report-measures|self-reports]], they show perceived quality, not learning. The gap is informative: some respondents said the model's feedback used technical terms they could not apply, which the authors attribute partly to the sample being working adults rather than MBA students.

## Why the authors call this a redesign, not a speedup
The paper places the work at the Modification stage of the [[samr-model|SAMR model]], arguing that automating generation, scoring, and feedback reconstructs the assessment activity rather than merely digitizing it. The strongest claim is about repetition: reusing one case invites memory and answer reuse, while a model can produce structurally equivalent but contextually different cases, which the authors say suppresses item bias in re-measurement. They see the format extending to STEM, nursing and medical, and [[legal-education|legal education]] settings. The counterweight: because LLM evaluation rewards logic and structure, students may drift toward [[ai-feedback-quality|model-friendly answers]] at the expense of depth, so the authors call for hybrid AI–human evaluation rather than replacement.

## What this means for practice
- **Instructors.** Give the scoring prompt worked examples from your own prior grading, not just a [[rubrics|rubric]]; criteria alone left the model over-penalizing answers human experts scored consistently.
- **Assessment designers.** Build the exemplar bank as a versioned artifact: the gap between 0.42 Q2 precision without examples and 1.00 with them is your design margin.
- **Administrators.** Price automation against the measured human cost: 138 minutes of expert scoring plus 30 minutes of consensus for 117 responses, and 860 minutes for feedback preparation, writing, and re-checking.
- **Researchers.** Treat perceived quality and learning as separate outcomes; persuasiveness and usefulness ratings say nothing about whether feedback changes later performance.

## Limitations
- Scoring accuracy depends on prompt design; the authors state that its robustness to changes in context and task characteristics still has to be verified.
- Only STP analysis was tested, so expansion to other frameworks still required evaluation despite the cross-disciplinary argument.
- The study used a single model, OpenAI's GPT-4o, which the authors note may behave differently from other LLMs; robustness across models was left to future work.
- Feedback effects were not followed up: whether model feedback changes understanding or behavior needs a long-term, [[qualitative-research|qualitative]] study, and the feedback experiment analyzed 74 of 80 respondents.

## Citation
Takahashi, S., Yoshikawa, A., Kose, M., Suzuki, K., Inoue, C., Watanabe, Y., & Sawada, M. (2026). [Automating Constructive Assessment with Large Language Models: Toward Scalable and Repeated Evaluation of Practical Competence](https://arxiv.org/abs/2609.25790). arXiv:2609.25790.