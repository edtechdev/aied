---
title: "IncluLearn AI: a user-centered adaptive tutoring system for digital skill development among women with disabilities"
created: "2026-12-21T12:04:56-05:00"
updated: "2026-12-21T12:04:56-05:00"
published: "2026-04-13"
type: article
authors: ["Shooroq Maberah", "Mohammed Abu Al-Rub"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1783693"
source_url: "https://doi.org/10.3389/feduc.2026.1783693"
evidence_context: educational
page_kind: [evaluation, design case]
research_method: [quasi-experiment, thematic analysis]
methods: [mixed-methods-research]
discipline: [learning sciences]
level: [adult learning]
audience: [instructors, instructional designers, educational technology developers, policymakers, researchers]
foundations: [ai-literacy]
pedagogy: [self-efficacy]
technology: [adaptive-learning]
assessment: [learning-gains]
ethics: [universal-design-for-learning, explainable-ai, inclusive-learning]
sources: ["raw/papers/maberah-inclulearn-user-centered-adaptive-tutoring-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [adaptive-learning, ai-literacy, assistive-technology, digital-divide, explainable-ai, inclusive-learning, learning-gains, mixed-methods-research, self-efficacy, special-education, technology-acceptance-model, universal-design-for-learning, usability-research]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Maberah and Abu Al-Rub (2026) developed and evaluated IncluLearn AI, an [[adaptive-learning|adaptive tutoring]] system for building [[ai-literacy|digital literacy]] and [[self-efficacy]] among women with disabilities in Jordan. The design combined [[universal-design-for-learning|Universal Design for Learning]], [[explainable-ai|explainable AI]] and participatory co-design with end users, and the evaluation used a [[mixed-methods-research|mixed-methods]] sequence: co-design workshops with 45 women, a pilot, and a twelve-week field study comparing the system with a fixed, linear course. The intervention group improved more on [[learning-gains|digital skill performance]] and confidence than the control group, whose gains plateaued, and usability and acceptance ratings were high. Qualitative themes described customization, transparency, calibrated challenge and built-in accessibility as sources of value. The study adds a worked model for pairing user participation with algorithmic transparency in an [[inclusive-learning|inclusive]] tutor, and the authors present it as a reusable framework for equitable AI-enhanced learning, while noting that the sample came from one governorate, included no participants with intellectual disabilities, and was followed for only three months.

## Key Findings
1. **Adaptive tutoring produced larger digital skill gains than a fixed course.** The intervention group improved steadily while control gains plateaued after the midpoint.
2. **Confidence in using digital tools rose alongside performance.** Self-efficacy climbed at each measurement point and stalled in the control group.
3. **Learners found the system usable and came to trust its explanations.** Participants described the rationale for each activity as turning a black box into a partner.
4. **Customization and calibrated challenge generated agency.** Control over appearance, input and pacing, with tasks that stayed "just right", underpinned ownership.
5. **Accessibility read as designed in from the start.** Participants described a tool made for them, though a minority reported early friction with dense explanations and slow pacing.
6. **Adaptation to the explanatory layer varied by disability type and prior education.** Participants with mobility impairments and more schooling adjusted faster.

## Designing for inclusion

IncluLearn AI is a web-based tutor for women with disabilities in Irbid, Jordan. A sequential exploratory design ran co-design workshops with 45 women, a two-week pilot, and the 12-week field study. Workshop outputs shaped the product: explanations were rewritten in plain language, voice input and output were added, privacy controls were made persistent, and digital safety moved to the front of the curriculum.

Accessibility was specified from the first screen, with [[assistive-technology|assistive technology]] built in (screen reader support, adjustable text, captions and keyboard navigation at WCAG 2.1 Level AA). The learner model is hybrid: rules set initial scaffolding by declared disability type, and a Random Forest classifier read accuracy, latency, help requests and navigation to predict states such as confusion and mastery. An explanation dashboard turns feature importance into short narratives for each path. The control group used the same modules in a static, linear Moodle sequence; outcomes included a rubric-scored performance task, the [[usability-research|System Usability Scale]] and a [[technology-acceptance-model|technology acceptance]] questionnaire.

## What the study found

The intervention group moved from 48.3 at pre-test to 65.1 at six weeks and 78.6 at post-test, against 49.1, 58.4 and 60.2 for controls. The Group by Time interaction was significant, F (2, 86) = 18.34, p < .001, partial η2 = .30, and control gains stalled after the midpoint (p = .421). Self-efficacy followed the same pattern on a 7-point scale, with the intervention group rising from 3.8 to 4.9 to 5.7 against 3.9, 4.2 and 4.3 (F (2, 86) = 12.77, p < .001, partial η2 = .23).

The System Usability Scale mean was 82.4 (SD = 7.1), and acceptance subscales averaged 4.5 for Perceived Usefulness and 4.3 for Perceived Ease of Use on a 5-point scale. The explanation dashboard was viewed 3.2 times per session on average (SD = 1.1), and viewing frequency correlated with score improvement, r (28) = .42, p = .02. Faster adaptation appeared among participants with mobility impairments and higher prior education (p = .045).

Interviews with 15 participants produced four themes: agency through customization, trust via transparency, competence from adaptive challenge, and inclusion by design. About 20% described initial dashboard anxiety, and roughly 25% found pacing too slow when motivation was high.

## Why the results are plausible

The authors frame this as a second-level [[digital-divide|digital divide]] result: access was not the barrier, interaction quality was. The evidence for that reading is partial. The dashboard correlation is moderate and computed within the intervention arm, so frequent viewing may mark engagement rather than cause it, and the classifier's 86% accuracy was validated against pilot labels, not independent measures of confusion or mastery. The adaptation gap by disability type and prior education is the sharpest caution: accessibility features remove physical barriers, yet interpreting the explanation layer still leans on academic background.

## What this means for practice

- **Instructors.** Treat the accessibility layer as core course design: screen reader support, captions, keyboard navigation and adjustable display were conditions for participation.
- **Instructional designers.** Place a plain-language reason next to each task; participants used explanations to judge whether the system tracked them accurately.
- **Educational technology developers.** [[educational-technology-developers|Development teams]] should budget for co-design that changes the product: workshops reordered the curriculum, added voice navigation and simplified the dashboard.
- **Administrators.** In [[adult-learning|adult education]] and [[special-education|special education]] settings, plan a guided start: about a fifth of participants needed time before the explanation layer made sense.
- **Policymakers.** Write participatory design and accessibility audits into procurement for publicly funded learning technology, and name who answers for the learner model.

## Limitations

- **One locality.** All participants came from Irbid governorate, so cross-cultural generalization is untested.
- **Narrow disability coverage.** The sample stratified visual, hearing and mobility impairments and excluded intellectual and psychosocial disabilities.
- **Short horizon.** The 12-week window measured acquisition, not retention, transfer or employment outcomes.
- **Design labeling.** The paper calls the study quasi-experimental although allocation used a computer-generated random sequence at a 2:1 ratio.
- **Bundled comparison.** The control arm received identical content without explanations or adaptive pacing, so several features were compared at once.

## Citation

Maberah, S., & Abu Al-Rub, M. (2026). [IncluLearn AI: a user-centered adaptive tutoring system for digital skill development among women with disabilities](https://doi.org/10.3389/feduc.2026.1783693). Frontiers in Education, 11, 1783693.
