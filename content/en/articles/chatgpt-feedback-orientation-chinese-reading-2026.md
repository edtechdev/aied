---
title: "Modeling Student-Centered Feedback Mechanisms: ChatGPT-Supported Feedback in the Feedback Orientation Scale for Secondary Chinese Reading"
created: "2026-10-16T09:20:00-04:00"
updated: "2026-12-16T03:20:22-05:00"
type: article
sources: ['raw/papers/chatgpt-feedback-orientation-chinese-reading-2026.md']
confidence: high
page_kind: [evaluation]
research_method: [quasi-experiment]
level: [k 12]
audience: [instructors, researchers, curriculum designers]
discipline: [language learning]
pedagogy: [motivation, self-regulated-learning, metacognition, self-efficacy, scaffolding, student-engagement]
technology: [generative-ai, conversational-ai, llm, adaptive-learning, personalized-learning]
assessment: [feedback, feedback-literacy, formative-assessment, ai-feedback-quality, automated-assessment, automated-question-generation, assessment-validity, educational-measurement, self-report-measures, learning-gains]
methods: [quantitative-research]
institutions: []
ethics: []
foundations: [teacher-role, critical-thinking, agency]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash
    role: drafting
    date: "2026-10-16"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-16"
    agent: hermes-agent
source_depth: full text
---

> **Synthesis:** SiYi (2026) reports that Secondary [[reading-education|Chinese reading]] classrooms in mainland China remain dominated by teacher-centered instruction, and access to transnational [[generative-ai|generative AI]] such as ChatGPT is restricted. Treating the [[feedback-literacy|Feedback Orientation Scale]] as a student-centered model of how external [[feedback|feedback]] becomes learning, the study ran a two-month quasi-experiment with 200 seventh-graders (aged 12–13) from four intact classes in Shenzhen: 100 received ChatGPT-supported feedback and 100 conventional human-generated feedback. Multi-group structural equation [[quantitative-research|modeling]] showed that the pooled model fit poorly, while the ChatGPT condition fit nearly perfectly and the conventional condition only acceptably. The ChatGPT group gained about 30 points on the feedback measure and about 18 on [[feedback|feedback orientation]]; the conventional group declined on both. The claim is narrower than "[[ai-feedback-quality|AI feedback]] is student-centered": the mediating mechanism through feedback orientation held only in the ChatGPT condition.

## Key Findings
1. **The pooled FOS model failed; the ChatGPT condition's fit was excellent.** Pooled fit was poor, while the ChatGPT group fitted closely and the conventional group acceptably.
2. **Feedback orientation mediated learning only under ChatGPT support.** The indirect FB → FO → WO pathway was significant under ChatGPT support but not under conventional feedback.
3. **The ChatGPT group's gain on external feedback was very large.** Feedback rose from about 86 to 116 under ChatGPT support, while the conventional group fell from about 86 to 78.
4. **Feedback orientation moved in opposite directions.** The ChatGPT group rose from 29 to 47, while the conventional group dropped from 29 to 26.
5. **Reading outcomes improved in both conditions, but unequally.** The ChatGPT group moved from about 25 to 43, against 25 to 26 in the conventional group.
6. **Baselines were statistically indistinguishable.** Pre-test scores on feedback and feedback orientation did not differ between groups; all three post-test comparisons did.
7. **The strongest pathways differed by condition.** Under ChatGPT support the links from feedback to feedback orientation and from orientation to reading were strong; under conventional feedback they were weak, and the direct feedback-to-reading link was near zero and non-significant.

## A student-centered model that fit only one condition
Zhu treats the [[feedback-literacy|Feedback Orientation Scale]] as the operational test of student-centeredness itself: if [[feedback|feedback]] is genuinely [[personalized-learning|personalized]] and responsive, the structure linking external feedback to outcomes through [[feedback-literacy|feedback orientation]] should hold. In the pooled sample it did not: the pooled model's fit indices signaled structural misspecification. Splitting by condition resolved the failure in opposite directions. The ChatGPT-supported group fitted closely, whereas the human-feedback group fitted acceptably but more loosely. The reading offered is that the FOS is context-sensitive rather than a universal yardstick, and that [[teacher-role|teacher-centered]] conventional feedback maps onto it less cleanly than [[adaptive-learning|adaptive]] AI feedback does.

## Feedback orientation as the mediating mechanism
The pathway evidence diverges most sharply here. Under ChatGPT support, prior feedback strongly predicted later feedback, later feedback strongly predicted [[feedback|feedback orientation]], and feedback orientation in turn predicted reading achievement. Under conventional feedback, stability was high but the cross-variable links thinned: the feedback-to-orientation path was weak, the orientation-to-reading path was marginal, and the direct feedback-to-reading path was near zero and non-significant. The conventional condition also carried a negative path from earlier feedback to later feedback orientation. The ChatGPT group's indirect and total effects were significant, while the conventional group's were not. Read against the [[self-regulated-learning|self-regulated]] and [[metacognition|metacognitive]] framing the author cites, the mechanism is mediation-dominant: feedback orientation carries the effect, not direct [[ai-feedback-quality|AI feedback quality]].

## Reading gains and what the conventional group lost
Both groups improved on reading outcomes, but unequally. ChatGPT-supported students averaged just over 42 at post-test against a little over 26 for the conventional group, and the post-test comparisons on feedback, feedback orientation, and reading were all decisive. The declines are the more interesting result: the conventional group's feedback measure and feedback orientation both fell below pre-test levels. Because the study measured perceptions rather than only products, the pattern is consistent with students losing confidence in feedback they receive from a conventionally taught classroom. Zhu attributes it to routines that limit [[student-engagement|engagement]] and [[motivation|motivation]] in a context where ChatGPT-like tools are largely absent from prior secondary-level research.

## Instrumentation and measurement quality
Three instruments anchor the results. External feedback was measured with a Student Feedback Perception Questionnaire on a Likert scale; feedback orientation with a [[feedback-literacy|Feedback Orientation Scale]] covering utility, accountability, social awareness and [[self-efficacy|self-efficacy]]; and Chinese reading with a comprehension framework built on six processes — Retrieving, Explaining, Summarizing, Elaborating, Evaluating and Creating. Content validity came from senior scholars in Chinese [[language-learning|language education]] who reached unanimous agreement, and inter-rater reliability was strong. Measurement was nonetheless uneven over time: post-test reliability was acceptable to good, but the pre-test was weak for one dimension in both groups — a calibration problem the author attributes to baseline unfamiliarity.

## What this means for practice
- **Instructors.** Integrate ChatGPT into feedback cycles to complement human feedback rather than replace it, and treat feedback orientation — whether students value, trust and act on feedback — as the thing to check, not just the score.
- **Curriculum designers.** Build reading tasks in which feedback arrives with proficiency-aligned texts and comprehension questions, then verify uptake, because here the gains followed the pathway through feedback orientation rather than the feedback itself.
- **Researchers.** Stop reporting pooled model fit for perception instruments across conditions; this dataset fit poorly when pooled and closely when separated, so group-specific estimation should be the default.
- **Administrators.** Expect that a fixed conventional feedback routine can leave feedback-related measures below their starting point; treat that as a program-level warning, not a null result.

## Limitations
- 200 seventh-grade students (aged 12–13) from four intact classes at one public [[secondary-education|secondary school]] in Shenzhen were assigned by class rather than randomization, so causal claims rest on a quasi-experimental design.
- Group 1's Chinese language instructors were replaced by two [[cs-education|computer science]] teachers offering only technical support, while Group 2 kept Chinese teachers with master's degrees and fewer than five years of teaching experience; teacher effects are confounded with the feedback condition.
- The intervention ran for two months (September 2025 to late 2025) with no follow-up measurement, so whether the feedback-orientation gains persist is untested.
- The pre-test SFPQ was psychometrically weak (Cronbach's α of .505 for Group 1 Dimension 2 and .413 for Group 2 Dimension 2), which limits how far baseline comparisons can be trusted.
- Feedback, feedback orientation and perceived feedback quality are [[self-report-measures|self-reported]] on Likert scales, so the stalled pathway could reflect changed response habits rather than changed reading practice.

## Citation
Zhu SiYi, A. (2026). [*Modeling Student-Centered Feedback Mechanisms: ChatGPT-Supported Feedback in the Feedback Orientation Scale for Secondary Chinese Reading*](https://osf.io/sbj95). EdArXiv preprint.
