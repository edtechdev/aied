---
title: "AI Literacy, Epistemic Justification, and Synthetic Knowledge Evaluation among University Students: A Structural Equation Modelling Approach"
created: "2026-12-24T08:23:21-05:00"
updated: "2026-12-24T08:23:21-05:00"
published: "2026-10-30"
type: article
authors: ["Abdinasir Ismael Hashi", "Abdirizak Mohamed Hashi", "Osman Abdullahi Jama"]
venue: "European Journal of Information and Knowledge Management"
doi: "10.47941/ejikm.4077"
source_url: "https://doi.org/10.47941/ejikm.4077"
evidence_context: educational
page_kind: [evaluation]
research_method: [survey]
methods: [quantitative-research]
level: [higher ed, undergraduate, graduate]
audience: [instructors, curriculum designers, assessment designers, researchers]
foundations: [ai-literacy, critical-thinking, critical-ai-literacy]
pedagogy: [metacognition, student-ai-interaction]
technology: [generative-ai]
assessment: [self-report-measures]
ethics: [trust-calibration, hallucination-risk]
sources: ["raw/papers/hashi-ai-literacy-epistemic-justification-synthetic-knowledge-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-24"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Hashi et al. (2026) surveyed 350 university students in New Delhi to test whether [[ai-literacy|AI literacy]] shapes how students judge knowledge produced by [[generative-ai|generative AI]], and whether epistemic justification carries that influence. Epistemic justification here means the reasons a student can give for treating a claim as warranted. Using structural equation modeling on a self-designed questionnaire, the team found that AI literacy predicted epistemic justification, which in turn predicted synthetic knowledge evaluation, and that AI literacy also predicted evaluation directly. [[critical-thinking|Critical thinking disposition]] was tested as a moderator and barely changed the relationship. The authors read the pattern as evidence that knowing how AI systems work is part of checking what they produce, and recommend teaching verification alongside technical content. The mediation pathway is inferred from the pattern of paths; the paper reports no indirect-effect estimate.

## Key Findings
1. **AI literacy predicted stronger epistemic justification.** Students scoring higher on the AI literacy scale reported more evidence-based grounds for accepting a claim.
2. **Epistemic justification predicted synthetic knowledge evaluation.** Students who weighed source credibility and evidence scored higher on synthetic knowledge evaluation.
3. **AI literacy retained a direct path to evaluation.** With epistemic justification in the model, AI literacy still predicted synthetic knowledge evaluation.
4. **The predictors explained a large share of evaluation.** The model accounted for 40.8% of the variance in synthetic knowledge evaluation.
5. **Critical thinking disposition did not moderate the pathway.** The interaction term was slightly negative and negligible in size (f² = 0.001), so stronger critical thinking did not appear to amplify AI literacy's benefit.
6. **The mediation claim was not statistically tested.** The paper reports no indirect-effect coefficient, significance value or confidence interval, so the mediation hypothesis cannot be counted as confirmed.
7. **Verification of AI output was inconsistent.** Only 21.4% of respondents said they always check AI-generated information, and a comparable share said they never do.

## Epistemic justification as the hinge
The practical lever here is not tool fluency but the habit of asking what makes a claim credible. That habit is close to what current work calls [[critical-ai-literacy|critical AI literacy]]: judging outputs rather than merely operating systems. The model places epistemic justification between literacy and evaluation, treating evidence weighing as the mechanism linking knowing about AI to judging its output. The authors argue that students who understand how generative tools recombine material are better placed to notice unsupported claims. That ordering is untested: a student who already reasons evidentially may also be the one who seeks out AI knowledge. The direct path from AI literacy to evaluation suggests part of the benefit bypasses explicit justification. Knowing that fluent prose can rest on fabricated references, a [[hallucination-risk|hallucination risk]] the paper discusses at length, may make students warier of confident output. Quality of [[student-ai-interaction|student-AI interaction]] may depend less on how often tools are used than on whether output is treated as a claim to check, aiming at [[trust-calibration|trust calibration]] rather than deference.

## What the measurement model supports
All four scales read as internally consistent: Cronbach's alpha exceeded 0.92, composite reliability 0.94, average variance extracted 0.69, and every indicator loaded above 0.79. Collinearity was acceptable, with the highest variance inflation factor at 3.501, and the estimated model fits the data acceptably (SRMR 0.078; NFI 0.942). Two reporting gaps complicate the read. Tables 5 and 6 exchange their captions, so the narrative describes Fornell–Larcker values under the HTMT heading and HTMT ratios under the Fornell–Larcker heading. The researcher-built questionnaire reports no item wording, pilot results or prior validation. Everything came from one sitting of [[self-report-measures|self-report measures]], and no test for common-method variance appears, leaving response style and social desirability as live explanations for the links.

## The moderation and mediation claims
The moderation result is the cleaner of the two. Critical thinking disposition interacted with AI literacy at β = −0.026 with an effect size of 0.001, which is negligible. The authors call the interaction modest, but the estimates support a simpler conclusion: here, the benefit of AI literacy did not depend on disposition. Mediation is the weaker claim. The discussion concedes that no indirect-effect coefficient, significance value or confidence interval is reported, yet the abstract and hypothesis list still treat the mediation hypothesis as a finding. A path pattern of this shape is consistent with mediation but does not test it; bootstrapped indirect effects would be required. Checking an output against a source is also a matter of [[metacognition|metacognition]]: students must notice that they do not know enough to judge, and no single questionnaire session captures that monitoring.

## What this means for practice
- **Instructors.** Ask students to state the evidence behind an AI claim before using it, and make verification a graded step rather than an optional habit.
- **Curriculum designers.** Teach evaluation of AI output inside AI literacy courses; the model treats evidence weighing as the link between knowing about AI and judging it.
- **Assessment designers.** Measure judgment of AI-produced material with concrete verification tasks; a single self-report item cannot show what students do when an answer looks convincing.
- **Researchers.** Report bootstrapped indirect effects and test for common-method bias before drawing mediation conclusions from cross-sectional survey models.

## Limitations
- Cross-sectional design: the ordering from literacy to justification to evaluation is assumed, not established.
- The 350 students are described as a stratified random sample in New Delhi, yet no institutions, programs or response rate are given, and the profile skews mature and doctoral.
- Author affiliations are Somali universities while the fieldwork is placed in New Delhi; the paper does not reconcile them.
- All four constructs came from one researcher-written questionnaire in a single sitting, with no common-method variance test and no behavioral measure of checking.
- The mediation hypothesis has no indirect-effect estimate, and the moderation rests on an interaction too small to interpret.

## Citation

Hashi, A. I., Hashi, A. M., & Jama, O. A. (2026). [*AI Literacy, Epistemic Justification, and Synthetic Knowledge Evaluation among University Students: A Structural Equation Modelling Approach*](https://doi.org/10.47941/ejikm.4077). *European Journal of Information and Knowledge Management, 5*(2), 16–37.
