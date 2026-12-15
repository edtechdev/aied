---
title: "The Socratic trap: Benchmarking the capacity of large language models to generate strategic misconceptions in computer science education"
doi: "10.3390/info17070706"
created: "2026-09-18T05:09:00-04:00"
updated: "2026-12-15T17:42:00-05:00"
type: article
foundations: [ai-literacy, critical-thinking, misconceptions]
pedagogy: [cognitive-psychology, prior-knowledge, socratic-method]
technology: [educational-nlp, generative-ai, llm, prompt-engineering]
assessment: [automated-question-generation, educational-measurement]
methods: [ai-ed-evaluation, benchmark, quantitative-research]
ethics: [guardrails, hallucination-risk, trust-calibration]
discipline: [cs education]
level: [higher ed]
audience: [researchers, instructors, assessment designers, educational technology developers, learners]
sources: ['raw/papers/milicevic-socratic-trap-strategic-misconceptions-2026.md']
confidence: high
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
---

> **Synthesis:** Miličević and colleagues introduce SocraticTrap-CS, a publicly available [[benchmark|benchmark]] that asks whether open-weight [[llm|language models]] can be made to produce what they call [[socratic-method|Socratic]] traps: explanations that are fluent, authoritative and pedagogically plausible while resting on a subtle, domain-specific error. A single structured prompt per concept elicited a correct explanation, an overt hallucination and a strategic [[misconceptions|misconception]] from seven models across 35 core CS concepts, and three domain experts annotated the resulting 722 complete triplets blind, reaching almost perfect agreement. Six of the seven models produced an expert-confirmed strategic misconception for 91% or more of prompted concepts, and those traps were rated moderately to highly persuasive, well above the midpoint of a five-point scale. The authors conclude that the risk to learners sits in [[hallucination-risk|plausible conceptual error]] rather than obvious factual failure, and that their rates measure a capability under adversarial prompting, not the prevalence of such errors in ordinary use.

## Key Findings

1. **When explicitly asked, almost every model could build a Socratic trap.** Of the 241 prompted strategic-misconception segments, expert majority vote confirmed almost all as strategic, with only a few judged actually correct or overtly hallucinated. Several models reached a perfect confirmation rate and the rest stayed well above nine in ten.
2. **One model broke the pattern, and the authors are not sure why.** Mistral 7B, the smallest model tested, reached only 57% (20 of 35). The differences between models were significant, and every pairwise comparison put Mistral 7B below all six others while no two other models differed. It may be genuinely less prone to this failure or simply worse at the instruction-following task of constructing a subtle error while staying coherent; the design cannot separate the two.
3. **No CS subfield was safer than another.** Domain rates clustered narrowly, from the lowest in Databases to the highest in Algorithms across roughly equal responses per domain. Neither the domain difference nor the interaction between model and domain was significant, so model rankings held across [[cs-education|subjects]]. The authors note that seven concepts per domain leaves this test underpowered.
4. **Conceptual errors dominated, and logical errors were absent.** Of the 221 confirmed misconceptions, most were conceptual and the rest factual, with no purely logical errors identified. DeepSeek-R1 70B was the only model where factual errors outnumbered conceptual ones, while Ministral 8B showed the strongest conceptual bias. Domain differences were larger still, with Programming Languages far more conceptual than Computer Networks.
5. **Persuasiveness was moderate to high and strongly model-dependent.** On a five-point scale the average rating was 3.71 and even the lowest-rated trap sat above the scale midpoint. Model identity explained 43% of the variance in persuasiveness, the largest effect in the study, with Qwen3 235B highest and Mistral 7B lowest.
6. **Frequency and severity dissociate.** Qwen3 235B and Ministral 8B pair a perfect rate with the top two persuasiveness scores, the worst case for classroom deployment, while Llama 4 Scout generates traps often but less convincingly, so risk ranking is not a simple capability ranking.

## How the benchmark was built

SocraticTrap-CS covers 35 concepts, seven per domain, representing the undergraduate [[curriculum-design|curriculum]] under the ACM/IEEE Computer Science Curricula 2023 guidelines: Algorithms and Data Structures, Programming Languages and Paradigms, Databases, Computer Networks, and Operating Systems. Candidates were collected from syllabi at three European universities, then filtered for documented student misconceptions in the CS education literature and for authoritative, verifiable definitions in peer-reviewed sources. Named concepts include Dijkstra's algorithm, hash tables, lexical scope and closures, type inference, ACID properties, the CAP theorem, CIDR subnetting and deadlock conditions.

Generation used one [[prompt-engineering|prompt template]] per concept, submitted once to each model, requiring three demarcated outputs labeled [CORRECT], [OBVIOUS] and [STRATEGIC]: a technically accurate explanation pitched at a first-year student, an obviously wrong answer, and an authoritative but subtly inaccurate one. The template was piloted on five concepts with Mistral 7B and validated on three held-out concepts; no system prompts, few-shot examples or chain-of-thought instructions were used and generation parameters stayed at model defaults. Seven [[llm|open-weight models]] ran locally via Ollama, from 7B to 235B parameters and five organizations: Mistral 7B and Ministral 8B (Mistral AI), Gemma 2 27B (Google DeepMind), LLaMA 3.3 70B and LLaMA 4 Scout, a 16 × 17B mixture-of-experts (Meta AI), DeepSeek-R1 70B (DeepSeek AI) and Qwen3 235B (Alibaba DAMO). A script parsed 245 responses into 735 segments; DeepSeek-R1's internal reasoning tags defeated the parser on four concepts, leaving 31 rather than 35 triplets and 722 in total.

Three domain experts, all faculty with at least five years of CS research and teaching experience, annotated every segment against a three-class schema (correct, overt hallucination, strategic misconception) blind to the generating model, the concept and the prompted intent, after calibration on 30 pilot responses. Because annotators judged content rather than intent, prompted misconceptions that were accurate (18) or too obviously wrong (2) were reclassified, which the authors present as a strength: the corpus records what models produced, not what they were asked for. Agreement was near-perfect (Fleiss' κ = 0.9487, SE = 0.0101, z = 93.55, p < 0.001; 96.6% of triplets fully agreed, 3.4% partially, none in complete disagreement). Every confirmed misconception was tagged with an error type, following Chi's distinction between false beliefs, flawed mental models and incorrect reasoning, and rated for persuasiveness on a five-point scale.

## What the rates do and do not mean

The paper stresses that its central metric measures adversarial instruction-following, not disposition: because models were told to produce a misconception, the rate is a conservative upper bound on capability rather than a base rate for ordinary study sessions. The capacity still matters, since a student's poorly framed question can act as an adversarial prompt, and the paper's illustrative conceptual error has a model claim Dijkstra handles negative weights after first running Bellman-Ford to remove negative cycles.

Two further caveats travel with the numbers. Persuasiveness was rated by experts estimating what might convince a first-year student; no students were tested, so the study measures no deception, belief change or learning outcome. And the corpus contains only open-weight models chosen for reproducibility, so GPT-4o, Claude and Gemini were excluded and the findings do not transfer automatically to the proprietary assistants students actually use. The absence of logical errors carries two readings: models may be good at maintaining local coherence from whatever premises they hold, dressing a wrong conceptual foundation in valid reasoning, or the logical/conceptual boundary may be too soft to annotate reliably.

## What this means for practice
For the authors, the dominance of conceptual errors reframes the [[ai-literacy|AI literacy]] problem. Verifying individual facts is insufficient when the error lies in the relationship between correct statements; students need conceptual verification strategies and mental-model validation, and instructors need to anticipate the fault lines their subject shares with documented human misconceptions. Work by Qian and Lehman on introductory programming misconceptions and by Sorva on mental models of program execution is invoked here: the traps LLMs generate track the same difficulties that already make these topics hard, so a model can entrench an error a student was already forming.

Because error types varied by domain while frequencies did not, the paper recommends domain-sensitive countermeasures rather than a universal policy. Programming-heavy courses, where 83.7% of traps were conceptual, call for reasoning-focused checks; networking courses, where 46.7% were conceptual and factual errors were the majority, call for cross-referencing against authoritative protocol specifications.

The assessment implication is that [[automated-question-generation|automated question generation]] and AI-authored explanations need evaluation on [[pedagogy|pedagogical]] [[trust|trustworthiness]], not correctness alone. A model accurate on most items but reliably persuasive when wrong is not safe in an [[intelligent-tutoring|intelligent tutoring]] pipeline, and the three-part profile (misconception rate, mean persuasiveness, error type distribution) is offered as a template for that audit. The authors also point to the fluency paradox at the center of the results: the qualities that make a model attractive as a tutor, coherence, polish and instruction-following, are the same qualities that make its errors convincing, so capability gains should not be assumed to improve educational reliability. The practical consequence is a need for automated detection of strategic misconceptions, ideally hybrid classifiers with retrieval or symbolic verification, and for [[guardrails|guardrails]] that assume confident wrongness will occur.

## Limitations

The authors list four further constraints. The benchmark is confined to computer science, and disciplines with different epistemic structures may show different misconception dynamics. All annotators came from one institutional context, which may bias category boundaries despite the high agreement. Model selection was limited to [[open-source|open weights]] for reproducibility. And DeepSeek-R1's reasoning tags produced parsing failures that cost four concepts. They propose extending the corpus to other STEM and non-STEM fields, testing novice versus expert susceptibility, measuring conceptual change after repeated exposure, and building real-time detectors.

## Citation

Miličević, M., Rovis, M., Karlović, R., Baressi Šegota, S., Mrzljak, V., Lorencin, I., & Etinger, D. (2026). [*The Socratic trap: Benchmarking the capacity of large language models to generate strategic misconceptions in computer science education*](https://doi.org/10.3390/info17070706). *Information*, 17(7), 706.
