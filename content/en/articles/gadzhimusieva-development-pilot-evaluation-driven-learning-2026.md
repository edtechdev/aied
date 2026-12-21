---
title: "Development and pilot evaluation of an AI-driven learning management system for personalized education for autistic students"
created: "2026-12-21T18:45:37-05:00"
updated: "2026-12-21T18:45:37-05:00"
published: "2026-02-09"
type: article
authors: ["Diana Gadzhimusieva", "Santiago Meliá", "Gonzalo Lorenzo Lledó", "Seyed Shahabadin Nasabeh"]
venue: "Education and Information Technologies"
doi: "10.1007/s10639-025-13888-9"
source_url: "https://doi.org/10.1007/s10639-025-13888-9"
evidence_context: educational
page_kind: [evaluation, design case]
research_method: [survey, design and evaluation study]
methods: [quantitative-research]
discipline: [learning sciences]
level: [special education]
audience: [instructors, administrators, educational technology developers, researchers]
pedagogy: [self-efficacy]
technology: [technology-acceptance-model, personalized-learning, learning-analytics]
assessment: [self-report-measures]
ethics: [inclusive-learning]
institutions: [institutional-ai-infrastructure]
sources: ["raw/papers/gadzhimusieva-development-pilot-evaluation-driven-learning-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [adaptive-learning, educational-robotics, inclusive-learning, institutional-ai-infrastructure, learning-analytics, parents-and-families, personalized-learning, quantitative-research, self-efficacy, self-report-measures, special-education, technology-acceptance-model, virtual-and-augmented-reality]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Gadzhimusieva et al. (2026) report the development and pilot evaluation of SpectrumSphere, a [[personalized-learning|personalized learning]] management system for autistic students that gathers AI-driven [[learning-analytics|learning analytics]], virtual and augmented reality, robotics, and augmentative and alternative communication in one platform. The evaluation asks whether special education teachers would accept it. In a [[quantitative-research|quantitative]] survey, 30 teachers in schools in Alicante and San Vicente del Raspeig rated the platform through an extended [[technology-acceptance-model|Technology Acceptance Model]], and their [[self-report-measures|self-reported]] perceptions were tested with correlation and regression. Perceived usefulness, perceived ease of use, and computer [[self-efficacy|self-efficacy]] predicted behavioral intention, while perceived external control, which the authors tie to [[institutional-ai-infrastructure|institutional infrastructure]] and parent notifications, worked only indirectly by strengthening self-efficacy. Mean ratings sat near the top of the six-point scale, so the result describes a well-received prototype, with no evidence yet about learning gains. The authors present the system as a route to [[inclusive-learning|inclusive learning]], and they caution that the sample is small, regional, and measures stated intention.

## Key Findings
1. The development work produced one learning management system that carries AI recommendations, immersive activities, robotic sessions, and communication tools on a shared student profile.
2. Teachers rated perceived ease of use highest among the extended model's constructs, with computer self-efficacy close behind.
3. Perceived usefulness predicted teachers' intention to use the platform most strongly.
4. Perceived ease of use predicted intention both directly and through perceived usefulness.
5. Computer self-efficacy predicted intention and also raised perceived ease of use and perceived usefulness.
6. Perceived external control operated only indirectly, lifting self-efficacy without a direct path to intention.
7. The pilot supports teacher acceptance of a prototype, and it gathers no evidence about student learning.

## A platform built to put modalities on one data spine

SpectrumSphere is a web and cloud platform with three front ends: a teacher application for scheduling and progress review, a parent mobile app for monitoring and messaging, and a student side that combines an augmentative and alternative communication app, [[virtual-and-augmented-reality|immersive devices]], and the QTrobot humanoid. Behind them sit a central backend, a student backend that logs real-time interaction data, a shared relational database, and an AI Insights Engine that analyzes performance and recommends [[adaptive-learning|adaptive activities]]. Teachers group students by level on the Denver Developmental Screening framework and by curricular progress, then accept, adjust, or override suggestions; the teacher decides which activities run. Digital sessions return response accuracy, task duration, and engagement metrics through a RESTful API, while traditional activities are entered by hand. The design lets educators compare the same objective across tablet, headset, and [[educational-robotics|robot]] and gives [[parents-and-families|families]] shared visibility, which the authors treat as the main contribution to [[special-education|special education]] practice.

## What the acceptance model found

Thirty special education teachers (21 women, 70%, average age 39.63 years) in schools in Alicante and San Vicente del Raspeig completed a 14-item questionnaire coded from 6 (strongly agree) to 1 (strongly disagree), covering perceived usefulness, ease of use, computer self-efficacy, behavioral intention, and perceived external control. Mean scores reached 5.0000 for ease of use and 4.8667 for self-efficacy, with intention lowest at 4.5000.

External control correlated with self-efficacy (r = 0.476) but not with usefulness or intention (r = 0.318 and r = 0.265), and only approached significance with ease of use (r = 0.359, p = 0.051). Usefulness was the strongest correlate of intention (r = 0.650), followed by ease of use (r = 0.513) and self-efficacy (r = 0.397). Usefulness predicted intention (Beta = 0.650), ease of use predicted intention (Beta = 0.513) and usefulness (Beta = 0.482), and self-efficacy predicted ease of use (Beta = 0.587), usefulness (Beta = 0.466), and intention (Beta = 0.397). External control predicted only self-efficacy (Beta = 0.476). Every hypothesis held except the direct path from external control to intention.

## Tensions and what the study adds

Earlier work usually tests one device or one skill, and the authors argue that pooling communication, immersive, and robotic activities on a single profile lets teachers compare modalities for the same learner. They also apply an acceptance model extended with self-efficacy and external control to special education teachers. Teachers appreciated the integrated data view and family-collaboration features, the authors report, though these remarks read as interpretation rather than separately collected data.

Two tensions remain. The dependent variable is stated intention, so the study says nothing about actual use or student engagement, communication, or task completion. The self-efficacy result reframes where to invest: external support mattered through teachers' confidence rather than on its own, which makes training the lever. The instrument was uniformly positive in wording, a design the authors acknowledge could inflate agreement. Reliability is reported only as meeting the usual threshold, without per-construct coefficients.

## What this means for practice

- **Instructors.** Treat AI recommendations as proposals: check suggested activities against the learner's profile and your own judgment, then record what happened, because the platform leaves the final choice with the teacher.
- **Educational technology developers.** Prioritize a low-friction interface and short workflows, since ease of use carried a direct path to intention, and make manual entry as quick as automatic capture, so [[educational-technology-developers|teams building educational tools]] reduce setup friction.
- **Administrators.** Treat hardware and parent-facing notifications as one input to confidence rather than a solution on their own, and budget for headsets and robots before assuming scale.
- **Researchers.** Pair acceptance surveys with student-level measures and follow-up use data, because this evidence rests on teacher self-report at one point in time.

## Limitations

- The sample was 30 self-selected teachers from schools in two parts of one Spanish province, so transfer to other regions and systems is untested.
- The design is cross-sectional and self-report, measuring intention rather than observed use or student outcomes.
- Every item was positively worded, which the authors acknowledge may inflate agreement.
- Reliance on VR, AR, and QTrobot hardware raises cost and access barriers, and scalability was not tested.
- Sensitive data about autistic students raise transparency, bias, data protection, and compliance questions that the pilot did not examine.

## Citation

Gadzhimusieva, D., Meliá, S., Lledó, G. L., & Nasabeh, S. S. (2026). [Development and pilot evaluation of an AI-driven learning management system for personalized education for autistic students](https://doi.org/10.1007/s10639-025-13888-9). Education and Information Technologies, 31(8), 2201-2239.
