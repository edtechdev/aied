---
title: "Responsible Artificial Intelligence in Flipped Learning: A Design Framework for Developing Students Metacognitive Competence"
created: "2027-01-02T07:00:00-05:00"
updated: "2027-01-02T07:00:00-05:00"
published: "2026-12"
type: article
authors: ["Mainassy, A. K.", "Hermansyah, S.", "Herlina"]
venue: "Instructional Design and Ethical Pedagogy"
source_url: "https://research.erukasyah.com/index.php/idep/article/download/12/22"
evidence_context: educational
page_kind: [framework, evaluation]
research_method: [structural equation modeling, instrument development]
methods: [quantitative-research]
discipline: [learning sciences]
level: [higher ed, undergraduate]
audience: [instructors, instructional designers, administrators, researchers]
foundations: [ai-literacy, critical-thinking]
pedagogy: [metacognition, self-regulated-learning, scaffolding]
technology: [generative-ai]
assessment: [self-report-measures]
institutions: []
ethics: [ethics]
sources: ["raw/papers/mainassy-responsible-ai-flipped-learning-2026.md"]
confidence: low
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2027-01-02"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Mainassy et al. (2026) propose a Responsible AI-Integrated Flipped Learning Framework and test it with questionnaire data from 123 undergraduate students in five intact classes at Universitas Halmahera, Indonesia. The framework adds four practices to flipped pre-class work: ethical AI use, [[critical-thinking|critical evaluation]] of AI output, transparency awareness, and [[ethics|responsible AI]] decision-making. A partial least squares model links those practices to AI critical literacy and to metacognitive competence. Responsible AI practice predicts AI critical literacy strongly and metacognitive competence directly, while AI critical literacy carries a larger indirect effect. The design cannot show that the framework improved anything over time: there is no comparison group, no pre-test, and every measure is self-reported. The variance explained therefore describes a correlated model, not a tested intervention.

## Key Findings

1. **Responsible AI practice predicted both outcomes.** The framework's practices predicted AI critical literacy and, both directly and through that literacy, metacognitive competence.
2. **Critical literacy carried most of the link.** The indirect path (0.431) was larger than the direct path (0.263), and the authors describe the mediation as partial.
3. **Design tracked critical literacy more closely than strategy use.** The path to AI critical literacy (0.742) was much larger than the direct path to metacognitive competence (0.263).
4. **Evaluation is the proposed active ingredient.** The authors argue that checking AI outputs, recognizing their limits, and weighing ethical use gives students practice in the scrutiny that feeds planning and monitoring.
5. **AI literacy is reframed as an outcome of teaching design.** Instead of treating it as individual knowledge or technical familiarity, the paper locates it in course structure, which the authors call the study's main contribution.
6. **The three constructs held apart in measurement.** All twelve indicators loaded above 0.721, with distinct factors, so the measurement model supports separating the three variables.
7. **The evidence is correlational.** All measures were self-reported in one sitting, with no comparison group, so the model describes association rather than the effect of the design.

## A framework built from three literatures

The paper reports two phases. In the first, the authors synthesized work on responsible AI (UNESCO guidance and OECD principles, as cited), flipped learning, and metacognition to draft a framework and a questionnaire. Experts in educational technology, instructional design, and assessment reviewed the items for relevance and clarity, and a pilot test checked reliability. The second phase tested the measurement and structural models with Partial Least Squares Structural Equation Modeling in SmartPLS, using bootstrapping with 5,000 resamples.

The framework joins three constructs. Responsible AI-Integrated Flipped Learning is measured through ethical AI use, critical evaluation of AI output, reflective practice, and transparency awareness. AI critical literacy covers understanding AI functions, evaluating outputs, and recognizing ethical issues. Metacognitive competence follows a planning, monitoring, regulation, and evaluation structure adapted from Schraw and Dennison (1994). In the teaching design the authors describe, AI-supported tasks prepare students before class and feed into in-class analysis, critical reflection, and evaluation, so that the tool works as a [[scaffolding|metacognitive scaffold]] rather than an answer source.

The respondents were 123 undergraduate students in five pre-existing classes (25, 27, 25, 24, and 22 students) in one academic program. Classes were included intact, with no random selection. All 12 items used a five-point Likert scale, and all three constructs came from the same questionnaire, completed at one point in time.

## What the structural model showed

The measurement model cleared the usual thresholds. All twelve indicators loaded between 0.721 and 0.891; Cronbach's alpha was above 0.80 and composite reliability above 0.90 for each construct; average variance extracted ranged from 0.645 to 0.731; and the largest HTMT ratio was 0.781, under the 0.85 cutoff. Predictive relevance was positive.

The structural results are a chain of associations. Responsible AI-integrated flipped learning explained 55.1% of the variance in AI critical literacy and 63.7% of the variance in metacognitive competence. Its path to AI critical literacy was 0.742, its direct path to metacognitive competence 0.263, and the path from AI critical literacy to metacognitive competence 0.581. All three were significant at p < 0.001. The indirect path was 0.431 against a direct path of 0.263, for a total effect of 0.694, which the authors describe as partial mediation. They report large effect sizes for the two paths touching AI critical literacy and a small-to-moderate effect (0.126) for the direct path.

Two interpretation points follow. First, the largest coefficient in the model is the one linking the design to critical literacy, not the one linking the design to metacognition. Second, the direct path stays significant after the mediator enters, so critical literacy carries most but not all of the association. Everything here is [[self-report-measures|self-reported perception]] of competence, not a task or think-aloud measure, and the paper reports no comparison against students who worked without the design.

## Why critical literacy may carry the effect

The authors read the mediation as evidence that evaluation is the active ingredient. A flipped sequence that asks students to plan with AI, check what the model returns, and adjust their approach gives them practice in the same scrutiny that [[ai-literacy|AI literacy]] frameworks describe: judging accuracy, spotting limits, and weighing ethical use. Students who do that more confidently may then monitor and revise their own learning more readily, which is the link the model estimates. This shifts [[generative-ai|generative AI]] from an external assistant to part of the learning environment that requires judgment.

The claim is framed against a literature that treats AI literacy as individual knowledge or technical familiarity (Wang et al., 2026; Yue et al., 2026) and against flipped-learning research centered on engagement and flexibility (Lu et al., 2023). The authors argue that responsible practice can be designed into a course rather than left to exposure, and that [[self-regulated-learning|self-regulated learning]] is a plausible outcome of that design. The model is consistent with that story. It does not isolate which of the four practices did the work, and no observed classroom behavior shows the mechanism operating.

## What this means for practice

- **Instructors.** Ask students to plan with AI before class, then bring evidence of what they checked, rejected, or corrected; use meeting time to compare those judgments instead of re-explaining content.
- **Instructional designers.** Build the four practices into pre-class tasks and reflection prompts, and measure critical evaluation separately from students' confidence in their own metacognition.
- **Administrators.** Treat tool access as neither literacy nor evidence of learning; invest in design and teaching time, and read this result as a single-site correlation rather than a proven intervention.
- **Researchers.** Reuse the three-construct instrument, then test it with a comparison group, pre-test, and performance-based measures of planning and monitoring before treating the mediation as established.

## Limitations

- The empirical phase is a single cross-sectional questionnaire with no control group and no pre-test. The introduction's language of experimental evaluation is not supported by the design.
- All three constructs are self-reported by the same respondents on one instrument, so common-method variance and a general perception factor may inflate the paths.
- Metacognitive competence is measured as perceived planning, monitoring, regulation, and evaluation; no task, log, or think-aloud evidence shows students actually regulating their learning.
- The sample is 123 students in five intact classes at one Indonesian university. Item wording is not reproduced, which limits replication, and the Q² values are reported per path rather than per endogenous construct.
- The journal is in its first volume, the DOI printed in the PDF (10.65224/idep.v1i2.12) does not resolve, and no independent replication is reported.

## Citation

Mainassy, A. K., Hermansyah, S., & Herlina. (2026). [*Responsible Artificial Intelligence in Flipped Learning: A Design Framework for Developing Students Metacognitive Competence*](https://research.erukasyah.com/index.php/idep/article/download/12/22). *Instructional Design and Ethical Pedagogy, 1*(2), 118–130. https://research.erukasyah.com/index.php/idep/article/download/12/22
