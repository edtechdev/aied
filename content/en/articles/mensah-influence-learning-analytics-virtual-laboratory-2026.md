---
title: "Influence of AI learning analytics and virtual laboratory use on STEM conceptual understanding: the mediating role of cognitive engagement"
created: "2026-12-20T19:12:38-05:00"
updated: "2026-12-20T19:12:38-05:00"
published: "2026-05-29"
type: article
authors: ["Shadrach Mensah", "Bright Asare", "Samuel Kwadwo Aboagye"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1788825"
source_url: "https://doi.org/10.3389/feduc.2026.1788825"
evidence_context: educational
page_kind: [evaluation]
research_method: [survey, structural equation modeling]
methods: [quantitative-research]
discipline: [stem education]
level: [higher ed]
audience: [instructors, researchers, administrators]
pedagogy: [self-regulated-learning, student-engagement]
technology: [learning-analytics, virtual-labs]
assessment: [self-report-measures]
sources: ["raw/papers/mensah-influence-learning-analytics-virtual-laboratory-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [cognitive-load-theory, experiential-learning, higher-ed, icap-framework, learning-analytics, quantitative-research, self-regulated-learning, self-report-measures, stem-education, student-engagement, virtual-labs]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Mensah et al. (2026) tested whether [[learning-analytics|AI learning analytics]] and [[virtual-labs|virtual laboratory]] use shape STEM conceptual understanding, and whether [[student-engagement|cognitive engagement]] carries part of that influence. The study surveyed 357 students across four public [[higher-ed|universities]] in Ghana and analyzed the responses with structural equation modeling; every construct was measured with [[self-report-measures|self-reported scales]]. Both technologies predicted conceptual understanding, cognitive engagement predicted it more strongly, and cognitive engagement partially mediated both technology pathways. The authors read the pattern through [[self-regulated-learning|self-regulated learning]] and experiential accounts of how feedback and simulation translate into mental effort. Because the design is cross-sectional and [[quantitative-research|correlational]], the mediation claims describe covariation rather than a demonstrated mechanism, and the universities were selected by convenience. For practitioners the message is that access to a tool is a weak lever on its own: what students do cognitively with dashboards and simulated experiments appears to matter at least as much as the tool itself.

## Key Findings
1. Students who reported more use of AI learning analytics also reported stronger conceptual understanding in STEM.
2. Virtual laboratory use showed a significant positive association with STEM conceptual understanding.
3. Cognitive engagement was the strongest direct correlate of conceptual understanding among the variables tested.
4. Cognitive engagement partially mediated the link between AI learning analytics and STEM conceptual understanding.
5. Cognitive engagement also partially mediated the link between virtual laboratory use and STEM conceptual understanding.
6. Both technologies retained a direct association with conceptual understanding after cognitive engagement entered the model.

## How the model was tested
The sample of 357 was drawn from an estimated population of 5,000 students at four public universities. Universities were chosen by convenience, then students by a lottery method. Each construct was captured with a ten-item scale adapted from earlier instruments on a five-point format, with reported reliabilities of 0.834, 0.844, 0.890 and 0.812. Exploratory factor analysis returned a Kaiser-Meyer-Olkin value of .900, a total variance explained of 87.77%, and a significant Bartlett test. The confirmatory model fit well on the indices the authors report (CMIN/DF = 2.205, TLI = .979, CFI = .984, RMSEA = .059).

## What the pathways show
In the path model, AI learning analytics predicted cognitive engagement (standardized estimate .298) and conceptual understanding directly (b = 0.206; CR = 4.472). Virtual laboratory use predicted cognitive engagement (.234) and conceptual understanding (b = 0.200, CR = 3.922). Cognitive engagement itself was the strongest direct predictor (b = 0.291; CR = 4.932). The indirect routes were smaller but did not cross zero under a bootstrap of 5,000 resamples with a 95% bias-corrected interval: .081 (.039 to .138) for the analytics route and .068 (.029 to .132) for the virtual laboratory route. Partial rather than full mediation is the accurate reading, since both direct paths stayed significant once the mediator was included. Applied to [[stem-education|STEM education]], the estimates suggest that feedback systems and simulated environments work on the same proximate capacity, the mental effort learners put into making sense of what they see.

## Why engagement is treated as the mechanism
The authors assemble the mediation from several traditions rather than one. [[self-regulated-learning|Self-regulated learning]] accounts for how progress tracking and tailored prompts let learners plan, monitor and judge their own work. [[cognitive-load-theory|Cognitive load theory]] explains why adaptive presentation can free working memory for deeper processing. The [[icap-framework|ICAP framework]] orders passive, active, constructive and interactive modes and predicts stronger outcomes as learners move up that ladder, which is where feedback that asks students to evaluate and revise earns its keep. [[experiential-learning|Experiential learning]] and inquiry-based accounts do similar work for the laboratory side, where manipulating a model and watching a misspecification fail becomes a source of intuition. The paper's contribution is to put one process, cognitive engagement, in the middle of both pathways, where the field has usually reported direct effects only.

## Tensions in the evidence
Two reporting problems argue for caution. The AI learning analytics items retained in the final instrument address a teacher's vantage point ("help me monitor students' learning progress", "early identification of students who are at risk"), yet respondents were students rating their own experience, so the construct may be measuring awareness of analytics rather than use of them. The discriminant validity claim is also stated loosely: the authors contrast the highest average variance extracted with the lowest intercorrelation, a comparison that does not test the Fornell-Larcker criterion. Common method bias was checked with Harman's single-factor test, a weak diagnostic. Read alongside the cross-sectional survey design, these points leave the causal ordering of engagement and understanding unresolved; a learner who understands more may well engage more.

## What this means for practice
- **Instructors.** Treat dashboards and simulations as starting points for reflection tasks, since the modeled gain runs through the effort students invest after the tool responds.
- **Learning analytics designers.** Build prompts that ask students to interpret risk flags and progress traces themselves, rather than delivering predictions to instructors only.
- **Instructional designers.** Pair virtual laboratory activities with inquiry and prediction steps so that manipulating variables is tied to explaining why an outcome occurred.
- **Administrators.** Do not count tool adoption as evidence of learning; pair deployment with measures of cognitive engagement and conceptual understanding.
- **Researchers.** Test the two mediation paths with repeated measures or an experimental contrast before treating cognitive engagement as an established mechanism.

## Limitations
- The design is cross-sectional, so the data cannot establish temporal order or causality among analytics use, engagement and understanding.
- All variables come from self-report questionnaires collected at one time, leaving social desirability and inaccurate self-assessment unaddressed.
- Universities were selected by convenience, which limits generalization beyond the four Ghanaian institutions sampled.
- The model omits technological infrastructure, lecturer competence, prior digital skills and institutional support.
- The AI learning analytics scale was drafted for teacher respondents but administered to students, and one conceptual understanding item (SCU7) loaded weakly at 0.607.

## Citation

Mensah, S., Asare, B., & Aboagye, S. K. (2026). [Influence of AI learning analytics and virtual laboratory use on STEM conceptual understanding: the mediating role of cognitive engagement](https://doi.org/10.3389/feduc.2026.1788825). Frontiers in Education, 11, 1788825.
