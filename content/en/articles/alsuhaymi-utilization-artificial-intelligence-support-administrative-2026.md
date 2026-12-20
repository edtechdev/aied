---
title: "Utilization of Artificial Intelligence to support administrative decision-making in special education institutions in Saudi Arabia: perceptions of principals, supervisors, and teachers"
created: "2026-12-20T17:23:34-05:00"
updated: "2026-12-20T17:23:34-05:00"
published: "2026-08-03"
type: article
authors: ["Abdulaziz Alsuhaymi", "Mahmoud Mohamed Eltantawy"]
venue: "Frontiers in Artificial Intelligence"
doi: "10.3389/frai.2026.1825189"
source_url: "https://doi.org/10.3389/frai.2026.1825189"
evidence_context: educational
page_kind: [evaluation]
research_method: [survey]
methods: [quantitative-research]
level: [k 12, special education]
audience: [administrators, instructors, policymakers, researchers]
foundations: [ai-literacy]
technology: [technology-acceptance-model]
ethics: [privacy]
institutions: [governance, regulation]
sources: ["raw/papers/alsuhaymi-utilization-artificial-intelligence-support-administrative-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [administrator, ai-literacy, educational-policy-ai, governance, human-in-the-loop-ai, k-12, privacy, quantitative-research, regulation, special-education, teacher-ai-competency, technology-acceptance-model]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Alsuhaymi and Eltantawy (2026) surveyed principals, supervisors, and teachers in public special education [[k-12|schools]] in Riyadh to learn how they view AI as a support for administrative decision-making, and whether those views vary by professional role, experience, or AI-related training. The design is a descriptive cross-sectional [[quantitative-research|survey]] of a convenience sample, read through the [[technology-acceptance-model|Technology Acceptance Model]] as a partial interpretive lens rather than a tested causal model. Respondents rated the importance and usefulness of AI in administrative work highly, while the ethical considerations dimension scored low and the overall evaluation landed at a moderate level. Views of AI-supported decision-making were moderate, casting AI as a complementary resource that operates under human oversight. Perceptions differed by [[ai-literacy|AI-related training]] but not by role or years of experience. The qualification matters: these are self-reported perceptions from one urban region, so they describe beliefs about [[privacy|privacy]], [[governance|governance]], [[regulation|regulatory safeguards]], and decision quality rather than any observation of how AI is actually used.

## Key Findings
1. Respondents rated the importance and usefulness of AI for administrative work at a high level.
2. The ethical acceptability of AI use received a low rating, signaling limited confidence in the safeguards and conditions for responsible use.
3. Views of AI-supported decision-making were moderate, with AI treated as an aid to professional judgment rather than a substitute for it.
4. Perceptions did not differ significantly by professional role.
5. Perceptions did not differ significantly by years of experience.
6. Respondents who had completed more AI-related training held more favorable overall perceptions than those with fewer than three courses, while the two higher-training groups did not differ from each other.

## The gap between usefulness and ethical confidence

The three dimensions disagree, and the gap is the central result. The importance dimension, which the authors map onto perceived usefulness, averaged M = 3.96 (SD = 0.54). Agreement was strongest that AI streamlines administrative tasks (M = 4.12), improves knowledge management (M = 4.11), works alongside a human element (M = 4.05), and facilitates accurate decisions (M = 4.03); predictive analytics drew least (M = 3.65).

The ethical considerations dimension averaged M = 2.38 (SD = 0.52), a low level in the study's bands. All items were positively worded, so a low mean means low confidence that AI meets the stated condition. Respondents doubted that AI preserves professional relationships, human interaction, and empathy (M = 2.24), upholds core ethical principles (M = 2.27), or reduces the influence of workplace social pressures (M = 2.27). Ethical and contextual concerns therefore act as surrounding conditions on acceptance: a tool that [[human-in-the-loop-ai|accepts a human in the loop]] can still be judged untrustworthy.

The decision-making dimension averaged M = 3.07 (SD = 0.58). Respondents agreed most that AI-driven decisions may reach a high standard (M = 3.50) and save time (M = 3.46), and least that decision-makers keep accountability (M = 2.54) or that decisions are fair and equitable (M = 2.54).

## Training exposure separates groups where role and tenure do not

Kruskal-Wallis tests were used because distributions departed from normality. Professional role produced no significant difference, H(2) = 4.286, p = 0.117. Years of experience also produced no significant difference, H(2) = 2.249, p = 0.325. AI-related training did, H(2) = 9.282, p = 0.010, with mean ranks rising from 70.84 for fewer than three courses, to 91.86 for three to five courses, to 97.82 for more than five.

Pairwise Mann-Whitney tests with Holm correction located the difference. Both higher-training groups outscored the lowest group, U = 1181.500, Z = −2.384, Holm-adjusted p = 0.034 for three to five courses, and U = 1203.500, Z = −2.766, Holm-adjusted p = 0.018 for more than five. The two higher groups did not differ, U = 1537.500, Z = −0.789, Holm-adjusted p = 0.430. The pattern looks like a threshold rather than a gradient: the authors suggest the quality and practical relevance of training may matter more than the number of courses.

## A descriptive instrument in a policy context

The survey grew from 26 items to 24 after a panel of four experts removed two, then to 23 after a pilot with 14. Exploratory factor analysis on the sample of 173 supported three factors, accounting for 49.499% of the variance, with a Kaiser-Meyer-Olkin value of 0.818; internal consistency was 0.900, 0.775, and 0.703 for the dimensions and 0.787 overall. The theory is used loosely: perceived ease of use was never operationalized and no structural model was estimated. Administrative decisions in these schools allocate services to students with disabilities, which is why [[administrator|school administrators]] in [[special-education|special education]] face them under Saudi Vision 2030 and the regulatory frameworks of the Saudi Data and Artificial Intelligence Authority, the [[educational-policy-ai|policy context]] the authors invoke.

## What this means for practice

- **Administrators.** Treat AI outputs as draft support for scheduling and records, with documented human review and named accountability for decisions affecting students.
- **Institutions.** Pair any pilot with explicit safeguards for privacy, fairness, and legal compliance, and evaluate those criteria before expanding use.
- **Policymakers.** Fund practice-oriented training on administrative applications, ethics, and data protection rather than counting course completions.
- **Faculty developers.** Build [[teacher-ai-competency|AI-related competence]] at the lowest exposure level first; the data show no added benefit from more courses.
- **Researchers.** Repeat the survey in rural and less-resourced regions and test with a confirmatory model what the exploratory structure only suggests.

## Limitations

- Convenience sampling in one urban region limits generalization; the authors note Riyadh has stronger digital infrastructure than many other areas.
- All measures are self-reported, and no observation of actual AI use or decision quality was collected.
- The instrument rests on exploratory factor analysis only, with no confirmatory analysis and an expert panel of four.
- The pilot checked clarity and feasibility, not psychometric properties, and overlap among domains cannot be ruled out.
- Years of experience were grouped coarsely, and the cross-sectional design rules out causal claims about training.

## Citation

Alsuhaymi, A., & Eltantawy, M. M. (2026). [Utilization of Artificial Intelligence to support administrative decision-making in special education institutions in Saudi Arabia: perceptions of principals, supervisors, and teachers](https://doi.org/10.3389/frai.2026.1825189). Frontiers in Artificial Intelligence, 9, 1825189.
