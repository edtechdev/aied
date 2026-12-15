---
title: "Curriculum-Aligned Formal Program Specification Using a Locally Fine-Tuned Small Language Model: Benchmark Evaluation and Student Perceptions"
created: "2026-12-15T09:33:29-05:00"
updated: "2026-12-15T15:30:00-05:00"
type: article
published: "2026"
authors: ["Mzwri, K.", "Turcsányi-Szabo, M.", "Pluhár, Z."]
venue: "arXiv preprint"
source_url: "https://arxiv.org/abs/2612.20965"
sources: ['raw/papers/mzwri-llm-program-specification-2026.md']
confidence: medium
evidence_context: educational
page_kind: [evaluation]
research_method: [system development]
audience: [instructors, educational technology developers]
level: [higher ed, undergraduate]
discipline: [cs education]
technology: [generative-ai, llm, llm-training-and-fine-tuning, intelligent-tutoring]
pedagogy: [scaffolding]
assessment: [assessment, rubrics]
methods: [benchmark, quantitative-research]
foundations: []
ethics: []
institutions: [institutional-ai-infrastructure]
contributors: [editor]
source_depth: full text
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-15"
    agent: hermes-agent
---

> **Synthesis:** Mzwri et al. (2026) ask whether a small, locally tuned language model can give [[cs-education|introductory programming]] students the formal specifications their course requires rather than an algorithm or a block of code. They [[llm-training-and-fine-tuning|fine-tuned]] an open [[llm|small language model]] with low-rank adapters on a few thousand course-style examples covering summation and counting, ran it on a laptop, and placed it inside a Canvas assistant. On 200 held-out tasks scored by experts, the tuned model earned about twice the base model's marks, with its largest gain in course notation: 84.9% of available points against 17.3%. Most surveyed students agreed the tool helped them complete, understand and correctly word specifications, and find that help easily, and nearly all optional ratings of in-scope replies were high. The authors propose "scope contamination" — out-of-scope queries souring overall impressions — but the study measured perceptions, not learning, and covered one course and two programming patterns. The implication is that [[generative-ai|generative AI]] support can be aligned to local notation at modest cost, if its limits are stated and out-of-scope requests are routed elsewhere.

## Key Findings

1. **Tuning on course examples worked on ordinary hardware.** A small open model was adapted with low-rank updates on a MacBook Pro with 16 GB of memory, then served locally for course use.
2. **Formal notation improved far more than task understanding.** The tuned model's notation score rose from a weak baseline to near-complete conformance, while semantic accuracy, which was already stronger, improved more modestly.
3. **Postconditions stayed the hardest part.** Even after tuning, Preconditions and Postconditions scored below Input and Output, reflecting the difficulty of writing relational constraints and pattern-specific formulas.
4. **Students reported broad support across four facets.** Large majorities agreed the assistant helped them complete specifications, understand valid components, match course notation and get support without difficulty.
5. **Optional ratings of in-scope replies were overwhelmingly positive.** Most submitted ratings were five stars, although only students who chose to rate were counted.
6. **Some students still judged the tool poorly overall.** Between 7.9% and 18.8% were neutral or disagreed across survey items, which the authors frame as possible scope contamination from out-of-scope queries.

## Building a course-specific specification model

In the Programming Patterns course at Eötvös Loránd University, a program specification has four course-defined parts — Input, Output, Preconditions and Postconditions — expressed in a fixed mathematical notation. General AI assistants tend to answer a specification request with prose, an algorithm or code, bypassing the problem-formulation step the course teaches. The authors' response was to adapt an open model to that notation rather than rely on a longer prompt.

The base was the instruction-tuned Gemma 2 2B checkpoint. Using LoRA (low-rank adaptation), the team trained low-rank matrices inside selected transformer layers with the pretrained weights frozen. The corpus held 3,000 instruction–response pairs — 2,700 for training and 300 for validation — pairing natural-language tasks with course-style specifications. It covered summation and counting patterns with varied wording, variable names, constraints and scenarios; existing course tasks seeded synthetic expansion, and every generated example was reviewed by hand.

Training took place entirely on a MacBook Pro with an Apple M1 Pro chip and 16 GB of unified memory, using the MLX framework. Seven iterative rounds changed configurations — more adapted layers, smaller batches and learning rate, dropout and gradient checkpointing — each resuming from a prior adapter or checkpoint. Validation loss fell from 0.580 in the first round to 0.181 at iteration 2,800 of round seven, the checkpoint selected for evaluation; two further continuation rounds lowered training loss but not validation loss, a pattern the authors suggest may indicate overfitting. That checkpoint was converted to GGUF format for llama.cpp and served through Ollama, then wired into Ask ME, the Canvas learning assistant the team had built earlier, as a Program Specification Knowledge Base. Students select the knowledge base in Canvas, submit a task and get In/Out/Prec/Postc responses they can optionally rate; general course questions go to Gemini 1.5 Flash while specification requests go to the local model. The authors argue that fixed local weights keep behavior stable across a semester and keep course and student data within institutional control. The assistant offers on-demand [[intelligent-tutoring|tutoring]] support and course-specific [[scaffolding|scaffolding]].

## How the comparison was scored

The technical evaluation used a 200-task [[benchmark|benchmark]] written for the study. Its tasks followed introductory repositories such as MBPP and CSEPrompts in spirit, but wording, terminology and scenarios were rewritten to match the course, and duplicates of training instances were excluded. Every task was held out from training and validation. The base and tuned models received the same prompt and settings and produced one response per task, with no post-processing.

Two expert annotators scored each response with an analytic [[rubrics|rubric]]. Each of the four components was worth 3 points, split equally between semantic correctness (whether the model identified the right variables, constraints and result) and formal representation (whether it used the course notation and structure), so tasks scored out of 12 and the set out of 2,400. Two annotators independently scored 80% of tasks, agreeing strongly (weighted kappa of 0.78 for semantic correctness and 0.86 for formal representation); the remaining 20% were scored by the primary annotator, with ambiguous cases discussed.

Student evidence came from three sources. A post-course survey of 101 students out of 120 enrolled (84.2%) included four items about the knowledge base — task completion, conceptual understanding, notational conformity and ease of access — on a five-point agreement scale; the four items formed a consistent composite (Cronbach's alpha of 0.88). Interaction logs supplied optional one-to-five-star ratings after each reply, filtered to prompts that explicitly mentioned summation or counting. A descriptive review of logs and open-ended responses helped interpret neutral and negative survey answers. The course ran from October to December 2024 at one Hungarian [[higher-ed|university]] with first-year students learning C#.

## What the benchmark and survey showed

On the held-out tasks the tuned model scored 2,002.5 of 2,400 possible points (83.4%), against 1,051.5 (43.8%) for the base model — a mean of 10.01 versus 5.26 per task. The gain was lopsided. Semantic correctness rose from 70.4% to 82.0%; formal representation rose from 17.3% to 84.9%. The base model often knew what a task required but said it in prose. In a representative counting task, the base response earned 5 of 12 and omitted a valid Postcondition; the tuned response earned 11.5 of 12. Scores reached 91.8% on Output and 90.5% on Input but only 77.8% on Preconditions and 73.8% on Postconditions, with Postcondition semantic correctness the lowest at 71.5%.

Students were positive on all four survey items. Agreement reached 92.1% for ease of access, 88.1% for notational conformity, 82.2% for task completion and 81.2% for conceptual understanding, with a composite mean of 4.32 out of 5. These are self-reports about a tool, not a classroom outcome. The two streams point the same way on notation — 84.9% in expert scoring and 88.1% in student agreement — though the authors stress the figures are not directly comparable. Optional turn-level ratings were even warmer: a mean of 4.75, with 93.4% of submitted ratings at four or five stars and 87.0% at five. Those ratings cover only in-scope summation and counting replies that a student chose to rate. Yet between 7.9% and 18.8% of survey respondents were neutral or disagreed on each item, a spread the turn-level ratings do not show.

## Scope contamination and what the study does not show

The gap between warm in-scope ratings and a sizable minority of cool survey answers is the puzzle the authors name. Because the model was trained only on summation and counting, queries about other patterns — search, copy, multi-item selection — were outside its competence and were not scored in the benchmark. A student who tried the tool on those tasks could form a poor impression of the whole knowledge base. The authors call this "scope contamination" and compare it to the "jagged technological frontier," where a system is strong in some tasks and unexpectedly weak in adjacent ones. Their evidence is a descriptive review of logs; it cannot establish that out-of-scope use caused the negative survey answers.

The practical corollary is expectation management and routing: tell students what the knowledge base covers, and send other specification requests elsewhere. The authors propose a classifier-based router as future work. The study also does not show that the tool improves learning: it measured output quality and perceptions, not student specifications or grades. Local deployment also rests on [[institutional-ai-infrastructure|institutional AI infrastructure]] — one laptop and one course here, with maintenance and monitoring costs untested.

## What this means for practice

- **Instructors.** If your course fixes a notation for specifications, do not expect a general chatbot to produce it; supply worked examples and state the four-field format in the prompt or tool description. Decide whether students may use the assistant during specification work and say what counts as their own formulation.
- **Educational technology developers.** A small open model adapted with low-rank updates can run on a single workstation for a narrow, repetitive task. Budget for a fixed, versioned model, a routing rule that sends out-of-scope queries elsewhere, and an evaluation set of held-out course tasks.
- **Faculty developers.** Treat a course-specific assistant as teaching material: check its outputs against the notation you teach before release, and train staff to spot prose-only or code-only replies that skip the specification.
- **Administrators.** Local serving avoids sending student queries to an external provider and keeps the model from changing under a course mid-term, but it creates maintenance, hardware and monitoring duties. Assign an owner and a review cycle rather than treating the model as a one-off project.
- **Researchers.** Measure learning directly, test transfer to untrained patterns, and compare parameter-efficient tuning with prompt engineering on the same tasks. The present evidence supports output quality, not achievement.

## Limitations

- Only two patterns (summation and counting) and a 200-task in-distribution benchmark were tested; there is no evidence that the learned notation generalizes to search, decision or recursive specifications.
- Perceptions come from four purpose-written survey items, not a validated instrument; self-report is open to differences in interpretation and to acquiescence.
- Turn-level ratings were optional and may over-represent students who had a good interaction; the log review cannot establish scope contamination as a cause.
- The study covers one first-year course at one university, 101 survey respondents out of 120, one programming language (C#), and no measure of learning outcomes or grades.
- The resource claim is modest — one laptop, one model, one course — and the costs of maintaining and monitoring a local service over several years were not assessed.
- No prompt-engineering baseline was run, so it is unclear how much of the gain required weight updates rather than carefully designed prompts.

## Citation

Mzwri, K., Turcsányi-Szabo, M., & Pluhár, Z. (2026). [*Curriculum-Aligned Formal Program Specification Using a Locally Fine-Tuned Small Language Model: Benchmark Evaluation and Student Perceptions*](https://arxiv.org/abs/2612.20965). arXiv preprint.
