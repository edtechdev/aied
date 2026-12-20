---
title: "An AI-based educational platform for enhancing learning in IT education"
created: "2026-12-20T18:02:36-05:00"
updated: "2026-12-20T18:02:36-05:00"
published: "2026-06-25"
type: article
authors: ["Shyryn Tutkyshbayeva", "Alma Zakirova", "Bahyt Nurbekov"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1763967"
source_url: "https://doi.org/10.3389/feduc.2026.1763967"
evidence_context: educational
page_kind: [evaluation]
research_method: [survey]
methods: [quantitative-research]
discipline: [information technology, math education]
level: [higher ed]
audience: [instructors, curriculum designers, educational technology developers, researchers]
pedagogy: [motivation, student-engagement, problem-solving]
technology: [generative-ai, edtech-platform, adaptive-learning]
assessment: [self-report-measures]
ethics: [trust]
sources: ["raw/papers/tutkyshbayeva-educational-platform-enhancing-learning-education-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [academic-integrity, adaptive-learning, critical-thinking, edtech-platform, generative-ai, higher-ed, information-technology, knowledge-tracing, llm, math-education, motivation, problem-solving, quantitative-research, self-report-measures, student-ai-interaction, student-engagement, trust]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Tutkyshbayeva, Zakirova, and Nurbekov (2026) evaluate an [[edtech-platform|educational platform]] for teaching advanced [[math-education|mathematics]] to [[information-technology|information technology]] students and report how students judge it after the course. In a [[quantitative-research|quantitative survey]] of 224 students at L.N. Gumilyov Eurasian National [[higher-ed|University]], they first compared existing tools on a graph task, then built their own MathLab on a [[generative-ai|generative AI]] model and collected Likert responses. Only GPT and MathGPT produced fully correct step-by-step solutions, and those two tools also drew the most positive student responses. The authors also report that generative chatbot use was frequent across the sample, with most respondents using such tools daily or several times a week. Students rated the platform positively for ease of use, [[motivation|motivation]], [[student-engagement|engagement]], and [[problem-solving|problem solving]], while their [[trust|trust]] in automated answers was more guarded. The authors describe [[adaptive-learning|adaptive]] task difficulty and [[self-report-measures|self-report]] attitude data, and they are explicit that the study measures perceived usefulness rather than tested achievement; interest in the mathematics course did not alter attitudes.

## Key Findings
1. Students rated the platform positively for ease of use, motivation, and learning effectiveness.
2. Among the existing tools tested, only GPT and MathGPT produced a fully correct step-by-step solution.
3. PhotoMath returned a correct final answer with an error in intermediate steps, MathSolver's proposed steps contained errors, and Mathway needed a more explicit prompt to recognize the image.
4. MathLab pairs symbolic checking with large language model analysis, saved task snapshots, and adaptive task difficulty on a GPT foundation.
5. Students were more guarded about trusting automated calculations than about usability or engagement.
6. Interest in the mathematics course did not significantly change students' attitudes toward the platform.
7. Generative chatbot use was frequent, with most respondents reporting daily or several-times-weekly use.

## What the platform is and how it was tested

MathLab is described as a three-tier client-server system with a separate microservice for calculations and AI integration, separating computation and network calls from core business logic and data management. Its design combines exact symbolic checking through the SymPy library with semantic analysis by [[llm|large language models]], saves JSONB snapshots of AI-generated tasks, and uses [[knowledge-tracing|Bayesian Knowledge Tracing]] to adjust task difficulty to a student's progress.

The authors first set a graph task: construct the graph of the relation "x + y ≤ 7" on the set M = {1, 2, 3, 4, 5, 6} and determine its properties. GPT and MathGPT returned detailed step-by-step solutions matching a conventional solution. PhotoMath reached the correct final answer but made an error in intermediate calculations. MathSolver read the problem correctly but its steps and explanation contained errors. Mathway failed to read the image and needed a fuller problem statement and explicit steps. The authors chose GPT for their platform on this basis.

## What the student survey reported

The questionnaire had 23 statements rated on a five-point Likert scale. The authors grouped the items into four scales: effectiveness and performance (mean 3.87, Cronbach's alpha 0.840), convenience and ease of use (3.86, 0.745), reliability and trust (3.30, 0.498), and readiness and intention to continue (3.30, 0.684). A second analysis reports three subscales: ease of use (M = 4.02, SD = 0.658), motivation and engagement (M = 3.95, SD = 0.682), and learning effectiveness (M = 3.88, SD = 0.701).

A one-way analysis of variance on "interest level in the mathematics course" reported an attitude mean of 3.93 (SD = 0.669), F(1, 222) = 5.732, and p = 0.217; the authors retain the null hypothesis that course interest does not influence attitudes. On frequency of [[student-ai-interaction|generative chatbot use]], 36% reported several times a day, 15% once a day, 29% several times a week, 14% several times a month, and 6% once a month.

## What the evidence supports and what it leaves open

The authors read the results as support for AI platforms that adapt learning environments for IT students studying advanced mathematics. They mark the boundary: the learning effectiveness mean reflects students' perception that AI helps them understand complex concepts, not a direct measurement of achievement. They call the data indicators of psychological readiness and user satisfaction and ask for objective outcome data, including pre-test and post-test comparisons in control groups.

The discussion places the platform among foundations of computer science: discrete mathematics, linear algebra, and mathematical logic. It warns that students who accept AI solutions without following the reasoning may not develop [[critical-thinking|critical thinking]] and problem-solving skills, and that generative platforms can support [[academic-integrity|academic dishonesty]]. Trust and intention to continue were the lowest scored scales, and the authors conclude that balanced use, transparent reasoning, and explicit pedagogical guidance are needed.

## What this means for practice

- **Instructors.** Use the platform for step-by-step graph and matrix practice, but require students to compare intermediate steps with a worked solution.
- **Educational technology developers.** Pair exact symbolic computation with large language model explanations and save task snapshots, since final-answer accuracy alone missed faulty intermediate steps.
- **Curriculum designers.** Place such tools in discrete mathematics, linear algebra, and mathematical logic courses, and build verification routines into assignments.
- **Administrators.** Fund instructor training and support before rollout; the authors tie effective use to professional development.
- **Researchers.** Collect pre-test and post-test learning outcomes with a control group instead of relying on attitude scales alone.

## Limitations

- The sample is 224 IT students at one university in one advanced mathematics course during the 2024-2025 academic year; the design is cross-sectional without a control group.
- All outcome measures are self-reported attitudes; the authors state the data show psychological readiness and user satisfaction, not academic performance.
- The authors note that the platform may struggle with multi-step reasoning or ambiguous, non-standard inputs.
- The platform comparison rests on one graph task and a brief report of additional tasks, a narrow set of problems.
- Reported statistics are inconsistent: the trust scale's alpha is 0.489 in the text and 0.498 in the table, and the analysis pairs an F of 5.732 with a p of 0.217.

## Citation

Tutkyshbayeva, S., Zakirova, A., & Nurbekov, B. (2026). [An AI-based educational platform for enhancing learning in IT education](https://doi.org/10.3389/feduc.2026.1763967). Frontiers in Education, 11, 1763967.
