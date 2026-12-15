---
title: "Teachers’ basic psychological need satisfactions and their intentions to use generative artificial intelligence: the mediating role of engagement in professional development"
published: "2026-11-02"
created: "2026-11-04T09:20:30-05:00"
updated: "2026-12-15T17:06:00-05:00"
type: article
pedagogy: [motivation, self-determination-theory, student-engagement]
foundations: [teacher-role, teacher-ai-competency, educational-development]
technology: [generative-ai]
methods: [quantitative-research]
research_method: [survey]
discipline: [learning sciences]
level: [k 12]
audience: [faculty developers, instructors, administrators]
sources: ['raw/papers/yuan-teacher-need-satisfaction-genai-2026.md']
source_url: "https://doi.org/10.3389/fpsyg.2026.1981507"
doi: "10.3389/fpsyg.2026.1981507"
confidence: high
page_kind: [evaluation]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-11-04"
    agent: hermes-agent
  - model: "deepseek/deepseek-v4.1-flash-1017"
    role: revision
    date: "2026-12-10"
    agent: hermes-agent
source_depth: full text
---

> **Synthesis:** Yuan, Yang, Zhao, and Li surveyed 146 teachers who had just finished MindMate, a [[conversational-ai|conversational AI]] module the research team built inside an educational platform, and modeled the three needs of [[self-determination-theory|self-determination theory]] — competence, autonomy and relatedness in using [[generative-ai|generative AI]] — as predictors of [[motivation|intrinsic motivation]], with engagement in [[educational-development|professional development]] mediating the route to intention. Only competence predicted motivation. Motivation then drove engagement and intention strongly, engagement carried part of that effect, and the model explained about half the variance in intention. The authors read the two nulls as a question of what becomes salient when autonomy is already plentiful, and warn that the sample leaves them inconclusive.

## Key Findings

1. **Competence was the only need that predicted intrinsic motivation.** Teachers who felt capable with GenAI found the work intrinsically interesting; neither autonomy nor relatedness carried an association with motivation once the other needs were in the model.
2. **The two nulls were imprecise rather than empty.** The relatedness estimate was larger than the competence one, with a confidence interval running well past zero in both directions; with 146 teachers an effect of moderate size could easily go undetected.
3. **Motivation was the strongest driver in the model.** Intrinsic motivation predicted engagement in training at 0.720 and intention directly at 0.444, both substantial by conventional standards.
4. **Engagement partly mediated the path to intention.** The indirect route through engagement was significant at 0.233, and the total effect of motivation on intention reached 0.677, so engagement carries part of the effect rather than all of it.
5. **The model explained about half the variance in intention.** It accounted for 50.9% of intention and 68.5% of intrinsic motivation, the second figure high enough for three predictors to suggest the need measures overlap.
6. **Measurement had to be pruned before the model would fit.** Four of 22 items loaded below the 0.40 threshold and were removed, leaving 18 items across six constructs.
7. **The sample was experienced, male and public-sector.** Of 146 teachers, 69.9% were men; most had more than ten years of experience and just over half taught primary grades.

## A single-group survey of a tool the authors built

Participants were recruited by convenience from the MindMate program in June 2025. The questionnaire was administered in Chinese through Wenjuanxing, distributed through the teachers' training groups; there is no missing data. MindMate is a conversational module inside the MindGraph platform, which the research team developed and operates — worth stating plainly, since teachers were rating a tool built by the people asking. The design is a single-group [[quantitative-research|quantitative]] survey with no comparison condition, no pre-test and no behavioral outcome, so every path is an association among concurrent self-reports collected once, after the program.

Measurement deserves scrutiny. Competence, autonomy and intrinsic motivation were adapted from Sørebø and colleagues' e-learning scale by substituting the phrase *GenAI technology or tool* for *e-learning* across all items; relatedness came from an OECD scale on ICT in social interaction; intention came from Venkatesh and Davis. That is a defensible shortcut, but the constructs were not written for generative AI, and word substitution is exactly where a GenAI-specific meaning can leak out of an item. Reliability is nonetheless respectable: composite reliability runs from 0.807 to 0.957, alpha from 0.753 for the two-item engagement measure to 0.935 for autonomy, and the Spearman-Brown coefficient for engagement is 0.874.

The measurement model needed work. The initial 22-item solution fit poorly, with a comparative fit index of 0.839, a Tucker-Lewis index of 0.813, an RMSEA of 0.110 and a standardized residual of 0.106. Four items with standardized loadings of 0.020, 0.174, 0.238 and 0.225 were dropped after statistical and expert review, leaving 18 items across six constructs. The revised model fits acceptably: comparative fit index above 0.94, Tucker-Lewis index 0.930, RMSEA 0.078. Discriminant validity is the loose joint: fourteen of fifteen construct pairs fall below the 0.90 heterotrait-monotrait threshold, ranging from 0.488 to 0.789, but autonomy and relatedness reach 0.905, with a confidence interval running to 0.998.

## Two nulls, and what they can carry

The descriptive pattern matters for reading the nulls. On five-point scales the teachers rated autonomy highest of the three needs at 4.13, relatedness at 4.08 and competence lowest at 3.91, while intention to use the tool was the highest mean in the study at 4.36. That ordering is the authors' best argument: in a sample that already feels free to choose, competence becomes the scarce motivational resource, so that is where the variance in motivation sits. It is a plausible reading of a null, not a test of it.

The relatedness path is the one to handle carefully. Its point estimate, 0.392, is nominally larger than the competence estimate of 0.308; what makes it non-significant is its standard error, which produces a confidence interval from −0.273 to 1.025. A null of that shape does not establish that relatedness is irrelevant to GenAI motivation — it establishes that this sample cannot locate the effect. The authors offer two explanations: professional learning communities around GenAI may not yet exist in a form that would satisfy the need, and 63.7% of the sample had more than ten years of experience, a group prior work finds less responsive to peer influence. Both are post hoc.

The autonomy null is the sharper departure, since [[technology-acceptance-model|technology acceptance]] work and self-determination theory both predict otherwise. The authors suggest GenAI's complexity and perceived risk change the calculus relative to earlier educational technologies: where a tool is unfamiliar and consequential, capability may dominate volition. Either way, this is a disagreement with the acceptance literature rather than a replication failure, and it is the paper's most useful contribution to [[teacher-ai-competency|teacher AI competency]] research, where [[teacher-role|teacher role]] confidence is usually background rather than the variable that carries motivation.

## Engagement as the designable link

The mediation result is the practical half of the paper. Intrinsic motivation predicts engagement in professional development at 0.720, engagement predicts intention at 0.324, and a direct path of 0.444 survives, giving a total effect of 0.677 and an indirect effect of 0.233 with a bootstrap interval that excludes zero. Engagement in training — the teacher-side counterpart of [[student-engagement|student engagement]] — is also the one variable in the chain a school can actually design: content, collaborative tasks and expert guidance are levers, whereas competence beliefs are slower to move and autonomy is largely a property of the working environment. That is why their recommendations land on differentiated training and on communities that do joint work on [[pedagogy|pedagogical]] value rather than on collegial atmosphere.

Two cautions belong here. All three variables were measured once, after the program, so the reverse ordering — teachers already intending to use GenAI engaged more — is not excluded; the authors say so and call for pre-post designs. And the R² values are high for a cross-sectional model: 68.5% of the variance in motivation from three need measures is consistent with the autonomy-relatedness overlap rather than independent of it. The paths are better read as a decomposition of one broadly positive covariance structure — every construct correlates positively with every other, from 0.376 to 0.762 — than as cleanly separated channels.

## What this means for practice

- **Instructors.** Treat your own engagement in training as the operative variable rather than a formality: intention ran through engagement here, so a passively attended program is unlikely to shift what you do with the tool in class.
- **Faculty developers.** Lead with hands-on mastery of specific GenAI tasks for lesson planning and assessment, since competence was the only need that moved motivation; [[philosophy-of-ai-in-education|philosophical]] framing and autonomy rhetoric did not.
- **Administrators.** Do not assume collegial support substitutes for capability: relatedness did not predict motivation in this sample, and the teachers already rated their autonomy high, so the binding constraint is skill and the confidence that comes with it.
- **Instructional designers.** Sequence programs as short competence-building cycles on real lesson tasks; the only dependable motivational input was the sense of being able to do the thing.
- **Researchers.** Replicate the need paths in samples that can separate autonomy from relatedness, and use a pre-post design before treating engagement as the causal link; this study's own intervals show how little a sample of 146 can settle.

## Limitations

- One program, 146 teachers, 69.9% men, 63.7% with more than ten years of experience and 90.4% in public schools; power for smaller effects is limited and the nulls stay ambiguous.
- Motivation, engagement and intention were [[self-report-measures|self-reported]] once, after the program, with no behavioral measure of whether teachers used GenAI in their teaching.
- Autonomy and relatedness were barely distinguishable as measured, so their separate null paths rest on a distinction the data support only weakly.
- Engagement was measured with two items, which limits construct coverage for the variable carrying the mediation.
- The need and motivation items were adapted from an e-learning instrument by word substitution, and competence retained only three items after pruning.

## Citation

Yuan, S., Yang, Y., Zhao, G., & Li, S. (2026). [*Teachers’ basic psychological need satisfactions and their intentions to use generative artificial intelligence: the mediating role of engagement in professional development*](https://doi.org/10.3389/fpsyg.2026.1981507). Frontiers in Psychology, 17.
