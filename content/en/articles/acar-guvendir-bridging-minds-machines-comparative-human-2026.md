---
title: "Bridging minds and machines: a comparative study of AI and human rater agreement and reliability in educational assessment"
created: "2026-12-21T14:19:29-05:00"
updated: "2026-12-21T14:19:29-05:00"
published: "2026-03-17"
type: article
authors: ["Meltem Acar Güvendir", "Abdullah Faruk Kılıç", "Emre Güvendir", "Tugay Kaçak"]
venue: "Education and Information Technologies"
doi: "10.1007/s10639-026-13949-7"
source_url: "https://doi.org/10.1007/s10639-026-13949-7"
evidence_context: educational
page_kind: [evaluation]
research_method: [design and evaluation study]
methods: [quantitative-research]
discipline: [teacher education]
level: [higher ed, undergraduate]
audience: [assessment professionals, instructors, researchers]
pedagogy: [cognitive-load-theory]
technology: [generative-ai, llm]
assessment: [educational-measurement, rubrics]
sources: ["raw/papers/acar-guvendir-bridging-minds-machines-comparative-human-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [assessment-validity, automated-assessment, cognitive-load-theory, educational-measurement, generative-ai, human-in-the-loop-ai, llm, prompt-engineering, quantitative-research, rubrics]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Acar Güvendir et al. (2026) compare interrater reliability and interrater agreement across two human raters and two [[llm|large language models]], ChatGPT-4 and Gemini, scoring the same Turkish-language responses. Third-year [[undergraduate-education|undergraduates]] in a primary [[teacher-education|teacher education]] program answered an open-ended item and a single best answer item on a measurement and evaluation midterm; all four raters applied shared [[rubrics|rubrics]], and the [[generative-ai|generative AI]] models were calibrated only through rubric-aligned, few-shot prompting. In a [[quantitative-research|quantitative]] comparison of agreement and reliability coefficients, the automated pair agreed and correlated more strongly on the open-ended item, while the human pair held a slight edge on the structured item. This task-dependent crossover, which the authors interpret through [[cognitive-load-theory|cognitive load theory]] and dual process accounts, held across several [[educational-measurement|measurement]] indices. Mean scores also diverged, with both models grading the open-ended responses more generously than the humans. The authors stress that consistent rubric application is not evidence of assessment validity, and that prompt sensitivity, bias, and extended use remain untested.

## Key Findings

1. Automated raters showed higher agreement and reliability than humans on the open-ended item, with the two models the most consistent pair.
2. Human raters showed slightly higher agreement and reliability than the model pair on the single best answer item.
3. The strongest pair reversed between item types, and the pattern held across all four agreement and reliability indices.
4. Both models graded the open-ended responses more generously than either human rater.
5. Mean scores were closer on the single best answer item, though the models still differed from each other and from one human rater.
6. Humans needed far longer to score the open-ended responses than the structured ones, while the models scored both evenly.

## Task structure and the crossover in consistency

The open-ended item was scored with a holistic rubric built around Bloom's Taxonomy on a 0 to 5 scale. Read in the order intraclass correlation, Robinson's A, Gwet's AC2, and Spearman's rho, overall consistency was weak at 0.25, 0.48, 0.48, and 0.33, but the Gemini and GPT pair stood apart at 0.71, 0.82, 0.42, and 0.43, above the human pair at 0.67, 0.43, 0.33, and 0.31. On the single best answer item, scored with an analytic rubric, overall consistency rose to 0.83, 0.86, 0.80, and 0.76, and the human pair led at 0.92, 0.91, 0.83, and 0.84, ahead of the models at 0.86, 0.81, 0.82, and 0.67.

Mean scores differed too. On the open-ended item GPT averaged 2.76 and Gemini 2.61, against 1.92 and 1.57 for the humans, with a significant Friedman test (χ²(3) = 21.22, p < 0.001) but a slight effect (Kendall's W = 0.15). On the structured item the means ran from 2.38 to 2.88 (χ²(3) = 20.32, p < 0.001, W = 0.10). The humans spent 234.6 minutes on the 46 open-ended responses and 96.6 minutes on the 69 structured responses.

## Theoretical lenses and the limits of agreement

The authors explain the crossover through task structure. Open-ended prompts demand integration of conceptual understanding, application, solution quality, and critical reflection, while single best answer prompts reduce judgment to rule-based classification. [[cognitive-load-theory|Cognitive Load Theory]] treats the former as high in intrinsic load, Dual Process Theory casts it as needing slower analytical processing, and Cognitive Bias Theory predicts leniency and severity effects when attention is strained. Models apply criteria uniformly and do not tire, so they hold steadier on the ambiguous item.

The caveats are explicit: cognitive load was not measured, the frameworks are interpretive lenses, and consistency is not accuracy. Agreement can coexist with construct underrepresentation, and the open-ended item has no fixed correct answer, so the coefficients show how consistently criteria were applied rather than whether judgments were right. That places the work with psychometric research on rater behavior rather than validation, and it warns against reading agreement as [[assessment-validity|assessment validity]].

## Prompting, scope, and the study's contribution

Calibration lived entirely in the prompt: six annotated exemplars for the open-ended item, four worked examples for the structured item, fixed templates, and single-pass scoring with no recalibration. The results are therefore a property of this [[prompt-engineering|prompting]] setup, not of the models in general. The contribution is the item-type contrast in Turkish, a setting little covered in English-language scoring research. For deployment the authors favor [[human-in-the-loop-ai|human oversight]] for initial scoring, triage, or flagging, with human judgment for borderline cases, noting that rubric clarity and task structure may matter as much as rater choice in any [[automated-assessment|automated assessment]] plan.

## What this means for practice

- **Assessment professionals.** Treat agreement as evidence about consistency, not validity: an item with no fixed answer can yield clean coefficients while the rubric still underrepresents the intended outcomes.
- **Instructors.** Match scorer to task. Trained humans matched or beat the models on the structured item; on open-ended responses, models can serve as a first pass that frees time for moderation.
- **Assessment designers.** Invest in rubric clarity before choosing a scorer; the authors argue that criteria and task structure shape consistency at least as much as rater type.
- **Researchers.** Report several indices alongside mean differences and effect sizes, and test prompt sensitivity across more than one scoring round.

## Limitations

- Small, homogeneous sample: 73 third-year undergraduates from one department and one course, with 46 answering the open-ended item and 69 the structured one.
- One item per format, so extended essays, case analyses, and problem-solving tasks were not covered.
- Two human raters and two models, run once each with fixed prompts and no recalibration, so stability across runs and model families is unknown.
- Cognitive load was not measured, and the theoretical frameworks were not tested causally.
- Consistency was examined without accuracy or validity evidence, and possible bias from language style, cultural references, or unconventional response structure was not systematically studied.

## Citation

Acar Güvendir, M., Kılıç, A. F., Güvendir, E., & Kaçak, T. (2026). [Bridging minds and machines: a comparative study of AI and human rater agreement and reliability in educational assessment](https://doi.org/10.1007/s10639-026-13949-7). Education and Information Technologies, 31(11), 3781-3804.
