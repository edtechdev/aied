---
title: "Artificial intelligence chatbot use and cognitive outcomes among adolescents: findings from the Adolescent Brain Cognitive Development Study"
created: "2026-12-15T12:59:30-05:00"
updated: "2026-12-15T13:00:54-05:00"
published: "2026-12-15"
type: article
evidence_context: mixed
authors: ["Nagata, J. M.", "Bao, K.", "Alsamman, H.", "Huynh, H.", "Kim, K. E.", "Testa, A.", "McBain, R. K.", "Cantor, J.", "Figueroa, C.", "Brindis, C. D.", "Baker, F. C."]
venue: "BMC Medicine"
source_url: "https://doi.org/10.1186/s12916-026-05464-w"
doi: "10.1186/s12916-026-05464-w"
sources: ["raw/papers/nagata-ai-chatbot-cognitive-outcomes-adolescents-2026.md"]
source_depth: full text
confidence: medium
page_kind: [evaluation]
research_method: [secondary analysis]
audience: [instructors, parents and families, researchers]
level: [secondary]
foundations: [cognitive-offloading]
pedagogy: [developmental-psychology]
technology: [conversational-ai]
methods: [quantitative-research]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-15"
    agent: hermes-agent
---

> **Synthesis:** Nagata et al. (2026) paired three weeks of passively recorded Android app use with age-corrected NIH Toolbox scores in 780 adolescents from the ABCD [[quantitative-research|cohort study]] (mean age 16). Educational [[conversational-ai|AI chatbot]] use was recorded for 5.1% of participants and was associated with lower composite, crystallized and fluid cognition, while general-purpose and companion chatbot use showed no significant associations. Because the design is cross-sectional and [[cognitive-offloading|cognitive offloading]] was not measured directly, the study cannot say whether educational chatbot use displaced practice or whether students with weaker cognitive performance were more likely to seek out the tool. Its contribution to [[developmental-psychology|adolescent development]] and [[secondary-education|secondary education]] is the objective pairing of passive use logs with validated cognitive tasks; its limit is that it measures cognitive performance, not classroom learning or [[student-ai-interaction|students' actual interaction]] with the tool.

## Key Findings

1. **Educational AI chatbots carried the association, not chatbots in general.** Educational use was recorded for 5.1% of the sample and was linked to lower cognitive scores; general-purpose and companion chatbot use showed no significant associations with any cognitive measure.
2. **The educational-use gap was broad and substantial.** Educational users scored lower on both crystallized knowledge and fluid reasoning, with composite scores about half a standard deviation below non-users after adjustment for demographic and household factors.
3. **Language and memory tasks drove the pattern.** Lower performance survived false-discovery-rate correction on picture vocabulary and picture sequence memory, but not on the flanker, card-sort or processing-speed tasks.
4. **Age and sex did not moderate the association.** Formal interaction tests found no significant moderation by age or sex for any chatbot category and cognitive composite.
5. **The direction of the association is unresolved.** The study is cross-sectional, so lower-performing students may be more likely to adopt educational chatbots, chatbot use may reduce practice, or both processes may reinforce each other over time.
6. **What students did with the chatbot was not measured.** App categories reflect an application's primary intended function; without chat logs, the study cannot distinguish answer-seeking from guided learning, and general-purpose apps may also be used for schoolwork.

## How the study was built

The analysis draws on Year 6 of the Adolescent Brain Cognitive Development Study (ABCD), a U.S. cohort recruited across 21 sites. The 780 adolescents in this sample had complete outcome and covariate data, were between 14.6 and 17.7 years old (mean 16.0), and took part in the Effortless Assessment Research System (EARS), which passively collected smartphone usage for three weeks; only Android app-level data were available. Rather than asking adolescents to recall their AI use, the researchers worked from 13,512 distinct app identifiers and manually classified 42 AI chatbot apps into general-purpose (14), educational (11) and companion (17) categories.

Cognitive performance came from the NIH Toolbox Cognition Battery, with age-corrected standard scores. Crystallized cognition averaged picture vocabulary and oral reading recognition; fluid cognition averaged tests of [[executive-function|executive function and attention]], episodic memory, working memory and processing speed; a composite averaged the two. Regression models adjusted for age, sex, race and ethnicity, household income, highest parental education and study site, with Benjamini-Hochberg correction across outcomes. Separate models tested each chatbot category, and interaction terms checked whether age or sex changed the associations. This design is stronger than [[self-report-measures|self-report]] on both sides of the question: it observes app use directly and measures cognition with a validated battery rather than with a questionnaire.

## What the data showed

Any AI chatbot use appeared in 17.9% of the sample; general-purpose use in 8.1%, companion use in 7.4% and educational use in 5.1%. Adolescents with educational AI chatbot use scored lower on all three primary composites after adjustment. On the total composite, the adjusted mean was 100.25 for educational users against 109.08 for non-users, a difference of B = -8.83, 95% CI [-14.45, -3.21], p = 0.002. The crystallized composite differed by B = -7.53, 95% CI [-12.40, -2.65], p = 0.003, and the fluid composite by B = -7.32, 95% CI [-13.60, -1.05], p = 0.02. These are age-corrected scores with a national mean of 100 and a standard deviation of 15, so the composite gap is roughly three-fifths of a standard deviation.

No significant associations appeared for general-purpose or companion chatbot use on any composite. For general-purpose use, the adjusted composite difference was -0.80 (95% CI [-5.37, 3.78], p = 0.73); for companion use it was 1.36 (95% CI [-3.34, 6.07], p = 0.57). In the subtest analysis, educational use was associated with lower picture sequence memory (episodic memory) and picture vocabulary (vocabulary comprehension) after correction; oral reading recognition and list sorting working memory were lower before correction but did not survive it, and flanker, dimensional change card sort and pattern comparison processing speed showed no significant associations. Tests of moderation by age and sex were not significant for any category. Sensitivity analyses using uncorrected scores are reported in the paper's supplement.

## Why the direction is unresolved

The authors are explicit that these associations do not establish that educational chatbots cause lower cognitive performance. A cross-sectional comparison can support at least three readings: repeated [[cognitive-offloading|cognitive offloading]] during schoolwork may reduce the retrieval and reasoning practice that builds durable skills; adolescents who already find language, memory or organization difficult may be more likely to seek out educational chatbots for schoolwork; or both processes may feed one another across development. The study did not measure cognitive offloading, the purpose or content of any interaction, or change over time, so it cannot separate those accounts.

Two features of the measurement matter for interpretation. First, the categories are based on an app's primary intended function, not on how an adolescent used it. An educational app may be used to check an answer, ask for an explanation, or request a complete draft, and a general-purpose assistant can be used for the same school tasks. Second, only smartphone use on Android was captured; browser, tablet, laptop and desktop use were invisible, and app use was coded as a binary any/no variable rather than as time or intensity. The data also come from 2022–2024, when educational chatbot use was less widespread than it is now, and the subtype groups were small enough that the null findings for general-purpose and companion use may reflect limited statistical power.

The paper's discussion connects the pattern to a distinction that shows up elsewhere in the [[student-ai-interaction|student–AI interaction]] literature: a chatbot configured to explain, prompt and withhold complete answers supports active learning, while one used to obtain answers can substitute for the reasoning that produces learning. The authors cite a randomized trial in which unrestricted access improved immediate mathematics performance but hurt later independent performance, and a redesigned tutoring condition largely removed that harm. Nagata et al. did not test those conditions in their cohort; the comparison is a hypothesis for future research, not a result of the study.

## The educational picture for secondary schools and families

For [[secondary-education|secondary schools]] and the [[k-12]] years more broadly, the study shifts the question from whether adolescents use chatbots to which uses and tasks are being supported. A school cannot infer a student's cognitive ability from a chatbot icon on a phone, nor should it treat a cross-sectional correlation as proof that a tool is harming a student's memory. What the study does support is closer attention to educational chatbot use among students who also have language or memory difficulties, since those same students are the ones the authors suggest may be most likely to seek out immediate help.

Practically, that means reviewing what the school's approved tools do when a student asks for help, teaching students to explain and test their own understanding rather than hand over the work, and checking whether students who rely on a chatbot for homework can independently complete similar tasks without it. The strongest evidence will come from looking at change over time and from studies that record actual interaction content, neither of which this cohort study provides.

## What this means for practice

- **Instructors.** Ask how students use educational chatbots for coursework, not only whether they use them; review whether the tool supplies explanations and prompts or complete answers.
- **Parents and caregivers.** Treat a child's chatbot use as a signal to examine the task and the amount of independent work, especially for students who already struggle with reading, memory or organization.
- **School and district leaders.** Avoid making a definitive policy from one cross-sectional study; invest in student-level follow-up and configure educational tools so they preserve independent thinking.
- **Researchers.** Measure interaction content and repeat cognitive assessments over time rather than relying on binary app-use flags or a single cross-sectional snapshot.

## Limitations

- **Cross-sectional design.** Cannot establish whether educational chatbot use preceded lower cognitive scores, followed them, or interacted bidirectionally.
- **Smartphone-only, Android-only measurement.** Web browser, tablet, laptop and iOS use were not captured, limiting generalization to how adolescents use AI today.
- **Binary app-use measure.** Use was coded yes/no by primary app function, with no duration, frequency, reason or chat content.
- **Small subtype groups.** Educational use was recorded for only 40 participants, and general-purpose use for 63, which limits power to detect smaller associations.
- **Early-adoption window and residual confounding.** Data were collected in 2022–2024; the chatbot landscape has changed, and the adjusted models may not capture all family, school and cognitive factors.

## Citation

Nagata, J. M., Bao, K., Alsamman, H., Huynh, H., Kim, K. E., Testa, A., McBain, R. K., Cantor, J., Figueroa, C., Brindis, C. D., & Baker, F. C. (2026). [*Artificial intelligence chatbot use and cognitive outcomes among adolescents: findings from the Adolescent Brain Cognitive Development Study*](https://doi.org/10.1186/s12916-026-05464-w). BMC Medicine, 24, 736.
