---
title: "Exposía: Teaching and Assessment of Academic Writing Skills for Research Project Proposals and Peer Feedback"
created: "2026-12-16T15:35:00-05:00"
updated: "2026-12-16T15:35:00-05:00"
type: article
authors: ["Dennis Zyska", "Alla Rozovskaya", "Ilia Kuznetsov", "Iryna Gurevych"]
venue: "Proceedings of the 2026 Conference on Empirical Methods in Natural Language Processing"
published: "2026-10"
doi: "10.18653/2026.emnlp-main.49"
source_url: "https://aclanthology.org/2026.emnlp-main.49/"
sources: ["raw/papers/zyska-exposia-academic-writing-feedback-2026.md"]
confidence: high
evidence_context: educational
pedagogy: []
assessment: [assessment-validity, automated-assessment, feedback, peer-assessment]
technology: [llm, generative-ai]
methods: [benchmark, quantitative-research]
discipline: [writing education]
level: [higher ed, undergraduate]
audience: [instructors, assessment designers, researchers]
page_kind: [framework, evaluation]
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

> **Synthesis:** Zyska et al. (2026) introduce Exposía, a dataset that connects the two sides of academic writing instruction: the draft a student submits and the [[feedback|feedback]] that student both gives and receives. Collected annually in an undergraduate "Introduction to Scientific Work" course, Exposía includes research project proposals, instructor and peer comments, free-text reviews, revisions, and human assessment scores on a fine-grained rubric for both writing and feedback. The authors use it to [[benchmark|benchmark]] [[llm|LLMs]] on automated scoring of proposals and of student reviews. They find that the two tasks favor different models, that closed-source systems generally align better with human scores than open-weight models, and that prompting a model to score multiple rubric aspects together outperforms scoring criteria one at a time. The resource is directly useful for [[writing-education|academic writing]] and [[peer-assessment|peer feedback]] research, while the scoring results are a benchmark for [[automated-assessment|automated assessment]], not a substitute for instructor judgment.

## Key Findings

1. **Writing and feedback can be studied together.** Exposía links proposals, inline comments, reviews, revisions, and criterion-level grades in one higher-education corpus.
2. **The dataset is substantial and reusable.** The first release contains 55 exposés, 306 reviews, and 2,253 inline comments; a second cohort adds 171 exposés, 767 reviews, and 4,773 comments.
3. **Scoring proposals and reviews are different tasks.** A model that aligns best with humans on exposé scoring may be among the weakest on review scoring, and vice versa.
4. **Closed-source models generally align better.** Across tasks, closed models tend to match human score distributions more closely than open-weight models, complicating privacy-preserving classroom deployment.
5. **Combined rubric prompting works best.** Asking a model to score multiple aspects together yields higher agreement with human raters and is more computationally efficient than single-criterion prompts.
6. **Human agreement is uneven.** Several criteria show substantial variation between human graders, so an automated score must be interpreted as alignment with a noisy reference rather than ground truth.

## What Exposía contains

The course is an undergraduate computer science "Introduction to Scientific Work" course in which students draft a research project proposal, receive peer feedback in the form of inline comments anchored to passages and free-text reviews, revise the proposal, and finally receive instructor grades. The instructional staff also grade the peer reviews. The authors developed a fine-grained rubric with separate criteria for exposés and reviews and collected consenting students' drafts, feedback, revisions, and scores across two annual cohorts. The first release, covering winter term 2024/25, contains 55 exposés, 306 reviews, and 2,253 inline comments. The second release, covering winter term 2025/26, adds 171 exposés, 767 reviews, and 4,773 inline comments.

The corpus supports several tasks beyond scoring: analyzing how feedback is taken up across revisions, comparing instructor and peer comments, and studying how linguistic features of a draft relate to later scores. The authors note that consent and course structure mean not every exposé has a complete set of three reviews, and some reviews may be orphaned. They position Exposía as a continuously collected resource that will grow with future cohorts. Its [[peer-assessment|peer feedback]] structure makes it one of the few public datasets that captures the feedback loop itself, rather than only final essays.

## What the scoring experiments show

The authors benchmark state-of-the-art LLMs on two tasks: scoring research proposals against the exposé rubric and scoring student reviews against the feedback rubric. They evaluate agreement with human scores using distribution- and correlation-based metrics, emphasizing Jensen-Shannon divergence because human scores themselves vary across raters. Combined prompting outperforms single-criterion prompting across tasks and models, and is also computationally cheaper. Closed-source models tend to achieve closer alignment with human score distributions than open-weight models, though the specific ranking is model-dependent: GPT-5.2 is strongest on exposé scoring but among the weakest on review scoring, while Llama 3.3 shows the opposite pattern. Claude is consistently strong across both tasks. The authors caution that a high agreement with human majority labels can be misleading when human agreement is low, because a model can look good by reproducing the majority's uncertainty rather than making a fine-grained distinction.

The findings are useful for [[assessment-validity|validity]] arguments in writing assessment. First, the two tasks cannot be treated as one automated writing-evaluation problem: reviewing a peer's proposal is a different skill from writing one, and a system optimized for one may be poorly aligned on the other. Second, privacy constraints matter in a real classroom: students may not consent to sending their work to public APIs, yet the strongest models in this benchmark are closed-source. Third, combined rubric prompting is a practical design choice, not merely a prompt trick; scoring criteria separately can produce lower agreement and more computation.

## Scope and limits

Exposía comes from one course in one computer-science program, and the dataset's consent protocol determines which drafts and reviews are available. The rubric was developed for this course; its criteria and weightings may not transfer unchanged to other disciplines or writing genres. The study is a benchmark of zero-shot LLM scoring and does not test feedback generation, although the authors outline that task for future work. Human scoring is itself variable and includes criteria with relatively high disagreement. Scores are alignment with human ratings, not a test of whether automated feedback improves a student's writing or learning. The dataset's second release was finalized shortly before camera-ready, so some companion analyses describe the first cohort most fully.

## What this means for practice

- **Instructors.** Use the dataset's rubric structure to make writing criteria explicit, and treat automated scores as a second opinion rather than a grade. Review the criteria with high human disagreement before letting a model score them.
- **Assessment designers.** Separate proposal scoring from peer-review scoring when evaluating models; the best model on one task may not be best on the other.
- **Educational technology developers.** Prefer combined rubric prompts where supported, and design for privacy-preserving local models if students' work cannot leave the institution.
- **Researchers.** Use linked drafts, feedback, and revisions to study feedback uptake and scoring validity, not only final essay quality.

## Limitations

- Data come from one undergraduate computer-science course, with consent-shaped coverage and possible orphan reviews.
- The writing rubric is course-specific; transfer to other disciplines, genres, and languages is untested.
- LLM scoring is zero-shot and measured against human scores that vary across raters; it does not establish learning improvement from automated feedback.
- Feedback-generation experiments are left for future work, and the second cohort was not fully integrated into every analysis.

## Citation

Zyska, D., Rozovskaya, A., Kuznetsov, I., & Gurevych, I. (2026). [*Exposía: Teaching and Assessment of Academic Writing Skills for Research Project Proposals and Peer Feedback*](https://aclanthology.org/2026.emnlp-main.49/). In *Proceedings of the 2026 Conference on Empirical Methods in Natural Language Processing*, 1076–1130. Association for Computational Linguistics.
