---
title: "Multidimensional AI Literacy and Students' Acceptance of AI-Enabled Learning Technologies: A Higher-Order Extension of the Technology Acceptance Model"
doi: "10.21203/rs.3.rs-11407016/v1"
created: "2026-12-13T07:52:43-05:00"
updated: "2026-12-13T07:52:43-05:00"
type: article
sources: ['raw/papers/mahande-multidimensional-ai-literacy-tam-2026.md']
confidence: medium
page_kind: [evaluation]
research_method: [survey, structural equation modeling]
discipline: [learning sciences]
level: [higher ed]
audience: [instructors, administrators, curriculum designers, researchers]
technology: [technology-acceptance-model, generative-ai]
assessment: [self-report-measures, educational-measurement]
pedagogy: [student-ai-interaction]
methods: [quantitative-research]
contributors: [editor]
evidence_context: educational
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-13"
    agent: hermes-agent
source_depth: full text
---

> **Synthesis:** A cross-sectional survey of 528 students at three Indonesian universities asked whether four AI-literacy competencies — awareness, usage skills, critical understanding and ethics awareness — behave as one higher-order learner capability inside the [[technology-acceptance-model|Technology Acceptance Model]]. They do: the four dimensions load on a single reflective construct, and that construct is most strongly associated with perceived ease of use, then perceived usefulness, then attitude. Inside the TAM sequence, attitude rather than usefulness carries the direct association with intention. The authors are explicit that these are associations from one self-reported survey, and the paper is a Research Square preprint that has not been peer reviewed.

## Key Findings

1. The analysis rests on 528 students at three Indonesian universities — 210 at University A in South Sulawesi (39.8%), 242 at University B in East Kalimantan (45.8%) and 76 at University C in Yogyakarta (14.4%), 172 men and 356 women — after 570 collected responses lost 42 that had straight-lined all 32 items.
2. Respondents were experienced users rather than novices: 69.9% had used AI for at least a year, and generative AI or chatbots were the most common category (85.0%), ahead of translation tools (43.9%), image and video generators (40.7%) and writing assistants (31.4%).
3. The four dimensions held together as one higher-order capability, with awareness, critical understanding, usage skills and ethics awareness loading .884, .874, .874 and .860 on a single reflective construct — a narrow band that the authors read as shared variance, not as the dimensions being interchangeable.
4. [[ai-literacy|AI literacy]] was most strongly associated with perceived ease of use, then with perceived usefulness, and only modestly with attitude once ease and usefulness were in the model.
5. Within the TAM sequence, attitude had the largest direct association with behavioral intention; the direct usefulness-to-intention path was statistically detectable but trivial in effect size, and the ease-to-intention path was a supplementary estimate added outside the eight stated hypotheses.
6. Students rated their own ethics awareness highest among the literacy dimensions (mean 4.01) and their intention to use AI lowest (mean 3.48), which the authors read as calibrated rather than deficient acceptance.

## How the higher-order capability was specified and estimated

The sample was criterion-based rather than convenience: respondents had to be active university students who had already used at least one AI-enabled application for learning, so they rated tools they had touched rather than hypothetical descriptions. The questionnaire was administered in Indonesian on a five-point Likert scale, with 32 items adapted from established multidimensional AI-literacy measures and TAM wording contextualized for AI-supported study. Recruitment spanned University A in South Sulawesi, University B in East Kalimantan and University C in the Special Region of Yogyakarta.

Estimation used a disjoint two-stage partial least squares structural equation model in SmartPLS 4 with 5,000 bootstrap resamples. Stage 1 estimated the four literacy dimensions as separate first-order reflective constructs alongside the TAM constructs and saved four latent variable scores; Stage 2 treated those scores as reflective indicators of the higher-order [[ai-literacy|AI literacy]] construct while the TAM constructs kept their original indicators. That two-stage split is what lets the paper claim a higher-order representation without collapsing the four dimensions into one undifferentiated score at the item level.

The measurement model was not left untouched. Three conceptually broad items were dropped because their constructs' heterotrait-monotrait ratios sat above the .90 ceiling: removing AUS1 took the awareness–usage-skills ratio from .939 to .896, removing PU1 took ease–usefulness from .914 to .881, and removing ATT1 took attitude–intention from .905 to .881. The final model retains 29 observed indicators, with loadings from .740 to .889, Cronbach's alpha from .771 to .888, composite reliability from .854 to .922 and average variance extracted from .593 to .778. The higher-order construct itself reported alpha of .896, composite reliability of .928 and average variance extracted of .762. The authors concede the deletions were informed by these data and ask for independent confirmation, which is the right caveat: a measurement model trimmed to clear a discriminant-validity threshold is a fitted model, not a prespecified one.

## What the structural paths show, and what the effect sizes do not

Every one of the eight stated paths was positive and significant at the 5% level. [[ai-literacy|AI literacy]] to perceived ease of use was the largest, at .777 with an effect size of 1.519; literacy to perceived usefulness was .406 (effect size .182) and literacy to attitude .276 (.062). Within TAM, ease of use to usefulness was .444, ease to attitude .242, usefulness to attitude .315, usefulness to intention .110 and attitude to intention .510. The model explained 60.3% of the variance in ease of use, 64.1% in usefulness, 58.4% in attitude and 65.6% in intention, all in-sample figures that the authors decline to present as predictive performance.

The usefulness-to-intention path is the one to read carefully. It is significant (p = .028) but its effect size is .013, so usefulness adds almost no unique direct variance to intention once attitude and the other predictors are in the model, whereas attitude's .510 with an effect size of .333 carries the sequence. That pattern is consistent with students who judge a tool useful and still do not plan to use it routinely while questions about assessment rules, accuracy and task boundaries are open — which is exactly the interpretation the discussion offers, flagged there as interpretation rather than demonstration.

The ease-of-use result deserves the same skepticism the authors apply to it. An effect size of 1.519 is unusually large for a survey path, and the higher-order literacy construct's ratio against perceived ease of use is .880, below the .90 cutoff but close enough that the two constructs are conceptually adjacent as well as empirically distinguishable. Both were self-reported in the same instrument at the same sitting. The authors say plainly that the coefficient may combine a genuine capability relationship with shared evaluative content or common method variance, and that only longitudinal, experimental or performance-based designs can separate the two. Nothing in the model tests mediation, and the supplementary ease-to-intention path of .266 was estimated in the same model as the hypotheses, so the eight path estimates are conditional on a path that was not prespecified.

## Calibrated acceptance rather than maximal adoption

The descriptive pattern is the part an institution can use without believing any causal claim. Students put their ethics awareness at 4.01, critical understanding at 3.84, awareness at 3.81 and usage skills at 3.72 — a profile in which the evaluative and normative dimensions sit above the operational one. Their technology beliefs ran usefulness 3.91, ease of use 3.80 and attitude 3.69, with intention trailing at 3.48.

The authors make that trailing intention do real work. Rather than treating a 3.48 as a deficit to be maximized, they argue that selective non-use can be the appropriate response when independent practice, privacy, assessment validity or disciplinary norms make assistance unsuitable, and that the institutional objective should be purposeful, justified and transparent use. That reading is what keeps [[critical-ai-literacy|critical AI literacy]] inside an acceptance model instead of beside it: a learner who understands a tool's limits may rationally intend to use it less.

The higher-order specification limits what can be said about the individual dimensions. Because the model estimates only the variance the four competencies share, similar loadings do not mean awareness, usage skills, critical understanding and ethics have equal effects on attitude, and the paper does not test dimension-specific paths. For [[ai-literacy-development|AI literacy development]], the finding is a positioning claim rather than a curriculum recipe: the four strands the authors describe — conceptual awareness, prompting and tool selection, verification of accuracy and bias, and integrity, disclosure and privacy — are treated as one readiness condition that institutions should assess alongside access and usability, not as four separately validated levers.

## What this means for practice

- **Instructors.** Treat ease of use as partly a capability problem. The strongest association in the model runs from literacy to perceived ease of use, so a student who can formulate a prompt, pick the right tool and recognize a wrong output meets the same interface with less friction; teaching those moves is a usability intervention as much as a literacy one.
- **Administrators.** Assess learner capability alongside access and licensing. The model puts literacy upstream of the beliefs that precede intention, which makes "what can our students understand, operate, question and use appropriately" a readiness question to ask before scaling a tool, not after complaints arrive.
- **Curriculum designers.** Embed the four strands in authentic tasks rather than a standalone policy briefing: compare outputs across prompts, verify claims against scholarly sources, document why a prompt was revised, and require a justification for when AI assistance is inappropriate. The paper's own examples point this way, and its data cannot say whether such tasks change acceptance.
- **Researchers.** Do not report the .777 path as a mechanism. With an AI literacy–ease ratio of .880 and both constructs self-reported in one instrument, the honest next step is a performance-based literacy measure plus a longitudinal or experimental design, and a strictly prespecified model that excludes the exploratory ease-to-intention path.

## Limitations

- This is a preprint posted on Research Square and has not been peer reviewed; the analyses, the trimmed measurement model and the interpretation may all change under review.
- The design is a single cross-sectional survey, so the paths are theory-consistent associations, not causal effects, and the direction could run from repeated useful experience back to perceived competence.
- All constructs are self-reported in the same instrument, which invites common method variance; the AI literacy–perceived ease of use ratio of .880 is the clearest sign that the two are conceptually close.
- The criterion-based sample comes from three Indonesian universities with very unequal representation — 76 of the 528 students are at University C — and is predominantly female (356 of 528), so generalization beyond this setting is untested.
- Respondents rated whichever AI-enabled tools they happened to use, not one platform, so referent heterogeneity across tools and tasks is built into the measurement rather than controlled.
- Three indicators were removed on the basis of these data and an exploratory path was estimated beside the hypotheses; the refined 29-indicator instrument needs validation in an independent sample, and a strictly prespecified model was never estimated separately.

## Citation

Mahande, R. D., Baso, F., Muhlis, M., & Hardiyantari, O. (2026). [Multidimensional AI Literacy and Students' Acceptance of AI-Enabled Learning Technologies: A Higher-Order Extension of the Technology Acceptance Model](https://doi.org/10.21203/rs.3.rs-11407016/v1). *Research Square* (preprint, not peer reviewed). https://doi.org/10.21203/rs.3.rs-11407016/v1
