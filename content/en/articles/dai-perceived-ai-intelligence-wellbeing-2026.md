---
title: "Unpacking the link between perceived AI assistant intelligence and university students’ academic well-being: evidence from a scenario study"
created: "2026-12-09T12:00:00-05:00"
updated: "2026-12-09T12:00:00-05:00"
type: article
authors: ["Dai, Y."]
published: "2026"
venue: "Frontiers in Psychology, 17, 2014648"
source_url: "https://doi.org/10.3389/fpsyg.2026.2014648"
doi: "10.3389/fpsyg.2026.2014648"
technology: [conversational-ai, generative-ai]
methods: [quantitative-research]
pedagogy: [well-being, self-efficacy]
level: [higher ed]
audience: [researchers, educational technology developers, instructors]
research_method: [experiment]
page_kind: [evaluation]
sources: ['raw/papers/dai-perceived-ai-intelligence-wellbeing-2026.md']
confidence: medium
evidence_context: educational
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-09"
    agent: hermes-agent
source_depth: full text
---

> **Synthesis:** Dai (2026) asks whether how intelligent a student believes an [[conversational-ai|AI learning assistant]] to be changes how the student experiences the course. In a between-subjects scenario study, 884 university students in southwestern China viewed an assistant profile described as high or low intelligence; the assistant's actual response was identical in both conditions. Students in the high-intelligence condition reported greater perceived personalization (3.46 against 2.65 on a five-point scale), higher academic [[self-efficacy|self-efficacy]] (3.35 against 2.86), and greater [[well-being|academic well-being]] (3.33 against 2.89). A serial indirect association running from the condition through [[personalized-learning|perceived personalization]] and self-efficacy to well-being was 0.089, and it was larger among students with higher AI readiness measured before the scenario. Because the underlying response never changed, the result concerns the interpretation of intelligence labels rather than the effect of a more capable system, which makes [[trust-calibration|calibration]] between perceived and actual capability the practical issue for institutions that choose how to present these tools.

## Key Findings

1. **The intelligence-label manipulation worked as intended.** Participants rated the assistant as more intelligent in the high-intelligence condition (3.79) than in the low-intelligence condition (2.61), with a standardized difference of 1.909.
2. **Perceived personalization moved most.** The high-intelligence group averaged 3.46 against 2.65, a difference with an effect size of 0.150.
3. **Competence beliefs and well-being moved in the same direction.** Academic self-efficacy averaged 3.35 against 2.86 and academic well-being 3.33 against 2.89, with effect sizes of 0.057 and 0.052.
4. **A serial indirect association linked the label to well-being.** The path through perceived personalization and academic self-efficacy was 0.089, with a bootstrap interval of 0.064 to 0.119, while a direct association of 0.193 remained once the two mediators were in the model.
5. **AI readiness strengthened the first stage.** The condition-by-readiness interaction on perceived personalization was positive, and the serial indirect association was 0.111 at one standard deviation above the readiness mean against 0.067 one standard deviation below it, with the index of moderated mediation excluding zero.
6. **The measures were empirically distinct.** A four-factor model fit better than three-factor, two-factor, and one-factor alternatives (CFI of 0.989, RMSEA of 0.030), supporting the separation of the four [[self-report-measures|self-report scales]], and the first unrotated factor accounted for 34.310 percent of variance in a Harman's test.

## What the design isolates, and what it does not

The strength of the study is its control of the stimulus: the platform interface, course information, student query, and AI response were held constant, so the only difference between conditions was the intelligence level shown in the assistant's profile and the platform classification that accompanied it. That turns the study into a clean test of a labeling effect on [[student-experience|students' evaluations]], which is exactly what a marketing or interface decision would change. It also means the paper cannot speak to the educational value of a genuinely more capable model, and the author repeats that restriction in the abstract, the discussion, and the limitations.

The allocation procedure weakens the design more than the paper's framing suggests. Condition assignment followed a predefined branching rule in which participants reported whether the last digit of their mobile phone number was odd or even; the author notes that this avoided researcher-directed assignment but cannot exclude self-selection, and that individual-level randomization would have been stronger. The two conditions were similar at baseline on gender, age, grade, and AI readiness, and the exclusion rate differed slightly between them (8.6 percent against 11.0 percent), which the author flags as a possible source of selection bias.

## Reading the serial path with the right causal caution

The theoretical story is social cognitive: information about the environment is interpreted through personal factors, here the expectation that an intelligent assistant will understand one's needs and provide [[student-support-and-success|targeted support]], and that expectation is associated with greater confidence and then with a more positive academic experience. The path coefficients are consistent with that ordering — condition to personalization at 0.803, personalization to self-efficacy at 0.314, self-efficacy to well-being at 0.352 — and the three models explained 18.4, 14.9, and 21.0 percent of variance respectively.

The ordering itself, however, is assumed rather than observed. Personalization, self-efficacy, and well-being were all measured in the same post-manipulation session, so the sequence is a theory-specified pattern of associations and not a demonstrated chain of effects, and the significant direct association that survives the mediators is a reminder that the two constructs do not carry the whole relationship. The author states this without hedging: the design does not establish the causal order of the psychological variables, and a longitudinal or sequential experimental design would be needed to test it.

## AI readiness as a boundary condition on a labeling effect

Readiness was measured before the scenario and did not differ between conditions, which makes it a plausible moderator rather than a consequence of the manipulation. Its role is confined to the first stage: students higher in readiness differentiated more sharply between the high and low intelligence descriptions, and the whole indirect association was correspondingly larger for them. The author interprets this through [[student-ai-interaction|students' interpretation of AI information]] rather than through willingness to use AI, arguing that readiness shapes what students notice in a capability description, not just whether they adopt the tool.

The practical reading is double-edged. A university that markets an assistant as highly intelligent gets more favorable immediate evaluations from ready students, and the same description does less for students who are less prepared to interpret it — which is an argument for accurate description and for building readiness rather than for inflating claims. The author's own caution is that the serial indirect association is modest in magnitude and that its practical importance needs further study.

## What this means for practice

- **Instructors.** Introduce an AI assistant by describing what it demonstrably does in the course rather than how intelligent it is, since a capability label changes student expectations without changing the response.
- **Educational technology developers.** Treat the profile and classification text as part of the intervention: the same response produced different personalization, confidence, and well-being ratings depending on that text alone.
- **Administrators.** Evaluate an assistant's accuracy and pedagogical fit independently of how it is described, and train less-ready students to interpret capability claims critically.
- **Researchers.** Separate the perception of capability from capability itself in any study of AI and well-being, and measure mediators at different times when the claim is about a sequence.

## Limitations

- The study varied only the intelligence information displayed in the assistant's profile; it did not compare assistants with objectively different capabilities, so it cannot support claims about more capable systems.
- Perceived personalization, academic self-efficacy, and academic well-being were measured in the same post-manipulation session, so the serial indirect association does not establish causal ordering.
- Participants were allocated by a phone-digit parity rule rather than individual-level random assignment, and exclusion rates differed between conditions, so selection effects cannot be excluded.
- The scenario was hypothetical and well-being was self-reported immediately after viewing it, so ratings should not be read as sustained improvements; suspicion and demand characteristics were not assessed.
- The sample came mainly from universities in southwestern China, and the author notes that regional differences in course structure and platform use limit generalization.
- Data-quality screening removed 96 of 980 returned questionnaires, and alternative screening criteria were not tested.

## Citation

Dai, Y. (2026). [Unpacking the link between perceived AI assistant intelligence and university students’ academic well-being: evidence from a scenario study](https://doi.org/10.3389/fpsyg.2026.2014648). Frontiers in Psychology, 17, 2014648.
