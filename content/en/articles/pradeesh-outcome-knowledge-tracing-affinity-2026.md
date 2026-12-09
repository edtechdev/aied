---
title: "Outcome-based knowledge tracing with affinity mapping and memory augmented outcome impact"
doi: "10.1016/j.ijaied.2026.100006"
created: "2026-09-03T13:40:00-04:00"
updated: "2026-09-19T07:22:56-04:00"
type: article
foundations: [curriculum-design]
technology: [adaptive-learning, cognitive-diagnosis, intelligent-tutoring, knowledge-tracing, learning-analytics, machine-learning, student-modeling]
methods: [benchmark]
sources: ['raw/papers/pradeesh-outcome-knowledge-tracing-affinity-2026.md']
confidence: high
research_method: [system development]
audience: [learning analytics designers, researchers, instructors]
level: [higher ed]
page_kind: [evaluation, framework]
---

> **Synthesis:** **Outcome-based knowledge tracing with affinity mapping and memory augmented outcome impact** — Pradeesh et al. (2026) propose the Outcome-Based Knowledge Tracing (OKT) model, a recurrent [[machine-learning|neural network]] that traces students' [[knowledge-tracing|knowledge states]] within Outcome-Based Education (OBE) systems by treating course outcomes as knowledge concepts. It uses OBE "affinity mappings" between course and program outcomes to capture concept relationships, and a Memory Augmented Neural Network (MANN) to model how each outcome's attainment impacts a student's evolving knowledge state. On live university engineering-program data from a [[edtech-platform|learning management system]], OKT achieved 89.81% AUC, outperforming DKT, DKVMN, SimpleKT, and EKT baselines.

## Key Findings

- **OKT outperforms standard knowledge tracing baselines in OBE settings.** On a live OBE dataset spanning three engineering programs (CSE, ECE, EEE; 2,416 students, 966 outcomes, 2,280 exams), OKT beat all four baselines — DKT, DKVMN, EKT and SimpleKT — reaching 89.81% validation AUC and 84.87% accuracy. The model also learned faster, improving steadily after about fifteen epochs where baselines plateaued.
- **Affinity mapping is a viable alternative to attention and graph-based concept relations.** Rather than learning concept relationships implicitly via attention mechanisms or graph message passing, OKT exploits OBE affinity mappings — expert-validated, program-level links between course outcomes and program outcomes — to represent how outcomes reinforce one another across a [[curriculum-design|curriculum]]. Removing affinity features cost roughly ten points of accuracy.
- **The MANN memory module captures outcome-level impact.** A memory-augmented network stores outcome embeddings and computes an outcome impact factor that quantifies how each outcome's attainment influences others. Ablation showed a large drop in AUC when MANN was removed, confirming its role in modeling outcome-specific knowledge progression.
- **Domain-adaptive BERT [[llm-training-and-fine-tuning|fine-tuning]] improves embeddings.** The model fine-tunes a BERT-based sentence transformer on outcome pairs scored by cosine similarity of outcome property vectors (semester, threshold, target, affinity mapping, course encoding). Fine-tuned BERT beat general BERT by 1.15% accuracy and outperformed XLNet, Word2Vec, and GloVe embeddings; omitting BERT entirely cost 6.75% AUC.
- **GRU over LSTM.** OKT uses a GRU-based RNN, which outperformed an LSTM variant (77.83% vs 77.24% accuracy) while being more computationally efficient.
- **OBE-specific value, not general-purpose.** On the public ASSISTments 2012–2013 dataset, OKT gave competitive but not superior results (74.36% AUC vs EKT's 75.29%), confirming that its advantage is tied to OBE-specific features such as affinity mappings, attainment thresholds, and targets.

## What this means for practice

- **Instructors.** Use outcome-level mastery states for earlier remediation than a program-level attainment report allows: OKT updates a per-outcome knowledge state at every exam and predicts upcoming attainment on live university data, so an unattattained course outcome can be flagged as it happens.
- **Instructors.** Treat the prediction as a triage signal rather than a diagnosis: it is validated against exam attainment, not against which intervention helps a student who is behind.
- **Program designers.** Reuse the program's existing affinity mappings as the concept-relation signal instead of building an attention or graph model: removing affinity features cost roughly ten points of accuracy.
- **Program designers.** Budget for domain-adaptive BERT fine-tuning on outcome pairs and for the memory module; both carry a measurable share of the gain, which depends on OBE-specific embeddings.
- **Program designers.** Plan the interpretability step before shipping a dashboard: per-outcome knowledge states are 100-dimensional embeddings the authors state are not directly interpretable, requiring a projection such as the t-SNE scatterplot they used for review.

## Limitations

- All results come from one institution's five-year OBE dataset (from 2017) covering three engineering programs (CSE, ECE, EEE; 2,416 students, 966 outcomes, 2,280 exams) captured through a single in-house LMS (AMPLE); the authors note that no public OBE dataset exists for comparison.
- Architecture gains are narrow and do not survive the change of setting: the GRU variant beat an otherwise comparable LSTM (77.83% vs 77.24% accuracy), and on the public ASSISTments 2012–2013 dataset OKT scored 74.36% AUC against EKT's 75.29%, because affinity mappings, attainment thresholds, and targets have no counterpart there.
- Evaluation is predictive only — AUC and accuracy against exam attainment — with no test of whether acting on the predictions improves learning, and the authors state that the patterns they observed could reflect demographic differences, [[prior-knowledge|prior knowledge]], or external influences on learning behavior that were not analyzed.
- Knowledge states are 100-dimensional embeddings that the authors describe as not easy for humans to interpret directly, so any teacher-facing use depends on a separate [[visualization|visualization]] and interpretability layer.

## Citation

Pradeesh, N., Gopakumar, G., Pathinarupothi, R. K., & Krishnamoorthy, S. (2026). [Outcome-based knowledge tracing with affinity mapping and memory augmented outcome impact](https://doi.org/10.1016/j.ijaied.2026.100006). *International Journal of Artificial Intelligence in Education*, 36, 100006.
