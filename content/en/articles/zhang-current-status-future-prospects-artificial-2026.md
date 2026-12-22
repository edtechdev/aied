---
title: "The current status and future prospects of artificial intelligence education in residency training"
created: "2026-12-21T19:20:22-05:00"
updated: "2026-12-21T19:20:22-05:00"
published: "2026-01-23"
type: article
authors: ["Hongsen Zhang", "Kun Qian", "Jing Wang", "Chuansheng Zheng"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2025.1713676"
source_url: "https://doi.org/10.3389/feduc.2025.1713676"
evidence_context: educational
page_kind: [synthesis]
research_method: [literature review]
discipline: [medical education]
level: [graduate]
audience: [medical educators, administrators, policymakers]
foundations: [ai-literacy]
pedagogy: [self-directed-learning]
technology: [personalized-learning, generative-ai, simulation]
assessment: [remote-proctoring]
ethics: [privacy]
institutions: [governance]
sources: ["raw/papers/zhang-current-status-future-prospects-artificial-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [academic-integrity, ai-literacy, generative-ai, governance, hallucination-risk, learning-analytics, llm, personalized-learning, privacy, remote-proctoring, self-directed-learning, simulation, virtual-and-augmented-reality]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Zhang et al. (2026) review how artificial intelligence is being taken up in [[medical-education|residency training]], drawing on published work across medical specialties to map applications, educational models, assessment uses, and unresolved problems. The paper is a narrative review rather than a systematic synthesis: the authors organize studies and program descriptions around themes that include [[generative-ai|generative AI]] tutoring, [[personalized-learning|personalized learning]], immersive [[simulation]], [[remote-proctoring|AI-proctored]] examinations, and curricula for [[ai-literacy|AI literacy]]. Their central claim is that AI can strengthen residency education as a supplement to human teaching and clinical judgment, and that residents already use it for [[self-directed-learning|self-directed study]], yet much of the evidence rests on single-site programs, satisfaction ratings, and model accuracy comparisons rather than trials of resident outcomes. The authors also flag structural barriers, including weak faculty preparation, limited curricular time, static knowledge bases, [[privacy|patient data privacy]], and [[governance|regulatory oversight]] that has not kept pace with the technology.

*This page summarizes a review. It reports no new primary data: the authors synthesize published studies and program descriptions across medical specialties into a thematic overview of AI applications, curricula, assessment practices, and ethical challenges in residency training.*

## Key Findings

1. Generative AI and large language models already serve as study and self-assessment aids in several specialties, with reported exam accuracy that often exceeds that of residents on knowledge questions.
2. Customized, specialty-specific GPT tools improve knowledge-delivery accuracy and resident satisfaction over general-purpose models.
3. Residency AI education runs mainly through short workshops or extended lecture series, with blended designs framed as best practice.
4. AI decision support and simulation can supplement clinical reasoning training, though specialists still outperform models on diagnostic accuracy.
5. AI-assisted exam design, scoring, and remote proctoring are spreading, while data privacy, algorithmic bias, and over-reliance remain unresolved.
6. Awareness is high in some settings but routine use is low, and educators report feeling underprepared to teach AI.
7. Forward-looking sections anticipate personalized, multimodal, analytics-driven training while conceding that faculty capability and regulation lag.

## What kind of evidence the review assembles

Zhang et al. sort the literature into specialty applications, knowledge-acquisition tools, educational models, examinations, curriculum design, clinical decision support, and ethical and legal concerns. Sources include studies of [[llm|large language models]] answering board-style questions, curriculum descriptions, and attitude surveys. The organizing contribution is a map of the terrain for program leadership rather than a test of any intervention. The closing sections are explicitly speculative, describing [[learning-analytics|learning analytics]] drawn from simulation platforms and health records, multimodal AI, and cross-disciplinary collaborations that include modular AI agent frameworks.

## Where the learning and exam evidence is strongest

The quantitative claims are almost all model-accuracy comparisons. One cited study reports a GPT model achieving 67% accuracy on 370 simulated European Board of Interventional Radiology questions (Ebel et al., 2024), and a custom GPT for clinical knowledge reached 83.6% accuracy while residents reported higher satisfaction and greater learning independence (Pu et al., 2025). On the Polish Final Medical Examination, ChatGPT-4.0 reached 77.55%, above the 56% passing threshold, while ChatGPT-3.5 scored 50.51% (Jaworski et al., 2024). On the Canadian In-Training Examination, ChatGPT-4.0 achieved 88.7%, compared with 70.1% for the highest-scoring emergency medicine trainees (Suwała et al., 2024). The authors read these results as grounds for study use, while cautioning that models state answers confidently whether or not they are right and still trail on clinical reasoning.

## Curriculum, adoption and oversight

The AI-RADS curriculum compared a 7-month lecture series with a 1-day workshop: the series scored 9.8/10 with progressive gains in understanding, and the workshop scored 4.3/5. The authors treat blended designs pairing online content with hands-on practice, such as the AIFM-ed family medicine framework, as the preferred pattern, alongside [[virtual-and-augmented-reality|virtual and augmented reality]] in which simulation lets residents rehearse high-stakes procedures. Capacity is the binding constraint: shortages of specialized courses, faculty without AI training, and residents without prior exposure to computer science. Surveys show the awareness-to-use gap: in one Saudi study only 12.3% of physicians reported routine use, and in a Syrian survey 70% were aware of AI while 23.7% understood its medical applications. Residents asked for hands-on workshops, simulations, and expert-led sessions.

The review also treats [[hallucination-risk|hallucination risk]] as an educational problem: plausible but wrong output can mislead trainees, so programs need auditing of AI outputs, expert review, and explicit guidance on use. Privacy concerns are sharpened by trainees who regard breaches as justifiable in some circumstances and by the thin formal instruction most receive on data protection. Regulation trails innovation, leaving gaps around algorithmic bias and the transparency of automated decisions, and the authors propose teaching technical and ethical content together.

## What this means for practice

- **Medical educators.** Read model performance on examinations as a signal of study-aid utility, not as evidence that AI can judge clinical reasoning, and coach residents to verify outputs against guidelines.
- **Administrators.** Build structured AI curricula with protected learning time, since the review locates the barrier in missing courses and untrained faculty rather than in missing tools.
- **Faculty developers.** Prioritize hands-on workshops, simulations, and expert-led sessions, and pair them with training on data privacy and bias.
- **Assessment designers.** Weigh AI-assisted item generation, scoring, and remote proctoring against explicit rules for [[academic-integrity|integrity]], data protection, and over-reliance.
- **Policymakers.** Fund faculty training and clear oversight standards, since the review reports that regulatory guidance lags behind practice.

## Limitations

- The review is narrative, with no reported search strategy, inclusion criteria, or quality appraisal, so selection of included studies is hard to evaluate.
- Much cited material is descriptive program reporting, satisfaction ratings, or single-model exam comparisons, which limits claims about learning and patient outcomes.
- Several cited works are preprints, commentaries, or single-country studies, and the authors do not weigh them by design strength.
- The future-oriented sections rely on speculation and small pilots, so predictions about multimodal and analytics-driven training remain untested.

## Citation

Zhang, H., Qian, K., Wang, J., & Zheng, C. (2026). [The current status and future prospects of artificial intelligence education in residency training](https://doi.org/10.3389/feduc.2025.1713676). Frontiers in Education, 10, 1713676.
