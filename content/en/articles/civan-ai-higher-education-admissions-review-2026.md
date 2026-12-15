---
title: "The use of Artificial Intelligence in higher education admissions: a scoping review"
created: "2026-11-30T07:40:43-05:00"
updated: "2026-12-15T17:21:00-05:00"
type: article
authors: ["Civan, B. S."]
published: "2026"
venue: "Assessment in Education: Principles, Policy & Practice"
source_url: https://doi.org/10.1080/0969594X.2026.2717193
doi: "10.1080/0969594X.2026.2717193"
sources: ['raw/papers/civan-ai-higher-education-admissions-review-2026.md']
source_depth: full text
confidence: high
evidence_context: educational
research_method: [literature review]
page_kind: [synthesis]
level: [higher ed]
audience: [researchers, administrators, assessment professionals, policymakers]
technology: [machine-learning, llm, conversational-ai, educational-nlp]
assessment: [assessment-validity, ai-detection, evaluative-judgment]
methods: [meta-analysis-systematic-review]
foundations: [interpreting-and-applying-aied-research]
institutions: [governance, educational-policy-ai]
ethics: [equity-in-ai-education, automation-bias, trust]
connected_concepts: [governance, educational-policy-ai, assessment-validity, ai-detection, automation-bias, equity-in-ai-education, human-ai-collaboration, explainable-ai]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-11-30"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
---

> **Synthesis:** Civan's [[meta-analysis-systematic-review|scoping review]] maps **25 studies** of AI in [[higher-ed|higher education]] admissions, drawn from records found in ERIC, Scopus, and Web of Science and narrowed through title-and-abstract screening, full-text review, and exclusions. The corpus is recent and narrow: most studies appeared in 2024 or later, 14 were conducted in the United States, and 18 used quantitative designs. Three themes organize the map — institutional systems, applicant use of AI in performance-based assessment, and [[governance|governance]] — and support the review's argument that AI in admissions does not merely speed up processing but redefines how merit is operationalized and how fairness is judged.

Admissions is where a university's claims about merit turn into a decision about a person, and every criterion it uses — scores, statements, interviews — carries assumptions about whose achievement counts. Selective institutions now receive far more applications than they have places, and many have adopted AI to answer applicants, screen files and predict outcomes. What that literature contains for the years after 2020, when both application volumes and generative AI capability shifted quickly, had not been mapped.

## Key Findings

- **The evidence base is four years old and accelerating.** Of the included studies, 1 appeared in 2020, 2 in 2021, none in 2022, 2 in 2023, 10 in 2024, 9 in 2025 and 1 by February 2026.
- **One country and one method dominate.** 14 studies were conducted in the United States, then Vietnam (3) and Saudi Arabia (2), with one each in China, Germany, Lithuania, Morocco, South Korea and Spain; 18 were quantitative, 6 mixed methods and 1 qualitative.
- **Institutions deploy AI in two places.** 12 studies fell under institutional use, split evenly (6 and 6) between pre-admission chatbots and selection and evaluation; 7 covered applicants' own AI use and 6 fairness and governance.
- **Chatbot performance is measured against defined intents, not applicant outcomes.** NEU-chatbot reported 97.1% intent detection across more than 50,000 queries in three months, Tayseer covered more than 50 question types at about 90% accuracy, and retrieval-augmented LLMs scored above 0.88 BERTScore F1 against human counselor responses.
- **Predictive models are accurate and unequal at once.** Van Busum and Fang report 87–89% correct classification alongside bias gaps above 8%: a specificity gap of 8.9% and a sensitivity gap of 8.1% for non-White students, and a 9.7-percentage-point sensitivity gap for first-generation students.
- **Detection works; reviewers do not.** Zhao et al. separated human from AI-generated or AI-revised text at 99.8–99.9% accuracy, yet reviewers in Vaccaro et al. rated AI-generated medical school essays higher than human ones (5.0 versus 4.7) and identified authorship only 56% of the time. ZeroGPT reached 91% accuracy with a 3% false-positive rate.
- **LLMs approach typical applicant performance without reliably exceeding it.** ChatGPT-4 answered 59% of AAMC situational judgment items correctly, with only moderate agreement between models (Fleiss κ ≈ 0.3–0.4), and 40–60% of Arabic General Aptitude Test items against a human average of 65/100.

## What the screening protocol selected for

The search is reported in enough detail to audit: Scopus returned 392 records, Web of Science 221 and ERIC 60, searched from November 2025 to February 2026 with one Boolean string combining artificial intelligence, admission, and higher education, university or college. Rayyan.ai removed 39 duplicates, leaving 634 titles and abstracts; screening excluded 588, and full-text review excluded 21 more, each with its reason listed in the appendix. The 25 survivors were charted by year, country and method, then coded in NVivo 14 through reflexive thematic analysis.

The protocol excluded conceptual, theoretical and policy-oriented studies without empirical application, and AI in non-higher-education selection such as residency or employment. That decision shapes the result. A field in which 18 of 25 studies are quantitative and exactly one is qualitative describes what researchers did, but it also describes what this review was willing to count. The English-language, peer-reviewed, 2020-onward limit removes vendor documentation, institutional reports and non-English scholarship, where much admissions practice is actually described.

## Merit, formalized by the model

In Li et al.'s model of graduate admission, cumulative GPA was the most influential predictor, while research experience and TOEFL scores contributed comparatively little. Civan's reading is the review's sharpest move: a model trained on past admissions decisions cannot discover what merit is, only what previous committees rewarded. If GPA dominated those decisions, the algorithm turns an institutional preference into an optimized rule and returns it as a neutral score.

Van Busum and Fang's classifiers were right about 87–89% of the time while their errors fell unevenly across groups — the gap between aggregate accuracy and equal error rates that appears whenever a model learns from unequal decisions. [[automation-bias|Automation bias]] here is not a defect a better model removes, because the training signal is the unequal history itself.

Automation also changes what reaches the human who decides. Chafiq et al. extracted entities from 2,325 CVs at 82% detection accuracy and roughly 3.8 seconds per document, turning narratives into comparable fields. Even [[human-ai-collaboration|human–AI hybrid systems]] such as FAIR-VID, which gives admissions officers structured evidence rather than decisions, hand judgment material a model has already shaped: the question is not whether a human signs off but what the algorithm decided they would see.

## What admissions tasks measure once applicants use AI

On the applicant side the review converts [[ai-detection|detection]] into a question about [[assessment-validity|construct validity]]. Zhao et al. show that machine writing carries a stylistic signature, and Hollman et al. found ChatGPT personal statements more predictable and repetitive than human-authored ones. But detection answers a forensic question, not an admissions one. In Vaccaro et al., reviewers preferred the machine essays and identified authorship correctly only 56% of the time, and a 3% false-positive rate marks some human-written essays as machine-made in a process with no appeal.

Two findings widen the problem. Alvero et al. found that AI-generated admission essays resemble those written by socioeconomically advantaged male applicants, so generative AI standardizes expression toward an already privileged style — an [[equity-in-ai-education|equity]] problem detection tools cannot address. And LLM performance on admissions tests is high enough to matter for test design: if a score can be produced with substantial AI help, it evidences the applicant's access to tools as much as their reasoning.

Pyle and Andalibi found vendors promising efficiency, reduced bias and transparency while applicants reported uncertainty about how they were evaluated, concern about data practices and pressure to write toward imagined algorithmic expectations; transparency for the institution was not transparency for the applicant — the gap [[explainable-ai|explainable AI]] would have to close, and the thing an [[educational-policy-ai|admissions AI policy]] would have to state. Liu et al.'s experiment with 948 adults found that judgments about AI authorship track prior AI experience, self-assessed knowledge and ethical attitudes rather than accuracy, so officer intuition is not a stable safeguard.

Perceptions are malleable: 304 German students surveyed by Marcinkowski et al. judged AI-based admissions fairer than human judgment, and Shin et al. found that students' comfort rose when an AI interview was framed as advisory rather than determinative (t = −4.19, p < .001).

## What this means for practice

- **Admissions offices.** Report accuracy and error rates by group together. A classifier that is right 87–89% of the time and rejects first-generation applicants at a higher rate is not a finished system, and readers should be trained to expect AI-assisted files rather than trusted to spot them.
- **Assessment designers.** Treat AI assistance as part of the construct rather than as cheating to be detected, and state whether a task samples unaided reasoning, tool-supported reasoning, or both.
- **Institutional leaders.** Publish whether and how AI is used in admissions, what data it draws on, and what role its output plays in the decision. Applicants' concern in this literature was not knowing, which is a governance problem before it is a technical one.
- **Researchers.** Fill the empty parts of the map: qualitative and longitudinal work, applicants' and staff experiences, and settings outside the United States, which supplied 14 of 25 studies.

## Limitations

- The review maps the field and does not appraise study quality or synthesize effect sizes, so it cannot say whether any admissions use of AI works. Its claims are about what has been studied and how.
- A single author screened, coded and analyzed the corpus with no second rater and no inter-rater reliability statistic; a research journal documents the reasoning but does not test it.
- Excluding conceptual, theoretical and policy-only studies, English-language sources and gray literature biases the corpus toward quantitative empirical work and toward journals indexed in three databases.
- 25 studies is a small base, unevenly distributed across the three themes, so none of them rests on a large body of evidence.
- The corpus is concentrated in the United States and in 2024–2025 publications, so the map reflects the research system producing admissions AI scholarship as much as the practice it studied. Growth after 2023 coincides with the spread of generative AI, but the review cannot separate that from publication pressure or the lag between practice and peer-reviewed reporting.

## Citation

Civan, B. S. (2026). [*The use of Artificial Intelligence in higher education admissions: a scoping review*](https://doi.org/10.1080/0969594X.2026.2717193). *Assessment in Education: Principles, Policy & Practice*.
