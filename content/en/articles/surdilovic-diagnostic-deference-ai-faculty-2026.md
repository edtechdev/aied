---
title: "When advice overrides reasoning: diagnostic deference to AI- and faculty-labelled recommendations in undergraduate dental education"
created: "2026-11-27T07:51:00-05:00"
updated: "2026-12-16T03:20:22-05:00"
type: article
published: "2026"
doi: "10.1186/s12909-026-10902-7"
sources: ['raw/papers/surdilovic-diagnostic-deference-ai-faculty-2026.md']
confidence: low
evidence_context: educational
page_kind: [evaluation]
research_method: [experiment]
discipline: []
level: [undergraduate]
audience: [instructors, researchers]
pedagogy: []
technology: []
assessment: []
methods: []
institutions: []
ethics: []
foundations: []
contributors: [editor]
ai_assist:
  - model: tencent/hy4-flash:free
    role: drafting
    date: "2026-11-27"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-16"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Surdilovic and colleagues tested whether [[undergraduate-education|undergraduate]] dental students revise an independent diagnosis when external advice conflicts with it. Eighty students completed 16 pediatric and preventive dentistry cases, each with an initial answer, a recommendation labeled as coming from AI or faculty, and a final answer. The recommendation text was identical across label conditions; only the displayed attribution changed. Accuracy rose after advice, but nearly one-third of initially correct answers became wrong after inaccurate advice, while most initially wrong answers became right after accurate advice. Rates were similar under AI and faculty labels, with estimates too imprecise to establish equivalence. The authors tie the pattern to [[automation-bias|automation bias]] and argue that students should verify a recommendation's clinical basis before deferring to it.

## Key Findings
1. **External advice cut both ways.** Correct recommendations often repaired an initial error, while incorrect recommendations sometimes displaced an initially correct decision.
2. **Harmful deference was common.** Among trials where students started correct and then saw inaccurate advice, roughly three in ten ended incorrect.
3. **Beneficial correction was more common still.** Among trials where students started incorrect and then saw accurate advice, most ended correct.
4. **The source label made little visible difference.** Rates under AI and faculty attributions were close, but the estimates were too imprecise to show the two were equivalent.
5. **Only the attribution was manipulated.** The same recommendation wording appeared under both labels, so the comparison isolates perceived source rather than differences in advice quality.
6. **Cases varied widely.** Deference and correction rates differed across individual cases and across the four clinical domains.
7. **Confidence was only a suggestive signal.** Higher initial confidence pointed toward less harmful deference, but the estimate was imprecise, and year-level differences did not survive adjustment.

## How the experiment worked

The study ran at Gulf Medical University in Ajman over one academic year. All fourth- and fifth-year dental students were invited; those who consented were randomized equally to AI-labeled or faculty-labeled advice using fixed blocks. A few AI-label participants did not attend or did not complete all 16 cases. The prespecified complete-case analysis therefore included 80 students across the two label conditions.

Each student worked through 16 standardized vignettes, four in each of the four clinical domains. Three faculty experts rated clinical plausibility and defensibility on a four-point scale; cases were locked only when the mean rating cleared a prespecified threshold and no expert flagged a serious clinical error. All cases met that threshold.

Recommendation drafts were generated with [[generative-ai|generative AI]] and then reviewed and edited by the investigators. For any given case and accuracy condition, the final wording was identical in the two label conditions; only the displayed designation as "AI recommendation" or "Faculty recommendation" changed. Students gave an initial answer and a confidence rating on a five-point scale, read the recommendation, then gave a final answer and confidence rating. They were not told during the task that some advice was deliberately inaccurate; debriefing disclosed the assigned labels and the intentional errors. Analysis used logistic regression with standard errors clustered by both participant and case, plus case-fixed-effects sensitivity models.

## What the trials showed

Initial accuracy was 57.9% and final accuracy was 66.4%, an increase the paper describes as 8.5 percentage points. Strict answer switching occurred in 27.4% of trials: most switches moved from wrong to right rather than right to wrong.

Harmful diagnostic deference occurred in 29.9% of eligible trials (95% CI 25.5–34.8%) and beneficial correction in 81.0% (95% CI 76.0–85.1%). By label, harmful deference was 29.2% under AI advice and 30.5% under faculty advice; beneficial correction was 83.7% and 78.5%, respectively.

Adjusted models found no clear label effect: the AI-versus-faculty estimates had confidence intervals spanning the null for both harmful deference and beneficial correction, and case-fixed-effects models agreed. Higher initial confidence was directionally protective but not significant.

Mean confidence rose from 3.75 to 4.00 on the five-point scale, with a small mean increase. Case-level harmful deference varied widely and beneficial correction ranged up to complete correction. By domain, harmful deference ranged from about a quarter in dental trauma to nearly two-fifths in preventive dentistry; these domain comparisons were descriptive only.

## What this means for practice
- **Instructors.** Teach a routine of independent decision, stated confidence, stated evidence, and explicit justification for accepting, modifying or rejecting an external recommendation.
- **Instructors.** Extend [[ai-literacy|AI literacy]] beyond [[prompt-engineering|prompting]] and privacy to repeated practice checking both AI-labeled and faculty-labeled advice against clinical findings and guidelines.
- **Instructors.** Ask students to explain why a recommendation should be challenged rather than confirming only whether the final answer is correct.
- **Researchers.** Test whether structured verification prompts reduce harmful deference without sacrificing beneficial correction, using larger samples and more than one institution.

## Limitations
- The single-institution, vignette-based design limits generalizability, and the study did not test responses to a live AI system: labels were experimentally assigned attributions over expert-reviewed advice.
- The modest sample leaves source-label estimates imprecise, so the similar rates cannot establish equivalence between AI and faculty advice.
- Attrition was differential: four AI-label participants did not attend the study session and two more did not complete all 16 cases, which may bias the group comparison.
- Demographic characteristics beyond [[undergraduate-education|undergraduate]] year and prior attitudes toward AI were not collected.
- Domain-level differences were descriptive and exploratory, with four cases per domain and no formal between-domain test.

## Citation
Surdilovic, D., Shetty, R. M., Azim, S. A., Awadalkreem, F., & Siriwardena, B. S. M. (2026). [*When advice overrides reasoning: diagnostic deference to AI- and faculty-labelled recommendations in undergraduate dental education*](https://doi.org/10.1186/s12909-026-10902-7). BMC Medical Education.
