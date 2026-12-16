---
title: "The agency gap: perceived human AI agency, reflection and generative AI learning across UK and China based higher education contexts"
created: "2026-12-16T11:55:00-05:00"
updated: "2026-12-16T11:55:00-05:00"
type: article
published: "2026-06-11"
authors: ["Essien, A.", "Zhou, X.", "Kremantzis, M.", "Teng, D."]
venue: "Studies in Higher Education, 51(13), 3134-3155"
doi: "10.1080/03075079.2026.2686986"
source_url: "https://doi.org/10.1080/03075079.2026.2686986"
sources: ['raw/papers/essien-agency-gap-reflection-genai-2026.md']
confidence: medium
evidence_context: educational
page_kind: [evaluation]
research_method: [survey, structural equation modeling]
audience: [instructors, researchers, administrators, faculty developers]
level: [higher ed]
discipline: []
foundations: [agency, ai-literacy, critical-thinking, cognitive-offloading, human-ai-collaboration]
pedagogy: [reflection, metacognition, self-regulated-learning, distributed-cognition]
technology: [generative-ai, prompt-engineering]
assessment: [self-report-measures]
methods: [quantitative-research]
ethics: []
institutions: []
contributors: [editor]
source_depth: full text
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-16"
    agent: hermes-agent
verified: [citation, numbers]
---

> **Synthesis:** Essien et al. (2026) test whether university students who report keeping control of their learning while using [[generative-ai|generative AI]] also report more [[reflection|reflective engagement]] and stronger [[critical-thinking|critical thinking]]. Their comparative survey of 309 students in the UK and China used partial least squares structural equation modeling on adapted scales for perceived Human-AI [[agency|agency]], reflection, critical thinking, academic self-concept, and [[ai-literacy|AI literacy]]. In both samples, perceived agency was associated with reflection, and reflection with self-reported critical thinking, with reflection carrying part of the agency association. Two patterns diverged: reflection tracked academic self-concept in the UK sample but not the Chinese one, and AI literacy moderated the agency-reflection link only in the Chinese sample. The authors frame this as an agency gap: AI-supported learning looks most educational when students retain control, evaluate outputs, and treat AI as a prompt for reflection rather than a substitute for their own judgment, a contrast between cognitive extension and [[cognitive-offloading|cognitive offloading]]. The design is cross-sectional, and the authors read the paths as associations, not causes.

## Key Findings

1. **Perceived agency went with reflective engagement.** Students who reported keeping initiative, monitoring AI output, and making final decisions also reported more reflection on their AI-supported learning.
2. **Reflection went with self-reported critical thinking.** In both samples, students who questioned and revised their use of AI output described themselves as more inclined to interrogate and verify it.
3. **Reflection carried part of the agency association.** The indirect path from perceived agency to self-reported critical thinking ran through reflection in both samples, though the design cannot order the steps.
4. **Academic self-concept followed reflection in the UK only.** Reflection was associated with academic self-concept in the UK sample; the same path was small and non-significant in the China sample.
5. **AI literacy moderated the agency-reflection link in China only.** Chinese students with higher AI literacy showed a slightly stronger agency-reflection association; the UK sample showed no moderation.
6. **The authors read the pattern as an agency gap.** They argue that AI-supported learning is most educative when students retain control, evaluate outputs, and use AI as a prompt for reflection.
7. **Between-context contrasts remain tentative.** Measurement invariance held only partially, and the permutation tests for the self-concept and literacy paths were not significant, so the sample differences stay indicative.

## How the study was run

The authors describe a comparative [[quantitative-research|quantitative]] design. They surveyed 309 university students, 145 studying in the UK and 164 in China, between September and December 2025, recruiting through modules with documented AI use. Participants were 18 or older and had used AI tools in coursework that term. Five adapted five-point scales measured perceived Human-AI agency, reflective engagement, self-reported critical thinking, academic self-concept, and AI literacy; the Chinese version was translated and back-translated, and the items underwent expert review and cognitive pretesting with 13 participants. Responses were analyzed in SmartPLS with PLS-SEM and 5,000 bootstrap subsamples. The authors report acceptable reliability and convergent validity, discriminant validity below the HTMT threshold of 0.85, and judge common method bias an unlikely threat (VIF 1.513 to 2.694). The agency items capture perceived learner control rather than a behavioral trace, and the authors state plainly that the survey does not measure reciprocal co-agency, shared intentionality, or specific AI practices such as retrieval, iterative prompting, or verification.

## What the survey found

Agency was the strongest correlate in the model. Perceived Human-AI agency was associated with reflective engagement in both samples (β = .554 in China, β = .721 in the UK, β = .739 combined), and the model explained roughly 55% of the variance in reflection. Reflection was then associated with [[self-report-measures|self-reported]] critical thinking (β = .243 in China, β = .317 in the UK, β = .270 combined), and the indirect effect of agency through reflection was significant in both samples, which the authors call partial mediation. Model fit was acceptable (SRMR = 0.069), and agency carried a very large effect on reflection (f² = 1.000). UK respondents reported higher average scores on agency, reflection, critical thinking, and academic self-concept, while AI literacy was slightly higher in China. The authors treat those means as descriptive, because measurement invariance held only in part and mean comparisons across non-invariant composites should not be read as definitive between-context differences.

## Where the two samples diverged

Reflection was associated with academic self-concept in the UK sample (β = .371) but not in the China sample (β = .109, p = .260), and the mediation through reflection followed the same split (β = .267 in the UK, β = .060 in China). The authors do not treat this as a confirmed difference: the permutation test for the path did not reach conventional significance (p = .073), and academic self-concept failed the compositional invariance check. The same caution applies to AI literacy, which moderated the agency-reflection link in China (β = .067, p = .033) but not in the UK (β = .002, p = .984) or the pooled model (β = -.007, p = .827). Only reflection and self-reported critical thinking established compositional invariance in the MICOM procedure, so the authors describe between-context comparisons as tentative.

## Reading the agency gap

Conceptually, the study positions agency as executive control: who sets goals, weighs options, and makes the final judgment. Reflection is what separates cognitive extension from offloading, in Kember et al.'s (2000) terms, the difference between habitual action and critical reflection, and the authors warn that fluent output can foster [[automation-bias|automation bias]] and unexamined acceptance. They also draw on [[distributed-cognition|distributed cognition]] while conceding that their measure captures individual perceived control, not fully reciprocal [[human-ai-collaboration|co-agency]]. The cross-context reading is offered as an interpretive lens, self-enhancement in the UK and self-improvement in China, with the caution that country is not culture and that institutional policy, tool access, and educational socialization went unmeasured. For practice, the authors suggest treating [[prompt-engineering|prompt engineering]] as an iterative practice of inquiry and looking for reflective audit trails in assessment. They also note that reflective engagement, not AI use by itself, is where the learning signal sits.

## What this means for practice

- **Instructors.** Frame AI work so students set the goal, question the output, and decide what to keep; a task that records what was rejected gives the reflection this study associates with critical thinking something to stand on.
- **Assessment designers.** Ask for a short reflective account of prompts, checks, and revisions, the authors' "reflective audit trails", instead of judging only the final product.
- **Faculty developers.** Build workshops around the difference between habitual action and critical reflection, since the study's pathway runs from perceived control through reflection.
- **Administrators.** Read academic self-concept scores cautiously: invariance was only partial, and the authors warn against treating lower scores as evidence of poorer learning.
- **Researchers.** Pair self-report with prompt logs, trace data, and longitudinal designs before treating the agency-reflection-critical thinking sequence as a causal chain.

## Limitations

- The design is a one-time cross-sectional survey, so the mediated pathway is an association and cannot establish temporal order or causation.
- Both outcomes are self-reported perceptions rather than performance; the constructs are broad composites, and the survey does not separate retrieval, prompting, verification, revision, or co-creation.
- Measurement invariance was only partial: AI literacy, perceived Human-AI agency, and academic self-concept did not establish compositional invariance, so cross-context path and mean comparisons are tentative.
- Cultural values, nationality, ethnicity, institutional policy, tool availability, and educational socialization were not measured; country is an imperfect proxy for culture, and specific tools and module policies were not captured.
- Samples were modest (n = 145 UK, 164 China) and not nationally representative; the UK group was defined by study location, not nationality.

## Citation

Essien, A., Zhou, X., Kremantzis, M., & Teng, D. (2026). [*The agency gap: perceived human AI agency, reflection and generative AI learning across UK and China based higher education contexts*](https://doi.org/10.1080/03075079.2026.2686986). Studies in Higher Education, 51(13), 3134-3155.
