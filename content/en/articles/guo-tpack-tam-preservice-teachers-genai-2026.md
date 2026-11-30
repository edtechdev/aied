---
title: "Integrating TPACK and TAM to explain pre-service teachers’ acceptance of generative AI"
created: "2026-11-30T09:15:00-05:00"
updated: "2026-11-30T09:15:00-05:00"
type: article
published: "2026"
sources: ['raw/papers/guo-tpack-tam-preservice-teachers-genai-2026.md']
confidence: high
evidence_context: educational
page_kind: [evaluation]
research_method: [survey, structural equation modeling]
discipline: [teacher education]
level: [undergraduate]
audience: [instructors, curriculum designers]
pedagogy: [tpack]
technology: [technology-acceptance-model, generative-ai]
assessment: [self-report-measures]
methods: [quantitative-research]
institutions: []
ethics: []
foundations: []
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-11-30"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Guo and colleagues surveyed 469 pre-service teachers at six universities in G Province, China, to test whether [[tpack|TPACK]] and technological knowledge explain acceptance of [[generative-ai|generative AI]] within the [[technology-acceptance-model|Technology Acceptance Model]]. The 23-item questionnaire was administered once, in late September and early October 2023, and analyzed with structural equation modeling; six of the nine hypothesized paths were supported. Technological knowledge and TPACK both raised perceived ease of use (β = 0.31 and β = 0.44, both p < .001), and technological knowledge raised perceived usefulness (β = 0.43, p < .001), but TPACK's conditional path to usefulness was negative (β = -0.26, p < 0.05) despite a positive bivariate correlation (r = 0.34). Usefulness, not ease of use, carried attitude (β = 0.60 against β = 0.03), attitude carried intention (β = 0.38), and prior experience predicted intention (β = 0.17, p < 0.001) while gender and subject background did not. Every construct is a [[self-report-measures|self-report]] measure taken at one point in time, so the coefficients describe stated acceptance rather than observed use of generative AI in a classroom.

## Key Findings
1. **TPACK and technological knowledge both raised perceived ease of use.** Their standardized paths were 0.44 and 0.31, and the two constructs correlated at 0.76.
2. **TPACK's conditional path to perceived usefulness was negative.** At the bivariate level the two correlated at 0.34, but with technological knowledge and ease of use in the model the path became -0.26, which the authors call consistent with a suppression effect.
3. **Technological knowledge, by contrast, raised perceived usefulness.** Its direct path was 0.43, which is why the two knowledge constructs send intention in different directions.
4. **Usefulness carried attitude; ease of use did not.** The usefulness path was 0.60 while the ease-of-use path was 0.03 and the hypothesis was rejected.
5. **Attitude carried intention directly.** Its path was 0.38, whereas perceived usefulness had a negligible direct path of 0.04.
6. **Prior experience predicted intention; demographics did not.** Experience reached 0.17, while gender (0.05) and subject background (-0.01) were not significant.
7. **The two TPACK mediation routes pointed opposite ways.** The route through perceived usefulness and attitude was negative (-0.058) and the route through ease of use, usefulness and attitude was positive (0.035); both confidence intervals excluded zero.

## Putting teacher knowledge upstream of acceptance

The model treats two knowledge constructs as exogenous inputs to the TAM chain. Technological knowledge is the technical familiarity needed to operate generative AI; TPACK is the integrated capacity to design instruction with it, measured here with four items covering professional learning, instructional design, classroom interaction, and [[assessment|assessment]]. The authors argue that acceptance research usually starts at perceived usefulness and ease of use and never asks what teachers bring to that judgment, which is why teacher education programs can teach tools without changing whether future teachers intend to use them. The sample was recruited from undergraduate [[teacher-education|teacher education]] programs at six universities, with 616 responses reduced to 469 after a trap question removed random responding; 386 participants were female (82.30%) and 168 came from STEM majors (35.82%). The measurement model fit acceptably (χ²/df = 2.90, RMSEA = 0.06 [0.05, 0.07], TLI = 0.95, CFI = 0.96), with composite reliability above 0.7, average variance extracted above 0.5, and loadings from 0.63 to 0.93. In the structural model, TK and TPACK predicted ease of use at β = 0.31 (p < 0.001) and β = 0.44 (p < 0.001), and perceived ease of use predicted usefulness at β = 0.36 (p < 0.001). One negatively worded technological-knowledge item had an item-total correlation of 0.05 and a loading of 0.06, and was removed.

## The negative TPACK path

The most consequential result is the sign change. Pre-service teachers who report stronger TPACK do not, other things equal, report that generative AI is more useful; they report it as less useful (β = -0.26, p < 0.05), once technological knowledge (β = 0.43) and ease of use (β = 0.36) are held constant. The authors offer an interpretation and label it speculative: current tools supply general knowledge rather than domain-specific pedagogical solutions, so teachers with more integrated pedagogical knowledge may judge them as a supplementary resource rather than a complete one. They connect this to evidence that lower AI literacy predicts greater receptivity, because unfamiliar users find the technology awe-inspiring, and to work showing that domain experts rely less on algorithmic recommendations. Critical evaluation of generative AI was not measured, so the mechanism remains untested. What the coefficient does establish is that a knowledge measure and an acceptance measure can diverge in sign between the correlation matrix and the structural model.

## Gender, experience, and what the groups can support

Measurement invariance held up to the scalar level, which licenses comparison of latent means. Male pre-service teachers scored higher on technological knowledge (Z = 3.024, p < 0.01), TPACK (Z = 3.334, p < 0.001) and perceived ease of use (Z = 2.237, p < 0.05), but not on perceived usefulness, attitude or intention. A likelihood ratio test comparing unconstrained and fully constrained models found no difference in the structural paths (p = 0.11), so gender did not moderate the relationships even though it separated the means. The authors are explicit that the 82.30% female sample limits the power of that test, and that residual invariance was not supported, so the null moderation result is not evidence of invariance. Prior experience, by contrast, did predict intention, which the authors read as evidence that experiential rather than demographic factors drive acceptance among future teachers.

## What this means for practice

- **Instructors.** Teach generative AI through subject-specific design tasks, because TPACK raised ease of use (β = 0.44) but depressed perceived usefulness (β = -0.26) when it was the only pedagogical knowledge in the model; a generic tool tour does not resolve that tension.
- **Curriculum designers.** Sequence technological knowledge before integrated TPACK work. Technological knowledge was the construct that raised both ease of use and usefulness, so it carries the acceptance argument that TPACK alone does not.
- **Faculty developers.** Do not treat higher TPACK as a proxy for willingness. The pre-service teachers with the most integrated pedagogical knowledge were the ones who judged the tool least useful, which is a design signal rather than a deficit.
- **Researchers.** Test the critical-evaluation explanation directly. The paper's account of the negative path is inference from an unmeasured construct, and a measure of how students appraise AI output would settle it.

## Limitations

- **Intention was measured with two dichotomous items.** Behavioral intention used a yes/no format with a correlation of 0.66 between the two items, not a multi-item Likert scale, which the authors say may not capture the strength or gradation of intention.
- **One survey, one moment.** Data were collected in late September and early October 2023, and the authors note that a single snapshot cannot capture how acceptance changes as generative AI and classroom practice evolve.
- **Pre-service teachers without classrooms.** Participants had limited classroom teaching experience and several items asked about anticipated future practice, so the findings may not generalize to practicing educators.
- **The gender comparison is underpowered.** With 386 female and 83 male participants, the non-significant moderation test (p = 0.11) should not be read as evidence that the paths are invariant.
- **The model is partial.** Institutional support and cultural context were excluded, TPK and TCK were not separated from TPACK, and the explanation for the negative TPACK path rests on a construct the study did not measure.

## Citation

Guo, B., Zhou, J., Liang, M., Liu, X., & Zhang, Y. (2026). [*Integrating TPACK and TAM to explain pre-service teachers’ acceptance of generative AI*](https://doi.org/10.1007/s44217-026-02425-6). Discover Education. https://doi.org/10.1007/s44217-026-02425-6
