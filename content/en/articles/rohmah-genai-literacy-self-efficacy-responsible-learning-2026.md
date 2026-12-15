---
title: "Generative AI Literacy, AI Self-Efficacy, and Responsible Learning among Generation Z Students"
created: "2026-11-30T06:20:20-05:00"
updated: "2026-12-15T15:30:00-05:00"
type: article
authors: ["Rohmah, M.", "Rahmadani, R.", "Afifah, S.", "Ismail, K.", "Juliana, F."]
published: "2026"
venue: "Nexural, Vol. 1, No. 2, pp. 124–130"
source_url: https://doi.org/10.71200/nexural.v1.i2.345
doi: "10.71200/nexural.v1.i2.345"
sources: ['raw/papers/rohmah-genai-literacy-self-efficacy-responsible-learning-2026.md']
source_depth: full text
confidence: high
evidence_context: educational
research_method: [survey, structural equation modeling]
page_kind: [evaluation]
level: [higher ed, undergraduate]
audience: [instructors, faculty developers, administrators, curriculum designers, researchers]
discipline: [social sciences education]
technology: [generative-ai, llm]
assessment: [self-report-measures, academic-integrity]
methods: [quantitative-research]
foundations: [ai-literacy, critical-thinking]
ethics: [ai-use-disclosure, ai-misuse-learning-harm]
connected_concepts: [ai-literacy, self-efficacy, self-regulated-learning, academic-integrity, generative-ai, critical-thinking, reflection]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-11-30"
    agent: hermes-agent
---

> **Synthesis:** Rohmah and colleagues surveyed 350 Indonesian [[higher-ed|university]] students who had already used [[generative-ai|generative AI]] for academic work, measured their GenAI literacy, AI self-efficacy and responsible GenAI-supported learning with a 26-item instrument, and estimated the three-construct relationships in PLS-SEM. Literacy predicted self-efficacy more strongly than it predicted responsible learning, self-efficacy also predicted responsible learning, and together the predictors explained 46.1% of the variance in responsible learning. The indirect path through self-efficacy carried roughly a third of the total effect, leaving a direct path that stayed positive: **confidence carries part of literacy's association with responsible use, not all of it**. Competence and confidence are therefore separately addressable targets for a curriculum.

Generative AI reached Indonesian university classrooms as a study aid before any program had settled what students should know about it. Students use it to explain concepts, draft text, summarize readings and work through problems whether or not anyone has taught them to check what comes back, and institutions have mostly counted the resulting adoption rather than the responsibility that should accompany it. Verification, disclosure and ownership of the finished work are behavioral commitments, and they rest on two things a survey can at least try to separate: what students understand about the tool, and whether they believe they can act on that understanding.

## Key Findings

- **Literacy predicted confidence more than conduct, and the two direct paths into responsible learning weighed about the same.** GenAI literacy was a stronger predictor of [[self-efficacy|AI self-efficacy]] than of responsible learning, and AI self-efficacy's own path into responsible learning was close to literacy's direct path; together the predictors explained 46.1% of the variance. Generative AI is the literacy in question, not a separate construct.
- **About a third of the literacy association ran through confidence.** The indirect effect was .211, the product of .552 and .383, which the authors put at about 35% of the total effect of .599; because the direct path remained positive alongside it, they read the pattern as partial mediation.
- **The strongest path also had the largest effect size.** Using Cohen's thresholds, f² was approximately .44 for literacy to self-efficacy and approximately .19 for each of the two paths into responsible learning.
- **Self-reported responsibility sat below self-reported competence and confidence.** Mean scores on the five-point scale were 3.726 for GenAI literacy, 3.731 for AI self-efficacy and 3.659 for responsible GenAI-supported learning, with standard deviations of .528, .595 and .603.
- **Formal training was the exception, not the rule.** 253 of the 350 respondents had received no formal AI training and 97 had; 333 were [[undergraduate-education|undergraduates]] and 17 postgraduates.

## What was measured

The design was a cross-sectional explanatory survey with purposive sampling, since respondents had to have used GenAI for coursework. The instrument held 26 five-point items: 12 for [[ai-literacy|GenAI literacy]] (understanding, application, critical evaluation, ethics and responsibility), six for AI self-efficacy (using the tool, refining prompts, evaluating outputs, verifying information, avoiding excessive dependence, learning new tools) and eight for responsible learning (verification, academic responsibility, ethical and transparent use, reflective learning). Internal consistency was high throughout, with alpha at .917, .898 and .872, and the three scores correlated at r = .552, .599 and .597 — the empirical floor the path model works from.

PLS-SEM was chosen because the model is predictive and contains a mediator. What is missing is the rest of the standard apparatus: no bootstrapped confidence intervals, no outer loadings, composite reliability, average variance extracted or heterotrait–monotrait ratio. The significance figures — t = 12.35, 8.10 and 8.21 for the direct paths, Sobel z = 6.77 for the indirect one, an approximate 95% confidence interval of .150 to .273, p < .001 throughout — were computed from the reported coefficients and n = 350, not read off a resampling routine, and the authors flag bootstrapping as outstanding. The direction and relative size of the paths are the dependable result; the p-values are the provisional one.

## A competence path and a confidence path

Path coefficients: literacy → self-efficacy β = .552 (R² = .305), literacy → responsible learning β = .388, self-efficacy → responsible learning β = .383, joint R² = .461, with an indirect effect of .211 against a total of .599.

The model's contribution is structural rather than descriptive: it splits the association between knowing about GenAI and using it responsibly into two routes. One runs directly at β = .388. The other runs through efficacy, .552 into .383, and the total reconstructed from the two, .388 + .211 = .599, reproduces the zero-order correlation exactly.

The authors explain the routing with Bandura's account of [[self-efficacy|efficacy beliefs]], in which knowledge and mastery experience supply the cognitive resources for a task while efficacy beliefs govern whether a person initiates it, persists and regulates the attempt. Literacy gives students the means to interpret what a model can do, formulate a prompt, check an output and recognize a limit; confidence is what converts those means into the decision to verify before submitting. [[self-regulated-learning|Self-regulated learning]] supplies the second half, since monitoring, evaluating and revising are precisely the acts responsible GenAI use requires.

The direct path is the part that resists a purely motivational reading. If responsibility were confidence in disguise, the direct coefficient would collapse once efficacy entered; it did not. Students who understand that a model fabricates references, reproduces bias or exposes private information have a substantive basis for deciding when verification is mandatory, and that basis operates whether or not they feel confident. [[academic-integrity|Academic integrity]] in an AI-using course is then not a rule bolted onto the syllabus but a consequence of [[critical-thinking|critical evaluation]] being taught.

## Why confidence is not the same as responsibility

The outcome is a self-report of responsible practice, and the predictor closest to it is a self-report of confidence. That proximity is the study's soft spot. A student can feel entirely capable of checking an output and still submit the first draft, and nothing in a Likert scale separates the two. The authors say as much: confidence should not be equated with accuracy or ethical competence, which is why their recommendations pair confidence-building with verification routines and explicit integrity guidance rather than treating efficacy as the goal.

The second soft spot is aggregation. GenAI literacy enters as one 12-item score, and prior work the paper cites found that technical understanding and practical application raised AI self-efficacy while critical appraisal lowered it. Pooling four dimensions can hide a suppressor: the composite's .552 may be the net of a strong positive association for application and a negative one for critique. Until someone runs the dimension-level model, the safe reading is that literacy as measured here is associated with confidence, not that every literate student becomes more confident.

Confidence has its own failure mode, the one where fluency substitutes for correctness: students who trust their ability to judge an output may judge it less often. The 46.1% of variance explained in responsible learning is a substantial share, but the majority lies elsewhere — in habits, course requirements, [[reflection|reflection]] routines and whatever the assessment regime rewards.

## What this means for practice

- **Instructors.** Require one verification per assignment: a claim drawn from [[generative-ai|generative AI]] traced to a scholarly or authoritative source, with the trace shown. The behavior assessed is the one the outcome construct measures.
- **Curriculum designers.** Treat GenAI literacy as a taught component with all four dimensions rather than a workshop, since 253 of 350 students had received no formal training and literacy carried the larger direct path into responsible learning.
- **Assessment designers.** Make responsible use visible through AI-use declarations, reflective logs, process documentation and tasks that ask students to critique or repair a generated response, so [[ai-use-disclosure|disclosure]] is a graded artifact rather than an honor statement.
- **Faculty developers.** Build confidence through mastery experiences — prompt revision, output comparison, error hunting — but pair every confidence exercise with a verification routine, because efficacy is a belief about capability, not evidence of it.
- **Administrators.** Judge an AI policy by observed verification and disclosure, not by students' self-rated confidence, which in this sample ran ahead of reported responsibility.

## Limitations

- The sample came from the Economics Education program at Universitas Nurul Huda in South Sumatra, recruited purposively, and 333 of the 350 respondents were undergraduates, so generalization to other institutions, disciplines or national settings is limited.
- Every construct is self-reported on one instrument at one sitting, which leaves common method bias uncontrolled and lets reported [[self-report-measures|verification behavior]] stand in for the behavior itself.
- The design is cross-sectional, so the paths are structural associations rather than causal effects; the reverse ordering, in which confident students seek out more literacy, is equally consistent with the data.
- No bootstrapped confidence intervals and no measurement-model indices (outer loadings, composite reliability, average variance extracted, HTMT) are reported, so convergent and discriminant validity are unestablished and the significance tests are approximate.
- GenAI literacy was modeled as a single construct, so dimension-specific relationships could not be examined, and the 12-item scale's alpha of .917 may reflect item redundancy rather than unidimensional strength.

## Citation

Rohmah, M., Rahmadani, R., Afifah, S., Ismail, K., & Juliana, F. (2026). [*Generative AI Literacy, AI Self-Efficacy, and Responsible Learning among Generation Z Students*](https://doi.org/10.71200/nexural.v1.i2.345). *Nexural*, Vol. 1, No. 2, pp. 124–130.
