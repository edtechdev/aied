---
title: "When generative AI challenges teachers’ professional judgment: AI suggestion conflict and teaching decision deliberation through cognitive arousal and perceived risk"
created: "2026-12-16T11:55:00-05:00"
updated: "2026-12-31T13:10:00-05:00"
type: article
authors: ["Ban, W.", "Chen, Y."]
published: "2026-12-11"
venue: "Frontiers in Psychology, 17, Article 2032816"
source_url: "https://doi.org/10.3389/fpsyg.2026.2032816"
doi: "10.3389/fpsyg.2026.2032816"
sources: ['raw/papers/ban-genai-suggestion-conflict-teacher-judgment-2026.md']
source_depth: full text
confidence: medium
evidence_context: educational
research_method: [survey, structural equation modeling]
page_kind: [framework]
audience: [instructors, researchers, administrators, educational technology developers]
level: [k 12]
discipline: [teacher education]
foundations: [teacher-role, theories-and-frameworks]
pedagogy: [social-norms-ai-use]
technology: [generative-ai, technology-acceptance-model]
assessment: [self-report-measures]
methods: [quantitative-research]
ethics: [trust]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-16"
    agent: hermes-agent
verified: [citation, numbers]
---

> **Synthesis:** Ban and Chen (2026) examine how teachers decide when [[generative-ai|generative AI]] suggestions conflict with their own professional judgment, and they reframe the question from whether to adopt AI to how professional decisions form. Their model reconstructs AIDUA, a [[technology-acceptance-model|technology adoption model]], adding AI suggestion conflict as a starting point and replacing performance and effort expectancy with professional judgment and perceived risk, generic emotion with cognitive arousal, and adoption intention with teaching decision deliberation. In a survey of 373 Chinese primary and secondary teachers who recalled a recent conflict, most proposed paths held: conflict was associated with stronger social influence perception and weaker hedonic motivation, appraisal was associated with cognitive arousal, and arousal with deliberation. Two paths did not hold, linking conflict to [[anthropomorphism|anthropomorphism]] and hedonic motivation to professional judgment. The authors treat the pattern as a cross-sectional, associative ordering rather than a causal mechanism, and argue that teachers can treat conflict as a prompt for professional reappraisal rather than automatic adoption or rejection.

## Key Findings

1. **Conflict reshapes beliefs rather than prompting rejection.** Among 373 Chinese primary and secondary teachers, conflict was associated with stronger norm sensitivity, weaker enjoyment of AI use, and unchanged anthropomorphic views of AI.
2. **Social influence raises both judgment and risk awareness.** Teachers who perceived stronger normative expectations toward AI rated AI suggestions as more professionally reasonable, yet also weighed the risks of adopting them more heavily.
3. **Anthropomorphism both elevates and lowers concern.** Teachers more inclined to attribute human traits to AI rated its suggestions more favorably and were less concerned about the risks of adopting them.
4. **Pleasant experience lowers risk concern, not judgment.** Enjoyment of AI use was associated with less perceived risk but not with a higher appraisal of the professional reasonableness of AI suggestions.
5. **Appraisal and risk are associated with alertness in opposite directions.** Lower professional appraisal and higher perceived risk were each associated with greater cognitive arousal, the alertness that accompanies questioning and closer attention.
6. **Arousal links appraisal to deliberative decision-making.** Higher cognitive arousal was associated with more careful comparison and weighing of AI suggestions before deciding how to use them, whether the teacher accepted or rejected them.

## A model rebuilt around conflict

Ban and Chen start from AIDUA, an acceptance model built for artificially intelligent devices, because its progression from beliefs to appraisal to outcomes fits their question better than performance-expectancy models. They retain the three antecedent beliefs (social influence, hedonic motivation, and anthropomorphism) and then rebuild the rest around the [[teacher-role|teacher's professional role]]. Drawing on cognitive appraisal theory and a cognitive stimulus processing account, they add AI suggestion conflict as the distal stimulus, replace performance and effort expectancy with professional judgment and perceived risk, replace the generic emotional construct with cognitive arousal, and replace acceptance intention with teaching decision deliberation. Social influence is framed as perceived [[social-norms-ai-use|norms about AI use]] among colleagues, teaching-research groups, and school managers. The outcome is not whether a teacher adopts a suggestion but how carefully the teacher compares, reasons, and weighs before deciding. They distinguish professional judgment from agency and from deliberation, and test the ordered sequence as cross-sectional associations rather than a causal chain.

## What the paths showed

Data came from 373 of 450 invited primary and secondary teachers in China, a valid response rate of 82.9%. Respondents from nine schools recalled a recent episode in which an AI suggestion differed from their judgment. All constructs used four items on a five-point scale, and the model was estimated with PLS-SEM using 5,000 bootstrap resamples. Ten of the twelve direct paths were significant. Conflict was positively associated with social influence (β = 0.312) and negatively with hedonic motivation (β = −0.287), but not with anthropomorphism. Social influence was positively associated with professional judgment (β = 0.268) and perceived risk (β = 0.241); anthropomorphism with professional judgment (β = 0.197) and negatively with perceived risk (β = −0.183); hedonic motivation negatively with perceived risk (β = −0.162) but not with professional judgment. Professional judgment was negatively associated with cognitive arousal (β = −0.224), perceived risk positively (β = 0.318), and cognitive arousal positively with deliberation (β = 0.346).

## Two associations that did not hold

Two null paths are the paper's most discussed results. Conflict was not associated with anthropomorphism, contrary to the expectation that a discrepancy would expose AI's non-human limits. The authors suggest conflict is interpretively ambiguous: a teacher may read AI's disagreement as evidence of independent, human-like judgment rather than a failure to understand students, so opposed attributions cancel in the aggregate. The other null path separated affective experience from professional appraisal: enjoyment of AI use was associated with lower perceived risk but not with a higher judgment of a suggestion's professional reasonableness. Professional judgment, the authors argue, rests on subject knowledge, teaching experience, and understanding of students, not on how smooth the tool feels. Pleasant use can therefore quiet risk concern without making a suggestion more credible, while anthropomorphism may invite excessive [[trust|trust]] in suggestions that sound human.

## Alertness as the bridge to deliberation

Professional judgment and perceived risk were associated with cognitive arousal in opposite directions: teachers who rated a suggestion as professionally weaker reported more alertness, and teachers who perceived more risk did too. Arousal, in turn, was associated with deliberation. The authors read this as the point where conflict becomes productive, since conflict itself was not directly tied to careful weighing; its association ran through appraisal. They argue that arousal can be too low or too high: too little may lead teachers to follow habit or adopt without examination, while too much may lead them to reject AI suggestions wholesale. Exploratory indirect chains were consistent with this reading for three of six four-step routes, with social influence and perceived risk as the main channels. The study reports these indirect effects as exploratory, not tests of mediation, because no mediation hypotheses were specified in advance.

## What this means for practice

- **Instructors.** Treat a conflicting AI suggestion as a prompt to examine your own reasoning rather than a verdict on the tool, since the study links conflict to deliberation through appraisal and alertness, not directly.
- **Instructors.** Keep how pleasant a tool feels separate from how professionally sound its suggestion is, because enjoyment was associated with lower risk concern but not with a higher judgment of professional reasonableness.
- **Administrators.** Make disagreement with AI a normal topic in teaching-research groups: conflict was associated with stronger sensitivity to group norms, and collective examination can channel that sensitivity rather than leave it as conformity pressure.
- **Instructional designers.** Present the applicable boundaries and uncertainty of AI suggestions rather than letting fluent output imply settled advice, so teachers can notice discrepancies and deliberate about them.
- **Faculty developers.** Build [[teacher-ai-competency|teacher AI competency]] around independent professional judgment and calibrated alertness, including when to slow down and when not to reject a suggestion outright.

## Limitations

- The design is cross-sectional and self-reported, so causal direction and temporal ordering cannot be established; the authors describe the sequence as associations consistent with their model, and the indirect effects as exploratory.
- The sample is 373 primary and secondary teachers in China, recruited by stratified convenience sampling from nine schools, so the authors call for testing in other institutional and cultural contexts.
- Several constructs, including conflict, professional judgment, perceived risk, cognitive arousal, and deliberation, used scales developed for this study; pilot and measurement checks support them, but the authors say they need replication in other samples.
- The outcome is teachers' self-reported deliberation, not observed classroom decisions; the authors suggest classroom observation or analysis of instructional design texts to test consistency with actual behavior.
- The non-significant paths for anthropomorphism and hedonic motivation point to possible boundary conditions; the authors propose future moderation by interpretive frames, attribution tendencies, or professional community norms.

## Citation

Ban, W., & Chen, Y. (2026). [*When generative AI challenges teachers’ professional judgment: AI suggestion conflict and teaching decision deliberation through cognitive arousal and perceived risk*](https://doi.org/10.3389/fpsyg.2026.2032816). Frontiers in Psychology, 17, Article 2032816.
