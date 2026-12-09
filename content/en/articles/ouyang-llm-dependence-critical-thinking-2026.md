---
title: "AI usage, large language model dependence, and critical thinking among university students: the mediating roles of metacognitive awareness and AI literacy"
created: "2026-12-02T13:05:00-05:00"
updated: "2026-12-02T13:05:00-05:00"
type: article
published: "2026"
doi: "10.3389/fpsyg.2026.1822091"
sources: ['raw/papers/ouyang-llm-dependence-critical-thinking-2026.md']
confidence: medium
evidence_context: educational
page_kind: [evaluation]
research_method: [survey, structural equation modeling]
level: [higher ed]
audience: [instructors, researchers, administrators]
pedagogy: [metacognition, self-regulated-learning]
technology: [generative-ai, llm]
assessment: [assessment]
methods: [quantitative-research]
foundations: [ai-literacy, cognitive-offloading]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-02"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Ouyang and colleagues surveyed 878 Chinese university students and used partial least squares structural equation modeling to test whether the association between frequent AI use and critical thinking runs through [[llm|large language model]] dependence (LLMD) and, in turn, through two cognitive resources. Frequent use was strongly associated with dependence, defined as habitual cognitive reliance rather than mere frequency. Dependence was negatively associated with [[metacognition|metacognitive awareness]], [[ai-literacy|AI literacy]] and [[critical-thinking|critical thinking]], and both resources were positively associated with critical thinking. The pathway through metacognitive awareness was stronger than the pathway through AI literacy. Because the design is cross-sectional and every measure is self-reported, the results describe associations, not effects.

## Key Findings
1. **Frequency of use and dependence are measured as different things.** Usage items ask how often students use AI tools for coursework; the dependence scale asks whether they lean on models for explanation, reasoning, writing and judgment.
2. **Heavier use went with stronger dependence.** The usage-to-dependence path was the largest association in the model, which the authors read as a warning signal about exposure, not as evidence that use causes dependence.
3. **Dependence went with lower metacognitive awareness.** Students reporting more habitual reliance also reported less monitoring, checking and adjusting of their own understanding.
4. **Dependence went with lower AI literacy.** Heavier reliance accompanied weaker grasp of what these systems can do, where they fail and when using them is appropriate.
5. **The direct link from dependence to critical thinking was the weakest of the six paths.** Most of the association traveled through the two cognitive resources rather than sitting in a direct connection.
6. **Metacognitive awareness carried more of the association than AI literacy.** Its link to critical thinking was the stronger of the two, which the authors attribute to its broader, cross-context scope.
7. **The indirect association from usage to critical thinking was negative overall.** Usage was associated with lower critical thinking through dependence and lower resources, not with higher critical thinking through efficiency.
8. **Effect sizes were small.** Even where paths were statistically detectable, the paths into critical thinking explained only a modest share of a complex outcome.

## Dependence is not the same as frequent use

Debates about AI in [[higher-ed|higher education]] routinely collapse two questions into one: how much students use these tools, and how much they lean on them. Ouyang and colleagues keep them apart. AI usage is behavioral frequency, measured with eight items asking how often students use tools such as Doubao, [[generative-ai|ChatGPT]], Wenxin Yiyan or Kimi for coursework, from never to always. LLMD is measured with an eighteen-item scale covering functional dependence, the belief that models are honest and adequate substitutes, and existential dependence, the sense of being unable to concentrate on a task without them. The distinction matters because frequent, selective use can coexist with independent judgment, whereas dependence describes a default transfer of explanation, reasoning, writing and evaluation to the model. The authors frame this through the Job Demands-Resources model and conservation of resources theory: a model can serve as an external resource that lowers load, but habitual reliance may cost internal resources. In the fitted model, usage and dependence were strongly related (β = 0.517), the strongest path estimated, which the authors treat as dependence risk rising with exposure rather than as proof of causation.

## Two cognitive resources as the proposed mechanism

The mechanism under test is a resource pathway, not a direct effect of tools on thinking. Metacognitive awareness is the monitoring, evaluating and regulating of one's own thinking: knowing whether one has understood, noticing an unsupported claim, changing strategy after failure. AI literacy is the capacity to understand what a system can and cannot do, to judge the reliability of its output and to use it responsibly. Both are argued to erode under habitual delegation, because a student who treats the model as the answer source has less reason to check comprehension or to learn where the system fails. The authors are explicit that [[cognitive-offloading|cognitive offloading]] is the relevant background: reducing immediate effort is not the same as building capacity, and the same tool can do either depending on how it is used. Rival orderings exist and the paper acknowledges them, since weaker critical thinking may itself produce dependence. The model therefore specifies six direct paths and six indirect ones, including two serial routes in which usage raises dependence, dependence lowers a resource, and the lower resource predicts weaker critical thinking. With cross-sectional data that ordering is theoretical, not temporal.

## What the model found

All six direct paths pointed in the hypothesized direction. Dependence was negatively associated with metacognitive awareness (β = −0.464) and with AI literacy (β = −0.450), and both resources were positively associated with critical thinking, metacognitive awareness more strongly (β = 0.334) than AI literacy (β = 0.192). The direct association between dependence and critical thinking was real but modest (β = −0.185), and the authors make a point of it: most of the association travels through the resources rather than sitting in a direct link. The indirect estimates bear that out. Usage was negatively associated with both resources through dependence (β = −0.239 for metacognitive awareness, β = −0.233 for AI literacy), and the serial routes to critical thinking were negative (β = −0.079 through metacognitive awareness, β = −0.045 through AI literacy). Total indirect association from usage to critical thinking was −0.220. Effect sizes are more sober than the significance tests: the three paths into critical thinking were small (f² = 0.036 for dependence, 0.040 for AI literacy, 0.118 for metacognitive awareness), so the model accounts for a modest slice of a many-sided outcome. The five constructs were also empirically distinguishable, with discriminant ratios between 0.495 and 0.658.

## What a course can do about it

The practical claim is that restriction is the wrong lever. If the association runs through dependence and resources, the teachable targets are the habits that keep a model in the role of a tool rather than a substitute for judgment. Three moves follow. First, design tasks that make thinking inspectable: require reasoning steps, evidence justification, a counterargument and a revision record, so that a finished answer cannot be produced by a single prompt. Second, build [[self-regulated-learning|self-regulation]] into ordinary coursework through short reflection prompts before and after AI use, asking what the student already knew, what they could not verify and how they checked. Third, teach AI literacy as evaluation rather than operation: [[hallucination-risk|hallucination risk]], where the system is reliable, what counts as appropriate use and how to attribute. At program level the authors recommend usage norms with transparency requirements, assessment that rewards justification and originality, and monitoring to identify students whose dependence or literacy scores suggest they need support. None of this is tested here; it is inference from a cross-sectional model, and the authors present it as such.

## What this means for practice

- **Instructors.** Make thinking visible in the assignment. Require reasoning steps, evidence justification, counterarguments and revision history so that submission depends on process, not only on product.
- **Instructors.** Teach monitoring, not only tool skills. Short pre- and post-use prompts that ask what the student knew, what they accepted and how they verified it target the pathway the model found strongest.
- **Course designers.** Treat dependence, not frequency, as the variable to watch. A short dependence and AI literacy check at the start of a term identifies students to support rather than students to police.
- **Administrators.** Pair norms with assessment redesign. Transparency requirements and tasks that reward justification and originality do more work than blanket bans that push use out of sight.
- **Researchers.** Do not read these paths as effects. The temporal order is untested, and the critical thinking outcome is self-reported rather than performed.

## Limitations

- **Cross-sectional design.** All variables were measured on one occasion, so the reverse ordering is plausible: students with weaker critical thinking or metacognition may be the ones who become dependent.
- **Single-source self-report.** Critical thinking was a 25-item questionnaire across six dimensions, not a performance task, and the common-method check was a collinearity test that cannot rule out shared method variance.
- **No direct path from usage to critical thinking was estimated.** The "fully mediated" reading therefore reflects how the model was specified, not a tested comparison against a direct association.
- **Convenience sample.** 878 of 1,200 distributed [[self-report-measures|questionnaires]] were usable (73.1%), recruited through instructors and social media across five provinces, with 64.0% female respondents; the authors concede this limits representativeness.
- **Usage measured only as general frequency.** Brainstorming, language polishing, coding, fact checking and answer generation were not separated, and depth or duration of use was not captured.
- **Dependence scale is recent and partly affective.** Its existential items, such as difficulty concentrating without a model, may overlap with attention and [[well-being]], so some of the association with metacognition could be shared content rather than shared construct.

## Citation

Ouyang, S., Huang, X., Li, R., & Chen, X. (2026). [*AI usage, large language model dependence, and critical thinking among university students: the mediating roles of metacognitive awareness and AI literacy*](https://doi.org/10.3389/fpsyg.2026.1822091). Frontiers in Psychology, 17. https://doi.org/10.3389/fpsyg.2026.1822091
