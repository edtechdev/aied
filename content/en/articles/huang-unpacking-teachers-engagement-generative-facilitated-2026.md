---
title: "Unpacking teachers’ engagement in generative AI-facilitated workplace learning: insights from the AIDUA model"
created: "2026-12-21T18:29:21-05:00"
updated: "2026-12-21T18:29:21-05:00"
published: "2026-02-11"
type: article
authors: ["Xianhan Huang", "Chun Lai", "Huan Song", "Mingyao Sun"]
venue: "Education and Information Technologies"
doi: "10.1007/s10639-026-13901-9"
source_url: "https://doi.org/10.1007/s10639-026-13901-9"
evidence_context: educational
page_kind: [evaluation]
research_method: [survey]
methods: [quantitative-research]
discipline: [teacher education]
level: [primary education]
audience: [instructors, faculty developers, administrators, researchers]
foundations: [teacher-ai-competency]
pedagogy: [professional-training, self-directed-learning]
technology: [generative-ai, technology-acceptance-model]
sources: ["raw/papers/huang-unpacking-teachers-engagement-generative-facilitated-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [generative-ai, professional-training, prompt-engineering, quantitative-research, scaffolding, self-directed-learning, self-report-measures, teacher-ai-competency, teacher-role, technology-acceptance-model, trust]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Huang et al. (2026) test whether the Artificial Intelligence Device Use Acceptance (AIDUA) model explains how teachers take up [[generative-ai|generative AI]] in their own professional learning, which they call GenAI-facilitated workplace learning. Using a cross-sectional [[quantitative-research|survey]] of 225 [[primary-education|primary school]] teachers in mainland China, they fit a structural model running from primary appraisal (social influence, hedonic motivation, anthropomorphism) through expectancy beliefs and emotion to reported engagement. Hedonic motivation is the strongest driver, ahead of performance and effort expectancy, and emotion carries part of its effect. Anthropomorphism raises both expectancy beliefs yet has a negative direct association with engagement. Effort expectancy turns positive, against the hypothesis, which the authors attribute to an early-adopter sample exploring a new tool without institutional mandates. The contribution is evidence that [[technology-acceptance-model|technology adoption models]] built for routine information systems miss affective and humanlike features, and that [[teacher-ai-competency|teacher AI competency]] programs should treat [[professional-training|workplace learning]] as a distinct target, sustained through [[self-directed-learning|self-directed]] exploration. The design is cross-sectional and self-reported, so the paths describe association among perceptions.

## Key Findings

1. Hedonic motivation was the strongest predictor of teachers' engagement in generative AI-facilitated workplace learning.
2. Performance expectancy and effort expectancy each predicted engagement directly, with effort expectancy acting positively rather than as a deterrent.
3. Positive emotion partially mediated the effects of hedonic motivation and performance expectancy on engagement.
4. Anthropomorphism raised both performance and effort expectancy yet was negatively associated with engagement itself.
5. Social influence reached engagement only through expectancy beliefs, with no significant direct path.
6. Effort expectancy was unrelated to teachers' emotional response, contrary to the model's assumption.

## How the model was tested

AIDUA extends Lazarus's cognitive appraisal account to artificial intelligence: a primary appraisal of relevance and congruence feeds a secondary appraisal of expected benefit and expected effort, which generates emotion, which in turn shapes use. The authors prefer it to technology acceptance models because those frameworks leave out anthropomorphism, treat emotion as a side effect, and do not place hedonic motivation upstream of expectancy beliefs.

The main study surveyed 225 teachers from 23 primary schools, after a pilot with 120 teachers. Data were collected over two weeks in March 2024, when Chinese-language generative AI applications were newly introduced and no official policy governed school use. The adapted AIDUA items were translated and back-translated; the final instrument held 34 items on five-point scales. Confirmatory factor analysis preceded structural equation modeling with maximum likelihood estimation and bootstrapping with 500 samples.

## What the structural model showed

The structural model fit acceptably (CFI = 0.958; TLI = 0.942; RMSEA = 0.069; SRMR = 0.050) and accounted for 64.4% of the variance in teachers' GenAI-WL. Out of the 14 hypotheses, 10 were supported. Hedonic motivation predicted performance expectancy (0.336), positive emotion (0.408) and engagement (0.307); performance expectancy predicted engagement (0.305); effort expectancy predicted engagement (0.310); positive emotion predicted engagement (0.237). Social influence predicted both expectancy beliefs, and anthropomorphism predicted performance expectancy (0.433) and effort expectancy (0.632) while its direct path to engagement was negative (0.206, reversed sign).

Bootstrap results placed social influence and anthropomorphism entirely behind expectancy beliefs, with total indirect effects of 0.132 and 0.351. Hedonic motivation worked partly through expectancy beliefs and emotion, with a total indirect effect of 0.213 and the largest total effect in the model, which the authors put at 0.52.

## Two surprises and what they add

The first surprise is effort expectancy. The positive path runs against the hypothesis and most prior adoption work, and the authors read it as a signature of an early-adopter sample: among the approximately 700 teachers who read the introduction, only one-third reported prior experience with GenAI-WL, so those who stayed may have been unusually curious.

The second is anthropomorphism. Humanlike framing is associated with higher expected performance, consistent with accounts of [[trust|trust in AI]], but also with much higher expected effort, as social agency theory and cognitive load research predict. Its negative direct path is explained through the uncanny valley and mind perception: systems that seem to possess their own agency may feel uncanny and may threaten the [[teacher-role|teacher's identity]] as a competent professional in control. Because the model allows both routes, a teacher can expect more from the tool and still engage less.

Effort expectancy also failed to predict emotion, which the authors attribute to workplace learning: effort spent on one's own growth is anticipated rather than resented.

## What this means for practice

- **Faculty developers.** Build enjoyment into professional learning with low-stakes exploration before mastery, since hedonic motivation carried the largest total effect and early assessment may suppress curiosity.
- **Administrators.** Endorse and join generative AI activity publicly, since social influence reached engagement only through the expectancy beliefs that such signals build.
- **Educational technology developers.** Consider adjustable anthropomorphism, letting users set tone and conversational style, and explain how humanlike features serve usability.
- **Instructors.** Use a phased, [[scaffolding|scaffolded]] sequence from basic functions to complex tasks, and share concrete [[prompt-engineering|prompting strategies]] with clear statements of tool limits.
- **Researchers.** Test the model with varied samples and examine how anthropomorphism works when AI is adopted for teaching rather than for teachers' own learning.

## Limitations

- The cross-sectional design cannot establish whether appraisal causes engagement or the reverse, and the authors recommend longitudinal and mixed-methods work.
- The sample covers primary teachers only, measures no technological proficiency, and does not support generalization to secondary schools.
- Engagement is a [[self-report-measures|self-report]] recall of the past three months, so observed use may differ from reported use.
- Hypothesis verdicts are hard to reconcile with the printed coefficients: the positive effort expectancy path is marked not supported even though the discussion treats it as a positive finding. Read the estimates rather than the labels.
- Data were collected in March 2024, during an unusually unregulated period, so the estimates may date quickly.
- The study does not examine ethics, bias, privacy or over-reliance, which the authors flag as future work.

## Citation

Huang, X., Lai, C., Song, H., & Sun, M. (2026). [Unpacking teachers’ engagement in generative AI-facilitated workplace learning: insights from the AIDUA model](https://doi.org/10.1007/s10639-026-13901-9). Education and Information Technologies, 31(8), 2345-2367.
