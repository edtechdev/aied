---
title: "Theoretical evolution of AI in medical education: models, frameworks, and future directions"
created: "2026-12-21T11:46:10-05:00"
updated: "2026-12-21T11:46:10-05:00"
published: "2026-04-20"
type: article
authors: ["Khalid A. Bin Abdulrahman", "Mohamed Ahmed Hefny"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1796632"
source_url: "https://doi.org/10.3389/feduc.2026.1796632"
evidence_context: educational
page_kind: [synthesis]
research_method: [literature review]
methods: [meta-analysis-systematic-review]
discipline: [medical education]
level: [higher ed, graduate]
audience: [medical educators, curriculum designers, researchers, policymakers]
foundations: [ai-literacy]
pedagogy: [cognitive-load-theory, experiential-learning]
technology: [intelligent-tutoring, simulation, adaptive-learning, generative-ai]
assessment: [academic-integrity]
ethics: [digital-divide, explainable-ai]
institutions: [governance]
sources: ["raw/papers/bin-abdulrahman-theoretical-evolution-medical-education-frameworks-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [academic-integrity, adaptive-learning, ai-literacy, automation-bias, cognitive-load-theory, curriculum-design, deskilling, digital-divide, experiential-learning, explainable-ai, generative-ai, governance, intelligent-tutoring, medical-education, simulation, tpack, virtual-and-augmented-reality]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Bin Abdulrahman and Hefny (2026) report a systematic narrative review of how theoretical models of artificial intelligence have developed in [[medical-education|medical education]], synthesizing 48 studies through qualitative thematic analysis rather than [[meta-analysis-systematic-review|meta-analysis]]. They describe a progression from rule-based expert systems through machine learning to foundation models, and sort current applications into five domains: [[intelligent-tutoring|intelligent tutoring systems]], [[simulation|simulation-based medical education]], [[adaptive-learning|adaptive learning]], [[generative-ai|generative AI]], and [[explainable-ai|explainable AI]]. Each domain is tied to an instructional theory, most prominently [[cognitive-load-theory|cognitive load theory]] and [[experiential-learning|experiential learning]], and the authors argue that technology alone does not produce learning. They also trace stakeholder positions, from trainees and faculty to policymakers and patients, and flag persistent risks: deskilling, threats to [[academic-integrity|academic integrity]], algorithmic bias, and a [[digital-divide|digital divide]] that [[governance|governance]] and [[curriculum-design|curriculum design]] must address. They call for [[ai-literacy|AI literacy]] as a core competency. The contribution is an organizing map, not new evidence, and its claims rest on heterogeneous studies with mixed outcomes.

*This page summarizes a review. It reports no new primary data: the authors synthesize 48 studies into five AI domains and three theoretical tensions.*

## Key Findings

1. **AI in medical education has moved through three phases.** The literature runs from rule-based expert systems through statistical machine learning to foundation models.
2. **Five application domains organize the field.** Intelligent tutoring, simulation-based education, adaptive learning, generative AI, and explainable AI each carry distinct instructional assumptions.
3. **Instructional design shapes whether AI tools work.** Cognitive load theory, experiential learning and metacognition recur as the mechanisms that make tools work.
4. **Simulation and adaptive learning show the most consistent gains.** Engagement and instructional efficiency improve more reliably than in tutoring or generative AI, where results depend on context and design.
5. **Generative AI raises integrity and deskilling concerns.** The review cites hallucinated content, weakened clinical reasoning, and assessment that cannot distinguish human from AI-assisted work.
6. **Explainable AI supports judgment but does not solve opacity.** Explanations can rationalize the same flawed output, so they should be treated as a transparency aid.
7. **Implementation is constrained by governance and equity.** The lack of standardized frameworks, uneven faculty readiness, and concentration of AI capacity in high-income countries limit adoption.

## Three phases and five domains

Bin Abdulrahman and Hefny (2026) organize the literature around three phases: rule-based expert systems, machine learning, and foundation models. AI 1.0 systems encoded clinical rules explicitly; MYCIN, for example, operated on 600 IF-THEN rules extracted from medical experts. These systems were inspectable but brittle and could not handle ambiguous inputs. AI 2.0 moved to statistical learning from large datasets, enabling image recognition, automated feedback, and adaptive tutoring, while models remained task-specific and opaque. AI 3.0 foundation models generate text, images, and case simulations, and the authors describe AI as moving from a supplementary tool toward an integrated educational partner.

The search covered PubMed, Scopus, Web of Science and Google Scholar for English-language publications from January 2000 to March 2025. Of 1,288 records, 1,100 unique records were screened, 180 full texts were assessed, and 48 studies were included. Two reviewers rated quality with MMAT and SANRA, reporting quality from moderate to high. No meta-analysis was conducted because designs and outcomes were heterogeneous.

## What the frameworks claim and what the evidence shows

Across the five domains, the review pairs tools with the learning theories meant to make them work. Intelligent tutoring rests on cognitive science and cognitive load theory; its four-component architecture is the clearest mechanism the review describes. Simulation and [[virtual-and-augmented-reality|virtual and augmented reality]] draw on experiential learning. Adaptive platforms use learning analytics to flag at-risk learners and adjust paths. Generative AI supports self-directed learning but raises hallucination and integrity concerns. Explainable AI draws on metacognition and Socratic questioning.

Evidence is uneven. Simulation and adaptive learning show more consistent gains in engagement and efficiency, while tutoring and generative AI produce mixed or context-dependent results. The review also compares [[tpack|TPACK]] and PICRAT with additional integration frameworks, including the Tiered Integration Framework, FACETS, and the AAMC ethical principles, and finds none offers the standardized guidance the field lacks.

## Tensions and what the review adds

Three tensions structure the analysis: automation versus augmentation, personalization versus epistemic opacity, and efficiency gains versus cognitive dependency. This is the review's main theoretical contribution. The authors cite six empirical studies reporting concerns that over-reliance on automated suggestions may reduce deliberate practice, a pattern they describe as [[automation-bias|automation bias]]. They also note [[deskilling|deskilling]] of clinical reasoning, unequal access to AI infrastructure, and the lack of standardized curricula. XAI can help learners question outputs, but the authors caution that explanations can rationalize the same errors, so [[explainable-ai|explainable AI]] is a transparency aid rather than a remedy for opacity.

## What this means for practice

- **Medical educators.** Treat AI as a scaffold for reasoning, not a substitute: keep deliberate practice, oral exams, and supervised clinical work in the curriculum.
- **Curriculum designers.** Use the five domains and three tensions as a planning checklist, and pair each tool with the theory it is meant to serve.
- **Faculty developers.** Build AI literacy and critical appraisal into faculty development, since the review reports that few faculty describe themselves as very familiar with AI.
- **Policymakers.** Fund governance, standardized competencies, and equitable infrastructure before scaling tools, and require audits of predictive systems for bias.
- **Researchers.** Report learning outcomes separately from engagement and satisfaction, and test whether gains persist after the tool is removed.

## Limitations

- No meta-analysis: heterogeneity in designs, outcomes, and reporting meant findings were synthesized qualitatively, so no pooled effect estimates are available.
- The search was limited to four databases and English-language publications from January 2000 to March 2025, which may exclude relevant work.
- Most included studies are small and short-term; the authors report moderate to high quality but note limited generalizability.
- The paper reports no new primary data, and its five domains and three tensions are interpretive categories rather than tested constructs.
- Stakeholder roles are described broadly, without a systematic synthesis of stakeholder perspectives.

## Citation

Bin Abdulrahman, K. A., & Hefny, M. A. (2026). [Theoretical evolution of AI in medical education: models, frameworks, and future directions](https://doi.org/10.3389/feduc.2026.1796632). Frontiers in Education, 11, 1796632.
