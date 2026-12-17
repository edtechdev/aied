---
title: "Large language models approach human expert performance in coding self-regulated learning strategies"
created: "2026-12-17T09:28:41-05:00"
updated: "2026-12-17T09:28:41-05:00"
type: article
authors: ["Matúš Brziak", "Kamila Urban", "Veronika Hein", "Marek Urban"]
venue: "Computers & Education"
published: "2027"
source_url: "https://doi.org/10.1016/j.compedu.2026.105822"
doi: "10.1016/j.compedu.2026.105822"
sources: ["raw/papers/brziak-llm-coding-srl-strategies-2027.md"]
source_depth: full text
confidence: medium
evidence_context: educational
page_kind: [evaluation]
research_method: [secondary analysis]
level: [adult learning]
audience: [researchers, assessment professionals, assessment designers, learning analytics designers, educational technology developers]
pedagogy: [self-regulated-learning, metacognition, motivation]
technology: [llm, generative-ai]
assessment: [educational-measurement, assessment-validity]
methods: [quantitative-research, research-methods-aied, ai-ed-evaluation]
foundations: [human-ai-collaboration]
ethics: [ai-use-disclosure]
discipline: []
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-17"
    agent: hermes-agent
verified: [citation, numbers]
---

> **Synthesis:** Brziak, Urban, Hein, and Urban (2027) tested whether several [[llm|large language models]] could code [[self-regulated-learning|self-regulated learning]] strategies from open-ended vignette responses as reliably as trained human raters. In data from employed U.S. adults who answered two workplace learning vignettes, trained raters coded six responses per person for cognitive, [[metacognition|metacognitive]], [[motivation|motivational]], and emotion-regulation strategies. Across repeated runs the five [[generative-ai|generative AI]] models were highly stable, but agreement with human coding was moderate: two models came closest to the human-raters' threshold, while three were lower. Four of the five models predicted problem-solving performance about as well as human codes, and no model added predictive value beyond human coding. The authors argue that LLM coding can make qualitative [[educational-measurement|educational measurement]] more scalable and less dependent on [[self-report-measures|self-report]], while cautioning that [[assessment-validity|predictive validity]] depends on the coding scheme, strategy type, model, and population. The study is a secondary analysis of a small adult sample and measures what people say they would do, not what they do.

## Key Findings

1. **The models were highly stable across repeated runs.** When a subset was recoded three times with identical settings, every model produced consistent scores, with the weakest still above 0.85.
2. **Agreement with human coders was moderate.** Human-to-human agreement was higher than any model's, and only the top two models came close to the human threshold; the other three fell below it.
3. **Agreement depended on the strategy.** Raters agreed more on frequent, concrete strategies such as rehearsal and peer learning and less on rarer or conceptually harder categories such as critical thinking and maladaptive emotion regulation.
4. **Four models predicted problem-solving performance about as well as human codes.** Human-coded strategies explained a third of the variance in a written problem-solving task; the models explained a bit less, and four of the five differences were not statistically distinguishable.
5. **No model added unique predictive value.** Once human codes were in the model, no LLM added significant explanatory power; human codes added significant value beyond two models.
6. **LLM coding was far cheaper and faster.** Human coding took roughly 38 hours; two models completed the task in about 3 hours at a tiny fraction of the cost.
7. **The human benchmark was trained undergraduates, not domain experts.** The three coders were second-year psychology students; the study compares models with a modest human reference rather than expert consensus.

## Two workplace vignettes and fourteen strategies

The human data came from a qualitative assessment study of adults' learning strategies. Of 180 employed U.S. adults recruited through Prolific, 33 were excluded after quality review, leaving 147 participants (72 men, 72 women, 3 identifying as other; mean age 41.6 years, SD 11.5). The exclusions included 27 participants whose open-ended responses were judged likely AI-generated, 5 who failed an attention check, and 1 who gave low-effort responses. Each participant read two vignettes about a colleague facing a learning challenge: one needed to acquire information to manage a new project under a tight deadline, and one had to complete mandatory annual learning hours without compromising work performance. For each vignette, participants advised what the colleague should do before, during, and after learning. That produced six open-ended responses per participant.

The coding scheme covered 14 strategy categories drawn from self-regulated learning theory: four [[metacognition|metacognitive]] strategies (planning, monitoring, regulation, evaluation), five cognitive strategies (rehearsal, elaboration, organization, critical thinking, peer learning), three motivational-regulation strategies (interest enhancement, goal-based strategies, environmental control), and two emotion-regulation strategies (adaptive and maladaptive). Three trained second-year undergraduate psychology students independently coded a 10% subset; their [[assessment-validity|inter-rater reliability]] was ICC(2,1) = 0.76. They did not reconcile disagreements. The remaining 90% was divided equally among them, with each rater coding an additional 30%.

Five LLMs coded the same responses through OpenRouter on August 17, 2025: Claude Opus 4.1, DeepSeek R1, Gemini 2.5 Pro, Gemma-3-27B, and GPT-5 Thinking. All used the same prompt and input format, with temperature set to 0, no fine-tuning, and no external retrieval. Each participant response was processed independently to avoid conversational carryover. The prompt and code are publicly archived at the OSF project the paper references.

## Stable codes, moderate agreement

Across three repeated runs on a random 20% subset, every model produced stable scores. Intra-rater reliability ranged from 0.87 for DeepSeek R1 to 1.00 for Gemma-3-27B; Claude Opus 4.1 reached 0.99, and GPT-5 Thinking and Gemini 2.5 Pro reached 0.94. On this criterion, the models were dependable: the same input yielded nearly the same codes under fixed settings.

Agreement with human coding was less impressive. Across the full sample, ICC(2,1) ranged from 0.58 to 0.71. GPT-5 Thinking (0.71) and Gemini 2.5 Pro (0.70) had the highest alignment; DeepSeek R1 (0.63), Claude Opus 4.1 (0.60), and Gemma-3-27B (0.58) followed. The human benchmark was 0.76, with a lower confidence bound of 0.73. Bootstrap comparisons found that GPT-5 Thinking and Gemini 2.5 Pro were not statistically different from that lower bound, whereas the other three models were significantly below it. The authors are careful to say that this is not formal evidence of equivalence.

Agreement also varied sharply by strategy. It was stronger for frequent and concrete categories such as rehearsal and peer learning, and weaker for rare or conceptually ambiguous ones such as critical thinking and maladaptive emotion regulation. The paper cannot tell whether those disagreements reflect lower model accuracy, ambiguity in the human coding framework, or a pattern humans missed. That uncertainty matters for anyone planning to use model codes as a substitute for judgment: a single overall agreement coefficient hides where the errors concentrate.

## Prediction and cost

The stronger result is predictive. A regression using the 14 human-coded strategies explained 33% of the variance in a separate written problem-solving task. Models reached 29% (Gemma-3-27B), 28% (Claude Opus 4.1), 27% (GPT-5 Thinking), 23% (Gemini 2.5 Pro), and 21% (DeepSeek R1). Bootstrap comparisons found four of the five model-based models statistically indistinguishable from the human-coded model; only DeepSeek R1 was significantly lower. GPT-5 Thinking also reproduced the human weighting pattern most closely.

Incremental-validity tests were less flattering. Once human codes were included, no LLM added significant predictive value. In the other direction, human codes added significant variance beyond DeepSeek R1 and Gemini 2.5 Pro, but not beyond Claude Opus 4.1, Gemma-3-27B, or GPT-5 Thinking. The models therefore look like approximations to the human signal, not an independent source of extra signal. That is a useful result for [[human-ai-collaboration|human-AI collaboration]]: the value of LLM coding in this study is speed and cost, not a capability humans lack.

Those economics are dramatic. Human coding took approximately 38 hours and 480 USD. GPT-5 Thinking finished the same task in about 3 hours at 4.27 USD; Claude Opus 4.1 took about 3 hours at 23.14 USD. The study did not test fine-tuned models or layered hybrids, so the comparison is between a prompted general model and manual coding, not a full cost-effectiveness analysis of assessment systems. Still, if the validity target is a human-coded reference, the operational case for using LLMs to pre-code or assist is clear.

## What the LLM can and cannot stand in for

The authors frame the contribution as a way to reduce reliance on [[self-report-measures|self-report questionnaires]], which are vulnerable to self-perception biases, social desirability, and inconsistent internal standards. Open-ended vignettes elicit more specific accounts of what learners would do, and LLMs make the coding of those accounts cheaper. The paper's results support that move for research and program evaluation, but with a specific scope: the codes reflect strategy knowledge and the ability to articulate it in English, not observed regulation during an actual learning task.

That boundary appears in the authors' own limitations. The total score for each strategy runs from 0 to 3 across the before, during, and after phases of each vignette, so it records breadth across phases rather than a process trajectory. The advisory format may also invite normatively appropriate answers rather than what participants would really do. The authors explicitly distinguish this approach from think-aloud protocols, tutoring transcripts, and trace data, and they do not claim to have demonstrated real-time scaffolding or personalized feedback. Their discussion of personalized feedback and multimodal assessment is a direction for future work, not a tested outcome.

The paper ends with a call for minimum reporting standards for AI-driven educational assessment: document the model version, exact prompt, and decoding parameters; publish open benchmarks; and avoid treating model codes as interchangeable with human judgment. That is a reasonable professional norm for a field where proprietary models change without notice, and it connects to [[ai-use-disclosure|AI-use disclosure]] in research and [[automated-assessment|automated assessment]] more broadly.

## What this means for practice

- **Researchers.** Use LLM coding to scale open-ended SRL measures only after checking agreement on your own coding scheme. Report reliability by strategy, not just an overall coefficient, and keep human-coded validation samples.
- **Assessment designers.** Treat LLM codes as a screening or pre-coding layer, not as a final measure of a learner's regulatory skill. Use them when the task matches the validation set: written responses coded against an explicit taxonomy.
- **Learning analytics designers.** Do not assume that stable model output is valid output. The models in this study were highly repeatable yet only moderately aligned with human coders, so run drift and agreement checks after model or prompt changes.
- **Instructors.** A plausible use is to prompt students to plan and reflect in writing, then discuss missing strategies in class. The study did not test that intervention, so start with low-stakes formative uses and keep students in the loop.
- **Educational technology developers.** Do not build automated feedback on model codes without an agreement check against human coders on your own task. Treat the model as a fast first pass that teachers and students can review, not as a substitute for judgment.

## Limitations

- The human reference standard was three trained second-year undergraduate psychology students, not domain experts. Their agreement was 0.76, so the title's "human expert performance" outruns the benchmark; no expert consensus was measured.
- The sample was 147 employed U.S. adults responding in English to two advisory vignettes from one dataset, which limits generalization to other languages, cultures, students, and classroom tasks. The 27 participants excluded for likely AI-generated responses were removed by manual judgment, a rule not independently validated.
- The study used one finalized prompt, one set of decoding settings, and five purposively selected models. Model updates, prompt changes, or fine-tuning could change the results.
- Strategy scores collapse the before, during, and after phases, and vignettes measure stated strategies rather than observed behavior. The study does not test learning outcomes or real-time feedback.
- The analyses did not correct for multiple comparisons or test formal equivalence, and the authors caution against treating predictive similarity as proof that models and humans code the same construct.
- No model added significant variance beyond human codes, which limits claims that LLM coding captures a distinct or superior construct.

## Scope and open questions

The paper evaluates automated coding of self-regulated learning strategies in written vignette responses, not automated grading of student work or live regulation support. It leaves open whether these results hold for actual student populations, non-English responses, process data such as think-alouds and logs, and multimodal traces. It also leaves open how to combine human and LLM coding efficiently, how to audit strategy-level errors, and whether model codes can support personalized feedback without creating new validity problems. The authors' proposed reporting standards are a starting point for answering those questions.

## Citation

Brziak, M., Urban, K., Hein, V., & Urban, M. (2027). [*Large language models approach human expert performance in coding self-regulated learning strategies*](https://doi.org/10.1016/j.compedu.2026.105822). *Computers & Education, 260*, 105822.
