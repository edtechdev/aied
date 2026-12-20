---
title: "Artificial intelligence applications in surgical education and training: a systematic review"
created: "2026-12-20T18:02:36-05:00"
updated: "2026-12-20T18:02:36-05:00"
published: "2026-06-24"
type: article
authors: ["Talia Tene", "Paulina Elizabeth Valverde Aguirre", "Ángel Floresmilo Parreño Urquizo", "Diego Fabián Vique López"]
venue: "Frontiers in Artificial Intelligence"
doi: "10.3389/frai.2026.1815315"
source_url: "https://doi.org/10.3389/frai.2026.1815315"
evidence_context: educational
page_kind: [synthesis]
research_method: [literature review]
methods: [meta-analysis-systematic-review]
discipline: [medical education, professions education]
level: [higher ed, graduate]
audience: [medical educators, curriculum designers, assessment designers, researchers]
foundations: [ai-literacy]
pedagogy: [professional-training, mastery-learning, transfer-of-learning]
technology: [machine-learning, simulation, generative-ai, intelligent-tutoring]
assessment: [automated-assessment, feedback]
ethics: [privacy, hallucination-risk]
institutions: [governance]
sources: ["raw/papers/tene-applications-surgical-education-training-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [adaptive-learning, ai-literacy, automated-assessment, cognitive-load-theory, explainable-ai, feedback, generative-ai, governance, hallucination-risk, intelligent-tutoring, machine-learning, mastery-learning, meta-analysis-systematic-review, privacy, professional-training, sensor-and-gaze-analytics, simulation, transfer-of-learning, virtual-and-augmented-reality]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Tene et al. (2026) present a PRISMA-guided [[meta-analysis-systematic-review|systematic review]] of artificial intelligence applications in surgical education and training, searching PubMed, Scopus, and IEEE Xplore for peer-reviewed studies published over the review period. From the screened records they synthesized 21 studies covering [[simulation]]-based, robotic, laparoscopic, and computer-assisted training. They map a progression from [[machine-learning|machine learning]] and computer vision for [[automated-assessment|automated assessment]], through [[intelligent-tutoring|intelligent tutoring]] and predictive models, to language-based tools built on [[generative-ai|generative AI]]. Performance outcomes predominated over engagement outcomes, and reported effects were almost entirely favorable, though the authors treat the synthesis as descriptive rather than pooled. They conclude that AI offers near-term, task-specific gains when it supplies [[feedback|objective feedback]] for [[mastery-learning|competency-based progression]] in [[professional-training|surgical training]], but that heterogeneous endpoints, small samples, and single-center designs limit comparability and evidence for skill [[transfer-of-learning|transfer]] to the operating room. They position [[ai-literacy|AI literacy]], [[privacy]] protection, attention to [[hallucination-risk|hallucination risk]], and [[governance]] as conditions for broader integration.

*This page summarizes a review. It reports no new primary data: the authors synthesized 21 studies of AI in surgical education and training to describe application types, outcome measures, and evidence maturity.*

## Key Findings
1. AI applications cluster around objective feedback, performance assessment, task recognition, and simulation-based learning across surgical settings.
2. Included studies measured performance outcomes far more often than engagement, readiness, or adoption.
3. Reported effects were favorable throughout, with no neutral or negative categories.
4. Gains were clearest when AI was tied to specific tasks with measurable endpoints and actionable feedback.
5. Language-mediated tools broaden access while introducing risks of semantic error and unreliable generation.
6. The evidence base remains early-stage, with most studies in simulation laboratories or single centers before curricular integration.

## How the review was conducted

Tene et al. followed PRISMA reporting and used the PICO framework for medical students, surgical residents, specialized fellows, and surgical nursing personnel. Searches ran on 12 January 2026 in Scopus, PubMed, and IEEE Xplore with one Boolean string pairing AI with education or training and surgery. The search covered English-language peer-reviewed records from 2020 to 2025. A formal risk-of-bias or study quality tool was not applied.

The search returned 1,109 records: 229 from Scopus, 381 from PubMed, and 499 from IEEE Xplore. Removing 586 duplicates left 523 unique records. Screening excluded 297 book chapters or conference papers, leaving 226 for full-text assessment. Of these, 189 failed to address both education and surgical training, leaving 37 eligible articles; 16 reviews and meta-analyses were then excluded, leaving 21 original research articles.

They synthesized evidence descriptively by study design, population, AI modality, and outcome, without a pooled estimate.

## What the evidence shows

Across the 21 studies, performance variables accounted for 81.0% of outcomes and engagement variables for 19.0%. Effects followed the same pattern: 76.2% were classified as positive and 23.8% as increased. Positive denotes favorable findings without a measured pre-post increase, and increased denotes a measurable gain in a defined outcome; the labels describe direction, not standardized effect size.

The dominant category was positive-performance at 66.6%, followed by increased-performance at 14.4%, with positive-engagement and increased-engagement at 9.5% each. Training-focused studies were mostly at the skill-development stage (90.9%), with 9.1% at development; education-focused studies were all at development. The authors read the field as largely pre-implementation.

Three pedagogical patterns recur: AI for objective measurement, such as forceps-motion tracking or [[sensor-and-gaze-analytics|eye-tracking]] workload proxies; active task guidance, including [[explainable-ai|explainable AI]] feedback benchmarked against experts and [[adaptive-learning|adaptive instruction]] based on predicted proficiency; and perceptual scaffolding that highlights landmarks, dissection planes, and safety zones.

Language-mediated tools form a newer strand: machine translation, patient FAQ generation, and scoring of residency personal statements. The review reports limited language coverage and hallucination risk requiring expert verification. [[virtual-and-augmented-reality|Extended reality]] with custom convolutional networks appeared in a proof-of-concept system.

## Tensions, risks, and what the review adds

Two tensions run through the synthesis. The first is measurement: effectiveness is captured through kinetic metrics, classifier accuracy, knowledge tests, and perception surveys, so effects are hard to compare and benefit size stays unclear. Most measured controlled, short-term performance in simulation laboratories or video datasets; engagement, trust calibration, adoption, and equity were under-measured. Performance-centered evaluation leaves open whether gains reflect familiarization rather than durable learning or transfer to the operating room.

The second is maturity. Many studies used single-center designs, small samples, and brief exposure; several technical validations used samples of 10 or fewer. Absent neutral or negative labels may reflect publication bias and heterogeneous reporting. Hardware cost, data quality, visual occlusion, and limited haptic feedback appear as barriers, with [[cognitive-load-theory|cognitive load]] raised as a consideration.

Its contribution is a cross-domain educational synthesis: it frames AI as an educational intervention, compares modalities, and argues that governance, privacy, and AI literacy belong in the evaluation frame. It calls for prospective multicenter studies with standardized outcomes before claims of clinical benefit can be supported.

## What this means for practice
- **Medical educators.** Use AI feedback to supplement supervised practice, tied to defined tasks and measurable endpoints.
- **Curriculum designers.** Place AI modules at the skill-development stage with explicit progression criteria rather than assuming integration.
- **Assessment designers.** Standardize outcome definitions and instruments across performance and engagement measures for comparability.
- **Researchers.** Run multicenter, longitudinal studies with formal quality appraisal, follow-up, and tests of operating-room transfer.
- **Institutions.** Pair adoption with governance, privacy review, and AI literacy support, and fund hardware and data infrastructure.

## Limitations
- No formal risk-of-bias or study quality assessment was applied, limiting confidence in cross-study comparisons.
- Heterogeneous endpoints, from technical metrics to perception surveys, prevented meta-analysis.
- Most studies were small, single-center, short-term, and conducted in simulation or controlled settings.
- Only English-language peer-reviewed journal articles from 2020 to 2025 were included, excluding conference papers and book chapters.
- The absence of neutral or negative reported effects raises concern about publication or selective reporting bias.
- Several included studies were development or validation work rather than active interventions.

## Citation

Tene, T., Valverde Aguirre, P. E., Parreño Urquizo, Á. F., & Vique López, D. F. (2026). [Artificial intelligence applications in surgical education and training: a systematic review](https://doi.org/10.3389/frai.2026.1815315). Frontiers in Artificial Intelligence, 9, 1815315.
