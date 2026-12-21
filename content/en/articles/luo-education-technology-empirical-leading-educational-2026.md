---
title: "Generative artificial intelligence in education from a technology research perspective: a scoping review of empirical studies from leading educational technology conferences"
created: "2026-12-21T10:33:01-05:00"
updated: "2026-12-21T10:33:01-05:00"
published: "2026-05-04"
type: article
authors: ["Jiutong Luo", "Zijing Tang", "Meng Sun"]
venue: "AI, Brain and Child"
doi: "10.1007/s44436-026-00031-9"
source_url: "https://doi.org/10.1007/s44436-026-00031-9"
evidence_context: educational
page_kind: [synthesis]
research_method: [literature review, thematic analysis]
methods: [meta-analysis-systematic-review]
discipline: [learning sciences]
level: [higher ed, k 12]
audience: [researchers, educational technology developers, instructors]
foundations: [ai-literacy, cognitive-offloading]
pedagogy: [self-regulated-learning]
technology: [generative-ai, llm]
assessment: [automated-assessment]
ethics: [privacy, equity-in-ai-education]
institutions: [governance]
sources: ["raw/papers/luo-education-technology-empirical-leading-educational-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [ai-literacy, automated-assessment, cognitive-offloading, equity-in-ai-education, generative-ai, governance, llm, meta-analysis-systematic-review, metacognition, privacy, prompt-engineering, rag, scaffolding, self-regulated-learning, simulating-students]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Luo et al. (2026) present a [[meta-analysis-systematic-review|scoping review]] of empirical [[generative-ai|generative AI]] research reported at four leading technology-oriented education conferences, AIED, L@S, LAK and EDM, between 2023 and 2025. Their aim is to characterize what a technology research perspective shows about pedagogical roles, application domains and technical enablement strategies, a view they argue prior reviews underrepresent. From a corpus of conference papers the authors screened the empirical subset and coded it for demographics, participants, educational level, tasks, model types and technical approaches, combining deductive coding with inductive thematic synthesis. Publication volume grew from a handful of studies to a dominant final-year block led by AIED, with [[higher-ed|higher education]] as the primary testbed and GPT-family models as the default [[llm|large language model]] engine. The review finds a shift from content generation and [[automated-assessment|automated grading]] toward [[self-regulated-learning|self-regulated learning]] support, feedback and agentic tutoring, alongside persistent unevenness: geographic concentration, thin school-level coverage noted for its developmental risk, and few longitudinal designs. The authors read these patterns as a field leaving its novelty phase for an integration phase, while cautioning that [[privacy]], [[governance]] and [[equity-in-ai-education|equity]] concerns, the [[cognitive-offloading|risk of cognitive offloading]] and [[ai-literacy|AI literacy]] gaps remain unsettled.

*This page summarizes a review. It reports no new primary data: it is a scoping review following PRISMA-ScR of 189 empirical studies drawn from four conference proceedings, AIED, L@S, LAK and EDM, published from 2023 to 2025.*

## Key Findings
1. **Publication volume grew sharply.** GenAI studies at the four venues expanded from a handful in the first year to a dominant block in the last, led by AIED.
2. **Higher education is the primary testbed.** K-12 applications are maturing but remain a small share, even as developmental risk is raised as a design concern.
3. **Proprietary models dominate.** GPT-family systems are the default engine, though open and locally deployable alternatives gain ground for privacy and control.
4. **Roles are shifting inward.** Research is moving from generating content and grading toward tutoring, scaffolding, simulated students and metacognitive support.
5. **Technical practice is diversifying.** Prompt engineering remains the baseline, with retrieval, fine-tuning, reinforcement learning and multi-agent designs layered on top.
6. **Methods have tightened.** Experimental and mixed designs, human-versus-AI comparisons and psychometric checks now outnumber feasibility demonstrations.
7. **Coverage is uneven.** Geographic concentration in the United States, and in higher education, limits how far the field's claims travel.

## What the corpus shows

The review follows PRISMA-ScR and screened 1032 papers from AIED, L@S, LAK and EDM for 2023 to 2025, with two coders reaching a Cohen's Kappa of 0.88 on inclusion and coding decisions. Retained studies rose from 5 in 2023 to 51 in 2024 and 133 in 2025, and AIED alone hosted 90 of the 2025 studies. First authors are concentrated in the United States, with China, Germany and Australia next. Application counts concentrate in STEM: computer science and programming accounts for 54 papers, mathematics 49, language learning 24. Models are overwhelmingly from the GPT family, with ChatGPT 3.5 and 4.0 used from content generation to automated feedback. [[prompt-engineering|Prompt engineering]] serves as the ubiquitous baseline in zero-shot and few-shot form, supplemented by retrieval augmentation, fine-tuning and reinforcement learning where rubrics or pedagogical alignment matter.

## From novelty to integration

The authors organize the trajectory into pedagogical reorientation, technical reconfiguration, and contextual and developmental challenges. In the first, GenAI moves from a content-generating efficiency tool toward [[scaffolding]], dialogic tutoring and [[simulating-students|simulated students]], so the learning process becomes the design target. The second covers multi-agent architectures that split student, teacher and critic roles, plus a counter-trend toward small and open models chosen for cost, privacy and institutional control. The third collects the limits: K-12 designs accountable for developing metacognitive regulation and socio-emotional awareness, and an equity gap that follows from concentration in a few regions. The review describes broad early debate about ChatGPT giving way to granular 2025 work on feedback generation, distractor generation and [[rag|retrieval-augmented generation]], alongside a shift from feasibility demonstrations to benchmarking against human tutors or baselines. The authors note that educational simulated learners mimic observable responses rather than internal reasoning, a validity problem.

## Tensions the review leaves open

Reliance on commercial APIs limits transparency, reproducibility and institutional control over data, which the authors frame as a tension between technical sophistication and sustainable implementation. K-12 settings raise developmental questions that accuracy metrics do not capture, including over-reliance on fluent systems and the mediating role of adult guidance, and the authors call for teacher capability in the form of AI-TPACK to orchestrate rather than monitor AI. The longitudinal gap is the sharpest: performance gains measured within a session or semester say little about student agency, motivation or skill retention, leaving cognitive offloading as a genuine risk.

## What this means for practice

- **Researchers.** Track outcomes across semesters rather than sessions, report the model version and prompting setup, and test whether gains persist once scaffolds are withdrawn.
- **Educational technology developers.** [[educational-technology-developers|Developers]] should design for inspectable components: retrieval grounding, role-based agent workflows and local deployment paths that [[k-12|schools]] can audit and afford.
- **Instructors.** Treat fluent output as a draft to be checked, keep human review in feedback loops, and pair AI tutoring with explicit [[metacognition]] or reflection prompts.
- **Policymakers.** Fund independent evaluation of small and offline models in under-resourced schools and require reporting on which learner populations a deployment was tested with.

## Limitations

- The review covers four conferences (AIED, L@S, LAK and EDM) and excludes [[learning-sciences|learning sciences]] venues and journals, so it maps early-stage trends rather than the full evidence base.
- Conference papers dominate, which may underrepresent more mature or theoretically grounded journal work.
- Posters, demo abstracts and workshop proposals were excluded for limited methodological detail, as were studies of general perceptions without actual interaction.
- The analysis is descriptive and thematic rather than meta-analytic, so it estimates neither effect sizes nor the reliability of individual findings.
- No longitudinal evidence was found, so claims about sustained learning and agency remain untested.

## Citation

Luo, J., Tang, Z., & Sun, M. (2026). [Generative artificial intelligence in education from a technology research perspective: a scoping review of empirical studies from leading educational technology conferences](https://doi.org/10.1007/s44436-026-00031-9). AI, Brain and Child, 2(1), 7.
