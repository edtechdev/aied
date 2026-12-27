---
title: "Three faces of student engagement in AI-assisted environments: the associations of behavioral, emotional, and cognitive effort with perceived durable learning outcomes through academic motivation"
created: "2026-12-27T08:57:32-05:00"
updated: "2026-12-27T08:57:32-05:00"
published: "2026"
type: article
sources: ["raw/papers/liu-three-faces-student-engagement-ai-2026.md"]
authors: ["Tengfei Liu", "Yuanyuan Guo", "Wei Cui"]
venue: "Frontiers in Psychology"
doi: "10.3389/fpsyg.2026.1988576"
source_url: "https://doi.org/10.3389/fpsyg.2026.1988576"
evidence_context: educational
page_kind: [evaluation]
research_method: [survey]
methods: [quantitative-research]
discipline: [learning sciences]
level: [higher ed]
audience: [instructors, researchers]
foundations: []
pedagogy: [student-engagement, self-regulated-learning, motivation, self-determination-theory]
technology: [generative-ai]
assessment: [self-report-measures]
ethics: []
institutions: []
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-27"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Liu, Guo, and Cui (2026) surveyed 602 undergraduates at six universities in Jinan, China, about their [[student-engagement|student engagement]] while using [[generative-ai|generative AI]] tools (DeepSeek and Doubao) for coursework. Behavioral participation and emotional investment were positively associated with [[self-report-measures|self-reported]] perceived durable learning outcomes, while cognitive effort was not. All three engagement dimensions were associated with academic [[motivation|motivation]], which partially mediated the behavioral and emotional paths and fully mediated the cognitive one. The model is framed with [[self-determination-theory|self-determination theory]] and [[self-regulated-learning|self-regulated learning]], and its cross-sectional data support associations, not effects.

## Key Findings

1. Students who reported more behavioral participation in AI-assisted study judged their learning as more likely to last.
2. Emotional investment had the strongest direct association with perceived durable learning outcomes among the three engagement dimensions.
3. Cognitive effort was not directly associated with perceived durable learning outcomes once the other factors and controls were included.
4. All three dimensions of engagement were positively associated with academic motivation, cognitive effort included.
5. Academic motivation partially mediated the associations of behavioral participation and emotional investment with perceived durable outcomes.
6. The cognitive effort path ran only through academic motivation, a pattern the authors label full mediation.
7. The model explained 23.3% of the variance in perceived durable learning outcomes.

## What the survey measured

This was a cross-sectional [[quantitative-research|quantitative]] survey of undergraduates in Jinan, Shandong Province. The authors distributed 850 questionnaires to students at six universities of different types, with quotas by university type, academic year, and gender, and collected responses through the Credamo platform. Screening questions confirmed that respondents had used DeepSeek or Doubao for academic learning; attention checks removed careless replies, leaving 602 valid cases, evenly split between men and women and spread across all four undergraduate years.

Engagement was measured with five-point [[self-report-measures|self-report]] items. Behavioral participation covered independent AI use, questioning, discussion, and task completion; emotional investment covered interest, enjoyment, absorption, and pride; cognitive effort covered comprehension, accuracy checks, comparison of explanations, and problem decomposition. Academic motivation reflected curiosity, personal value, achievement goals, and persistence. The perceived durable learning outcome scale asked whether knowledge would be retained, explained, transferred, combined across fields, remain useful, and support advanced study. Exploratory factor analysis dropped one outcome item for a weak loading, leaving 21 items across five factors. Reliability was acceptable, with alpha coefficients between 0.713 and 0.756.

## What predicted perceived durability

The main regression treated behavioral participation, emotional investment, cognitive effort, and academic motivation as simultaneous predictors, with gender and academic year as controls. Emotional investment carried the largest coefficient (B = 0.260), followed by behavioral participation (B = 0.197) and academic motivation (B = 0.130). Cognitive effort was indistinguishable from zero (B = 0.020, p = .663). The model explained 23.3% of the variance, and neither control was significant.

The motivational paths were more uniform. All three engagement dimensions predicted academic motivation with similar coefficients: behavioral participation 0.260, emotional investment 0.258, cognitive effort 0.283. Academic motivation in turn predicted perceived durable outcomes with a coefficient of 0.130. Bootstrap mediation with 5,000 resamples found small indirect effects for all three dimensions: 0.034 for behavioral participation, 0.034 for emotional investment, and 0.037 for cognitive effort, on a five-point scale.

The authors read the first two as partial mediation, because the direct paths survived, and the third as full mediation. Behavioral and emotional engagement keep a direct link to how students rate their learning; cognitive effort reaches that judgment only through motivation.

## The cognitive effort puzzle

Cognitive effort had the strongest association with academic motivation yet no direct association with perceived durable outcomes. The authors interpret this as evidence that effort works through students' commitment to keep learning rather than through their immediate judgment that knowledge will last. They argue that a null direct path should not be read as proof that effort is pointless: understanding, checking, and integrating AI-generated content are parts of knowledge construction with value of their own. The framework, which they call the Engagement Motivation Transformation Framework, places academic motivation between engagement and perceived durability.

Two features of this finding deserve attention. The total association between cognitive effort and perceived durable outcomes was also not significant, so the mediation claim rests entirely on a small indirect path whose lower bound, 0.009, sits close to zero. The authors also state that the full-mediation label came directly from the SPSSAU output and that they followed the software's classification, even where its Z-test disagreed with the bootstrap interval. They cite a warning from Robinson (2026) that observational associations should not be read as causal.

## What the framework adds and cannot settle

The paper extends [[student-engagement|student engagement]] research, which has mostly studied classrooms and teacher-student interaction, to AI-assisted study, and it treats the three dimensions separately rather than as one score. It positions academic motivation as a mediator and adds a subjective outcome to a literature dominated by test scores. Those moves are useful even when the empirical support is modest.

The design limits what follows. All variables were self-reported by the same students at one time point, so shared method variance may inflate the associations; Harman's single-factor test accounted for 29.3% of variance and, as the authors concede, cannot rule that out. The survey had no comparison group learning without AI, so the patterns cannot be attributed to generative AI specifically. The sample is a stratified convenience sample from one Chinese city, and the authors do not claim broader representation. Most importantly, perceived durability is a belief: a student who expects knowledge to remain useful is not the same as one who retains it on a delayed test, and this study measured only the belief.

## What this means for practice

- **Instructors.** Treat a student's belief that learning will last as a prompt to check, not a result; ask them to explain and apply AI-assisted work and confirm retention with a later task.
- **Instructional designers.** Design for participation and emotional investment as well as mental effort, since discussion, choice, and structured interaction with AI were the dimensions associated with perceived durability, while effort alone was not.
- **Researchers.** Model the engagement dimensions separately and test the indirect paths longitudinally with objective retention or transfer measures, because cross-sectional mediation cannot establish order.
- **Administrators.** Do not treat end-of-course ratings of lasting learning as evidence of durable learning; pair them with delayed assessment when judging AI-supported courses.

## Limitations

- The design is cross-sectional, with every variable measured at one time point, so the paths are associations and cannot establish causal order.
- All constructs were self-reported by the same respondents, and Harman's test cannot exclude common-method bias.
- The outcome is perceived durable learning, not retention or transfer measured by a delayed test.
- The sample is a stratified convenience sample of 602 undergraduates from six universities in one Chinese city, limiting generalization.
- The survey included no non-AI comparison group and did not measure AI tool features, usage intensity, or task type.
- The full-mediation conclusion for cognitive effort rests on a small indirect effect whose total association was not significant.

## Citation

Liu, T., Guo, Y., & Cui, W. (2026). [*Three faces of student engagement in AI-assisted environments: the associations of behavioral, emotional, and cognitive effort with perceived durable learning outcomes through academic motivation*](https://doi.org/10.3389/fpsyg.2026.1988576). *Frontiers in Psychology, 17*, 1988576. https://doi.org/10.3389/fpsyg.2026.1988576
