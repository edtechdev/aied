---
title: "A scoping review of artificial intelligence tools not based on large language models in classroom workflows and pedagogical innovation"
created: "2026-12-21T09:07:36-05:00"
updated: "2026-12-21T09:07:36-05:00"
type: article
published: "2026-12-19"
authors: ["Ruth Udu Ohaka", "Dacosta Boateng", "Ursular Koranteng", "Unyime Ulonna Harrison", "Damilare Timothy Ogunjobi", "Bright Mleta"]
venue: "Discover Education"
doi: "10.1007/s44217-026-02476-9"
source_url: "https://doi.org/10.1007/s44217-026-02476-9"
evidence_context: educational
page_kind: [synthesis]
research_method: [literature review]
audience: [instructors, administrators, policymakers, researchers, educational technology developers]
foundations: [ai-education]
technology: [intelligent-tutoring, learning-analytics, adaptive-learning, educational-robotics, speech-and-voice-technologies]
assessment: [automated-essay-scoring, automated-assessment, remote-proctoring]
methods: [meta-analysis-systematic-review]
institutions: [governance, educational-policy-ai]
ethics: [privacy, bias-mitigation, equity-in-ai-education]
sources: ["raw/papers/ohaka-non-llm-ai-classroom-workflows-scoping-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [ai-education, intelligent-tutoring, learning-analytics, adaptive-learning, educational-robotics, automated-essay-scoring, remote-proctoring, governance, educational-policy-ai, privacy, bias-mitigation, equity-in-ai-education, meta-analysis-systematic-review, ai-technologies]
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Ohaka et al. (2026) map the literature on [[ai-education|AI in education]] tools that do not rely on large language models, arguing that the debate's focus on chatbots has obscured the wider ecology of systems embedded in classroom workflows. Their [[meta-analysis-systematic-review|scoping review]] screened 434 records and synthesized 27 documents across nine databases, most of them reviews or conceptual and policy sources rather than primary studies. Organizing tools by four stages — before class, during class, after class, and across the course — the review finds measured outcome evidence concentrated in meta-analyses of [[intelligent-tutoring|intelligent tutoring]], with effects that depend on how outcomes are measured. No tool-specific document addressed the before-class stage, primary studies came from high-income countries, and evidence on long-term integration, teacher agency, [[equity-in-ai-education|equity]], and [[governance|governance]] was largely conceptual. The authors offer a workflow-ecology framework and a research agenda for pedagogically accountable adoption, including a call to apply the framework to [[llm|LLM]]-based tools.

## Key Findings
1. **Non-LLM AI forms a fragmented classroom ecology.** The review maps twelve tool categories across planning, instruction, practice, feedback, assessment, and monitoring rather than a single technology.
2. **Measured outcome evidence is concentrated in tutoring.** Meta-analyses of intelligent tutoring report moderate to large effects, though estimates depend on whether tests are locally developed or standardized.
3. **The before-class stage has no tool-specific evidence.** Lesson planning, content generation, and differentiation appear only in field-level syntheses, not in any study of a specific non-LLM tool.
4. **Primary evidence is thin.** Of the 27 included documents, only three are primary studies and one examines a tool in an authentic teaching workflow.
5. **Predictive analytics needs teachers to act.** A large distance-learning implementation found better student performance when teachers engaged with predictive data, not merely when dashboards existed.
6. **Equity gaps run through the evidence.** All three primary studies were conducted in high-income countries, and an audit found large racial disparities in speech recognition accuracy.
7. **Responsible use turns on workflow conditions.** The authors frame adoption around teacher judgment, transparent data governance, and equity safeguards rather than tool capability.

## What the review covered

Following PRISMA-ScR and Joanna Briggs Institute guidance, the team searched nine databases and supplementary sources, removed 122 duplicates, screened 434 records on title and abstract, and assessed 74 full texts. Of the 27 included documents, three were primary empirical studies, 13 were evidence syntheses, and 11 were conceptual, ethical, or policy documents. Eleven documents were tool-specific and 16 were field-level; only intelligent tutoring and learning analytics dashboards had more than one tool-specific document, while grading, lesson planning, and simulations had none. Higher education dominated the documents with a single defined level (7 of 8), K-12 was the sole focus of one synthesis, and only one document was organized around a subject area, academic writing. The four-stage workflow model places teacher professional judgment and [[human-in-the-loop-ai|human oversight]] between the tools and the data and platform infrastructure.

## What the evidence supports

The strongest measured evidence concerns tutoring: two meta-analytic syntheses report a mean effect of approximately 0.76 for step-based tutoring relative to no tutoring (close to the 0.79 for human tutoring) and a median effect of 0.66 standard deviations across 50 controlled evaluations. The same review showed that effect size depends on whether outcomes are measured with locally developed or standardized tests, and that effects were small in evaluations with flawed implementations. Predictive analytics had one primary study in an authentic workflow: a distance-learning university implementation involving 59 teachers, nine courses, and 1,325 students found better student performance when teachers engaged with the predictive data, though perceptions and uses varied. A review of 252 [[learning-analytics|learning analytics]] studies found models often built to inform instructors rather than to automate adaptation. [[automated-essay-scoring|Automated writing evaluation]] clustered around micro-level revision of English essays, and a technical audit found substantial racial disparities in [[speech-and-voice-technologies|speech recognition]] word error rates. Evidence for adaptive practice, grading, lesson planning, and simulations rested on field-level syntheses rather than tool-specific studies.

## What the map says about gaps and risks

The review reports a largely conceptual evidence base for risk. Algorithmic bias, privacy and the datafication of students, surveillance through proctoring, automation of professional judgment and possible [[deskilling|deskilling]], over-reliance on automated feedback, unequal access, limited teacher training, and opacity all appear mainly in reviews and policy documents; only two primary studies contributed directly, an audit of speech recognition accuracy and a survey of students' reluctance to share data. All three primary studies came from high-income countries, and no document reported primary data from a low- or middle-income country. Compared with the LLM literature, the non-LLM ecology is older, has longer-standing tutoring outcome evidence, and includes institutionally embedded tools such as predictive analytics and proctoring that act on students rather than with them. The workflow lens reframes adoption as a question of where AI enters teaching, whose judgment it augments or displaces, and what conditions — teacher capacity, transparent [[privacy|data governance]], and equity safeguards — must hold for it to support rather than replace professional judgment.

## What this means for practice

- **Instructors.** Start from the pedagogical task, use AI for formative support before high-stakes decisions, and check outputs rather than accepting them.
- **Administrators.** Budget time and training for teachers to interpret analytics and dashboards; a dashboard alone is not an intervention.
- **Policymakers.** Require equity audits, data-governance rules, and transparent procurement before scaling tools, including proctoring and predictive systems.
- **Educational technology developers.** Report the workflow stage a tool enters and how teachers remain the interpreters of its outputs.
- **Researchers.** Conduct primary studies that report context, teacher role, longitudinal outcomes, and evidence from low- and middle-income countries.

## Limitations

- As a scoping review, it maps the field without appraising individual study quality, and the English-language restriction omits other scholarship.
- The corpus is predominantly secondary: 24 of 27 documents are syntheses or conceptual and policy sources, so the findings describe the literature rather than independent effects.
- Only one primary study examines a tool in an authentic teaching workflow, and all three primary studies come from high-income countries.
- Excluding LLM-based tools omits the fastest-growing part of the field; no included document was published after 2024.
- Terminology is inconsistent across studies and proprietary algorithms are under-reported, so the map may lag the tools actually in classrooms.
- The workflow and technical-development criteria left coverage of fully online courses, MOOCs, and dropout prediction thin.

## Citation

Ohaka, R. U., Boateng, D., Koranteng, U., Harrison, U. U., Ogunjobi, D. T., & Mleta, B. (2026). [*A scoping review of artificial intelligence tools not based on large language models in classroom workflows and pedagogical innovation*](https://doi.org/10.1007/s44217-026-02476-9). Discover Education, 5, 1506.
