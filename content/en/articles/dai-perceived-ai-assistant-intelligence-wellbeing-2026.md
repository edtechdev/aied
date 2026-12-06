---
title: "Unpacking the link between perceived AI assistant intelligence and university students’ academic well-being: evidence from a scenario study"
created: "2026-12-06T08:17:00-05:00"
updated: "2026-12-06T09:36:13-05:00"
type: article
sources: ['raw/papers/dai-perceived-ai-assistant-intelligence-wellbeing-2026.md']
confidence: high
page_kind: [evaluation]
research_method: [experiment]
level: [higher ed]
audience: [researchers, educational technology developers, instructors]
pedagogy: [self-efficacy, well-being]
technology: [conversational-ai, personalized-learning]
methods: [quantitative-research]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-06"
    agent: hermes-agent
evidence_context: educational
source_depth: full text
---

> **Synthesis:** A learning assistant's capability is usually judged by what it does, but students also judge it by what it says about itself, and Dai tests whether that label alone changes how supported they feel. In a between-subjects scenario study, 884 Chinese [[higher-ed|university]] students read an identical exchange with an AI learning assistant whose profile either described it as highly intelligent or as limited, then reported [[personalized-learning|perceived personalization]], [[self-efficacy|academic self-efficacy]] and [[well-being|academic well-being]]. The high-intelligence description produced higher scores on all three, with an indirect association running from the label through perceived personalization and self-efficacy to well-being whose confidence interval excluded zero. Because the assistant's actual responses were held constant, the effect is a [[conversational-ai|conversational AI]] framing effect rather than a capability effect — and the paper says so, insisting that nothing here shows what objectively more capable AI does.

## Key Findings
1. **The label alone moved the outcome.** Students told the assistant was highly intelligent reported higher perceived personalization, academic self-efficacy and academic well-being than students told it was limited, although the assistant's responses were identical.
2. **The manipulation was strong and clean.** The description produced a large difference in rated intelligence, confirming that students registered the profile information rather than guessing.
3. **The path ran through personalization and then self-efficacy.** A serial indirect association linked the description to well-being through perceived personalization and academic self-efficacy, with a confidence interval that excluded zero.
4. **AI readiness strengthened the first link.** Students who arrived with a better prior model of AI showed a larger condition effect on perceived personalization, and a larger indirect association overall.
5. **The predictors explained a moderate share of variance.** The three regression models accounted for between roughly one sixth and one fifth of the variance in each outcome.
6. **Self-efficacy and well-being were distinguishable constructs.** The four-factor measurement model fit the data well and beat every collapsed alternative, which makes the mediation path interpretable at the measurement level.

## A framing effect, not a capability effect
The design is deliberately austere: two groups of students see the same assistant responses and differ only in a profile description of intelligence. That makes the study a clean demonstration of how much students infer from cues that carry no information about performance. The practical consequence is uncomfortable for anyone designing AI tutoring interfaces, because it means the impression of being helped can be manufactured by a description, independent of whether help improved. The paper's own framing is that the measured variables are [[self-report-measures|self-reports]] taken in one session, so the result should be read as students' evaluations of support rather than as evidence that their learning or their psychological state actually improved.

## Why personalization is the first step
The serial path assumes students read a capable assistant as one that tailors support, and tailoring as evidence that they can succeed. Both links are theoretical rather than measured longitudinally, and the study is explicit that the mediators and outcome were collected after the scenario in the same session. What the data can support is that students who perceived more personalization also reported more [[self-efficacy|self-efficacy]], which in turn accompanied higher well-being, in the direction social cognitive theory would predict. What it cannot support is the temporal claim that the label caused the sequence rather than the students' dispositions shaping how they read the scenario.

## What a capability claim does in an interface
For anyone building or procuring an AI learning assistant, the result cuts two ways. A truthful description of capability is not neutral: understating what the tool does may depress students' perceived personalization and confidence, which is a real cost in adoption. Overstating it may produce those feelings without the learning they are supposed to signal, which is the more dangerous failure. The moderation by AI readiness adds a targeting consideration, since the students most susceptible to the cue are those with a prior model of what AI can do, which suggests [[ai-literacy|AI literacy]] teaching shapes how capability claims are received.

## What this means for practice
- **Instructors.** Describe what an AI assistant can do in specific, checkable terms rather than with adjectives like "advanced" or "intelligent", since students in this study drew well-being inferences from the label alone.
- **Educational technology developers.** Treat capability framing as an interface decision with measurable psychological effects, and test descriptions against perceived personalization rather than assuming neutral wording.
- **Researchers.** Use a design that separates the label from the interaction and measures mediators at a second time point; the serial path here is a statistical association, not a demonstrated causal sequence.
- **Administrators.** When comparing AI tools, do not accept student satisfaction as evidence of capability — this study shows the two can be decoupled.

## Limitations
- All variables were measured in one post-scenario session, so the ordering of the mediators and outcome is assumed rather than observed.
- The scenario varied a profile description only; the assistant's actual responses were identical, so nothing is learned about objectively more capable systems.
- The sample is 884 Chinese university students, recruited for a scenario study rather than drawn from a program using the assistant.
- Self-report scales for personalization, self-efficacy and well-being share method variance, and the common-method checks only bound rather than remove it.
- AI readiness was measured before the scenario but its moderation is correlational, so readiness may proxy for other student characteristics.

## Citation
Dai, Y. (2026). [Unpacking the link between perceived AI assistant intelligence and university students’ academic well-being: evidence from a scenario study](https://doi.org/10.3389/fpsyg.2026.2014648). *Frontiers in Psychology, 17*.
