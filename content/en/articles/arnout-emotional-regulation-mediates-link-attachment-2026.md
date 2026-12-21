---
title: "How emotional regulation mediates the link between AI attachment and perceived loneliness: a study of Saudi university students"
created: "2026-12-21T08:07:54-05:00"
updated: "2026-12-21T08:07:54-05:00"
published: "2026-05-22"
type: article
authors: ["Boshra A. Arnout"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1782010"
source_url: "https://doi.org/10.3389/feduc.2026.1782010"
evidence_context: educational
page_kind: [evaluation]
research_method: [survey, structural equation modeling]
methods: [quantitative-research]
discipline: [learning sciences]
level: [higher ed, undergraduate]
audience: [instructors, faculty developers, administrators, educational technology developers, researchers]
foundations: [theories-and-frameworks]
pedagogy: [social-emotional-learning, well-being, student-ai-interaction]
technology: [conversational-ai]
assessment: [self-report-measures]
sources: ["raw/papers/arnout-emotional-regulation-mediates-link-attachment-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [anxiety-and-stress, belonging, conversational-ai, higher-ed, quantitative-research, self-determination-theory, self-report-measures, social-emotional-learning, student-ai-interaction, theories-and-frameworks, well-being]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Arnout (2026) asks whether [[social-emotional-learning|emotion regulation]] explains how [[student-ai-interaction|attachment to AI]] relates to [[well-being|perceived loneliness]] among university students. The study analyzed a [[quantitative-research|cross-sectional survey]] of 743 [[undergraduate-education|undergraduates]] at four Saudi universities who reported using [[conversational-ai|chatbots]] in academic or personal life. Participants completed [[self-report-measures|self-report scales]] for AI attachment (emotional closeness, social substitution, and normative regard), cognitive reappraisal, expressive suppression, and loneliness. The author estimated a partial least squares structural equation model framed by [[theories-and-frameworks|attachment and emotion-regulation theory]]. None of the attachment dimensions had a significant direct path to loneliness, but all showed significant indirect paths through reappraisal and suppression, with reappraisal the stronger of the two mediators in the estimated paths. The author concludes that how students manage emotions in response to AI, not AI attachment itself, shapes loneliness, and recommends mentoring programs that build regulation skills. The design is cross-sectional and self-selected, and all measures were completed at one point, so causal ordering remains untested.

## Key Findings

1. Cognitive reappraisal was associated with lower perceived loneliness, while expressive suppression was associated with higher perceived loneliness.
2. All three AI attachment dimensions showed no significant direct path to perceived loneliness once regulation was in the model.
3. All three attachment dimensions were indirectly associated with loneliness through reappraisal, and the overall attachment path through reappraisal was strongest.
4. Each attachment dimension also showed an indirect path through suppression, though that route was smaller overall.
5. The three attachment dimensions and the two regulation strategies together accounted for roughly half the variance in perceived loneliness.
6. Students reported moderate AI attachment, reappraisal, suppression, and loneliness, which the author read as functional reliance rather than pathological dependence.

## Design and measurement

The survey included students aged 18 to 30 at four Saudi universities who reported using AI technologies such as chatbots in academic or personal life. The analytic sample was 743 [[higher-ed|university students]], 411 male and 332 female. Recruitment was non-probability convenience sampling through university platforms and academic channels, so participation was self-selected. The instruments were the 15-item AI Attachment Scale (Kasturiratna and Hartanto, 2025), with emotional closeness, social substitution, and normative regard subscales; the 10-item Emotion Regulation Strategies Questionnaire (Preece et al., 2020), yielding cognitive reappraisal and expressive suppression; and the 20-item UCLA Loneliness Scale version 3 (Russell, 1996). Confirmatory factor analysis supported the three-factor attachment and two-factor regulation structures, with acceptable reliability and fit. The structural model was estimated in SmartPLS with bootstrapping.

## What the model found

Reappraisal had a substantial negative direct path to loneliness (β = −0.667, p < 0.01), and suppression had a moderate positive direct path (β = 0.339, p < 0.01). The direct paths from emotional closeness (β = −0.011), normative regard (β = −0.041), and social substitution (β = 0.021) were not significant. All eight indirect paths through the two strategies were significant at p < 0.01. The strongest was overall attachment through reappraisal (β = 0.581), followed by overall attachment through suppression (β = 0.289); among dimensions, social substitution through reappraisal was 0.243 and normative regard through reappraisal 0.234, while emotional closeness through suppression was the smallest at 0.085. The model accounted for 50.20% of the variance in loneliness, and the pattern fits mediation: attachment dimensions influenced loneliness indirectly rather than directly.

## Mechanism, evidence, and tensions

The author starts from attachment theory: repeated interaction with AI can produce quasi-social bonds, which the AI Attachment Scale splits into emotional closeness, social substitution, and normative regard, each proposed to feed into emotion regulation rather than loneliness directly. Emotional closeness may offer short-term acceptance, social substitution may provide temporary relief, and normative regard may raise perceived esteem without human commitment. The mediator is how a student interprets the situation (cognitive reappraisal) or withholds expression (expressive suppression). Reappraisal can make the absence of human relationships feel less distressing, while suppression limits disclosure and can strand emotional needs. The author ties this to [[belonging|the need to belong]] in emerging adulthood, when [[anxiety-and-stress|academic stress]] heightens vulnerability, and cites [[self-determination-theory|self-determination theory]] to explain why meeting norms does not satisfy relational needs. The contribution is a testable mechanism that reconciles conflicting reports of AI companions easing or deepening loneliness.

## What this means for practice

- **Instructors.** Treat attachment to AI as a regulation issue: when students describe a chatbot as a confidant, ask how they talk themselves through difficult feelings, and rehearse reappraisal in low-stakes work.
- **Faculty developers.** Support student mentoring and counseling programs that teach reappraisal and reduce reliance on suppression, the two strategies that carried the direct effects.
- **Administrators.** Fund counseling for emotion regulation instead of access restrictions or AI bans, which this study does not test; moderate attachment is not a crisis.
- **Educational technology developers.** [[educational-technology-developers|Designers]] should design assistants that prompt reflection and reappraisal instead of emotional dependence, and avoid metrics that reward time spent confiding.
- **Researchers.** Test the mediation model longitudinally and experimentally, measure reappraisal and suppression separately, and model attachment dimensions individually.

## Limitations

- The design is cross-sectional and correlational, so the ordering among attachment, regulation, and loneliness is assumed; the author calls for longitudinal and experimental work.
- The sample was a non-probability convenience sample of 743 students aged 18 to 30 at four Saudi universities; the author notes that other Arab countries and younger students need separate study.
- All constructs were self-reported, with no behavioral logs of AI use, so [[self-report-measures|self-report instruments]] cannot separate actual chat frequency from remembered attachment.
- Measurement invariance across gender or university was not reported, leaving comparability across those groups untested.
- Some values disagree between text and tables: the narrative gives 0.140 for emotional closeness through reappraisal and 0.094 for normative regard through suppression, while the table gives 0.225 and 0.327.

## Citation

Arnout, B. A. (2026). [How emotional regulation mediates the link between AI attachment and perceived loneliness: a study of Saudi university students](https://doi.org/10.3389/feduc.2026.1782010). Frontiers in Education, 11, 1782010.
