---
title: "Feature Engineered and Language Models: Resource Versus Performance Trade-Offs in Assessing Students' Science Explanations"
created: "2026-12-15T10:02:30-05:00"
updated: "2026-12-15T15:30:00-05:00"
type: article
published: "2026-12-14"
authors: ["Karumbaiah, S.", "Ganesh, A."]
venue: "Journal of Computer Assisted Learning, 43(1), e70373"
source_url: "https://doi.org/10.1002/jcal.70373"
doi: "10.1002/jcal.70373"
sources: ['raw/papers/karumbaiah-feature-engineered-language-models-science-explanations-2026.md']
confidence: high
evidence_context: educational
page_kind: [evaluation]
research_method: [secondary analysis]
audience: [instructors, researchers, educational technology developers, assessment designers]
level: [middle school, k 12]
discipline: [science education]
technology: [llm, llm-training-and-fine-tuning]
pedagogy: []
assessment: [automated-assessment, formative-assessment, assessment]
methods: [quantitative-research]
foundations: []
ethics: [privacy]
institutions: []
contributors: [editor]
source_depth: full text
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-15"
    agent: hermes-agent
---

> **Synthesis:** Karumbaiah and Ganesh (2026) compare nine approaches to [[automated-assessment|automated assessment]] of [[secondary-education|middle school]] students' written explanations in a roller-coaster [[science-education|science]] unit. Fine-tuned RoBERTa, one of six [[llm|language model]] configurations, outperformed three feature-engineered classifiers and the other five language model configurations on all six concepts. The authors read the result as a resource trade-off rather than a winner: [[llm-training-and-fine-tuning|supervised fine-tuning]] demands expert-annotated data and ties the model to the annotated task, while prompting adapts with a handful of examples but loses more than 0.3 F1. Feature-engineered models remained the strongest fallback on several concepts, and few-shot prompting reached usable accuracy without any training data while its F1 stayed poor. Error patterns also shifted with supervision: prompted models over-predicted acceptable explanations, whereas supervised models missed more of them. The intended use is [[formative-assessment|formative assessment]] that gives teachers evidence and an optional spot check, not an [[assessment|assessment]] system that grades students in their place. The authors call for testing prompt-based predictions against labeled data before classroom use.

## Key Findings

1. **Supervised fine-tuning won on every concept.** Fine-tuned RoBERTa beat all eight other models on all six content units, topping both F1 and accuracy, while no rival was consistently second.
2. **Feature-engineered models were the strongest fallback.** Simple classifiers using hand-designed features were second best on four concepts and needed only a personal computer to train.
3. **Prompting traded accuracy for flexibility.** Few-shot prompting scored above chance without training data, but its F1 lagged behind fine-tuned RoBERTa, the authors estimate, by more than 0.3.
4. **More elaborate prompts did not reliably help.** Chain-of-thought led on two concepts and was marginal on two others, zero-shot led on the remaining pair, and few-shot examples did not consistently help.
5. **Fine-tuning a large model was not a shortcut.** Fine-tuned Llama did not approach RoBERTa's scores and varied widely across data folds; the authors blame training data too small for its size.
6. **Errors shifted with supervision.** Prompted models over-called acceptable sentences, producing more false positives than false negatives, while supervised classifiers made the opposite error and missed correct explanations.
7. **The design goal is teacher support, not replacement.** The authors frame the classifier as evidence for a teacher dashboard, where teachers can choose an in-person spot check.

## A roller-coaster unit and nine models

The study analyzes essays from a 12-week design-based roller-coaster unit (50 minutes per day) in regular science classes. Students worked in teams of three to four, read background in the CoMPASS e-textbook, ran trials in an online simulation and wrote a design essay explaining the physics with data before revising after feedback. Three eighth-grade science teachers and 238 consented students from two semi-rural [[k-12|K-12]] Midwestern districts took part (96 students in one district; 80 and 62 in the other); the population was around 80%–85% white. Of the 238 students, 175 submitted both essays, giving 350 essays.

The analysis targets six content units (CU0–CU5) on height and potential energy, energy transformation, total energy, conservation of energy, hill height relative to the initial drop, and mass. Two coders marked acceptable definitions in 10% of essays (Cohen's kappa = 0.768), and one author coded the rest after resolving disagreements. The team extracted roughly 200 acceptable definitions per unit, sampled 900 unacceptable sentences across similarity clusters, and kept 1,109 sentences per unit across the five cross-validation folds (144 to 229 acceptable depending on the unit).

Nine models ran on the same folds: three feature-engineered classifiers (logistic regression, decision tree, XGBoost) with hand-designed features, and six language-model configurations — zero-shot, few-shot and chain-of-thought prompting of Llama 3 8B, LoRA fine-tuning of Llama 3, RoBERTa fine-tuned for textual entailment (RTE), and fine-tuned RoBERTa-large. This [[quantitative-research|quantitative]] case study treats F1 as primary and accuracy as secondary. Everything ran locally on one Nvidia A40 GPU; open models were chosen partly to protect student [[privacy|privacy]].

## Fine-tuned RoBERTa leads, feature models follow

Fine-tuned RoBERTa won every concept, with F1 from 0.861 (CU1) to 0.921 (CU5), 0.940 on CU3, and accuracy from 0.944 to 0.983; the text reports accuracy over 95% throughout, though Table 4 shows CU4 at 0.944. Second place varied: logistic regression led the rest on CU0 and CU2 (0.709 and 0.753), XGBoost on CU3 and CU4 (0.820 and 0.792), chain-of-thought Llama 3 on CU1 (0.713, competitive within fold variation), and RoBERTa RTE on CU5 (0.770), which the authors say suits entailment because CU5 concerns comparisons. Feature models were solid rather than spectacular: F1 ran from 0.521 for a decision tree to 0.852 for logistic regression, they took second on four units, and they trained on ordinary computers, needing no GPU, with decisions visible through coefficients or rules.

Prompting was mixed. Few-shot Llama 3 reached accuracy of 0.749 to 0.846 without supervision, but F1 of 0.304 to 0.515. Chain-of-thought was highest among Llama 3 conditions on CU1 and CU5 and marginal on CU0 and CU4; zero-shot led on CU2 and CU3. LoRA fine-tuning of Llama 3 did not rescue it: F1 of 0.273 to 0.671, with fold standard deviations up to 0.42, attributed to training data too small for an 8-billion-parameter model.

## Where the models disagreed with each other

Confusion matrices summed across the six units show the two families erring in opposite directions. Few-shot prompted Llama 3 made 878 false positives against 541 false negatives, often accepting sentences that were not acceptable definitions; XGBoost and fine-tuned RoBERTa flipped that pattern, missing more acceptable explanations than they invented. The difference matters for formative use: a false positive tells a teacher a student explained an idea when they did not, while a false negative hides a correct explanation.

RoBERTa alone succeeded on paraphrased or simplified wording semantically close to prototypical definitions (for example, "the energy is going to be more fast"), on sentences mixing several concepts, and on ambiguous wording; the authors suggest simpler models may have relied on surface similarity to the rubric or familiar examples. The best prompted model's false negatives overlooked correct statements such as "energy can't be created or destroyed" or involved a mislabeled example or missing context; its false positives usually defined a different unit. Prompt-only models struggle to keep six related ideas apart, while supervised models draw the distinction better but can still miss valid explanations.

## The trade-off between performance and resources

The main contribution is Figure 3's four-dimensional comparison: performance (average F1 across six units), ease of development, data resources and computational cost. Fine-tuned RoBERTa and feature models both need large annotated datasets, but feature models train on a standard computer while RoBERTa typically needs a GPU. Fine-tuned Llama 3 needs several advanced GPUs plus quantization or parameter-efficient methods, and did not pay off here. Prompted models deploy easily with little or no annotated data, but cost more inference compute as prompts grow (chain-of-thought above zero-shot) and more than 0.3 F1. RoBERTa RTE sits between: low data and compute, more development work to map entailment predictions to labels.

If the task is stable and labels exist, supervised fine-tuning performs best but locks the model to the annotated task; any redefinition means re-annotation and retraining. If the task will change often and labels are scarce, prompting trades accuracy for flexibility. Feature engineering remains a middle path: high annotation need, low compute, readable decisions.

Outside the four axes, feature models are interpretable through coefficients and rules while RoBERTa is harder to explain, a disadvantage in high-stakes assessment. Proprietary services raise data privacy and output-consistency risks; the authors chose local models to avoid both. They also flag toxicity, hallucination and cultural appropriateness for generated feedback, and call for bias analysis with the target population given the predominantly white sample. Their aim is a formative dashboard giving teachers per-student, per-unit evidence from writing and leaving them to choose an in-person spot check — not a grader that scores on their behalf.

## What this means for practice

- **Instructors.** Use a classifier to surface which explanations each student wrote, then verify a sample of flagged and unflagged sentences yourself; the output is evidence for your judgment, not a grade.
- **Assessment designers.** Before paying for fine-tuning, train a feature-engineered baseline on a small labeled sample and compare its F1 with a prompted model; it is often competitive and easier to inspect.
- **Educational technology developers.** Budget for annotation, not just modeling: the strongest option was the one most tightly coupled to its labeled task, and local open models keep student data in-house.
- **Administrators.** Fund a bias and fairness check on your own student population, and set the expectation that the tool informs teachers rather than producing final grades.

## Limitations

- One roller-coaster energy unit, one dataset and three teachers in two semi-rural Midwestern districts with students around 80%–85% white; results may not transfer to other topics or populations.
- Only open, local models were tested — an 8-billion-parameter Llama 3 in 4-bit precision and RoBERTa-large; compute capped comparisons at 8B, and closed frontier models or a 70B model might differ.
- Only 10% of essays were double-coded (kappa = 0.768); the rest were single-coded and may reflect coder bias, and qualitative tables include a mislabeled example.
- Training sets were small (roughly 200 acceptable definitions per concept; 1,109 sentences per concept across five folds) and validated by cross-validation on the same data rather than an external sample; fine-tuned Llama 3 showed large fold-to-fold variance.
- The task detects acceptable sentence-level definitions; it does not score essays, generate feedback or measure learning, and the authors warn that rapid frontier-model change limits generalization.

## Citation

Karumbaiah, S., & Ganesh, A. (2026). [*Feature Engineered and Language Models: Resource Versus Performance Trade-Offs in Assessing Students' Science Explanations*](https://doi.org/10.1002/jcal.70373). Journal of Computer Assisted Learning, 43(1), e70373.
