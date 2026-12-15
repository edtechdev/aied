---
title: "Artificial Intelligence in K-12 Statistics Education: A Systematic Review of AI Roles, Instructional Designs, and Reported Learning Outcomes"
created: "2026-11-30T06:20:29-05:00"
updated: "2026-12-15T15:30:00-05:00"
type: article
authors: ["Putri, M. R."]
published: "2026"
venue: "Conjecture: Advances in Mathematics Education, 1(1)"
sources: ['raw/papers/putri-ai-k12-statistics-education-review-2026.md']
source_depth: full text
confidence: high
evidence_context: educational
research_method: [literature review]
page_kind: [synthesis]
level: [k 12, secondary, middle school, primary education]
audience: [researchers, curriculum designers, instructors]
discipline: [statistics and data science education, math education]
technology: [machine-learning, llm, generative-ai, intelligent-tutoring, visualization]
assessment: [learning-gains, assessment-validity]
methods: [meta-analysis-systematic-review, qualitative-research, design-based-research]
foundations: [ai-literacy, curriculum-design, limitations-in-aied-research, interpreting-and-applying-aied-research]
pedagogy: [scaffolding, inquiry-based-learning]
ethics: [accessibility]
connected_concepts: [statistics-and-data-science-education, machine-learning, ai-literacy, intelligent-tutoring, generative-ai, curriculum-design, learning-gains, visualization]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-11-30"
    agent: hermes-agent
---

> **Synthesis:** Putri reviewed twelve studies, published between 2014 and 2026, that bring [[machine-learning|machine learning]] into [[k-12|K-12]] [[statistics-and-data-science-education|statistics and data lessons]], selected from a Scopus search that returned 490 records. Eight studies treat AI as the subject students are meant to understand and use statistical work as the way in; three treat it as a tool, and one as the context for learning probability. No included study compared learning with and without AI, and the only effect size in the set, a small pre-post gain, measured machine-learning concepts rather than statistical understanding. The review maps a field whose claims about AI improving statistics learning run ahead of what its studies actually measured.

Statistics has the strongest claim on [[ai-literacy|AI literacy]] of any school subject: a model is built from data, and the ideas a student needs in order to understand one — training cases, error rates, performance on data the model has not seen — are statistical ideas. That overlap has produced a recognizable genre of classroom design, mostly decision trees built by hand and then in software. What it has not yet produced is evidence that the AI component adds anything to the statistics, and this review is organized around that gap.

## Key Findings

- **Twelve studies survived a 490-record search.** A Scopus query returned 490 records; limits left 230 for screening, 216 were excluded at title and abstract, 14 were read in full, and 12 were included, nine of them in 2024 or later.
- **AI is mostly the subject of instruction, not the instrument.** Eight studies coded AI as content, three as a tool, and one as a context. Decision trees were the technique in four studies, all from one Paderborn research group; large language models appeared in three, all from 2025 or 2026.
- **The tool strand is three studies deep and has no comparison.** San Pedro et al. (2014) applied a carelessness detector to 126 students using an [[intelligent-tutoring|intelligent tutoring system]] on scatterplots; Ramadhani et al. (2026) embedded ChatGPT in GeoGebra applets for 190 students; Buzzi et al. (2025) used ChatGPT to adapt a three-lesson Grade 1 program for one blind pupil, and no student had yet used the result.
- **The statistical work stops before the question.** Analyzing data appeared in all 11 studies that described learning activities and interpreting results in ten, but collecting or considering data in eight and formulating investigative questions in only two.
- **Statistical understanding was measured qualitatively; the one effect size is about machine learning.** Cassidy et al. (2026) reported a small pre-post gain on a machine-learning assessment for 94 matched students, with about 19% of score variance between classrooms, and the assessment did not measure data interpretation.
- **Where students struggled, the difficulty was statistical.** In the upper secondary unit, seven of 13 pairs split the data by the target variable rather than a predictor, and contextual plausibility drove label choice in four of eight pairs taught with regular data and none of five taught with blinded data.

## Three roles, and one the framework could not place

The review codes AI's role as tool, content or context, and the distribution is lopsided. Eight studies treat AI as content: four decision-tree units from the Paderborn group, a supervised and unsupervised machine-learning [[curriculum-design|curriculum]] across nine New England districts (Cassidy et al., 2026), k-means clustering read through face and star glyphs (Zhou et al., 2024), text analysis in a Russian online bootcamp (Deryabin, 2024), and a conceptual case for data science courses as a route to AI literacy (Schiffman et al., 2026).

The three tool studies split along Ouyang and Jiao's paradigms, and the split is the finding. The 2014 tutoring study is AI-directed, with the system directing and the learner receiving; the Indonesian GeoGebra study is AI-supported, with students asking ChatGPT to check and correct their own commands; the Italian study is teacher-facing, with ChatGPT adapting lessons for a blind pupil, a use the author places outside paradigms built around the learner's relation to AI. No study gave students the AI-empowered role of leading an inquiry with AI.

Teacher support is therefore a role the review can describe but not analyze: one feasibility study, comparing two ChatGPT versions without students, is the whole evidence base.

## What the designs could show

That single effect size is d = 0.21, from Cassidy et al.'s 94 matched students.

The twelve studies range from opinion pieces to a pre-post study. Eight analyzed student data: two qualitative interview studies, an analysis of computational essays, correlational educational data mining, a within-subject comparison of [[visualization|visualization designs]], educational design research, a case study of an online bootcamp, and a single-group pre-post study with psychometric analysis. Samples ran from three students to 190. The other four reported designs or arguments: an opinion article, a module description, a feasibility study of AI-generated lesson adaptations, and a design poster.

The comparison structure is the weak point. No study compared learning with and without AI. The closest designs compare versions of an AI-supported environment: a Scatterplot Tutor with and without a pedagogical agent, used by 64 of the 126 students, and four glyph designs in a within-subject study of 25 students. The two-class comparison in Fleischer and Biehler (2025) varied two design elements at once and was described by its authors as not fully reliable.

The [[learning-gains|learning gains]] the review can report are therefore narrow. Statistical understanding was assessed qualitatively in the interview studies and the analysis of decision-tree construction, descriptively through SOLO levels in the Indonesian study, and by accuracy of interpretation across glyph designs. The single pre-post effect size, d = 0.21, came from an assessment of machine-learning concepts that did not cover data interpretation.

## Friction, context, and what a helpful tool removes

The most instructive result is not an effect size but a pattern of difficulty. In the Paderborn upper secondary unit, students built decision trees by hand — splitting data, counting misclassifications, testing the tree on held-out cases — and most matched the intended procedure, with a mean intention adherence score of 0.83. The departures were statistical: seven of 13 pairs split the data by the target variable instead of a predictor, a known difficulty in bivariate data analysis, namely deciding which variable defines the reference quantity for a question. Choosing labels from contextual plausibility rather than from the data appeared in four of eight pairs taught with regular data and none of five taught with blinded, context-free data.

The tool studies point at the same mechanism from the other side. In Ramadhani et al. (2026), students leaned on ChatGPT to repair faulty GeoGebra commands, and the help let them finish their graphs; the authors report that it did not by itself produce conceptual understanding and could limit deeper engagement when used without reflection. A tool that removes procedural obstacles can also remove the friction through which a student comes to understand a graph.

The review's strongest practical suggestion is therefore a sequence rather than a product: data cards handled by hand before software, blinded data to separate what the data show from what students expect, and [[generative-ai|generative AI]] used for procedural repair paired with prompts asking what the corrected output means. AI as content and AI as a tool meet where a student decides what counts as evidence, and only the first has designs that make that decision visible.

## What this means for practice

- **Curriculum designers.** Sequence the model before the software: hand-built decision trees or data cards made each step visible, and in one study the cards exposed reasoning the software would have hidden.
- **Instructors.** When students use a chatbot to repair a command or a graph, require them to explain what the corrected output means; a finished artifact is not evidence of understanding.
- **Researchers.** Compare learning with and without AI, and measure statistical reasoning across all four stages of the investigative cycle rather than machine-learning vocabulary alone.
- **Administrators.** Treat claims that an AI tool improves statistics learning as unsubstantiated for now; the reviewed corpus contains no with-and-without comparison, and the only effect size concerns machine-learning concepts.

## Limitations

- The open-access limit removed 196 of the 426 English-language records, a restriction PRISMA-S flags as a high risk of bias, and only Scopus was searched, so subscription-only work is likely missing.
- The base is 12 studies, four from a single research group and four with no student data, and no risk-of-bias or quality appraisal tool was applied.
- Synthesis was thematic and narrative with no pooling, so statements about outcomes describe what studies reported, not how effective AI is.
- Role coding required judgment: natural language processing in the Russian bootcamp served both as an inquiry tool and as content, and was coded as content.
- Germany and the United States supplied four studies each and only one study concerned [[primary-education|primary school]], so the map describes a narrow slice of K-12.
- The review analyzes no student-level data of its own; it can show what the field measured, not whether any design works.

## Citation

Putri, M. R. (2026). *Artificial Intelligence in K-12 Statistics Education: A Systematic Review of AI Roles, Instructional Designs, and Reported Learning Outcomes*. *Conjecture: Advances in Mathematics Education*, 1(1).
