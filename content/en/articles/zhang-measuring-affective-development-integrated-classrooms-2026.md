---
title: "Measuring affective development in AI-integrated classrooms: development and validation of a multidimensional scale"
created: "2026-12-21T14:27:52-05:00"
updated: "2026-12-21T14:27:52-05:00"
published: "2026-03-13"
type: article
authors: ["Xiangqiong Zhang", "Meilan Peng", "Xiaotong Li", "Fuquan Huang"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1791052"
source_url: "https://doi.org/10.3389/feduc.2026.1791052"
evidence_context: educational
page_kind: [evaluation]
research_method: [instrument development, survey]
methods: [quantitative-research]
discipline: [learning sciences]
level: [middle school]
audience: [instructors, researchers, assessment designers, educational technology developers]
foundations: [human-ai-collaboration]
pedagogy: [social-emotional-learning]
technology: [intelligent-tutoring]
assessment: [assessment-validity]
sources: ["raw/papers/zhang-measuring-affective-development-integrated-classrooms-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [assessment-validity, community-of-inquiry, human-ai-collaboration, intelligent-tutoring, k-12, learning-analytics, quantitative-research, self-regulated-learning, self-report-measures, social-emotional-learning]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Zhang et al. (2026) developed and validated the Junior School Students' Affective Development Scale in AI Classrooms (JS-SADS), a multidimensional instrument covering affective experience, affective regulation, affective interaction, and human-technology interaction. The authors argue that established [[social-emotional-learning|social and emotional learning]] tools measure transient states in human-only classrooms and overlook the bonds students form with [[intelligent-tutoring|intelligent tutoring]] agents, so they ground the scale in Regulation Theory and Interaction Theory and treat the classroom as a [[human-ai-collaboration|human-AI collaboration]]. Two rounds of [[quantitative-research|quantitative]] validation with 2,083 [[secondary-education|junior high]] students in Guangdong Province, an exploratory sample and a confirmatory sample, produced a final scale of twenty items. Factor analysis supported the four-factor structure, with [[assessment-validity|validity]] evidence from confirmatory fit, convergent estimates and correlations with classroom climate and affective goals, and reliability was high on every dimension. The qualification is that all data came from self-reports in one province at one point in time, so the instrument describes perceived affect rather than demonstrating developmental change.

## Key Findings

1. The final instrument comprises four factors that reproduce the proposed theoretical structure.
2. Affective experience and affective regulation form distinct factors despite a strong correlation.
3. Human-technology interaction emerges as its own factor, separating students' bond with the system from interpersonal affect.
4. Scores track established classroom climate and affective goal measures.
5. Measurement invariance across gender supports group comparisons.
6. Item refinement removed the empathy and technological anxiety items, leaving narrower content in two dimensions.

## How the scale was built and what it retained

Development followed a mixed design with theoretical construction, qualitative grounding and empirical validation. The authors synthesized Regulation Theory, which they connect to [[self-regulated-learning|self-regulated learning]], and Interaction Theory, interviewed six frontline teachers about observable emotion during student-AI exchanges, and had a five-member expert panel review content validity. The initial pool held 25 items across the four dimensions. Screening on the exploratory sample removed two items, one for failing to discriminate high and low scorers and one for a weak item-total correlation. Exploratory factor analysis then dropped three more for low or ambiguous loadings, and the panel confirmed the remaining 20 items still covered every dimension.

The final subscales are uneven: affective experience keeps six items, regulation four, interaction seven, and human-technology interaction three. The trim matters: the empathy items T19 and T21 are gone, expression suppression rests on T10 alone, and the technological factor keeps media manipulation and ease (T22, T23, T25) but loses the anxiety item T24.

## Psychometric evidence, and a reporting gap

On the confirmatory sample the four-factor model fit well (χ²/df = 3.217, CFI = 0.954, TLI = 0.948, RMSEA = 0.062, SRMR = 0.048). Loadings ran from 0.692 to 0.818, average variance extracted from 0.527 to 0.652, and composite reliability from 0.813 to 0.918. Cronbach's alpha was 0.932 for the full scale and ranged from 0.781 (regulation) to 0.901 (interaction). Correlations with nine external criteria ran from 0.476 to 0.758; the total correlated 0.758 with classroom climate and 0.749 with affective goals. Invariance across gender cleared conventional cutoffs.

Two reporting problems temper these results. The abstract quotes a better fitting model (χ²/df = 2.45, CFI = 0.952, TLI = 0.941, RMSEA = 0.058) and an alpha range of 0.813 to 0.918 that matches the composite reliability values reported later, so the results section numbers should be treated as authoritative. More consequentially, the confirmatory sample also supplied a second exploratory factor analysis and that round's item screening, so it is not an independent test of a structure fixed on other data. The four-dimension structure looks solid; the precise fit claims rest on the same respondents who selected the items.

## What the study adds to the argument about affect in AI classrooms

The contribution is the separation of emotion regulation from generic state monitoring. The authors argue that [[learning-analytics|multimodal learning analytics]] reduces affect to arousal or facial valence, which cannot show whether a student mobilizes cognitive reappraisal when a tutoring system returns difficult feedback. The empirical warrant is modest: regulation and experience correlated 0.624 yet loaded separately, and the interaction subscale correlated between 0.6 and 0.7 with enjoyment, edification and empathy goals. The authors read this through the Computers Are Social Actors paradigm and the [[community-of-inquiry|community of inquiry]] framework.

Their claim that students high on both interaction dimensions show the best affective adaptability is an interpretation rather than a tested comparison, since the design includes no adaptation outcome. The developmental language is also aspirational: the study is cross-sectional, so the scale measures a momentary profile rather than growth over time.

## What this means for practice

- **Instructors.** Read subscale profiles for students who report high enjoyment but low regulation, and pair that pattern with coaching in cognitive reappraisal instead of more content.
- **Educational technology developers.** Use the human-technology interaction items as design feedback on response speed and perceived control; they index reported ease with the system, not trust in it, so [[educational-technology-developers|teams building educational tools]] should read them as usability signals rather than evidence of trust.
- **Assessment designers.** Do not treat JS-SADS scores as growth measures. It is a [[self-report-measures|self-report]] snapshot, and change scores require a longitudinal design.
- **Researchers.** Re-run the confirmatory test on a fresh sample before citing the fit indices, and report which item set and sample produced each estimate.

## Limitations

- All measures were self-reported, so social desirability and shared method variance may inflate correlations with the climate and affective goal scales.
- Both samples came from junior high schools in Guangdong Province, so the structure may not transfer to other regions or to [[k-12|other school levels]].
- The design was cross-sectional, and the authors note that development is a temporal process that needs longitudinal tracking.
- The confirmatory sample also produced the second exploratory solution and its item screening; the abstract and results report different fit and reliability values, and invariance was tested only across gender.
- No test-retest estimate or behavioral criterion such as facial or physiological data was collected.

## Citation

Zhang, X., Peng, M., Li, X., & Huang, F. (2026). [Measuring affective development in AI-integrated classrooms: development and validation of a multidimensional scale](https://doi.org/10.3389/feduc.2026.1791052). Frontiers in Education, 11, 1791052.
