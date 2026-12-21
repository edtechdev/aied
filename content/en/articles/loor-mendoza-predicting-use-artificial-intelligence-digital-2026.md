---
title: "Predicting the use of artificial intelligence based on digital competencies in postgraduate education using a machine learning approach"
created: "2026-12-20T18:56:28-05:00"
updated: "2026-12-20T18:56:28-05:00"
published: "2026-06-05"
type: article
authors: ["Walter Isaac Loor-Mendoza", "Juan Carlos Lázaro-Guillermo", "Lucio Guadalupe Quirino-Rodríguez", "Sofía Jácome Encalada", "Rosa Edilma Garzón González", "Badie Anneriz Cerezo-Segovia", "Danny Meliton Meza-Arguello", "Ángel Ramón Sabando-García", "Augusto Cahuapaza-Morales", "Jenniffer Sobeida Moreira-Choez"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1854157"
source_url: "https://doi.org/10.3389/feduc.2026.1854157"
evidence_context: educational
page_kind: [evaluation]
research_method: [survey]
methods: [quantitative-research]
discipline: [learning sciences]
level: [graduate, higher ed]
audience: [administrators, faculty developers, instructors, learners, researchers]
foundations: [ai-literacy]
technology: [machine-learning, learning-analytics]
assessment: [self-report-measures]
sources: ["raw/papers/loor-mendoza-predicting-use-artificial-intelligence-digital-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [ai-literacy, critical-thinking, digital-divide, equity-in-ai-education, graduate-education, higher-ed, information-and-media-literacy, learning-analytics, machine-learning, quantitative-research, self-report-measures]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Loor-Mendoza et al. (2026) asked whether [[graduate-education|postgraduate]] students' [[ai-literacy|digital competencies]] predict their use of artificial intelligence at the State [[higher-ed|University]] of Milagro in Ecuador. In a non-experimental, cross-sectional [[quantitative-research|quantitative survey]], 261 postgraduate students completed a Likert-type [[self-report-measures|self-report questionnaire]] covering three dimensions of digital skill (critical and reflective, instrumental, and informational) and their reported use of AI. The authors compared logistic regression and random forest models, two [[machine-learning|machine learning]] approaches, and evaluated them with accuracy, AUC, precision, recall, and F1-score. Most models reached high AUC values, and instrumental digital skills emerged as the strongest predictor, ahead of critical and informational skills and sociodemographic variables. The authors read this as evidence that operational mastery of digital tools is the main enabling factor for AI adoption, with implications for [[learning-analytics|learning analytics]] and training design. The cross-sectional design cannot establish that raising instrumental skills would increase AI use, and the sample is a voluntary convenience group from one institution.

## Key Findings

1. Digital competencies predicted postgraduate students' reported AI use with high accuracy across the models tested.
2. Instrumental digital skills were the strongest predictor of AI use, ahead of critical and informational skills.
3. Critical and informational skills showed marginal contributions to the models.
4. Sociodemographic variables such as age, gender, and educational level had almost negligible influence on predictive capacity.
5. Logistic regression and random forest were the most stable algorithms, and their performance was close.
6. Reported AI use and digital skills varied across gender and program groups, with men reporting higher mean scores.

## A predictive model built from self-reported skills

Participants were 261 postgraduate students at UNEMI from education (36.8%), business administration (20.7%), information technology (16.5%), and health sciences (14.6%). Women made up 54.8% of the sample, and 72.4% were master's students. Sampling was non-probabilistic, purposive, and voluntary. The ad hoc questionnaire used a five-point Likert scale and measured three dimensions of digital skill, [[critical-thinking|critical and reflective]], instrumental, and [[information-and-media-literacy|informational]], plus the frequency, purpose, and level of integration of AI tools in academic activities.

The authors report excellent internal consistency (Cronbach's alpha of 0.990) and say that exploratory and confirmatory factor analyses supported the intended structure without reporting fit indices. Logistic regression and random forest were the main algorithms, with kNN, decision trees, gradient boosting, SVM, Naive Bayes, SGD, neural networks, and AdaBoost also in the comparison table. Models predicted low, general, and high use classes and were scored with accuracy, AUC, precision, recall, F1-score, and Matthews correlation. Feature importance was read from the decrease in AUC.

## Instrumental skills carry the predictive signal

Logistic regression and random forest produced the strongest and most consistent results. Logistic regression reached an AUC of 0.918 for the low class, 0.922 for the general class, and 0.918 for the high class; random forest reached 0.949, 0.944, and 0.949. Most reported AUC values exceeded 0.90, although decision trees and AdaBoost fell below 0.90. The authors conclude that these two algorithms are the most stable and that simpler models matched or exceeded the more complex alternatives.

Feature importance pointed to instrumental digital skills as the dominant predictor: the paper reports an AUC decrease of approximately 0.45 in logistic regression and about 0.08 in random forest. Critical and informational skills contributed marginally, and age, gender, and educational level had almost negligible effects. Male students reported higher mean AI use (21.86, SD = 3.3) than female students (19.84, SD = 2.4), and a t-test was reported as statistically significant (t = 5.677; p = 0.000; n = 261). These gaps align with [[digital-divide|digital divide]] research and raise [[equity-in-ai-education|equity]] questions for training.

## What the analysis adds and where it stops

Earlier studies of AI adoption among graduate students relied mainly on structural equation models. This study treats digital skills as an input to a supervised classifier and compares algorithms, which lets it rank the relative weight of three skill dimensions and demographic controls. Its central finding, that instrumental skills dominate, runs against a view in which critical appraisal is the main gateway to productive AI use. The authors argue that operational mastery is the direct enabler because it governs whether students can interact with tools at all.

The analysis stops short of demonstrating cause. The authors describe a direct functional relationship between digital skills and AI use and say the hypothesis is confirmed, yet the data came from one cross-sectional wave and both variables came from the same questionnaire. Students who already use AI more may develop instrumental skills through that use, and shared method variance may inflate accuracy because predictors and outcome are self-ratings collected together. The use classes are also not defined with cutoffs in the text.

## What this means for practice

- **Instructors.** Add structured, hands-on AI practice to graduate courses so students who lack confidence can build the operational skills that track with use.
- **Faculty developers.** Treat instrumental digital skill as a foundation for AI adoption and offer short, task-based workshops rather than general orientation.
- **Administrators.** Use the three skill dimensions as a diagnostic to target support at programs and groups with lower scores instead of one institution-wide model.
- **Learners.** Seek guided practice with the tools used in your program rather than assume prior familiarity.
- **Researchers.** Pair predictive models with objective usage logs, multi-institution samples, and longitudinal designs before treating digital competencies as levers for policy.

## Limitations

- The cross-sectional design used a single measurement, so causal direction cannot be established.
- The sample of 261 was recruited through non-probabilistic purposive and voluntary sampling at one university, limiting generalizability.
- All variables came from an ad hoc self-report questionnaire, inviting response bias and shared method variance; the instrument was not externally validated.
- Reliability was very high (Cronbach's alpha = 0.990), and the factor analyses are reported without fit indices, so the dimensionality evidence is thin.
- Only supervised models were fitted, and the authors note that these may not capture complex causal relationships.

## Citation

Loor-Mendoza, W. I., Lázaro-Guillermo, J. C., Quirino-Rodríguez, L. G., Jácome Encalada, S., Garzón González, R. E., Cerezo-Segovia, B. A., Meza-Arguello, D. M., Sabando-García, Á. R., Cahuapaza-Morales, A., & Moreira-Choez, J. S. (2026). [Predicting the use of artificial intelligence based on digital competencies in postgraduate education using a machine learning approach](https://doi.org/10.3389/feduc.2026.1854157). Frontiers in Education, 11, 1854157.
