---
title: "Role of Ethical Principles and AI Characteristics in Shaping Generative AI Use in Higher Education and Its Impact on Academic Performance"
created: "2026-12-21T22:45:53-05:00"
updated: "2026-12-21T22:45:53-05:00"
published: "2026-07-02"
type: article
authors: ["Mostafa Al-Emran", "Mohammed A. Al-Sharafi", "Behzad Foroughi", "Noor Al-Qaysi", "Nelson K. Y. Leung", "Zaher Mundher Yaseen", "Nor’ashikin Ali"]
venue: "Journal of Educational Computing Research"
doi: "10.1177/07356331261463140"
source_url: "https://doi.org/10.1177/07356331261463140"
evidence_context: educational
page_kind: [evaluation]
research_method: [survey]
methods: [quantitative-research]
discipline: [learning sciences]
level: [higher ed]
audience: [administrators, educational technology developers, instructors, researchers]
pedagogy: [student-ai-interaction]
technology: [generative-ai]
assessment: [self-report-measures, learning-gains]
ethics: [ethics, trust]
institutions: [governance]
sources: ["raw/papers/al-emran-role-ethical-principles-characteristics-shaping-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [bias-mitigation, ethics, explainable-ai, generative-ai, governance, higher-ed, learning-gains, learning-sciences, privacy, quantitative-research, self-directed-learning, self-report-measures, student-ai-interaction, trust]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Al-Emran et al. (2026) test whether students' [[ethics|ethical expectations]] of [[generative-ai|generative AI]] and their impressions of its human-like and cognitive qualities explain how much they use it, and whether that use relates to perceived academic achievement. The authors surveyed 318 university students in Malaysia with prior academic use and analyzed responses with [[quantitative-research|PLS-SEM]], extending adoption models familiar in the [[learning-sciences|learning sciences]] to [[higher-ed|higher education]]. The model treats five ethical principles (fairness, accountability, transparency, accuracy, autonomy) and two perceived system characteristics (anthropomorphism and intelligence) as direct predictors of [[student-ai-interaction|generative AI use]], with use as the single route to [[learning-gains|perceived academic performance]], captured through [[self-report-measures|self-report]]. All predictors except fairness were associated with use, and use accounted for about half the variance in perceived performance. The authors read the pattern as evidence that students respond to ethical cues they can observe in an interaction, and they caution that the cross-sectional design supports association rather than causation. [[trust|Trust]] and [[governance|institutional governance]] frame the implications.

## Key Findings
1. Students' ethical perceptions of generative AI are associated with how much they use it, with one exception.
2. Accountability, transparency, accuracy, and autonomy each show a positive path to use.
3. Fairness is not associated with use in the tested model.
4. Perceived anthropomorphism is positively associated with use and carries the largest effect size among the antecedents.
5. Perceived intelligence shows the strongest path coefficient of any antecedent to use.
6. Generative AI use is strongly associated with perceived academic performance, accounting for about half its variance.
7. The authors read the fairness null as evidence that students respond to ethical cues visible in interaction.

## How ethical expectations and system characteristics were modeled

The model takes five ethical principles from AI ethics frameworks (fairness, accountability, transparency, accuracy, autonomy) and two characteristics students notice in a conversational system (perceived anthropomorphism and perceived intelligence). Both are modeled as direct antecedents of generative AI use, and use is the only route to perceived academic performance. The sets are interdependent: ethical principles state what responsible behavior looks like, while anthropomorphism, perceived intelligence, and [[explainable-ai|explainability]] make those expectations observable. That alignment is theoretical and was not tested as an interaction. No direct paths run to performance.

A cross-sectional survey of 318 students at Malaysian universities used non-probability purposive sampling and screened for prior academic use. Analysis followed the two-stage PLS-SEM procedure in SmartPLS 4 with 5,000 bootstrapping subsamples. Common method bias checks reported a first factor of 41.10% and variance inflation factors between 1 and 2.355.

## What the paths through use show

Fairness was the only hypothesis rejected: the path was negative and non-significant (β = 0.049, t = 0.889, p = 0.374), with a negligible effect size (f² = 0.003). Accountability (β = 0.116, p = 0.032), accuracy (β = 0.147, p = 0.015), perceived anthropomorphism (β = 0.156, p = 0.002), transparency (β = 0.180, p = 0.002), autonomy (β = 0.248, p = 0.000), and perceived intelligence (β = 0.295, p = 0.000) were supported. Use was strongly associated with perceived academic performance (β = 0.707, p = 0.000), with a large effect size (f² = 0.997) and an R² of 0.499, described as 49.9% of the variance; the model accounted for 0.680 of the variance in use.

Effect sizes rank predictors differently from path coefficients. Perceived intelligence had the largest coefficient but a small f² of 0.036 and a variance inflation factor of 1.030, while perceived anthropomorphism had a smaller coefficient and a medium effect size (f² = 0.264).

## Why fairness dropped out, and what the study adds

The authors explain the null fairness path partly by observability: fairness is a systemic property of algorithms that is hard to see in everyday use, so students may assume a tool is equitable or lack the technical awareness to judge it. Exposure to critical discussion of AI bias is limited, and fairness may act indirectly through trust, a route the model omitted. The contribution is to test ethical principles and system characteristics together and to show that observable accountability, transparency, accuracy, and autonomy matter more to use than abstract fairness. The authors situate this in Malaysia's collectivist setting, and they recommend fairness audits and [[bias-mitigation|bias mitigation]] for underserved students even though fairness did not drive adoption.

## What this means for practice

- **Educational technology developers.** Build accountability and transparency into the interface: traceable outputs, explanations of how responses are produced, and a stated route for correction, which [[educational-technology-developers|teams building educational tools]] should document.
- **Instructors.** Frame generative AI as a tool for [[self-directed-learning|self-directed learning]] and let students set pace and detail, since autonomy had the largest ethical path to use.
- **Administrators.** Pair adoption support with equity work the model cannot see: workshops for students with less prior exposure, fairness audits with developers, and faculty development on evaluating AI output.
- **Assessment designers.** Treat self-reported performance as a perception, not an achievement measure, and add graded or behavioral evidence before claiming learning gains.
- **Researchers.** Test fairness as an indirect effect through trust, add objective measures such as grades or usage logs, and examine [[privacy|privacy]] risks across national contexts.

## Limitations

- The sample is 318 students at Malaysian universities recruited by non-probability purposive sampling with prior-use screening and an English questionnaire; the design is cross-sectional; results are contextually grounded and paths are associative or predictive rather than causal.
- Perceived academic performance is self-reported and may be inflated by overconfidence; no grades or usage analytics were collected.
- Fairness was measured with three items and shares substantial variance with autonomy, so the rejection may reflect measurement or salience rather than irrelevance.
- Model fit is marginal by the authors' own criterion (SRMR = 0.086 against an 0.08 guideline), several HTMT values approach 0.90, and perceived intelligence combines the largest path coefficient with a small effect size (f² = 0.036).

## Citation

Al-Emran, M., Al-Sharafi, M. A., Foroughi, B., Al-Qaysi, N., Leung, N. K. Y., Yaseen, Z. M., & Ali, N. (2026). [Role of Ethical Principles and AI Characteristics in Shaping Generative AI Use in Higher Education and Its Impact on Academic Performance](https://doi.org/10.1177/07356331261463140). Journal of Educational Computing Research, 65(1), 135-166.
