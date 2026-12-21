---
title: "From policy to practice: a behaviour-analytic study of the EU AI Act in higher education"
created: "2026-12-21T09:07:36-05:00"
updated: "2026-12-21T09:07:36-05:00"
type: article
published: "2026-12-18"
authors: ["Andrew Davidson", "Marco Tagliabue", "Fabio Bento"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.2015408"
source_url: "https://doi.org/10.3389/feduc.2026.2015408"
evidence_context: educational
page_kind: [framework]
research_method: [policy analysis]
level: [higher ed]
audience: [administrators, policymakers, institutions, researchers]
foundations: [ai-education]
technology: [llm]
methods: [qualitative-research, ai-assisted-educational-research]
institutions: [governance, regulation, educational-policy-ai]
ethics: [legal-issues-and-risks]
sources: ["raw/papers/davidson-eu-ai-act-higher-education-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [governance, regulation, educational-policy-ai, legal-issues-and-risks, ai-assisted-educational-research, qualitative-research, llm]
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Davidson, Tagliabue, and Bento (2026) analyze selected provisions of the EU AI Act to show how the [[regulation|regulation]] assigns AI responsibilities to higher education institutions, and test whether a scripted [[llm|large language model]] workflow can reproduce their manual coding. Their behavior-analytic content analysis found that higher-education relevance is selective: high-risk duties depend on a system's intended use and classification conditions rather than on university AI use generally. The provisions link system providers and institutional deployers through information sharing, documentation, [[human-in-the-loop-ai|human oversight]], and assessment, producing records that can be reviewed later, often through delayed enforcement. In a second phase, a baseline model matched most manual entries but split them excessively (F1 0.323), while a target-aware configuration given the intended coding units reached 0.972 agreement across three runs. The authors present the framework as a basis for examining how institutions translate [[governance|AI governance]] into practice, not as evidence of observed institutional behavior.

## Key Findings
1. **Higher-education relevance is selective.** High-risk duties attach to educational AI uses such as admissions and exam monitoring, not to university AI use in general.
2. **Providers and institutions share responsibility.** The Act links supplier information and oversight design to deployer preparation, documentation, and impact assessment.
3. **Outputs make compliance reviewable later.** Records and assessments become conditions for review or enforcement, so consequences are often delayed.
4. **The Act's language is predominantly restrictive.** Risk, compliance, and enforcement terms outnumber enabling or benefit terms by roughly eight to one.
5. **A baseline LLM over-split the coding.** The initial model captured most manual entries but produced many extra entries, yielding an F1 of 0.323.
6. **Supplying the coding units changed alignment.** A target-aware configuration reached an F1 of 0.972 and identical scores across three runs.
7. **Legal text is not institutional practice.** The analysis models responsibilities and conditions, not observed behavior inside universities.

## What the study coded

The analysis examined Regulation (EU) 2024/1689 as published in the Official Journal on 12 July 2024, a text the authors note runs to 144 pages with 113 articles, 180 recitals, and 13 annexes. The first author selected provisions concerning high-risk educational uses and associated governance requirements, then manually coded them with a behavior-analytic adaptation of qualitative content analysis. Coding recorded responsible actors, required actions, antecedent conditions, immediate and delayed consequences, and aggregate products; the manual reference contained 36 entries. A lexical profile of the Act found 215 enabling or benefit matches, 862 risk or harm matches, and 909 compliance or enforcement matches, giving a ratio of approximately 8.2 to 1 restrictive to enabling language. In the second phase, a computer program submitted the selected provisions to an [[llm|LLM]] with written coding instructions and compared its entries with the researcher's manual reference.

## What the Act requires of institutions

Higher-education relevance arises mainly through Article 6(2) and Annex III point 3, which make education and vocational training systems high-risk by default when they are used for access or admission, evaluation of learning outcomes, assessment of the appropriate level of education, or monitoring prohibited behavior during tests. The exception in Article 6(3) then lets a provider claim the exception applies. Within this structure, providers must supply information and instructions so deployers can interpret outputs and use high-risk systems appropriately, and deployers must put organizational measures in place, assign [[human-in-the-loop-ai|human oversight]] to named persons with competence and authority, and carry out a data protection impact assessment or fundamental rights impact assessment where applicable. The authors trace this as a worked chain from supplier information through deployer assessment to a pre-use compliance package. Many consequences are delayed, arriving through subsequent review or enforcement rather than at the moment of use. Overarching duties are therefore selective in ways a general [[educational-policy-ai|institutional AI policy]] may not reflect.

## The AI-assisted comparison

The baseline configuration, run with one model and reasoning setting, produced 130 entries and matched 34 of the 36 manual entries (recall 0.944), but it also produced 19 unpaired entries and 121 splits. Counting each candidate match, precision was 34/174 = 0.195 and the F1 was 0.323. Many splits reflected finer division of actions than the manual coding: the researcher grouped several actions under one entry while the model recorded each separately. In a revised configuration the prompt supplied the legal reference, actor category, and description of the action for each intended entry, and the model was restricted to one entry per supplied target. That configuration reached precision, recall, and F1 scores of 0.972, with actor-category agreement of 1.000, and all three runs produced the same scores. The authors caution that because the model, reasoning setting, and instructions changed together, the comparison cannot isolate a prompting effect or establish independent legal accuracy; the identical summary scores do not guarantee reproducible coding decisions.

## What this means for practice

- **Administrators.** Inventory AI systems by intended use and high-risk classification before assuming a general university AI policy covers them.
- **Policymakers.** Write guidance that names who acts on supplier information, which assessments are required, and what records must be kept.
- **Institutions.** Assign human oversight to named roles with competence and authority, and keep the documentation that makes later review possible.
- **Researchers.** Extend the coding frame to the full Act and test empirically how institutions adapt the requirements in practice.

## Limitations

- Scope was limited to selected higher-education-relevant provisions; Article 4 on [[ai-literacy|AI literacy]] was considered but not coded.
- No second human coder was available, so the manual coding is a documented reference rather than an independently validated benchmark.
- The target-aware AI configuration was supplied with the intended coding units, and model settings differed between configurations, so it cannot isolate a prompting effect or establish legal accuracy.
- Three identical summary scores give limited evidence of consistency and do not guarantee reproducibility in future runs.
- The analysis examines legal text rather than observed institutional behavior, so the proposed organizational processes remain interpretations.

## Citation

Davidson, A., Tagliabue, M., & Bento, F. (2026). [*From policy to practice: a behaviour-analytic study of the EU AI Act in higher education*](https://doi.org/10.3389/feduc.2026.2015408). Frontiers in Education, 11, 2015408.
