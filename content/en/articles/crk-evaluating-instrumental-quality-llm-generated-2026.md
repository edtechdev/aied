---
title: "Evaluating the instrumental quality of LLM-generated assessment items"
created: "2026-12-20T18:02:36-05:00"
updated: "2026-12-20T18:02:36-05:00"
published: "2026-06-23"
type: article
authors: ["Igor Crk", "Eren Gultepe"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1837523"
source_url: "https://doi.org/10.3389/feduc.2026.1837523"
evidence_context: educational
page_kind: [evaluation]
research_method: [experiment]
methods: [quantitative-research, network-analysis]
discipline: [cs education]
level: [higher ed, undergraduate]
audience: [instructors, assessment designers, researchers, administrators, educational technology developers]
technology: [generative-ai, llm]
assessment: [assessment, assessment-validity, automated-question-generation, educational-measurement]
sources: ["raw/papers/crk-evaluating-instrumental-quality-llm-generated-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [academic-integrity, assessment, assessment-validity, automated-question-generation, cs-education, educational-measurement, generative-ai, higher-ed, human-in-the-loop-ai, llm, network-analysis, psychometrically-aware-ai, quantitative-research]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Crk and Gultepe (2026) tested whether multiple-choice questions written by an [[llm|LLM]], after expert [[assessment-validity|validation]], could serve as trustworthy [[assessment]] instruments beside human-authored items. In a third-year Operating Systems course, they paired instructor questions with [[generative-ai|generative AI]] questions from a zero-shot protocol and compared both on [[educational-measurement|psychometric]] indices of difficulty, discrimination and reliability. They also applied [[network-analysis|network]] methods to test whether LLM items reproduced the same latent knowledge structure, extending [[quantitative-research|quantitative]] item statistics. Across two cohorts, the item types were indistinguishable on every traditional index, and the networks did not differ significantly. LLM items had a slightly lower success rate and were somewhat less likely to be weak discriminators; neither type tracked project performance. They conclude that [[automated-question-generation|automated question generation]] is viable when every item passes human validation, while cautioning that the evidence comes from one course, one model, and a ceiling-prone sample.

## Key Findings

1. Expert-validated zero-shot LLM items matched the instructor items they were paired with on difficulty, with both sets answered correctly most of the time.
2. Both item types discriminated weakly between high and low performers, which the authors attribute to ceiling effects rather than authorship.
3. LLM and human items showed equivalent internal consistency and similar item-level reliability.
4. Network analysis detected comparable latent structures in both sets, with questions grouping by course sequence and students by achievement.
5. LLM items were somewhat less likely than human items to fall below the discrimination threshold, though the comparison rests on a small topic sample.
6. Neither item type predicted performance on related programming projects, so multiple-choice scores and project work appear to measure different knowledge.

## How the items were generated and tested

The setting was an 8-week, synchronous online, third-year [[higher-ed|undergraduate]] Operating Systems course offered in two successive summer terms. The 2024 cohort contributed 25 students and the 2025 cohort 17, for 42 students and 35 items: 21 human-authored and 14 LLM-authored. One human-authored item was later excluded from the psychometric analysis because of an invalid correlation coefficient. Each human item was paired with a generated counterpart on the same topic, using ChatGPT 4.0 and a single zero-shot prompt. Every generated item had to pass a two-step review by three subject matter experts, a [[human-in-the-loop-ai|human-in-the-loop]] safeguard built on multiple-choice writing guidelines. Failed items were abandoned and the prompt was issued again, without iterative refinement, to avoid steering the model toward the instructor's wording. Students were randomly assigned the human or generated version, blinded to condition, and both counted equally toward the grade. Fresh items are needed continuously to protect [[academic-integrity|academic integrity]], and item writing is slow.

## What the psychometric comparison found

Both item sets were easy. Human-authored items had a mean difficulty of 86% correct, LLM-authored items 82%, a difference that was not statistically significant (T = .46, p = .65). Because most students answered correctly, little variance remained to discriminate. The Discrimination Index averaged .10 for human items and .09 for generated items, effectively identical (T = .13, p = .90). Only 7 human-authored and 6 LLM-authored items cleared the threshold for good discrimination. Corrected point-biserial correlations and the Item Reliability Index likewise showed no significant difference (T = .04, p = .97; T = .10, p = .92).

By item, 44.4% of LLM items (4/9) and 61% of human items (11/18) would be deemed poor discriminators. The authors treat that advantage cautiously; the denominator is small and the topic single. Krippendorff's alpha was moderate for both sets (0.695 human, 0.734 LLM). Neither set predicted final course grade strongly (p = .26 for the difference), and neither tracked topic-specific projects: 10 of the 17 human item-project pairs and 4 of the 6 LLM pairs were negatively correlated.

## Latent structure and what the study adds

Treating questions and students as nodes, the authors built separate graphs for each condition, detected communities, and tested for differences. The human question network had four factors (modularity 0.544) and the human student network four (0.619); the generated question network had three factors (0.477) and the generated student network five (0.635). Questions clustered by course sequence and students by overall achievement. Network Comparison Tests found no significant structure or strength differences for student or question networks (p = .069, .62, .14 and .059).

This is the strongest evidence that generated items reproduce dependency structure among items and learners, not just average difficulty. It positions the work as [[psychometrically-aware-ai|psychometrically aware]] evaluation rather than perception research. The authors contrast their discard-on-failure protocol with iterative refinement of ambiguous items, which may have made generated questions easier. Earlier work by the team found lower scores on LLM items despite students not noticing authorship, a gap attributed to instructor wording. Psychometric equivalence does not settle that performance question; it concerns structural behavior under strict validation.

## What this means for practice

- **Instructors.** Pair generated items with your own on the same topic, validate stems and distractors, and discard bad items instead of prompting until they pass.
- **Assessment designers.** Keep difficulty, discrimination and item-reliability checks in the item bank; treat ceiling effects as a reason to revise items.
- **Researchers.** Add network comparison to traditional item analysis when testing generated assessments, and report exclusions such as zero-variance items.
- **Administrators.** Treat validated zero-shot generation as a way to cut item-writing workload, with expert review per item.
- **Educational technology developers.** Build a validation checklist and rejection log into generation tools so failed items trigger fresh prompts and leave an audit trail.

## Limitations

- One third-year Operating Systems course at one university, 42 students across two cohorts; generalization beyond [[cs-education|computer science]] is untested.
- Only 14 LLM-authored and 21 human-authored items remained after validation; several human items never received an acceptable counterpart.
- High difficulty and ceiling effects compressed variance, weakening the test of item quality.
- One model (ChatGPT 4.0), one zero-shot protocol and multiple-choice items only.
- The 2024 cohort data came from an earlier study, and network analyses required imputation for unmatched responses.

## Citation

Crk, I., & Gultepe, E. (2026). [Evaluating the instrumental quality of LLM-generated assessment items](https://doi.org/10.3389/feduc.2026.1837523). Frontiers in Education, 11, 1837523.
