---
title: "Clinical Applications of Artificial Intelligence and Large Language Models: A Practical Primer for Medical Students"
created: "2026-12-26T06:10:00-05:00"
updated: "2026-12-31T13:10:00-05:00"
published: "2026"
type: article
authors: ["Nolan Nguyen", "Laren D. Tan", "H. Bryant Nguyen"]
venue: "Education Sciences"
doi: "10.3390/educsci16122184"
sources: ["raw/papers/nguyen-clinical-ai-primer-medical-students-2026.md"]
source_url: "https://www.mdpi.com/2227-7102/16/12/2184"
evidence_context: educational
page_kind: [synthesis]
research_method: [literature review]
methods: []
discipline: [medical education]
level: [higher ed]
audience: [instructors, medical educators, researchers]
foundations: [ai-literacy, human-ai-collaboration]
pedagogy: [professional-training, self-directed-learning]
technology: [machine-learning, llm, rag, prompt-engineering]
assessment: [formative-assessment]
ethics: [automation-bias, hallucination-risk, privacy, bias-mitigation]
institutions: [governance]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-26"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Nguyen, Tan, and Nguyen (2026) present a narrative review and practical primer on clinical artificial intelligence (AI) and [[llm|large language models]] for medical students, built from literature searches rather than new data. It connects core [[machine-learning]] architecture, validation, and [[hallucination-risk|hallucination]] to study, clerkship, and research workflows in [[medical-education|medical education]]. It argues that [[ai-literacy]] should be a core competency across training, with [[human-ai-collaboration|human oversight]] rather than autonomous use at the center. Cited trials show an LLM improving diagnostic accuracy while ChatGPT feedback did not outperform expert feedback.

*This page summarizes a narrative review. It reports no new data; the trials, survey figures, and tools described are drawn from the sources the authors reviewed.*

## Key Findings

1. **AI literacy is a core competency, not a coding skill.** Students should learn how models are built and validated so they can question outputs.
2. **Curricular adoption has outpaced guidance.** A cited 2025 survey found 77% of responding U.S. and Canadian medical schools had incorporated AI.
3. **Diagnostic accuracy can improve with an LLM, at a time cost.** In a trial of 68 students, LLM users chose the correct rheumatology diagnosis more than twice as often but took longer.
4. **AI feedback is not a proven substitute for expert feedback.** A cited trial found no significant difference overall, though experts did better on complicated cases.
5. **Documentation tools save time but need editing.** Ambient scribes cut note-writing time, but reviews report small, short-term studies and inconclusive safety evidence.
6. **Verification carries the workflow.** Students assess a case before consulting AI, check output against the guideline, and reason through a new case unaided.

## A literature primer, not new data

The review searched PubMed and Google Scholar for work from January 2020 through May 2026, then extended the search to 14 December 2026. It covered original research, reviews, guidance, and expert perspectives, excluding material of limited relevance. The authors call it an educational primer, not a systematic review, favoring workflows and practical recommendations over quantitative comparison.

The primer opens with a glossary of AI, machine learning, deep learning, natural language processing, transformers, and [[rag|retrieval-augmented generation]]. It explains sensitivity, precision, calibration, and external validation, and stresses that models can overfit, absorb bias, or fabricate evidence. It then sets this against a changed training environment: a cited 2025 survey found AI in the curricula of 77% of responding U.S. and Canadian medical schools, and the Association of American Medical Colleges issued AI competencies for every career stage. It differs from earlier reviews by tying student tasks to observable outcomes and assessments useful for [[professional-training|professional training]] planning.

## Clerkship reasoning and the evidence on students

The authors treat AI as a point-of-care learning aid: generative tools that broaden a differential, task-specific models for pneumonia on radiographs or skin disease, prediction models for sepsis and heart failure, and simulation for procedural practice. In a randomized trial of 68 medical students, those using an LLM with conventional resources chose the correct leading rheumatology diagnosis in 77.5% of vignette responses, against 32.4% with resources alone, but took longer. A second trial of 129 first-year students found no statistically significant difference between ChatGPT and expert feedback at immediate and 10-day testing. A null result is not equivalence; expert feedback outperformed ChatGPT on complicated cases.

The primer separates three claims: the model can solve a diagnostic problem, the student performs better with the tool, and the student learns a transferable skill. Each needs a different test. To make the third visible, students submit an independent assessment, annotate an AI response to identify what to retain, revise, or reject, and then reason through a new vignette unaided. Example prompts each carry a supervision level and pitfalls. Here [[prompt-engineering|prompt design]] becomes a safety practice: specific prompts and requests for sources make fabrication easier to catch. The sequence gives supervisors material for [[formative-assessment|formative assessment]] and models [[self-directed-learning|self-directed study]].

## Documentation, research, and ethical guardrails

The primer distinguishes virtual scribes, who are remote humans, from ambient AI scribes that draft notes from recorded encounters. A cited trial of 238 outpatient physicians found an ambient scribe cut note-writing time by 9.5% and improved reported [[burnout|burnout]]; a second found about 20 fewer minutes of notes per day. Reviews describe small, short-term studies, notes often need manual editing, and safety findings remain inconclusive, with no demonstrated effect on patient outcomes. Ambient systems can hallucinate vital details, omit context, or miss cues, so [[privacy|patient privacy]] and HIPAA safeguards matter. In research, they see value in protocol drafting, recruitment support, and hypothesis generation, bounded by TRIPOD+AI and CONSORT-AI. They note that authors must disclose model and version details and that AI tools are not authors.

Ethically, the authors name six implementation barriers and stress [[automation-bias|automation bias]] and deskilling. Bias is traced to historical inequity, data imbalance, measurement choices, and labeling, with remedies in inclusive data, demographic audits, fairness metrics, monitoring, and [[bias-mitigation|bias mitigation]]. A closing code covers privacy, verification, transparency, research, documentation, prompting, and institutional policy; [[governance|governance]] must assign explicit responsibility for AI-related errors. They end by urging that AI literacy be developed longitudinally and that oversight remain [[human-ai-collaboration|human-centered]].

## What this means for practice

- **Instructors.** Record an independent assessment before seeing an AI answer, then justify what was kept, revised, or rejected.
- **Faculty developers.** Treat AI literacy as a curriculum-long competency and build verification checklists into clerkship activities.
- **Students.** Use AI after your own attempt, check claims against guidelines, and keep identifiable patient information out of unapproved tools.
- **Researchers.** Verify AI-generated citations, disclose model details, and apply TRIPOD+AI or CONSORT-AI where relevant.

## Limitations

- Narrative review, not systematic: it reports no search protocol, screening counts, or quality appraisal, and source selection is purposive.
- Cited trials have small samples and short follow-up; the authors call the scribe evidence base small and short-term.
- No new empirical data: the workflows, code, and prompt templates have not been tested for learning or patient outcomes.
- U.S.-specific institutional references and fast-changing tools limit transfer and shelf life.

## Citation

Nguyen, N., Tan, L. D., & Nguyen, H. B. (2026). [*Clinical Applications of Artificial Intelligence and Large Language Models: A Practical Primer for Medical Students*](https://www.mdpi.com/2227-7102/16/12/2184). *Education Sciences, 16*(12), 2184. https://doi.org/10.3390/educsci16122184
