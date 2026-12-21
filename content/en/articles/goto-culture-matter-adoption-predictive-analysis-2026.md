---
title: "Does culture matter in AI adoption? A predictive analysis of cultural dimensions, social influence, and personal innovativeness in the modified UTAUT model"
created: "2026-12-21T11:38:33-05:00"
updated: "2026-12-21T11:38:33-05:00"
published: "2026-04-22"
type: article
authors: ["Jameson Goto", "Umesh Ramnarain"]
venue: "International Journal of Educational Technology in Higher Education"
doi: "10.1186/s41239-026-00588-8"
source_url: "https://doi.org/10.1186/s41239-026-00588-8"
evidence_context: educational
page_kind: [evaluation]
research_method: [survey, structural equation modeling]
methods: [quantitative-research]
discipline: [learning sciences]
level: [higher ed, undergraduate]
audience: [instructors, researchers, administrators]
pedagogy: [social-norms-ai-use]
technology: [generative-ai, technology-acceptance-model]
ethics: [global-south]
sources: ["raw/papers/goto-culture-matter-adoption-predictive-analysis-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [culturally-relevant-pedagogy, generative-ai, global-south, higher-ed, quantitative-research, self-report-measures, social-norms-ai-use, technology-acceptance-model]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Goto and Ramnarain (2026) ask whether Hofstede's cultural dimensions predict university students' intention to use and reported use of [[generative-ai|generative AI]] once social influence and personal innovativeness are in the model. Their contribution is to treat cultural values as predictors rather than moderators inside an adapted [[technology-acceptance-model|technology adoption model]] and to add an out-of-sample test. They analyze [[quantitative-research|survey]] responses from 102 students at a South African university, part of the [[global-south|Global South]] evidence base on AI adoption, using partial least squares structural equation modeling. Personal innovativeness is the strongest predictor of intention, and intention, social influence, personal innovativeness and individualism-collectivism predict use. Power distance, uncertainty avoidance and indulgence-constraint predict nothing, and no cultural dimension shapes [[social-norms-ai-use|social influence]]. The model explains the sample well yet forecasts no better than a linear benchmark, so culture aids interpretation without being sufficient for prediction. One institution and a cross-sectional design bound the claims.

## Key Findings

1. Personal innovativeness is the strongest predictor of students' intention to use AI.
2. Personal innovativeness also predicts reported AI use alongside intention.
3. Behavioral intention strongly predicts reported use of AI.
4. Social influence predicts actual AI use directly, a path the original acceptance model does not test.
5. The collectivism side of individualism-collectivism predicts use, which the authors read through Ubuntu.
6. Power distance, uncertainty avoidance and indulgence-constraint fail to predict intention, use or social influence.
7. Cultural dimensions do not predict social influence, contrary to the expectation that social influence carries culture.

## Culture as a predictor rather than a moderator

Earlier acceptance research usually entered Hofstede's dimensions as moderators. The authors instead placed power distance, individualism-collectivism, indulgence-constraint and uncertainty avoidance as direct antecedents of behavioral intention, behavioral use and social influence in a modified UTAUT, keeping social influence and personal innovativeness and dropping the other UTAUT elements as less culturally sensitive. They motivate the move by noting that AI models encode Western cultural values and are not culturally neutral, which complicates [[culturally-relevant-pedagogy|culturally relevant]] teaching in South African classrooms. The survey drew on 102 students, mostly from the Faculty of Education (75 of the sample, 73.5%), who had access to Microsoft 365 Copilot; items came from adapted UTAUT, personal innovativeness and Hofstede measures on a 7-point scale. Reliability held for most constructs (Cronbach's alpha 0.755 to 0.922), apart from power distance at 0.645, and two loadings, 0.617 and 0.548, fell below the usual cutoff. Harman's single-factor test returned 31.19%; bootstrapping used 5,000 resamples.

## What explains use, and what does not

Individual characteristics carry this model; national culture largely does not. Personal innovativeness had the largest effect on intention (β = 0.668, t = 9.949; f² = 0.766) and also predicted use (β = 0.244, p = 0.014); intention predicted use (β = 0.428, p < 0.001), as did social influence (β = 0.242, p = 0.008). Among cultural values only individualism-collectivism reached significance, and only for use (β = 0.251, p = 0.001; f² = 0.121), which the authors connect to Ubuntu. Yet the same dimension did not predict intention (β = -0.160, p = 0.122) or social influence, which they attribute to "AI individualism" and "algorithmic collectivism" eroding human-mediated ties. Power distance came close for intention and use (p = 0.061 and p = 0.054), leaving that path inconclusive; uncertainty avoidance and indulgence-constraint were null. Explained variance was R² = 0.497 for intention and R² = 0.681 for use.

## Explanation is not prediction

The paper's distinctive move is to check whether a well-fitting culture model actually forecasts. With PLSpredict (10-fold, 10 repetitions) the predictive relevance was substantial for intention (Q²predict = 0.419) and use (0.432) but negligible for social influence (0.007). The cross-validated predictive ability test showed the model beating the indicator average benchmark (Δ Loss = -0.481, p = 0.008) yet matching, not beating, the linear benchmark overall (p = 0.958), with per-construct differences of -0.076 for intention (p = 0.417), -0.245 for use (p = 0.146) and +0.358 for social influence (p = 0.237). The framework explains the sample without adding predictive value over a simple regression, pointing to missing variables such as institutional culture, academic norms and disciplinary subcultures in [[higher-ed|higher education]].

## What this means for practice

- **Instructors.** Build on students' willingness to experiment with AI and on visible peer use, since personal innovativeness and social influence carry the effects; framing AI as culturally compatible is not enough.
- **Administrators.** Avoid tailoring adoption policy to national cultural stereotypes; institutional norms and expectations about AI use are more plausible levers than appeals to collectivism.
- **Policymakers.** Treat national cultural profiles as weak predictors of student AI take-up and require out-of-sample checks before scaling programs that rest on cultural alignment arguments.
- **Researchers.** Report predictive tests such as PLSpredict and CVPAT next to R², and model cultural dimensions at the individual level rather than assuming national averages describe students.
- **Educational technology developers.** Design onboarding that lets students try features quickly and makes peer adoption visible, because intention and perceived peer norms, not cultural identity, predicted use in this sample.

## Limitations

- The sample of 102 students fell short of the a priori targets for intention (117) and use (130); with minimum detectable effect sizes of f² = 0.171 and f² = 0.193 the study could only detect medium-to-large effects, leaving the marginal power distance results unresolved.
- Participants came from one South African university, 75 of them from the Faculty of Education, which restricts variability across disciplines and institutions.
- The design is cross-sectional and every measure, including behavioral use, is [[self-report-measures|self-reported]]; both limit causal reading and any account of how adoption shifts as familiarity grows.
- Power distance carried weak measurement (Cronbach's alpha of 0.645, one loading of 0.617), so its null result partly reflects instrument quality.
- The predictive test found no advantage over a linear benchmark, so the model's forecasting value for these three outcomes remains limited.

## Citation

Goto, J., & Ramnarain, U. (2026). [Does culture matter in AI adoption? A predictive analysis of cultural dimensions, social influence, and personal innovativeness in the modified UTAUT model](https://doi.org/10.1186/s41239-026-00588-8). International Journal of Educational Technology in Higher Education, 23(1), 13.
