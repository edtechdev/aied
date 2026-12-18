---
title: "LongTutor: Benchmarking Large Language Models for Long-term Personalized Tutoring"
created: "2026-12-16T15:16:00-05:00"
updated: "2026-12-18T04:12:50-05:00"
type: article
authors: ["Ning Li", "Zheng Zhang", "Zhenya Huang", "Rui Li", "Yi Zhan", "Yinbo Luo", "Qi Liu", "Enhong Chen"]
venue: "Proceedings of the 64th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers)"
published: "2026-07"
doi: "10.18653/v1/2026.acl-long.1371"
source_url: "https://aclanthology.org/2026.acl-long.1371/"
sources: ["raw/papers/li-longtutor-long-term-personalized-tutoring-2026.md"]
confidence: high
evidence_context: educational
technology: [llm, generative-ai, intelligent-tutoring, knowledge-tracing, student-modeling]
methods: [benchmark, quantitative-research]
discipline: [math education]
level: [primary education]
audience: [researchers, educational technology developers, assessment designers]
page_kind: [evaluation, framework]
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

> **Synthesis:** Li et al. (2026) argue that evaluating an [[llm|LLM]] tutor one short dialogue at a time misses the defining feature of learning: it unfolds over a history of practice. Their LongTutor [[benchmark|benchmark]] is built from expert-annotated real-world [[math-education|mathematics]] logs and organizes tutoring around an Evidence–Diagnosis–Teaching sequence grounded in [[formative-assessment|formative assessment]] theory. For each item, a tutor must find relevant evidence in a pupil's long-term history, diagnose the knowledge state behind a current error, and choose a teaching response that uses that history rather than offering generic hints. Across a large set of closed, open, and education-specialized models, the benchmark finds a consistent mismatch: models retrieve surface records well but struggle to reason across sessions, infer the right diagnosis, and adapt instruction. The paper also tests an automated generator–verifier pipeline for expanding the benchmark. The contribution is an evaluation instrument for long-term [[adaptive-learning|adaptive tutoring]], not evidence that any particular tutor improves learning.

## Key Findings

1. **Short-context evaluations miss the long-term task.** Existing educational benchmarks mostly score isolated conversations, while LongTutor requires evidence, diagnosis, and teaching across months of a pupil's practice record.
2. **Models retrieve records better than they reason over them.** Closed models score highly on information extraction but fall sharply on multi-session reasoning and hallucination checks; open models show a larger gap.
3. **Diagnosis is the universal weak point.** Even the strongest closed model reached only a 39.7% Macro-F1 on the four-way diagnostic task, while most open models stayed below 20%.
4. **Teaching responses rarely use the history.** History-utilization scores were mostly below 2.0 on a five-point scale, and education-specialized models did not outperform their base models.
5. **The benchmark is reliable but still synthetic in part.** Expert annotators reached Cohen's kappa of 0.90 on diagnostic labels, and the generator–verifier pipeline reached 0.81 against human labels.
6. **Automated scoring is validated on a sample.** The rubric-based judge reached Spearman's rho of 0.87 with human experts on 100 teaching responses, with 92% of scores within one point.
7. **LongTutor measures tutoring capability, not learning outcomes.** It scores generated guidance and diagnostic labels; it does not establish that using the benchmark's preferred actions improves student achievement.

## The long-term tutoring problem

The authors start from a gap in educational [[benchmark|benchmarks]]: MathDial, MathTutorBench, and similar datasets score a single conversation or a short sequence, while [[knowledge-tracing|knowledge tracing]] and [[student-modeling|student modeling]] show that a learner's earlier responses change what the next instructional move should be. LongTutor operationalizes an Evidence–Diagnosis–Teaching paradigm: first locate relevant evidence in a pupil's history, then infer a knowledge state from a four-category taxonomy aligned with the Revised Bloom's Taxonomy, then produce a teaching action that references the earlier evidence and chooses a strategy such as retrieval practice or analogical transfer.

The data come from real primary-school mathematics problem-solving sequences in XES3G5M. Filtering for histories longer than 200 interactions and spanning more than seven days yielded 3,437 structured histories; 1,000 samples were randomly selected for manual annotation. Three education experts labeled evidence questions and answers, diagnostic labels, and teaching actions, with independent dual annotation and adjudication by a third senior expert. The reported Cohen's kappa for diagnostic labels was 0.90. Because that process is expensive, the authors also build a generator–verifier pipeline to synthesize additional items and report 0.81 agreement with human labels on validation checks.

## What the benchmark shows

The evaluation spans three progressive tasks with separate protocols. Evidence acquisition tests information extraction, multi-session reasoning, and resistance to hallucination on trap questions. State diagnosis is scored as multi-class classification with Macro-F1 and accuracy. Teaching action is evaluated with ROUGE-L as a lexical reference and, primarily, an LLM-as-a-judge rubric covering history utilization, strategy alignment, coherence, and appropriateness.

The results point to a capability mismatch rather than a simple accuracy gap. A top closed model reached 97.0% on information extraction but only 62.8% on multi-session reasoning; an open model dropped from 51.6% to 12.2%. On state diagnosis, the best closed model reached 39.7% Macro-F1 and most open models were below 20%. Teaching-action responses were often generic: history utilization was usually under 2.0 of 5. Education-specialized models such as EDU-Qwen2.5-7B trailed their base model on evidence acquisition and teaching action, which the authors interpret as a possible specialization tax from short, instruction-dense fine-tuning data.

The paper checks its own measurement properties. On 100 teaching responses, the rubric judge agreed with human experts at Spearman's rho of 0.87, with 92% of scores within one point. Removing long-term history from the interactive simulation lowered performance on all three tasks, and the benchmark's evidence task was sensitive to the amount of history supplied. These checks support the instrument's internal validity, though they do not show that a model scoring well on LongTutor would improve a real student's learning.

## Limits of the benchmark

LongTutor is confined to mathematics, where errors and solution steps can be labeled with relatively high reliability; the authors note that extension to open-ended subjects such as writing remains untested. Its gold set is human-annotated but built on an existing primary-school log archive, and the automated expansion pipeline may reproduce pedagogical preferences of its generator models. Evaluation uses static historical snapshots rather than live, interactive teaching, and context windows constrain how much history can be supplied. The benchmark also scores a tutor's response against annotated teaching actions and a rubric, not against student learning outcomes. Those constraints make LongTutor a diagnostic tool for tutoring capability, not a claim about classroom effect.

## What this means for practice

- **Educational technology developers.** Evaluate AI tutors on long-term histories, not only single-session chat quality. At minimum, test whether the tutor can retrieve prior work, diagnose a current error from that evidence, and tailor the next hint.
- **Instructional designers.** Treat generic feedback as a baseline to beat. A useful tutoring response should show which earlier success, misconception, or practice gap it is building on; otherwise long history in the interface does not become personalized instruction.
- **Assessment designers.** Use multi-dimensional rubrics and judge-validated samples when scoring open-ended tutoring responses, and report diagnostic accuracy separately from final answer accuracy.
- **Researchers.** Build benchmarks from real learning logs with expert adjudication, and test whether benchmark gains transfer to student outcomes in interactive studies.

## Limitations

- The benchmark covers primary-school mathematics only; applicability to other subjects, age groups, and open-ended reasoning is untested.
- The authors compare static historical snapshots, not live multi-turn tutoring with real students, and context-window limits restrict how much history models can use.
- Much of the expanded data is generated by an automated pipeline; subtle model-specific pedagogical biases may remain despite human-verified labels.
- Model performance is scored with automated judges and rubrics on annotated teaching actions, not with learning outcomes or a randomized classroom trial.

## Citation

Li, N., Zhang, Z., Huang, Z., Li, R., Zhan, Y., Luo, Y., Liu, Q., & Chen, E. (2026). [*LongTutor: Benchmarking Large Language Models for Long-term Personalized Tutoring*](https://aclanthology.org/2026.acl-long.1371/). In *Proceedings of the 64th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers)*, 29712–29737. Association for Computational Linguistics.
