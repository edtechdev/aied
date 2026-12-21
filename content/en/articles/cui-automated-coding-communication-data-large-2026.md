---
title: "Automated coding of communication data using large language models: a comparison of hierarchical and direct prompting strategies"
created: "2026-12-21T16:41:21-05:00"
updated: "2026-12-21T16:41:21-05:00"
published: "2026-03-06"
type: article
authors: ["Wenju Cui", "Jiangang Hao", "Yang Jiang", "Patrick C. Kyllonen", "Emily Kerzabi"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1764154"
source_url: "https://doi.org/10.3389/feduc.2026.1764154"
evidence_context: educational
page_kind: [evaluation]
research_method: [experiment, secondary analysis]
methods: [quantitative-research]
discipline: [learning sciences]
level: [adult learning]
audience: [assessment professionals, assessment designers, researchers, educational technology developers]
foundations: [human-ai-collaboration]
pedagogy: [collaborative-learning]
technology: [llm, prompt-engineering]
assessment: [automated-assessment, educational-measurement]
sources: ["raw/papers/cui-automated-coding-communication-data-large-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [assessment-validity, automated-assessment, cognitive-load-theory, collaborative-learning, educational-measurement, human-ai-collaboration, human-in-the-loop-ai, llm, prompt-engineering, qualitative-research]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Cui et al. (2026) ask whether a [[llm|large language model]] can apply a fine-grained coding framework to communication data as reliably as trained human raters, and whether it gains from the same hierarchical decomposition that helps people. The setting is [[automated-assessment|automated assessment]] of [[collaborative-learning|collaborative learning]] talk: chat turns from three collaborative problem-solving tasks, already coded by two human raters with adjudication, were recoded by GPT-4o under three strategies. One direct strategy assigns the subcategory in a single step; two hierarchical variants ask the model to name the main category first, either inside one combined prompt or across two rounds. The comparison belongs to a growing literature on [[human-ai-collaboration|human-AI collaboration]] in qualitative coding, where models are expected to slot into workflows that [[educational-measurement|educational measurement]] already validates. Agreement with the human standard was computed with Cohen's Kappa and modeled with mixed-effects logistic regression. Across a framework of five main categories and seventeen subcategories, all strategies reached agreement in the range of human-to-human reliability, and direct prompting was consistently strongest. Two-step hierarchical prompting suffered when an early main-category error constrained later subcategory choices. The findings rest on one model version, one framework and one [[prompt-engineering|prompt]] design.

## Key Findings

1. ChatGPT-based coding approached trained human raters at the subcategory level closely enough to be practical for large communication datasets.
2. Direct prompting, which assigns the subcategory in one step, produced the highest agreement with the human reference standard.
3. Single-step and two-step hierarchical prompting agreed with human coding at nearly identical overall levels.
4. Splitting main-category and subcategory decisions into two rounds let early errors distort later labels, a risk direct prompting avoided.
5. Neither hierarchical variant showed a consistent advantage over the other, and neither matched direct prompting within any task.
6. Negotiation talk was harder for both human raters and the model than the other two tasks.
7. Treating prompting-strategy effects as task-specific improved model fit only modestly, so the direct-prompting advantage behaves like a general effect.

## Design and data

The study reuses communication data from three collaborative problem-solving tasks: Decision-Making, Negotiation, and Letter-to-Number. Each session put four participants in a text chat for approximately 40 min; the analyzed samples contained 2,940, 2,538, and 3,001 chat turns. Two trained human raters coded every turn independently, and disagreements were adjudicated to a final code that served as the reference standard. The framework held five main categories and seventeen subcategories. GPT-4o (version 2024-05-13) ran at a temperature of 0 with a fixed seed, and each prompt carried category definitions plus roughly 10 expert-created examples. The single-step prompt required a main category and then a subcategory in one pass; the two-step version ran two rounds. Agreement was summarized with Cohen's Kappa and tested with mixed-effects logistic regression with random intercepts for person and turn.

## Evidence on agreement

Across all 8,479 chat turns, direct prompting reached a Kappa of 0.591, against 0.573 for two-step and 0.574 for single-step hierarchical prompting, while the two human raters reached 0.582 with each other. Human-to-human agreement ranged from 0.446 in Negotiation to 0.637 in Decision-Making, and ChatGPT-based agreement ranged from 0.508 to 0.622. In Negotiation, where human raters agreed least, all three machine strategies exceeded the human pair (0.508, 0.529, and 0.542 against 0.446). In the main-effects model, direct prompting beat two-step hierarchical prompting with a log-odds of 0.162 (z = 3.41, p < 0.001). The hierarchical variants did not differ from each other (log-odds = 0.001, p = 0.98). Allowing strategy effects to vary by task improved fit only modestly (ΔAIC = 16.7); the only significant interaction involved single-step hierarchical prompting in Letter-to-Number (log-odds = −0.445, p < 0.001).

## Why hierarchical decomposition backfired

For human raters, grouping fine-grained codes under a few main categories eases the load on working memory, an idea the paper ties to [[cognitive-load-theory|cognitive load theory]]. The two-step design tested whether a model gains the same benefit; it did not. Main-category coding was imperfect, and the confusion matrices show those misclassifications constrained the subcategory labels assigned in the second round. Because the second round only considered subcategories inside the predicted main category, a turn placed in the wrong branch could not recover its correct label. Single-step hierarchical prompting avoided that dependency but still spent capacity on an intermediate decision that added nothing. The authors contrast this with prompt chaining studies whose decomposed constructs were independent rather than nested: decomposition pays off only when stages do not cascade errors. It also matters for [[human-in-the-loop-ai|human-in-the-loop]] pipelines that pre-code dialogue for [[qualitative-research|qualitative analysis]] or collect [[assessment-validity|validity evidence]].

## What this means for practice

- **Assessment professionals.** When coding large volumes of communication data with a general-purpose model, prompt for the subcategory directly; hierarchy added no accuracy, and the two-round version let early mistakes spread.
- **Researchers.** Model agreement with random intercepts for person and turn, as this study did, because the same turns are coded under several strategies.
- **Assessment designers.** If a two-step pipeline is kept, budget for human review of main-category labels; a wrong branch assignment cannot be recovered downstream.
- **Educational technology developers.** Treat the prompting strategy as a measurable default: matched prompts showed an approximately 18% difference in the odds of agreement, so [[educational-technology-developers|teams building educational tools]] should record and version the prompt chain.
- **Institutions.** Do not carry a coding configuration validated on one collaborative task to another; agreement varied by task more than by prompt detail.

## Limitations

- Only GPT-4o (version 2024-05-13) was tested, and more capable models could change the ranking.
- Error propagation is a property of the specific two-step prompt design, not of LLM coding generally; better multi-stage reasoning might insulate subcategory decisions.
- Three collaborative tasks and one hierarchical framework limit generalizability to other discourse domains and codebooks.
- Prompts relied on roughly 10 expert-created examples.
- Agreement was measured against a human reference standard built from two raters plus adjudication; no quality criterion beyond agreement was used.

## Citation

Cui, W., Hao, J., Jiang, Y., Kyllonen, P. C., & Kerzabi, E. (2026). [Automated coding of communication data using large language models: a comparison of hierarchical and direct prompting strategies](https://doi.org/10.3389/feduc.2026.1764154). Frontiers in Education, 11, 1764154.
