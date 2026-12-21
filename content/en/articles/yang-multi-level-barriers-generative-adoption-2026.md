---
title: "Multi-Level Barriers to Generative AI Adoption Across Disciplines and Professional Roles in Higher Education"
created: "2026-12-21T08:07:54-05:00"
updated: "2026-12-21T08:07:54-05:00"
published: "2026-05-27"
type: article
authors: ["Jianhua Yang", "Kerem Öge", "Adrian von Mühlenen", "Abdullah Bilal Akbulut", "Tanya Suzanne Carey", "Chidi Okorro"]
venue: "Education Sciences"
doi: "10.3390/educsci16060838"
source_url: "https://doi.org/10.3390/educsci16060838"
evidence_context: educational
page_kind: [evaluation]
research_method: [survey, structural equation modeling]
methods: [mixed-methods-research]
discipline: [learning sciences]
level: [higher ed]
audience: [administrators, faculty developers, institutions, instructors, policymakers, researchers]
foundations: [ai-literacy]
pedagogy: [professional-training]
technology: [generative-ai]
assessment: [academic-integrity]
ethics: [privacy]
institutions: [governance]
sources: ["raw/papers/yang-multi-level-barriers-generative-adoption-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [academic-integrity, ai-literacy, critical-thinking, educational-policy-ai, generative-ai, governance, institutional-ai-infrastructure, mixed-methods-research, privacy, professional-training, shadow-ai, technology-acceptance-model]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Yang et al. (2026) examine whether perceived barriers to [[generative-ai|generative AI]] adoption in [[higher-ed|higher education]] are tied to structural position rather than individual attitudes alone. Using a [[mixed-methods-research|multi-method survey]] of 272 academic and professional services staff at a Russell Group university, they combine multinomial logistic regression, path modeling, and semantic clustering of free-text answers. Academics in non-STEM fields most often report ethical and cultural barriers around [[academic-integrity|academic integrity]], student over-reliance, and the erosion of critical thinking, whereas STEM staff and professional services staff emphasize institutional, [[governance]], and infrastructure constraints. Individual factors such as [[ai-literacy|AI literacy]], attitude, and job threat, along with [[privacy]] concerns, remain relevant but operate within disciplinary and organizational contexts. The authors conclude that universities need role-specific support and [[professional-training|training]] rather than generic guidance alone. The study qualifies its claims with modest explanatory power, a single-institution non-probability sample, and a cross-sectional design that supports associations rather than causal inference.

## Key Findings
1. Perceived barriers to generative AI cluster by structural position rather than distributing evenly across staff.
2. Academics in non-STEM fields most often report ethical and cultural concerns about integrity and critical thinking.
3. STEM staff more often frame barriers as individual capability and institutional infrastructure constraints.
4. Professional services staff report institutional and governance constraints more strongly than academics.
5. Individual factors such as literacy, attitude, and job threat remain associated with specific barrier categories.
6. Free-text responses echo the same multi-level pattern across normative resistance, pedagogical risk, accuracy, and governance themes.
7. Structural predictors explain only a modest share of variation.

## Structural Position and Barrier Framing

Barriers span individual, institutional, ethical, and cultural categories. Descriptively, non-STEM academics account for the largest share of ethical concerns, especially academic integrity, over-reliance, and the erosion of critical thinking, while STEM staff more often select individual and infrastructure constraints. These gradients suggest that disciplinary norms shape which risks staff register, beyond [[technology-acceptance-model|technology acceptance]] accounts centered on usefulness and ease of use.

The multinomial models show selective effects. Relative to cultural barriers, non-STEM respondents had lower odds of individual barriers (OR = 0.424, p = 0.035) and institutional barriers (OR = 0.386, p = 0.024); the ethical contrast was not significant (p = 0.181). Professional services staff had higher odds of institutional barriers than academics (OR = 2.198, p = 0.016), and role effects were highly significant (p < 0.001). Both models explain little variance (McFadden = 0.004 for discipline and 0.016 for role).

The path model fits unevenly: CFI = 0.970 and GFI = 0.980, but RMSEA = 0.096 (90% CI [0.061, 0.134]). Role predicts guidance, attitude, literacy, ethical barriers, and institutional barriers; discipline predicts attitude and cultural barriers. Attitude predicts ethical and institutional barriers, literacy predicts individual barriers, and job threat predicts ethical barriers. Guidance and support do not predict the mediators.

## Professional Services Staff and the Organizational Side of Adoption

Including professional services staff is the study's clearest contribution. This group is largely absent from GenAI adoption research, despite its role in governance, compliance, infrastructure, and student services. Professional services staff report fewer ethical concerns than academics and concentrate instead on individual and institutional barriers such as training, time, licensing, infrastructure, and governance. These themes surface in free-text clusters as Copilot-only policy frustration, licensing limits, unclear data-protection guidance, and slow tool approval.

This pattern supports treating adoption as two linked problems. Academics confront a pedagogical and epistemic problem centered on authorship, assessment validity, and student capability, while professional services staff confront an organizational implementation problem centered on procurement, data protection, and escalation routes. That reading cautions against [[educational-policy-ai|policy]] or [[institutional-ai-infrastructure|infrastructure]] initiatives built only around classroom use cases. It also implies that [[shadow-ai|shadow AI]] and informal workarounds may grow where approved tools are restricted or guidance is ambiguous.

## What the Multi-Method Evidence Adds

Regression and path modeling test whether role and discipline are associated with barrier categories, while embedding-based clustering of open-ended responses recovers themes fixed items may miss. The ten clusters range from principled opposition and Copilot-only policy frustration to eroding critical thinking, factual accuracy concerns, institutional access barriers, and unclear policy and guidance. Accuracy and trust concerns cut across levels, suggesting a general reliability problem.

The qualitative material is more vivid than the models are decisive. Open responses name concrete mechanisms such as policy ambiguity, licensing restrictions, and concern about [[critical-thinking|critical thinking]], yet the models leave most variance unexplained and the path estimates rest on a cross-sectional design. The authors read this convergence as evidence of a multi-level pattern, while acknowledging that unmeasured factors such as seniority, teaching intensity, and departmental culture may drive remaining differences.

## What this means for practice
- **Instructors.** Treat GenAI as a disciplinary integrity issue: co-design assessment that makes authorship and process visible, and teach verification rather than ban tools.
- **Faculty developers.** Replace one-size-fits-all workshops with role-specific sessions that distinguish assessment integrity from workflow and reliability concerns.
- **Administrators.** Clarify approved tools, licensing routes, data-protection expectations, and escalation channels, and publish them where staff can find them.
- **Institutions.** Design academic integrity policy, tool procurement, and compliance jointly with academic and professional services staff.
- **Researchers.** Extend the design to multiple institutions, finer disciplinary categories, and longitudinal or interview components that can test the reported pathways.

## Limitations
- The evidence comes from one Russell Group university, a voluntary non-probability sample, and a single time point.
- Regression models explain modest variance (McFadden = 0.004 for discipline and 0.016 for role), leaving seniority, teaching intensity, and departmental culture unmeasured.
- The structural equation model is exploratory: RMSEA = 0.096 (90% CI [0.061, 0.134]) and the cross-sectional design means the paths describe associations.
- The STEM versus non-STEM binary collapses substantial within-field variation; finer categories were dropped because several subgroups were too small for reliable estimation.
- Embedding and clustering parameters, with LLM-assisted labels, can shift cluster granularity and interpretation.

## Citation

Yang, J., Öge, K., von Mühlenen, A., Akbulut, A. B., Carey, T. S., & Okorro, C. (2026). [Multi-Level Barriers to Generative AI Adoption Across Disciplines and Professional Roles in Higher Education](https://doi.org/10.3390/educsci16060838). Education Sciences, 16(6), 838.
