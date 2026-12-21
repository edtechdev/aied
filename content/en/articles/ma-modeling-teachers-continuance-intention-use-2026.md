---
title: "Modeling K-12 teachers’ continuance intention to use generative AI: influencing factors and a hybrid SEM-ANN approach"
created: "2026-12-21T12:04:56-05:00"
updated: "2026-12-21T12:04:56-05:00"
published: "2026-04-13"
type: article
authors: ["Tanjun Ma", "Wenlan Zhang"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1755301"
source_url: "https://doi.org/10.3389/feduc.2026.1755301"
evidence_context: educational
page_kind: [evaluation]
research_method: [survey, structural equation modeling]
methods: [quantitative-research]
discipline: [teacher education]
level: [k 12]
audience: [administrators, instructors, researchers]
pedagogy: [tpack]
technology: [generative-ai]
ethics: [trust]
sources: ["raw/papers/ma-modeling-teachers-continuance-intention-use-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [digital-divide, generative-ai, human-ai-collaboration, quantitative-research, teacher-education, technology-acceptance-model, tpack, trust]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Ma and Zhang (2026) ask why teachers keep using [[generative-ai|generative AI]] once initial novelty fades, extending the Expectation Confirmation Model of information system continuance with technological pedagogical content knowledge ([[tpack]]) and adding [[trust]], system quality, and content quality. The authors analyzed a [[quantitative-research|quantitative]] survey of 1,220 Chinese school teachers using covariance-based structural equation modeling alongside artificial neural networks, so linear paths and nonlinear patterns could be compared. Continuance intention sits above the midpoint of the scale, and perceived usefulness, satisfaction, and trust carry the largest effects, with TPACK acting as the strongest antecedent overall. Younger teachers report higher intention than older colleagues, while gender, school stage, and region show no significant differences. Two qualifications matter. The data are cross-sectional and self-reported, and the network rankings disagree with the structural model on several paths, which the authors read as signs of nonlinearity that still need replication. The contribution is a test of an integrated continuance framework, not a causal account of change.

## Key Findings
1. Teachers who already use generative AI intend to continue, with average intention above the scale midpoint.
2. Perceived usefulness, satisfaction, and trust are the primary determinants of continuance intention, and usefulness and satisfaction exert the larger total effects.
3. Teachers' TPACK is the strongest overall antecedent of continuance intention, working through expectation confirmation, usefulness, and trust.
4. Continuance intention falls across age groups, with younger teachers reporting higher intention than older colleagues.
5. Intention does not differ significantly by gender, school stage, or region.
6. System quality and content quality underpin expectations, usefulness, and trust, and the neural network exposes nonlinear effects that the structural model ranks differently.

## How the model explains continued use

The framework joins the Expectation Confirmation Model, itself built on the [[technology-acceptance-model]], to TPACK and three technology beliefs, producing a model of 8 variables and 17 paths. All hypothesized paths were supported. Use is near universal in the sample: of 1,522 responses, 1,496 teachers reported current use, and 1,220 valid questionnaires remained after screening, an effective response rate of 80.2%. The instrument had 31 items on a 5-point Likert scale, with overall internal consistency of 0.919.

Expectation confirmation influences intention only indirectly, through usefulness and satisfaction, which locates continuance in post-use beliefs rather than pre-use expectations. Perceived usefulness carries the largest total effect on intention (0.372), followed by satisfaction (0.240) and trust (0.157). TPACK reaches intention through several routes and registers the largest overall effect among the foundations (0.173). Age is the only demographic that separates teachers, with a significant difference across groups (F = 3.265, p = 0.011) and the youngest group reporting slightly higher intention.

## Where the two methods disagree

The neural network checks the linear model. Five feedforward networks with two hidden layers and 10-fold cross-validation fit the data well, with mean RMSE values from 0.117 to 0.151. Rankings matched the structural model for the confirmation, satisfaction, and intention models. They diverged for the usefulness and trust models: TPACK, content quality, system quality, and confirmation changed places as predictors of usefulness, and system quality and usefulness swapped positions for trust. The authors read this as possible nonlinear amplification, where stronger TPACK yields more usefulness than a linear coefficient can express. They caution that network estimates depend on data quality, so the discrepancies need validation.

Trust's effect is smaller than usefulness or satisfaction, which the authors attribute to the low-stakes tasks K-12 teachers delegate, such as lesson planning and writing feedback, where errors are easy to spot and harm is limited.

## What the study adds

Earlier continuance work sampled university students or single-subject teacher groups, mostly in higher education. This study covers in-service teachers across primary, middle, and high school and across subject areas, a population that [[teacher-education]] research has often approached through pre-service samples. It treats system quality and content quality as distinct beliefs, showing that both shape confirmation, usefulness, and trust. Convergence across gender, stage, and region suggests the [[digital-divide]] in access may narrow faster than the age gap in disposition. The age gap is the harder problem: the authors tie it to different professional socialization and technology histories, and propose pairing younger and older teachers. Their practical proposals center on how [[human-ai-collaboration]] becomes routine through tiered training and exemplar cases. That reading is plausible where 98.3% of sampled teachers already use the tools, but it remains an interpretation rather than a tested mechanism, since no professional-development exposure was measured.

## What this means for practice
- **Administrators.** Plan age-differentiated professional development, because intention falls with age, and test mentoring models that pair younger teachers' technical fluency with senior colleagues' classroom and instructional-design expertise.
- **Faculty developers.** Center training on TPACK: using generative AI for lesson planning, materials, and writing feedback within subject goals, rather than on tool features alone.
- **Instructors.** Judge tools by whether they raise usefulness and satisfaction in your own tasks; those post-use judgments, not expectations at first contact, drive continued use.
- **Educational technology developers.** Treat system and content quality as adoption levers; responsive interfaces and accurate, timely, relevant output shape confirmation, usefulness, and trust.
- **Policymakers.** Stage rollout with exemplar cases in [[k-12|schools]] with fewer resources, since intention does not differ by region or stage for teachers who already use the tools, and prioritize early-career teachers who report higher intention.

## Limitations
- The sample was gathered by nonprobability purposive and snowball sampling without controlled quotas, so some age and regional groups are underrepresented.
- All core variables are self-reported in a single questionnaire; the authors note the absence of qualitative data and of any behavioral trace of actual use.
- The design is cross-sectional, so intention is captured at one time point and cannot show whether declared continuance holds.
- All respondents teach in China's K-12 system, so generalization to other cultural and policy contexts is limited.
- The structural model was modified after inspection of fit indices, and the neural network is a black box whose rankings disagreed with it on several paths.

## Citation

Ma, T., & Zhang, W. (2026). [Modeling K-12 teachers’ continuance intention to use generative AI: influencing factors and a hybrid SEM-ANN approach](https://doi.org/10.3389/feduc.2026.1755301). Frontiers in Education, 11, 1755301.
