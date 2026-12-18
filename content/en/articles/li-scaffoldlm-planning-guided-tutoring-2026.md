---
title: "Planning-Guided Tutoring with Assessment-Driven Memory for Pedagogical LLM Tutors"
created: "2026-12-16T15:16:00-05:00"
updated: "2026-12-18T04:12:50-05:00"
type: article
authors: ["Zechen Li", "Qiannan Zhu", "Mei Wang", "Jia Li", "Hua Huang"]
venue: "Proceedings of the 64th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers)"
published: "2026-07"
doi: "10.18653/v1/2026.acl-long.325"
source_url: "https://aclanthology.org/2026.acl-long.325/"
sources: ["raw/papers/li-scaffoldlm-planning-guided-tutoring-2026.md"]
confidence: high
evidence_context: educational
pedagogy: [scaffolding, socratic-method]
technology: [llm, generative-ai, intelligent-tutoring, adaptive-learning, student-modeling]
methods: [benchmark, quantitative-research]
discipline: [math education]
audience: [researchers, educational technology developers, instructional designers]
page_kind: [framework, evaluation]
research_method: [system development]
contributors: [editor]
source_depth: full text
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-16"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-18"
    agent: hermes-agent
verified: [citation, numbers]
---

> **Synthesis:** Li et al. (2026) present ScaffoldLM, a tutoring framework for [[llm|LLM]] dialogue that keeps an explicit pedagogical plan in memory while a separate assessment loop infers what a learner currently understands. The plan is generated from the problem's solution steps and supplies a stepwise [[scaffolding|scaffolding]] backbone; the assessment step compares the learner's reply with the current step target, updates a memory of progress and inferred states, and selects the next tutoring action. The framework is trained on synthetic multi-turn [[math-education|math]] dialogues and evaluated on held-out problems against general models and specialized math tutors. In the reported experiments, ScaffoldLM-7B is strongest on most pedagogical metrics and especially improves responses to incorrect learner answers, while keeping direct-answer leakage much lower than an RL-aligned tutor. The paper is a system-development study: its evidence comes from simulated learner interactions, an automated judge, and a static human-verified set, so it shows better judged tutoring behavior rather than better student learning.

## Key Findings

1. **A stepwise plan gives the tutor a stable target.** Generating an explicit plan from solution steps before tutoring improves judged scaffolding and keeps the dialogue oriented toward one step at a time.
2. **Assessment-driven memory helps error response.** Updating the memory from the learner's state lets the model recognize incorrect answers and choose corrective guidance instead of agreeing or moving on.
3. **The 7B tutor beats larger general models on most tutoring scores.** ScaffoldLM-7B leads on five of six pedagogical dimensions, although it is evaluated with a simulated learner and an automated judge.
4. **It handles incorrect learner states better than baselines.** Its adaptive-feedback score on incorrect replies is higher than that of a 72B general model, GPT-4o, and other specialized tutors.
5. **The approach keeps a better help-versus-leakage trade-off.** It raises learner solve rate while leaking the full solution far less often than the comparison Tutor-RL configuration.
6. **General math reasoning is largely preserved.** Scores on three reasoning benchmarks remain close to the base Qwen2.5 model, though the paper reports a small drop rather than a gain.

## The scaffolding problem

Prompted LLM tutors often respond fluently without maintaining a coherent instructional plan across turns. A model may explain the next step, jump ahead, or accept a wrong answer because it treats dialogue as a flat sequence. ScaffoldLM separates three pieces: a stepwise pedagogical plan built from the problem's intended solution, an assessment control loop that compares the learner's response with the current step target and updates a memory containing plan progress, inferred learner states, and dialogue history, and a generation step that chooses the next tutoring action from that memory.

The authors fine-tune Qwen2.5-7B-Instruct on a mixture of planning and tutoring data synthesized with a learner agent and a tutor agent. The training mixture contains 5,635 planning samples and 49,815 single-turn tutoring samples drawn from 5,844 sessions; evaluation uses 300 held-out BigMath problems. The framework is a direct response to a real limitation of prompted [[socratic-method|Socratic tutoring]]: a general model may sound pedagogical in a single turn while losing track of the target step and the learner's current state across several turns.

## What the experiments show

The main evaluation uses a six-dimension rubric scored by GPT-4o-mini, which the authors report agrees with expert teachers on 79.6% of a meta-evaluation sample. ScaffoldLM-7B leads on five of six dimensions, including answer accuracy, stepwise [[scaffolding|scaffolding]], topic adherence, and guidance quality, against general models such as Qwen2.5-72B, DeepSeek-V3, and GPT-4o and against specialized tutoring models. The largest practical difference appears on the adaptive-feedback subset, where the model must respond differently depending on whether a human-annotated [[student-modeling|learner state]] is correct, incorrect, or a question. ScaffoldLM-7B scores 0.729 on incorrect states, compared with 0.613 for Qwen2.5-72B and 0.525 for the baseline Qwen2.5-7B; the authors attribute this to the assessment step explicitly comparing the reply with the planned target.

The ablation study supports the architecture as well: removing the plan lowers stepwise scaffolding from 0.988 to 0.965, and removing assessment lowers answer accuracy from 0.785 to 0.750 and guidance quality from 0.830 to 0.525. On the solution-leakage analysis, ScaffoldLM reaches a 30.6% increase in learner solve rate with 8.8% leaked solutions, compared with the Tutor-RL baseline's 30.9% solve-rate gain with 25.1% leakage. Reasoning scores remain near the base model, although the paper reports a small decline rather than an improvement.

## Validity limits of a simulated tutoring evaluation

The evidence is strongest for behavior under the paper's own scoring protocol. Multi-turn dialogues are generated with a simulated learner on held-out problems and graded by an automated judge; the human-verified adaptive-feedback set is static rather than interactive. Judge agreement with experts on a meta-evaluation is encouraging but does not establish that the rubric captures every pedagogically important quality. The training data are largely synthetic, which may favor the same plan-and-assessment style the framework uses, and the paper does not test transfer to real classrooms or to open-ended subjects beyond mathematics. The small general-reasoning drop is also a reminder that specialization can carry a cost.

## What this means for practice

- **Educational technology developers.** Do not rely on a tutor's fluent single-turn reply as evidence of pedagogical coherence. Test whether it maintains a step target, interprets a wrong answer as a state to respond to, and updates its plan across turns.
- **Instructional designers.** Make the solution plan explicit and use step-level progress as an instructional constraint. A clear plan gives both the tutor and the learner a shared target for remediation.
- **Assessment designers.** Evaluate tutoring responses on multiple dimensions, including adaptive error handling and answer leakage, rather than on final-answer accuracy alone.
- **Researchers.** Treat automated-judge gains in simulated dialogue as a hypothesis for classroom testing; report judge agreement, leakage, and general-reasoning trade-offs alongside tutoring scores.

## Limitations

- Training uses synthetic dialogues in mathematics, and evaluation relies on a simulated learner and an automated judge with a human-verified static subset.
- The framework has no external tools or calculator, so it depends on internal reasoning for intermediate computations.
- General math reasoning remains close to the base model but does not improve; specialization may narrow the model's flexibility.
- The paper does not report a classroom trial or direct learning outcomes with real students; its claims concern judged tutoring quality and leakage.

## Citation

Li, Z., Zhu, Q., Wang, M., Li, J., & Huang, H. (2026). [*Planning-Guided Tutoring with Assessment-Driven Memory for Pedagogical LLM Tutors*](https://aclanthology.org/2026.acl-long.325/). In *Proceedings of the 64th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers)*, 7165–7188. Association for Computational Linguistics.
