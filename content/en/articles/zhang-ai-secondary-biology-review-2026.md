---
title: "Integrating Artificial Intelligence into Secondary School Biology Instruction: A Review of Educational Applications and Learning Impacts"
created: "2026-12-17T05:53:13-05:00"
updated: "2026-12-18T04:12:50-05:00"
type: article
authors: ["Lidan Zhang"]
venue: "Journal of Language, Culture and Education"
published: "2026"
doi: "10.70267/jlce.v3n6.6272"
evidence_context: educational
foundations: [ai-literacy, curriculum-design, teacher-role]
pedagogy: [inquiry-based-learning, project-based-learning]
technology: [generative-ai, intelligent-tutoring, virtual-and-augmented-reality, simulation]
assessment: [learning-gains]
discipline: [biology education, science education]
level: [secondary]
audience: [instructors, curriculum designers, researchers]
page_kind: [synthesis]
research_method: [literature review]
sources: ["raw/papers/zhang-ai-secondary-biology-review-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-17"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-18"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Zhang (2026) reviews how artificial intelligence is being used in secondary school [[biology-education|biology education]] and argues that its value depends less on the tool than on how it is folded into teaching. The review sorts applications into four families: intelligent image recognition for morphology and histology, immersive simulations of biological processes, AI teaching assistants and adaptive assessment for large classes, and [[project-based-learning|project-based learning]] that pairs [[generative-ai|generative AI]] with inquiry. Across these cases the author reports positive effects on concept learning, interest, and inquiry, including a [[learning-gains|learning gain]] from a meta-analysis of 32 middle school STEM experiments. Yet the same cases expose bottlenecks: designs that favor recall over hypothesis generation, unequal hardware and connectivity, thin teacher training in AI-integrated pedagogical content knowledge, and unresolved concerns about hallucination and data privacy. Zhang concludes that AI should enable rather than replace life-[[science-education|science]] teaching, and proposes low-cost open tools, local content, immersive teacher development, and human–AI collaborative assessment as the path forward.

*This page summarizes a thematic synthesis and narrative review that analyzes published cases; it reports no new primary data.*

## Key Findings

1. **AI reaches secondary biology through four application families.** The review covers image recognition for morphology and histology, simulation of biological processes, AI teaching assistants with adaptive assessment, and AI-supported project work.
2. **Image recognition turns morphology into a modeling task.** Students label diagnostic features, train or inspect a VGG16 classifier, and compare its predictions with their own observations, which the review links to better concept scores and reasoning.
3. **Immersive kits raise scores but need support.** An augmented-reality identification kit used with 149 Thai high school students raised average scores, yet equipment maintenance and technical staffing remained obstacles.
4. **Adaptive assistants address large-class personalization.** A meta-analysis of 32 middle school STEM randomized experiments showed a positive overall effect, with adaptive assessment tools strongest, and AI assistants diagnosed errors and reduced grading load.
5. **Affective and higher-order benefits come with caution.** Interactive tasks are linked to engagement and lower anxiety, and project-based AI work can support inquiry when students verify AI outputs; students themselves remain wary of accuracy.
6. **Bottlenecks and integration frame the agenda.** Zhang cites recall-heavy designs, hardware and connectivity gaps, limited teacher training, and unresolved ethical risks, then recommends blending real and virtual work and human–AI assessment rather than substitution.

## Where AI enters the biology classroom

The review groups applications into four families. Intelligent image recognition supports morphology and histology: high school students used Python and Google Colab to train and inspect a VGG16 classifier on four similar Thai herbs, and another compared model predictions with thyroid-tissue diagnoses. Immersive tools simulate cells and ecosystems, and camera kits linked to [[virtual-and-augmented-reality|augmented reality]] identify insects and plants in the field. In large classes, AI assistants provide [[intelligent-tutoring|intelligent tutoring]] and adaptive assessment, diagnosing errors and automating grading. [[project-based-learning|Project-based learning]] supplies the fourth route, with students testing AI predictions against their own hypotheses.

## What the cases report about learning

Zhang reports cognitive, affective, and higher-order benefits, though the evidence is uneven. A meta-analysis of secondary STEM studies found an overall AI effect size of 0.455, rising to 1.765 for augmented and virtual reality tools; individual interventions report a 7.52-point gain from an augmented-reality kit. Interactive tasks are also linked to participation and reduced anxiety, though students in Ho Chi Minh City valued AI for simulating mitosis and photosynthesis while doubting its accuracy. Higher-order benefits are conditional: project work supports inquiry when students check AI output against evidence, but much current use is exam preparation and homework help.

## Bottlenecks and the route forward

Four constraints separate promising cases from routine practice. Designs emphasize recall while rarely supporting hypothesis generation. Infrastructure is uneven: 94% of teachers in developing contexts reported schools lacking basic STEM materials, and power or connectivity is unreliable in parts of South Africa and Nigeria. Teacher preparation is thin—one systematic review of 155 studies found only 7.7% addressed professional development—and unfamiliarity can harden into distrust. Hallucinated content, opacity, privacy, and AI's energy cost also remain unresolved.

Zhang's proposals respond in kind: pair real laboratory work with virtual exploration and low-cost offline tools, use local species and clinical samples, and make teacher development immersive through debugging code and training models on platforms such as Google Colab. Assessment should move beyond recall to human–AI collaboration evaluating hypothesis generation, variable control, and data analysis. AI should support biology teaching rather than replace the [[teacher-role|teacher]] or living systems.

## What this means for practice

- **Instructors.** Pair one abstract topic with a simulation or image-classification task and a hands-on observation; ask students to explain where evidence and model predictions disagree.
- **Curriculum designers.** Sequence AI use toward hypothesis generation, experimental design, and data analysis rather than answer lookup, and define criteria for judging generated claims.
- **Teacher educators.** Offer immersive workshops in which teachers annotate data, fine-tune a model, and inspect failures, followed by a sustained learning community.
- **Administrators.** Budget for connectivity, maintenance, and technical support alongside devices, and set rules on student data and acceptable use before scaling pilots.

## Limitations

- As a narrative, case-based review, it reports no search strategy, inclusion criteria, or quality appraisal, and presents no new primary data; cited studies mix short interventions, a meta-analysis, and surveys whose designs are not comparable.
- Examples come mainly from China and a few cases in Thailand, Vietnam, Nigeria, and South Africa, leaving other systems unexamined.
- Learning-gain claims rest on short-term, topic-specific tests; retention, transfer, and effects on independent inquiry remain untested.
- The training, hardware, and assessment proposals are recommendations, not evaluated interventions, and rest on broader AI-in-education reviews rather than evidence about biology teachers.

## Scope and open questions

- Which application yields the largest durable gain in biology, and for which topics, students, and school resources, remains unknown.
- How to build teachers' AI capacity at scale—and sustain it beyond externally funded pilots—is unsettled.
- Whether explainable, process-oriented human–AI assessment is reliable and fair relative to conventional biology examinations awaits validation.

## Citation

Zhang, L. (2026). [*Integrating Artificial Intelligence into Secondary School Biology Instruction: A Review of Educational Applications and Learning Impacts*](https://doi.org/10.70267/jlce.v3n6.6272). *Journal of Language, Culture and Education, 3*(6), 62–72.
