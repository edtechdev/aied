---
title: "AI readiness and indirect associations between AI literacy, TPB-based GAI antecedents, and behavioral intention to use generative AI among undergraduate nursing students: a cross-sectional study"
created: "2026-12-02T13:05:00-05:00"
updated: "2026-12-15T15:30:00-05:00"
type: article
published: "2026-11-25"
doi: "10.3389/fpsyg.2026.1992213"
sources: ['raw/papers/wang-ai-readiness-nursing-tpb-intention-2026.md']
confidence: medium
evidence_context: educational
page_kind: [evaluation]
research_method: [survey]
level: [undergraduate]
audience: [instructors, curriculum designers, medical educators, researchers, administrators]
pedagogy: [theory-of-planned-behavior]
technology: [generative-ai, technology-acceptance-model]
assessment: [self-report-measures]
methods: [quantitative-research]
foundations: [ai-literacy]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-02"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Wang and colleagues surveyed 650 [[undergraduate-education|undergraduate]] [[nursing-education|nursing students]] at one Chinese university and fitted two separate adjusted mediation models — one running from [[ai-literacy|AI literacy]] to intention to use [[generative-ai|generative AI]], the other from a composite of [[theory-of-planned-behavior|theory of planned behavior]] antecedents — each with AI readiness as the intervening variable. Both predictors were associated with intention directly and through readiness, but the pathways are unequal: readiness carried a substantial share of the literacy association and only a sliver of the belief-driven one. Because the design measures stated intention once and never observes use, it describes a plausible route to intention, not evidence that readiness or literacy changes practice.

## Key Findings

1. **Readiness carries a third of the literacy pathway.** AI readiness accounted for 37.5% of the total association between AI literacy and intention — the one indirect pathway in the study large enough to argue for a [[curriculum-design|curriculum]] that builds preparedness rather than knowledge alone.
2. **The same mediator barely touches the belief pathway.** For the composite of attitude, subjective norms and perceived behavioral control, readiness carried 4.2% of the total association, so almost all of that association reached intention without passing through readiness.
3. **Beliefs outweighed knowledge.** The composite's direct association with intention was far larger than literacy's, and attitude was the strongest single correlate of intention anywhere in the data.
4. **Students wanted AI more than they felt able to use it.** 83.7% wanted AI content added to the curriculum and 85.5% were interested in the technology, yet perceived behavioral control scored lowest of the three antecedents at 15.03 of a possible 21.
5. **The composite did not survive being taken apart.** Modeled separately, none of the three antecedents showed a significant indirect association through readiness — a result the authors treat as a warning that the aggregate finding is partly an artifact.
6. **Experience without instruction.** 92.0% had used AI tools and 22.9% used them daily, but 84.9% had taken no AI-related course, so the sample was teaching itself a clinical technology with no one checking how.
7. **Small associations in a large sample.** 650 of 693 returned questionnaires were valid, and the authors state plainly that at this sample size statistical significance is cheap: the indirect associations are small in absolute terms and should not be read as a strong mechanism.

## Why nursing is a distinct AI-readiness case

Nursing students meet AI twice over — as learners who may use it for coursework, and as future clinicians whose use lands in a record that other staff act on. The second exposure is what separates [[nursing-education|nursing education]] from the general run of adoption research. The sample here is 650 students at Guangdong Pharmaceutical University, mean age 20.19, 80.8% female, with second-years the largest group at 37.7%. Almost all had already used AI tools (92.0%), 50.2% at least weekly without using them daily and 22.9% every day, but 84.9% had no AI-related coursework behind that use. Competence was therefore self-taught and unexamined by the program. A nursing curriculum is also licensed, sequenced and crowded: adding AI content means displacing clinical hours, not filling a gap. That makes readiness in this setting something more specific than enthusiasm. It is the confidence to use a tool whose errors are costly, and 83.7% of students said they wanted it in the curriculum — demand was never the constraint.

## What the theory of planned behavior contributes

[[theory-of-planned-behavior]] holds that intention follows attitude, subjective norms and perceived behavioral control. The authors aggregated the three into an eleven-item composite with a possible range of 11–77, on the defensible statistical ground that the dimensions correlated between 0.658 and 0.733 and that variance inflation factors stayed below 1.71. The means show where the sample sits: attitude 20.74, subjective norms 20.04, perceived behavioral control 15.03, composite 55.82. Attitude also correlated with intention at 0.840, against 0.672 for norms, 0.654 for control and 0.505 for literacy. Perceived behavioral control is the term closest to anything a program can teach, because the theory ties it to past experience and anticipated obstacles, and it was the lowest of the three. The authors read that as students who accept that AI matters professionally while doubting they can use it competently, which fits a cohort where 84.9% had no coursework. The aggregation carries a cost: it hides which belief is doing the work, and their own sensitivity analysis shows the three do not behave alike.

## What readiness changed in the indirect paths

The model is simple and the coefficients are small. Literacy was associated with readiness at 0.076 and the composite at 0.082; readiness was associated with intention at 0.162. The indirect associations were 0.012 (95% CI [0.005, 0.020]) from literacy and 0.013 (95% CI [0.006, 0.022]) from the composite, against total associations of 0.032 and 0.310 and direct associations of 0.020 and 0.297. Adjusting for year of study, prior AI courses, use frequency, research experience and interest left both indirect paths at 0.010. Read through the [[technology-acceptance-model|technology acceptance model]], the pattern is a cognitive route and an affective one: literacy supplies the judgment about what the tool is good for and reaches intention partly by making a student feel prepared, while attitude and control reach intention almost directly. The authors' own compression of this is that cognitive skill is necessary but not sufficient, and readiness is the proximal state that converts it. Their audit of the composite undercuts the second path: with the three antecedents entered separately, attitude's indirect association was 0.019 (95% CI [−0.002, 0.041]) and control's was −0.006 (95% CI [−0.017, 0.001]), neither distinguishable from zero.

## What a nursing program should do before clinical placement

The practical sequence the study supports runs from literacy to supervised rehearsal to placement, not from enthusiasm to placement. Students arrive already using these tools, so the first job is not introduction but inspection: what the model is good for, where it fabricates, what a defensible use looks like in a care record. The second job is building perceived control, which was the weakest antecedent and the one most amenable to structured practice. The authors propose scenario-based AI training embedded in core nursing courses and clinical internships, and are careful to label that a proposed implication rather than something they tested. A program can act on the shape of it without overreading the coefficients: give students de-identified cases, a checking routine and a named clinician accountable for the output, then move to placement with the routine already habitual. Measure readiness alongside knowledge, because an AI literacy quiz will not detect the control gap this sample shows. And keep the outcome honest: this study measured intention, not use, so a program that raises intention has not yet changed practice and should measure the documented behavior it cares about.

## What this means for practice

- **Instructors.** Spend curriculum time on supervised, de-identified AI use with a checking routine rather than on persuasion, since 83.7% of students already want the content and the weakest link is confidence in use.
- **Curriculum designers.** Treat AI readiness as a teachable intermediate outcome and build it into core courses before placement; the literacy association ran through readiness, and literacy alone left most of its association unexplained.
- **Medical educators.** Assess perceived behavioral control directly when sequencing clinical preparation, because a cohort that scores high on attitude and low on control will look ready on a satisfaction survey and hesitate at the bedside.
- **Administrators.** Fund AI content by reallocating clinical-theory hours rather than adding an elective, since 84.9% of students had no coursework and self-taught use is already happening unsupervised.
- **Researchers.** Stop treating intention as a proxy for use in this population; the next study needs observed or logged AI behavior in placement, measured after the readiness intervention it claims to test.

## Limitations

- **Cross-sectional, single time point.** Direction was fixed by theory, so readiness causing literacy is not excluded, and nothing here establishes temporal precedence.
- **Two separate models.** Because each predictor was adjusted for the other in its own model, the 37.5% and 4.2% shares cannot be compared, and the paper says so twice.
- **Shared instrument, shared variance.** The GAI-BIFS supplied both the antecedents and the outcome, so every variable is a [[self-report-measures|self-report measure]] collected in one sitting; attitude correlated with intention at 0.840 and the discriminant-validity check failed for that pair (0.932), which plausibly inflates the direct path.
- **One university, convenience sample.** 650 valid responses of 693, 80.8% female, recruited through class group chats at a single institution in Guangzhou; nursing students elsewhere may differ.
- **A six-item readiness measure with no cut-offs.** All scores are reported descriptively, so "high" and "low" readiness are relative to this sample rather than to a validated threshold.
- **The sensitivity analysis undercuts the headline.** No individual TPB dimension showed a significant indirect association, leaving the composite result vulnerable to the charge that it is an artifact of aggregation.

## Citation

Wang, Z., Li, J., Chen, B., Wang, S., Zhu, S., Zhai, Z., Zhang, R., Wang, L., Huang, L., & Luo, A. (2026). [*AI readiness and indirect associations between AI literacy, TPB-based GAI antecedents, and behavioral intention to use generative AI among undergraduate nursing students: a cross-sectional study*](https://doi.org/10.3389/fpsyg.2026.1992213). Frontiers in Psychology, 17. https://doi.org/10.3389/fpsyg.2026.1992213
