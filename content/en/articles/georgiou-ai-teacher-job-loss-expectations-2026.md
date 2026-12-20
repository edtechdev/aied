---
title: "AI and the future of teachers: predicting stakeholders’ expectations of teacher job loss from AI-related institutional conditions"
created: "2026-12-20T14:15:00-05:00"
updated: "2026-12-20T14:15:00-05:00"
published: "2026"
type: article
authors: ["Georgios P. Georgiou"]
venue: "Frontiers in Artificial Intelligence"
doi: "10.3389/frai.2026.1933015"
source_url: "https://doi.org/10.3389/frai.2026.1933015"
evidence_context: educational
page_kind: [evaluation]
research_method: [survey]
methods: [quantitative-research]
level: [higher ed, k 12]
audience: [policymakers, administrators, researchers, faculty developers]
assessment: [automated-assessment]
ethics: [explainable-ai, trust]
institutions: [educational-policy-ai, governance, institutional-ai-infrastructure]
foundations: [teacher-role, ai-literacy]
technology: [machine-learning, generative-ai]
sources: ["raw/papers/georgiou-ai-teacher-job-loss-expectations-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [ai-literacy, automated-assessment, deskilling, educational-policy-ai, explainable-ai, governance, machine-learning, teacher-ai-competency, teacher-role]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Georgiou (2026) asks whether stakeholders' expectations of teacher job loss are predicted by the institutional conditions they already see around them, rather than by the capabilities of the technology alone. Drawing on a purposive sample of 300 stakeholders across seven professional groups, mostly in Cyprus, the study pairs 11 theory-derived indicators of present institutional risk with a separate expectancy rating of expected job loss over the next decade. Expectations were low to moderate, and the indicators held together as a coherent predictor set. A gradient-boosted [[machine-learning|machine learning]] model explained much of the variance in a held-out sample, and [[explainable-ai|explainable AI]] attribution placed automated feedback, large-scale platform adoption, and standardized content delivery in the top contribution band. The author's reading is that perceived job-loss risk tracks the restructuring of core instructional work rather than wholesale replacement, which makes adoption, [[governance|governance]], and role design the levers that matter for teachers. The data are cross-sectional, so the signal concerns perception rather than causation.

## Key Findings

1. Expectations of AI-related teacher job loss were low to moderate, averaging 3.27 on the expectation scale.
2. Perceived institutional risk was uneven: weak AI literacy and weak [[educational-policy-ai|policy]] safeguards were widely reported, while low emotional support and scripted curricula were rated least present.
3. Expectations did not differ meaningfully across stakeholder groups, from classroom teachers to teacher educators and AI developers.
4. The 11 indicators formed a coherent set with good internal consistency, and no item could be removed to improve it.
5. A machine learning model predicted job-loss expectations well, explaining 68.3% of the variance in its held-out test sample.
6. The strongest contributions came from automated feedback, large-scale AI platform adoption, and standardized content delivery, which were statistically comparable.
7. Governance deficits such as weak policy safeguards contributed least once other conditions were accounted for, suggesting background vulnerability rather than a direct trigger.

## How the study was built

The design asks a narrower question than the public debate: not whether AI can replace teachers, but whether the conditions stakeholders see in their own institutions predict the job loss they expect. Four lenses — task-based automation, platformization and datafication, [[teacher-role|teacher agency]] and AI literacy, and human-relational pedagogy — generated 11 indicators spanning task-level automation, platform-mediated standardization, policy vulnerability, and relational teaching. Each was rated on a five-point presence scale for the setting the respondent knew best; a separate 0–10 item captured the expected contribution of AI to job loss over the next decade, so predictors and outcome were not restatements of one another. The author treats the indicators as related but distinct predictors, not a unidimensional scale.

Of 1,015 invited, 342 completed and 42 were excluded at screening, leaving 300 usable responses. The sample spanned seven professional groups and was purposive and analytically diverse, not representative: coverage of vantage points, not a population estimate.

## An uneven landscape, a convergent forecast

The most strongly endorsed conditions were weak [[ai-literacy|AI literacy]], weak policy safeguards, automated feedback, routine task automation, and large-scale AI adoption, with cost-cutting pressure following. The least endorsed were low emotional support, scripted curricula, low recognition of creativity and judgment, limited role diversification, and standardized content delivery. Stakeholders thus saw capability, guidance gaps, and adoption moving faster than the role redesign that would make those shifts safe.

Mean expectations sat at the low-to-moderate end and skewed toward lower scores, and a comparison across the seven groups found no meaningful differences: teachers, leaders, and developers converged. Reliability evidence supported treating the indicators as related but distinguishable, which is what licenses weighting them against one another.

## What the model weights

The gradient-boosted tree model explained 68.3% of the variance in expected job loss on the original held-out test set, with a mean absolute error of 0.814 points, and held across 100 repeated splits at about 0.598. A single regression tree benchmark explained far less, suggesting the conditions interact. Attribution, read in bands because the confidence intervals of the top three overlap, put automated feedback, large-scale AI adoption, and standardized content delivery first, with cost-cutting pressure beneath them; limited role diversification, routine tasks, low creativity, and low emotional support formed a middle band; scripted curricula, weak AI literacy, and weak policy safeguards came last.

The divergence from simple correlations matters. Weak AI literacy and weak safeguards correlated strongly with expectations yet added little once instructional automation was in the model. The author reads governance and preparation deficits as enabling background conditions, while direct [[automated-assessment|assessment]] and content-delivery signals make displacement feel imminent. That fits a picture of [[deskilling|deskilling]] in which pedagogical authority migrates to platforms and dashboards while teachers remain employed. It points to concrete levers: clarify where AI supports and where it substitutes for core work, expand AI-related teacher roles, and protect the relational and creative dimensions of teaching in policy.

## What this means for practice

- **Administrators.** Treat platform adoption as workforce design. The conditions most tied to expected job loss are procurement and timetabling choices, so state in writing which instructional decisions stay with teachers.
- **Instructors.** Watch for role drift toward supervising outputs and handling exceptions, and ask for the development time that keeps pedagogical judgment in your hands.
- **Faculty developers.** Build critical [[teacher-ai-competency|AI competency]] into preparation rather than tool training alone; respondents saw weak AI literacy as the most visible condition.
- **Policymakers.** Close the guidance gap, but pair safeguards with role redesign, since weak safeguards behaved as a background vulnerability rather than a direct driver.

## Limitations

- **Expectations, not employment.** The outcome measured what stakeholders expect, not hiring, staffing reductions, or changes in teachers' work, so the model evidences perceived risk rather than forecasting employment.
- **Same-respondent design.** Predictors and outcome came from the same questionnaire and people, so shared evaluative disposition toward AI risk cannot be separated from substantive links.
- **One-item outcome and a narrow sample.** A single 0–10 item cannot support reliability checks or separate mechanisms, and a purposive, largely Cypriot, cross-sectional sample limits generality and rules out causal claims.

## Citation

Georgiou, G. P. (2026). [AI and the future of teachers: predicting stakeholders’ expectations of teacher job loss from AI-related institutional conditions](https://doi.org/10.3389/frai.2026.1933015). Frontiers in Artificial Intelligence, 9, 1933015.
