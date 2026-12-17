---
title: "Multi-stakeholder perspective on responsible artificial intelligence and acceptability in education"
created: "2026-12-17T07:57:18-05:00"
updated: "2026-12-17T07:57:18-05:00"
type: article
authors: ["Alexander John Karran", "Patrick Charland", "Joé Trempe-Martineau", "Ana Ortiz de Guinea Lopez de Arana", "Anne-Marie Lesage", "Sylvain Sénécal", "Pierre-Majorique Léger"]
venue: "npj Science of Learning"
published: "2025"
doi: "10.1038/s41539-025-00333-2"
evidence_context: educational
foundations: [human-ai-collaboration, theories-and-frameworks]
pedagogy: [student-ai-interaction]
technology: [ai-technologies, affective-computing, conversational-ai]
assessment: [self-report-measures]
methods: [quantitative-research]
institutions: [governance, educational-policy-ai]
ethics: [ethics, trust, privacy, equity-in-ai-education, explainable-ai]
audience: [instructors, administrators, policymakers, researchers]
page_kind: [evaluation]
research_method: [survey]
sources: ["raw/papers/karran-multi-stakeholder-responsible-ai-2025.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-17"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Karran et al. (2025) surveyed 1,198 students, teachers, and parents in Quebec about four AI applications in schools—automated exam grading, a question-answering assistant, a personal tutor, and an emotion-support agent—after manipulating the autonomy, [[privacy|data sharing]], [[explainable-ai|explainability]], and transparency described in each vignette. Acceptance was not uniform: the same features produced different judgments across roles and scenarios, and no single profile of [[trust|trust]] emerged. Perceived overall benefit mediated most effects: higher AI autonomy lowered perceived utility and justice for students and confidence for parents and teachers, while data-sharing settings and explanation influenced willingness mainly through perceived benefit and confidence. Because a feature that builds acceptance in one application can undermine it in another, the authors conclude that schools must calibrate AI autonomy and explanation to the specific use and stakeholder group rather than adopt one-size-fits-all rules. They frame these differences as evidence that acceptability is conditional on context, not a fixed property of a tool.

## Key Findings

1. **Acceptance varied by scenario and stakeholder.** In a vignette survey of 1,198 participants, students, parents, and teachers responded differently to grading, question-answering, tutoring, and emotion-support tools.
2. **Higher AI autonomy lowered confidence and fairness judgments.** Students rated more autonomous grading as less useful and less just; parents and teachers reported lower confidence when AI acted with greater autonomy.
3. **Perceived overall benefit was the main pathway to intention to use.** Global utility mediated the effects of agency, privacy, and explainability across groups and scenarios.
4. **Privacy mattered indirectly and meant different things to different groups.** Students linked privacy in the question-answering scenario to greater perceived benefit; teachers linked higher privacy in the emotion-support scenario to lower confidence.
5. **Explainability raised perceived benefit.** Teachers' explainability judgments in grading predicted global utility and usefulness; students' judgments in the emotion-support scenario predicted global utility and, indirectly, intention to use.
6. **Transparency and explainability worked through trust and utility.** Direct effects on intention to use were mostly not significant; low transparency was associated with greater perceived risk for parents and injustice for students.

## Four scenarios, four design levers

The study used an experimental vignette method. Focus groups, a literature review, and expert input informed four scenarios: Correct-AI (automated exam marking), Answer-AI (a course question-answering assistant), Tutor-AI (personalized content), and Emotion-AI (emotional support). Each vignette crossed agency, transparency, explainability, and privacy at high and low levels in a 2 × 2 × 2 × 2 design; each participant saw one scenario and one combination. The reported final sample was 1,198; valid responses included 608 students, 381 parents, 203 teachers, and 20 school directors, who were excluded from mediation analysis because of their small number. Analyses used regression and mediation models with 5,000 bootstrap samples.

## Agency, privacy, and the path through perceived benefit

Across groups, the four manipulations rarely predicted intention to use directly; the regression model accounted for about 1.5% of the variance. For students in Correct-AI, higher [[agency|AI autonomy]] was associated with lower global utility and lower perceived justice, both of which predicted intention to use. In Answer-AI, students' privacy judgments predicted greater global utility, which predicted intention to use. In [[affective-computing|Emotion-AI]], students' explainability judgments predicted global utility and, indirectly, intention to use; Tutor-AI produced no effects for students.

For parents, only Correct-AI produced significant paths: higher AI autonomy lowered confidence, and confidence predicted intention to use. For teachers, explainability in Correct-AI raised global utility and usefulness; in Answer-AI, agency lowered global utility while explainability raised it; in Emotion-AI, higher privacy lowered confidence. These judgments predicted intention to use. Global utility, justice, and confidence were the key mediators, with global utility predominant.

## Transparency, trust, and the case against a single policy

The authors emphasize that transparency and explainability did not act as direct levers; they built confidence and trust, and their meaning varied by stakeholder and scenario. Low transparency increased perceived risk for parents and perceived injustice for students. Teachers preferred less autonomous, more explainable systems, parents focused on whether AI could act responsibly and fairly in grading, and students were most sensitive to autonomy and justice.

The authors connect these findings to [[equity-in-ai-education|equity]]: reliance on private vendors and data-intensive classification could label students who do not succeed as poor prospects while resources flow elsewhere. They argue that AI could support an egalitarian distribution of resources if governed with attention to bias and marginalization. Context is decisive, so schools need application-specific policies, stakeholder-specific communication, and ongoing monitoring.

## What this means for practice

- **Instructors.** Keep a teacher in the loop for high-stakes judgments; show why a score or recommendation was produced, and do not assume explanation alone earns acceptance.
- **Administrators.** Review proposals scenario by scenario and ask which group bears the risk; for emotion-support tools, check whether privacy protections also reduce transparency and confidence.
- **Policymakers.** Require disclosure and explainability, but treat them as trust-building conditions, not substitutes for evidence of benefit and fairness; preserve oversight in sensitive uses.
- **Edtech developers.** Design for adjustable autonomy, validate value for each role, and give teachers and parents a clear view of data practices and decision rules.

## Limitations

- Cross-sectional vignettes capture stated intentions, not behavior in deployed systems, and mediation models assume causal ordering rather than test it longitudinally.
- Participants were self-selected from Quebec, prior AI experience was not measured, and the data predate current generative AI.
- Each participant saw one scenario; the 20 school directors were excluded from mediation, and teacher and director samples were small.
- Sample accounting is inconsistent: the abstract reports 1,198 participants while the valid-response table totals 1,212, so subgroup totals do not reconcile.

## Scope and open questions

The paper covers four education-specific scenarios and three main stakeholder groups in one Canadian province; it does not test learning outcomes, actual adoption, or directors' perspectives.

Open questions include whether global utility dominates in other cultures and age groups, how schools should balance privacy against transparency when AI supports emotional needs, and whether utility framing can be reconciled with equity goals.

## Citation

Karran, A. J., Charland, P., Trempe-Martineau, J., Ortiz de Guinea Lopez de Arana, A., Lesage, A.-M., Sénécal, S., & Léger, P.-M. (2025). [*Multi-stakeholder perspective on responsible artificial intelligence and acceptability in education*](https://doi.org/10.1038/s41539-025-00333-2). *npj Science of Learning, 10*, 44.
