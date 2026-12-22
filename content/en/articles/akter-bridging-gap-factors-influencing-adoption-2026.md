---
title: "Bridging the gap: Factors influencing AI adoption in higher education institutions in Bangladesh"
created: "2026-12-21T22:53:24-05:00"
updated: "2026-12-21T22:53:24-05:00"
published: "2026-03-16"
type: article
authors: ["Nilufa Akter", "Md. Solaiman Chowdhury", "Md Shibley Sadique", "Md. Mehedi Hasan", "Iqbal Hossain Moral"]
venue: "Research and Practice in Technology Enhanced Learning"
doi: "10.58459/rptel.2027.22006"
source_url: "https://doi.org/10.58459/rptel.2027.22006"
evidence_context: educational
page_kind: [evaluation]
research_method: [survey, structural equation modeling]
methods: [quantitative-research]
discipline: [learning sciences]
level: [higher ed]
audience: [administrators, instructors, policymakers, researchers]
pedagogy: [motivation]
technology: [technology-acceptance-model]
ethics: [global-south]
institutions: [institutional-ai-infrastructure]
sources: ["raw/papers/akter-bridging-gap-factors-influencing-adoption-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [digital-divide, educational-policy-ai, global-south, higher-ed, institutional-ai-infrastructure, learning-sciences, motivation, privacy, quantitative-research, self-report-measures, technology-acceptance-model]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Akter et al. (2026) ask which beliefs shape attitudes and intentions toward adopting AI in Bangladeshi universities, a question they frame as underexplored for [[higher-ed|higher education]] in a [[global-south|Global South]] setting. They extend the [[technology-acceptance-model|UTAUT and UTAUT2]] adoption models with attitude as a mediator, plus perceived risk and utilitarian value, and test the result with [[quantitative-research|PLS-SEM]] on 605 students, faculty, and administrative staff at public, private, and specialized universities in major cities. Performance expectancy, [[motivation|hedonic motivation]], utilitarian value, social influence, and facilitating conditions were associated with attitude or intention, while perceived risk and effort expectancy were not. Attitude predicted behavioral intention most strongly, and intention predicted reported adoption most strongly. The authors read the nulls as evidence that basic support matters more than usability or risk at this stage, and they point to [[institutional-ai-infrastructure|institutional infrastructure]], training, and policy as levers. Their [[learning-sciences|learning sciences]] contribution is a tested model for an under-evidenced context. The cross-sectional design and self-reported adoption measure limit causal claims.

## Key Findings
1. Utilitarian value, performance expectancy, social influence, and hedonic motivation were each associated with favorable attitudes toward adoption.
2. Facilitating conditions predicted behavioral intention directly, indicating that resources and support matter on their own.
3. Perceived risk was not associated with attitude, contrary to the hypothesis.
4. Effort expectancy was not associated with attitude, so perceived ease of use did not drive adoption.
5. Attitude was the strongest predictor of behavioral intention to adopt AI.
6. Behavioral intention was the strongest predictor of reported adoption of AI in higher education.
7. The model explained most of the variance in adoption, attitude, and intention.

## How the model was built

The authors keep four UTAUT constructs (performance expectancy, effort expectancy, social influence, facilitating conditions) and import hedonic motivation from UTAUT2. Price value and habit are excluded because institutions bear the cost of AI and routine use has not formed. They add attitude as a mediator between the belief constructs and behavioral intention, plus perceived risk and utilitarian value. Moderators are deliberately omitted, which the authors present as a gain in explanatory power. The instrument used 48 items on a 5-point Likert scale, refined in a pilot with 30 participants. Of 1,000 people contacted, 605 returned usable responses against a target of 600, stratified by university type across five metropolitan cities. PLS-SEM used 5000 resamples at a 95% confidence interval; Harman's test put the first factor at 46.32%.

## What the paths show

Attitude to intention was the second largest path (β = 0.646), and intention to adoption was the largest (β = 0.822). Among the belief constructs, utilitarian value (β = 0.318, p = 0.000), social influence (β = 0.269, p = 0.000), facilitating conditions (β = 0.083, p = 0.003), performance expectancy (β = 0.074, p = 0.020), and hedonic motivation (β = 0.063, p = 0.011) were supported. Perceived risk (β = 0.010, p = 0.682) and effort expectancy (β = 0.028, p = 0.251) were rejected. The model explained 0.710 of the variance in adoption, 0.745 in attitude, and 0.637 in behavioral intention. Fit was acceptable but not ideal: the estimated model had an SRMR of 0.060 and an NFI of 0.809, below the usual guideline.

Respondents were young and business-oriented: 61.0% were aged 18-25, 56.4% were male, 55.5% attended public universities, and 49.8% studied business. AI use clustered in education (45.8%) and research (34.5%), with 4.0% reporting administrative use.

## Why risk and ease of use dropped out

The authors explain the risk null by suggesting that anticipated benefits outweigh concerns for these respondents, and they treat the effort expectancy null as a departure from UTAUT that may reflect users prioritizing benefits over usability. They tie it as well to baseline digital skills and connectivity gaps, the [[digital-divide|digital divide]] they argue must be addressed before usability or risk can matter. That reading was not tested: no comparison by skill level or infrastructure access was run. The nulls sit beside marginal psychometrics. One hedonic motivation item (HM4) loaded at -0.234 and is absent from the retained table, where HM has two indicators. Collinearity statistics were not reported. Discriminant validity rests on the Fornell-Larcker criterion alone, and attitude correlates with adoption at 0.823 against a diagonal of 0.828.

## What this means for practice

- **Administrators.** Treat support as a predictor in its own right: facilitating conditions reached intention directly, so budgets for training, help, and reliable access belong in adoption strategy.
- **Policymakers.** Pair infrastructure spending in rural areas with training and [[privacy|data privacy]] standards, the levers the authors identify for the [[digital-divide|digital divide]] and for [[educational-policy-ai|national policy on AI]].
- **Educational technology developers.** Lead with demonstrated practical value over ease of use, since utilitarian value carried the largest belief path and effort expectancy none.
- **Instructors.** Note that the strongest route runs from attitude to intention, so low-stakes exposure may shift dispositions more than technical onboarding.
- **Researchers.** Follow this cross-sectional snapshot with longitudinal designs and objective usage logs, and model the moderators this study left out.

## Limitations

- The study is cross-sectional and confined to Bangladesh, with a sample dominated by undergraduates and by business students, so estimates may not transfer to other systems.
- Adoption was measured with [[self-report-measures|self-reported intentions and use]] rather than logs or behavioral traces, which invites social desirability and recall bias.
- Individual-level constructs only: organizational variables such as leadership endorsement, digital infrastructure, and policy preparedness are discussed but not modeled, and no demographic moderators were tested.
- Reporting inconsistencies: the two-phase collection is described as 300 early and 205 follow-up responses against a 605 total, the instrument section cites 48 items across a construct count that does not match the variables listed, and collinearity results are available only on request.
- Measurement is marginal in places: the NFI falls below the cited threshold, the HM4 item loaded at -0.234, and discriminant validity rests on a single criterion.

## Citation

Akter, N., Chowdhury, M. S., Sadique, M. S., Hasan, M. M., & Moral, I. H. (2026). [Bridging the gap: Factors influencing AI adoption in higher education institutions in Bangladesh](https://doi.org/10.58459/rptel.2027.22006). Research and Practice in Technology Enhanced Learning, 22, 006.
