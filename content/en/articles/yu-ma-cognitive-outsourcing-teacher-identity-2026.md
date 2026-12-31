---
title: "The impact of cognitive outsourcing to generative AI on teachers’ professional identity and teaching innovation behavior: evidence from technology anxiety and occupational self-efficacy"
created: "2026-12-16T11:55:00-05:00"
updated: "2026-12-31T13:10:00-05:00"
type: article
published: "2026-12-11"
authors: ["Yu, Q.", "Ma, K."]
doi: "10.3389/fpsyg.2026.2029702"
venue: "Frontiers in Psychology, 17, Article 2029702"
source_url: "https://doi.org/10.3389/fpsyg.2026.2029702"
sources: ['raw/papers/yu-ma-cognitive-outsourcing-teacher-identity-2026.md']
confidence: medium
evidence_context: educational
page_kind: [evaluation]
research_method: [survey, structural equation modeling]
audience: [instructors, faculty developers, administrators, researchers]
level: [higher ed]
discipline: []
technology: [generative-ai, technology-acceptance-model]
pedagogy: [metacognition, self-efficacy, anxiety-and-stress]
assessment: [self-report-measures]
methods: [quantitative-research]
foundations: [cognitive-offloading, teacher-role, critical-thinking]
institutions: [educational-policy-ai]
ethics: []
contributors: [editor]
source_depth: full text
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-16"
    agent: hermes-agent
verified: [citation, numbers]
---

> **Synthesis:** Yu and Ma (2026) test whether the depth of teachers’ [[cognitive-offloading|cognitive outsourcing]] to [[generative-ai|generative AI]] is associated with [[teacher-role|professional identity]] and teaching innovation behavior, and whether that association runs through appraisal and psychological states. They extend the AIDUA acceptance model into a model of cognitive delegation, treating perceived cognitive ownership and [[metacognition|metacognitive laziness]] as appraisal variables and [[anxiety-and-stress|technology anxiety]] and [[self-efficacy|occupational self-efficacy]] as parallel psychological states. In a cross-sectional survey of 452 Chinese university teachers analyzed with structural equation modeling, heavier outsourcing was associated with lower perceived ownership and higher metacognitive laziness. Ownership and laziness then related in opposite directions to anxiety and efficacy, which in turn related to identity and innovation behavior. Two sequential pathways carried the association, and their strengths did not differ significantly. The authors describe the design as cross-sectional, so the paths are theory-consistent associations, not causal effects, and they frame the contribution as an operational measure and an extended framework rather than evidence that delegation is harmful.

## Key Findings

1. **Cognitive outsourcing tracked weaker ownership.** Teachers who delegated more instructional design reasoning, student diagnosis, and instructional decision-making were less likely to feel that the design remained their own work.
2. **Outsourcing also tracked higher metacognitive laziness.** Teachers who delegated more reported that they monitored, evaluated, and regulated their own thinking less, linking delegation to a second appraisal variable.
3. **Appraisal variables split across two psychological states.** Perceived ownership was associated with lower technology anxiety and higher occupational self-efficacy, while metacognitive laziness showed the opposite pattern with both states.
4. **Anxiety and efficacy related oppositely to professional outcomes.** Technology anxiety was associated with weaker professional identity and teaching innovation behavior, while occupational self-efficacy was associated with stronger scores on both outcomes.
5. **Two pathways carried comparable associations.** Outsourcing was associated with both outcomes through an ownership route and a metacognitive route, and the difference between their strengths was not significant.
6. **Attitudinal antecedents were weaker than outsourcing.** Social influence, hedonic motivation, and [[anthropomorphism|anthropomorphism]] showed smaller associations with cognitive appraisal than cognitive outsourcing did, and one hypothesized ownership path was not supported.

## From technology acceptance to cognitive delegation

The paper begins from the AIDUA model, a staged [[technology-acceptance-model|technology acceptance]] framework in which perceptions of AI shape appraisal, appraisal shapes emotion, and emotion shapes use intention. Yu and Ma keep that architecture but replace its attitudinal antecedent with cognitive outsourcing, defined as the degree to which teachers delegate instructional design reasoning, student diagnosis, and instructional decision-making to AI. They replace performance and effort expectancy with perceived cognitive ownership and metacognitive laziness, split the single emotion construct into technology anxiety and occupational self-efficacy, and move the outcomes from use intention to professional identity and teaching innovation behavior. They describe the move as an extension rather than a relabeling because the adapted model predicts outcomes the original cannot reach. They also distinguish outsourcing from cognitive offloading, automation bias, cognitive reliance, and AI-assisted decision-making, noting that delegation is not inherently harmful and becomes risky when it reaches judgment-laden tasks without compensatory monitoring. Work on such delegation has linked it to weakened [[critical-thinking|critical thinking]], which this study treats as background rather than a measured outcome.

## The survey and what it measured

The data came from 452 Chinese university teachers at 24 universities in eight provinces, sampled through teaching management departments with a multi-stage design covering four regions and three institutional tiers. The authors distributed 520 questionnaires, received 487, and retained 452 after screening for attention, implausibly fast completion, and patterned responding. They describe the sample as a stratified convenience sample and do not claim statistical representativeness. Participants were frontline teachers who had used generative AI for teaching at least once in the previous semester. All constructs came from [[self-report-measures|self-report measures]] collected at one point in time. Cognitive outsourcing was measured with a new nine-item scale covering three domains, with responses running from “completed entirely by myself” to “delegated entirely to AI”; the other scales were adapted from existing instruments. The analysis used structural equation modeling with 10 latent variables and 51 indicators, and tested indirect effects with 5,000 bias-corrected bootstrap resamples.

## What the model found

On the structural paths, cognitive outsourcing was negatively associated with perceived cognitive ownership (β = −0.41) and positively associated with metacognitive laziness (β = 0.44). Ownership was in turn negatively associated with technology anxiety (β = −0.28) and positively associated with occupational self-efficacy (β = 0.39), while laziness showed the opposite pattern with anxiety (β = 0.33) and efficacy (β = −0.26). Anxiety was negatively associated with professional identity (β = −0.24) and innovation behavior (β = −0.21); efficacy was positively associated with both (β = 0.35 and β = 0.31). Together the model explained 32.7% of the variance in identity and 29.4% in innovation behavior. Adding outsourcing to the three attitudinal antecedents increased explained variance in ownership by 0.09 and in laziness by 0.11. Fifteen of sixteen hypotheses were supported. The exception was anthropomorphism, which was not significantly associated with perceived ownership (β = 0.09, p = 0.084).

## Two pathways, and why their comparability matters

Integrating the structural and bootstrap results, the authors describe two sequential routes from outsourcing to the professional outcomes. The ownership route runs through perceived cognitive ownership and mainly occupational self-efficacy; the metacognitive route runs through metacognitive laziness and mainly technology anxiety. All eight specific indirect effects were significant. The composite ownership path was slightly larger than the metacognitive path for both outcomes, but bootstrap contrasts showed the differences were not significant, so the authors call the channels complementary rather than claim that one dominates. They draw a design implication: supporting authorship alone may leave the metacognitive route open, and supporting monitoring alone may leave the ownership route open. They also caution that the model specified no direct paths from outsourcing to the outcomes, that the measure captures the degree of delegation rather than differences between routine and judgment-laden tasks, and that the cross-sectional design cannot establish temporal order. The result is a model of association, not a demonstrated causal chain.

## What this means for practice

- **Instructors.** After AI-assisted instructional design, record which judgments came from the system, which came from your own analysis, and on what grounds you accepted or revised them; the authors propose this as structured [[reflection|reflection]], not as a tested intervention.
- **Faculty developers.** Treat [[teacher-ai-competency|teacher AI training]] as preparation for judging and monitoring delegation, not only for operating tools; the authors suggest teachers trace what they delegated and what they retained.
- **Administrators.** Protect the conditions for perceived ownership by clarifying where teachers keep final judgment, and pair that with routines that sustain metacognitive monitoring, because the two pathways were comparable in strength.
- **Policymakers.** Favor calibrated delegation over blanket encouragement or prohibition, and ask how cognitive labor is divided and monitored rather than only whether teachers use AI.

## Limitations

- The design was cross-sectional and all variables were measured at one time point; the paths are theory-consistent associations, and reverse directions are plausible for several links, so causal order is not established.
- All constructs were self-reported by the same respondents. Procedural controls and two statistical checks suggested limited common-method bias, but social desirability and shared-method variance cannot be ruled out; departmental distribution may have signaled organizational expectations about AI use.
- The sample was a stratified convenience sample of university teachers recruited through teaching management departments at 24 universities in eight provinces; the authors claim no statistical representativeness, and primary and secondary teachers may differ.
- The cognitive outsourcing, perceived cognitive ownership, and metacognitive laziness scales were new or substantially adapted and need validation in independent samples; teaching innovation behavior was self-reported practice, not observed innovation, and some items may capture intention.
- The model omits possible moderators such as AI literacy, institutional policy, discipline, experience, and application type, and the outsourcing measure does not distinguish delegating routine task components from delegating judgment-laden core tasks or compare task types.

## Citation

Yu, Q., & Ma, K. (2026). [*The impact of cognitive outsourcing to generative AI on teachers’ professional identity and teaching innovation behavior: evidence from technology anxiety and occupational self-efficacy*](https://doi.org/10.3389/fpsyg.2026.2029702). Frontiers in Psychology, 17, Article 2029702.
