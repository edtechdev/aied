---
title: "Knowledge structures and thematic evolution of AI-empowered theoretical education: a multi-database analysis using LDA and BERTopic (2016–2025)"
created: "2026-12-20T06:44:00-05:00"
updated: "2026-12-20T12:25:00-05:00"
published: "2026-11-26"
type: article
authors: ["Ling, X.", "Yin, H."]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1989173"
source_url: "https://doi.org/10.3389/feduc.2026.1989173"
evidence_context: educational
page_kind: [synthesis]
research_method: [literature review]
methods: [meta-analysis-systematic-review, network-analysis]
discipline: [learning sciences, teacher education]
audience: [researchers, instructors, curriculum designers]
foundations: [ai-literacy, critical-thinking, curriculum-design]
pedagogy: [collaborative-learning]
technology: [generative-ai, technology-acceptance-model, intelligent-tutoring, personalized-learning]
assessment: [assessment, feedback]
ethics: [equity-in-ai-education]
sources: ["raw/papers/ling-knowledge-structures-thematic-evolution-ai-theoretical-education-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [ai-literacy, assessment, collaborative-learning, critical-thinking, curriculum-design, equity-in-ai-education, ethics, feedback, generative-ai, governance, intelligent-tutoring, medical-education, nursing-education, online-teaching-and-learning, pedagogy, personalized-learning, teacher-education, technology-acceptance-model]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Ling and Yin (2026) ask what knowledge structure and temporal trajectory research on AI-empowered theoretical education has developed over the decade to 2025, and answer it by fitting latent Dirichlet allocation (LDA) and BERTopic to the same 1,489-publication corpus drawn from Web of Science and Scopus. The two models converge on a field organized less around technology labels than around curricula, educational actors, evidence, [[ethics|ethics]] and professional practice: both return 14 broad topics or semantic clusters, with the largest, AI-enabled [[pedagogy|pedagogy]], literacy and ethics, covering 416 records. Output accelerated in the later years, reaching 816 publications in 2025, and the temporal evidence points to reorganization rather than displacement—older concerns such as [[online-teaching-and-learning|online learning]], simulation and [[feedback|feedback]] were re-embedded in [[generative-ai|generative]] interaction, [[assessment|assessment]] evidence and platform [[governance|governance]]. They describe a descriptive map: BERTopic retained a large outlier group, cross-model correspondence was partial, and topic models cannot judge quality or causal evidence. It is best read as a monitoring framework for [[ai-literacy]], [[teacher-education|teacher capacity]] and the [[critical-thinking]] questions in that map, not as an effect claim.

## Key Findings
1. **The field has a recognizable interdisciplinary core.** It spans educational technology, teacher education, psychology, medicine, engineering and languages, not one journal.
2. **Two topic models converge only partially.** LDA gives a broad scaffold of persistent problems; BERTopic resolves finer, setting-specific clusters, and correspondence is moderate.
3. **Growth is recent and steep.** Output rose from a handful of records in 2016 to 816 in 2025, with most of the corpus published in 2024 and 2025.
4. **Change is reorganization, not replacement.** [[curriculum-design|Curriculum reform]], simulation, feedback and [[technology-acceptance-model|technology acceptance]] persist, but their functions migrate into generative interaction, evidence verification and governance.
5. **Pedagogy, literacy and ethics form the largest interpretive cluster.** In BERTopic it covers 416 records; in LDA related threads split across topics.
6. **A third of the corpus resists clustering.** The Other/outlier group is treated as disciplinary heterogeneity, not noise forced into topics.
7. **Review articles amplify integrative themes.** They concentrate in the broad generative AI, ethics and reviews topic, yet removing them leaves rankings and trajectories largely intact.

## Building a cross-database corpus

Searches of Web of Science and Scopus on 25 August 2026 returned 7,818 raw records—2,527 and 5,291 respectively—dated 1 January 2016 to 31 December 2025. Deduplication removed 1,935 duplicates; after document-type and thematic screening, 1,489 publications remained (1,371 articles and 118 reviews). Conference proceedings were excluded for comparability, a choice the authors acknowledge may underrepresent fast-moving computing fields. Both models read the same cleaned text, so differences reflect algorithms rather than corpora. Labels were checked against top terms and representative publications, and the 14-topic LDA solution was chosen on coherence, diversity and interpretability, not as a unique optimum. Two authors screened without a formal reliability statistic; conflicting judgments were excluded.

## What the two models see

LDA's largest topic was Generative AI integration, ethics and reviews (12.8%), followed by Institutional transformation and curriculum development and Technology acceptance and behavioral intention (11.1% each), AI literacy, ethics and critical thinking (9.7%), AI curricula and engineering laboratory instruction (9.3%) and Virtual environments, simulation and assessment (8.0%). BERTopic recovered a finer grain: AI-enabled pedagogy, literacy and ethics (416 publications, 27.9%), Adoption and continuance intention (9.8%), [[medical-education|Medical]] and [[nursing-education|nursing education]] (6.4%) and Domain education and learner well-being (6.0%). The clearest match joined LDA's technology acceptance topic with BERTopic's adoption cluster: 91 shared publications and a Jaccard coefficient of 41.2%. Other clusters drew on several LDA dimensions, and the mean highest LDA probability was only 0.287. The authors read this as partial convergence rather than validation.

## Rewritten problems, persistent infrastructures

Annual shares show reorganization, not simple displacement. Early shares were led by institutional transformation, engineering curricula, virtual simulation and professional training; intelligent scoring, learner well-being and [[ai-literacy|AI literacy]] strengthened in 2021 and 2022; after 2023, generative AI integration, technology acceptance, teacher development and [[personalized-learning|personalized feedback]] rose together. LDA's Generative AI integration, ethics and reviews theme grew from an early mean share of 2.29% to 8.80%, with momentum of 3.35 percentage points per year and a 16.8% share in 2025. Institutional transformation stayed large but declined in recent momentum (a slope of −5.48 percentage points), as did virtual environments (−3.26) and intelligent scoring (−3.39). BERTopic's adoption and continuance intention cluster reached 12.01% in 2025. A temporal check found no ChatGPT or GenAI terminology in the affected early documents, so labels stayed historically neutral. Their summary is that [[intelligent-tutoring|intelligent tutoring]], [[feedback]] and simulation were rewritten inside generative and governed environments rather than abandoned.

## A forward-looking agenda

The agenda is an author synthesis, not a forecast. It names six priorities: learner agency and AI literacy; collaborative knowledge construction; platform governance and educational equity; teacher and curriculum capacity; traceable assessment evidence; and domain-sensitive transfer. The authors propose a reporting standard covering cross-database searching, deduplication, screening, model diagnostics and outlier handling. For [[assessment]], the priority is to separate system output from learner knowledge and record selection, revision and transfer; for [[collaborative-learning]], to examine how learners, peers and systems divide cognitive work; for [[equity-in-ai-education]], to report data provenance, recommendation logic and appeal procedures.

## What this means for practice

- **Researchers.** Treat topic models as a map and reporting standard, not evidence of quality; pair corpus trends with close reading.
- **Instructional designers.** Separate using a system, explaining it, verifying its output and taking responsibility for it in learning outcomes.
- **Faculty developers.** Connect AI training to curricular judgment and evidence verification, not tool operation alone.
- **Administrators.** Treat platform governance as a condition for equitable access; require reporting on data collection, risk labels and content recommendations.

## Limitations

- The corpus is limited to Web of Science and Scopus, 2016–2025; non-English work, adjacent terminology and 2026 work may be missing, and conference proceedings were excluded.
- BERTopic assigned 494 publications (33.18%) to Other/outlier; the share may reflect embedding, UMAP and HDBSCAN settings as well as disciplinary heterogeneity.
- Topic solutions are not unique: LDA was seed-sensitive, and alternative BERTopic settings changed cluster counts and outlier shares substantially.
- Topic models cannot judge theoretical quality, causal evidence or ethical legitimacy, and some labels may conceal internal variation.
- Early-year estimates are imprecise because annual corpus size ranged from 9 in 2016 to 816 in 2025, and a global topic can change meaning over time.

## Citation

Ling, X., & Yin, H. (2026). [Knowledge structures and thematic evolution of AI-empowered theoretical education: a multi-database analysis using LDA and BERTopic (2016–2025)](https://doi.org/10.3389/feduc.2026.1989173). *Frontiers in Education, 11*, 1989173.
