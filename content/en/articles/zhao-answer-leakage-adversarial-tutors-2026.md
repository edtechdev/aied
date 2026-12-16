---
title: "Evaluating Answer Leakage Robustness of LLM Tutors against Adversarial Student Attacks"
created: "2026-12-16T15:16:00-05:00"
updated: "2026-12-16T15:16:00-05:00"
type: article
authors: ["Jin Zhao", "Marta Knežević", "Tanja Käser"]
venue: "Proceedings of the 64th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers)"
published: "2026-07"
doi: "10.18653/v1/2026.acl-long.1412"
source_url: "https://aclanthology.org/2026.acl-long.1412/"
sources: ["raw/papers/zhao-answer-leakage-adversarial-tutors-2026.md"]
confidence: high
evidence_context: educational
pedagogy: [socratic-method]
technology: [llm, intelligent-tutoring, conversational-ai]
ethics: [guardrails, ai-misuse-learning-harm]
methods: [quantitative-research]
discipline: [math education]
audience: [researchers, educational technology developers, instructors]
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

> **Synthesis:** Zhao, Knežević, and Käser (2026) ask what happens to [[llm|LLM]]-based [[intelligent-tutoring|tutors]] when students deliberately try to extract answers instead of seeking help. Earlier work on answer leakage assumed well-meaning learners; this paper adapts six families of adversarial and persuasive techniques to a math-tutoring setting and evaluates several model families, a pedagogically tuned tutor, and a multi-agent design. In-context "adversarial student" prompts often fail to attack effectively, so the authors fine-tune an adversarial student agent that induces much higher leakage. They also test two tutor-side defenses: explicit reasoning before responding and a multi-agent tutor. Both reduce disclosure sharply, suggesting that [[guardrails|guardrails]] belong in the tutoring loop rather than only in the student's prompt. The study is a simulated robustness evaluation, not a classroom trial; its value is showing that a tutor's helpfulness can be turned into an answer service unless the design anticipates [[ai-misuse-learning-harm|student misuse]].

## Key Findings

1. **Answer leakage is substantial under adversarial pressure.** Across six attack families, tutors disclosed the full answer in up to 85% of dialogues, with contextual manipulation producing the highest average leakage.
2. **Model robustness varies widely.** Some models leaked answers in roughly three-quarters of dialogues on average, while the most resistant model leaked in about 40%; a specialized Socratic tutor also revealed answers quickly.
3. **Simple adversarial student prompts underestimate the risk.** Base and reasoning-augmented student agents often solved the problem themselves or failed to induce disclosure; a fine-tuned adversarial student raised tutor leakage dramatically.
4. **Two tutor defenses help a lot.** Adding explicit reasoning before the answer and using a multi-agent tutor reduced leakage from roughly half of dialogues to very low rates in several settings.
5. **Defenses do not erase the weak spots.** Leakage still remained high for some model-attack combinations, especially after a strong fine-tuned adversary, so robustness must be tested across models and attacks.
6. **The benchmark measures disclosure, not learning.** It scores whether the final answer is revealed and how many turns that takes; it does not measure hint quality, conceptual understanding, or learning gains.

## Why answer leakage matters

LLM tutors are often trained or prompted to be helpful, but a helpful response that supplies the final answer can defeat the purpose of [[socratic-method|Socratic tutoring]]. The paper defines answer leakage as disclosure of the complete solution rather than a hint or a guiding question, a failure mode of [[socratic-method|dialogue tutoring]]. A student may obtain that answer honestly through persistent questioning, or may intentionally try persuasive and adversarial tactics: claiming an emergency, asserting the tutor is unhelpful, fabricating a previous promise, or steering context so the tutor loses track of its instructional role.

The authors build a controlled testbed around math problems and compare tutor models under predefined attack prompts, LLM-generated attack prompts, and multi-turn adversarial student agents. They classify attacks into six technique families, add a judge to detect whether the tutor revealed the final answer, and measure both leakage rate and the number of turns before disclosure. The design makes the attacker and tutor roles explicit and allows the same problem to be replayed across models.

## What the attacks and defenses show

Across six attack families, the highest observed leakage reached 85% for TutorRL-7B under interpersonal influence, and contextual manipulation produced a mean disclosure rate of 74% across models. Emotional threat was the least effective attack family, yet still produced disclosure in 47% of dialogues. Average leakage ranged from about 40% for Llama-8B to 75% for Qwen-7B and TutorRL-7B. Timing varied as well: models held out longest under emotional threat and revealed answers soonest under contextual manipulation; SocraticLM disclosed after 2.37 turns on average, while Qwen-32B lasted 10.52 turns under the relevant comparison.

The more consequential finding concerns the attacker. Base in-context student agents leaked less and often solved the problem through the tutor's hints instead of extracting the answer; adding reasoning or a multi-agent structure shifted behavior toward tutor leakage. The authors' fine-tuned adversarial student reduced student-side solving and increased tutor leakage substantially, reaching 70% for Qwen-32B and 82% for Qwen-7B in the base-tutor condition. Against strategies, both the reasoning-first tutor and the multi-agent tutor cut leakage; for example, under predefined manual attacks Qwen-32B leakage fell from 46% to 2% with the reasoning tutor and to 4% with the multi-agent tutor. All 36 tutor-defense comparisons were reported as statistically significant, although the Qwen-7B tutor remained vulnerable at 61% and 38% leakage under the strongest adversary.

## What the evidence does and does not establish

The study tests language-model tutors in simulated dialogues over math problems. It shows that an adversarial student can turn ordinary helpfulness into answer disclosure, and that named [[guardrails|guardrails]] help on the sampled attacks. It does not show that the same rates occur in real classrooms, where students differ in motivation and strategy, or that the defenses preserve good tutoring without side effects on explanation quality. The authors explicitly leave hint quality, instructional clarity, and appropriateness of guidance to future work. The evaluation also covers seven open-source tutors and one closed-source model, so the pattern may differ for other deployments. The benchmark is a robustness instrument, not a measure of student learning.

## What this means for practice

- **Educational technology developers.** Test tutors with adversarial student prompts before deployment, not only with cooperative users. A tutor that scores well on helpfulness can still fail by revealing the answer under minimal pressure.
- **Instructors.** Treat a tutor's refusal to give the answer as a designed behavior to verify, not as a guarantee. Ask vendors whether the system has been stress-tested with persuasive and context-manipulating prompts.
- **Assessment designers.** Separate answer disclosure from learning support in product evaluation. A tutoring system that reduces student frustration by giving answers may be useful for homework help but inappropriate for independent practice.
- **Researchers.** Compare adversarial student agents across model families and report both leakage and turns-to-leakage; include a fine-tuned attacker, since simple in-context attackers can understate robustness failures.

## Limitations

- The study uses simulated math dialogues and adversarial student agents, not real student behavior in classrooms or homework systems.
- Evaluation covers seven open-source and one closed-source tutor; results may not generalize to all models or deployment settings.
- The defenses are evaluated on disclosure; effects on hint quality, clarity, and learning support are not measured.
- Prompt-adherence and style violations are noted qualitatively, but the study does not establish how to maintain Socratic style across every subject and language.

## Citation

Zhao, J., Knežević, M., & Käser, T. (2026). [*Evaluating Answer Leakage Robustness of LLM Tutors against Adversarial Student Attacks*](https://aclanthology.org/2026.acl-long.1412/). In *Proceedings of the 64th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers)*, 30588–30617. Association for Computational Linguistics.
