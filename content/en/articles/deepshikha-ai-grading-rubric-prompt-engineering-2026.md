---
title: "Improving AI-assisted grading reliability through explicit rubric and prompt engineering"
created: "2026-11-20T09:15:00-05:00"
updated: "2026-12-02T14:10:00-05:00"
type: article
published: "2026"
doi: "10.3389/feduc.2026.1968847"
sources: ['raw/papers/deepshikha-ai-grading-rubric-prompt-engineering-2026.md']
confidence: medium
evidence_context: educational
page_kind: [evaluation]
research_method: [experiment]
discipline: [engineering education]
level: [graduate]
audience: [instructors]
pedagogy: [mastery-learning]
technology: [llm, generative-ai]
assessment: [rubrics, automated-assessment, summative-assessment]
methods: [quantitative-research]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-02"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Deepshikha and Singh (2026) ask whether disagreement when a model marks student work comes from the model or from how the assessment was specified. They re-marked the complete cohort of 40 graduate electrochemical energy storage laboratory reports with GPT-5 under two configurations: an original [[rubrics|rubric]] and prompt allowing implicit inference and compensatory partial credit, then a revised rubric and zero-assumption prompt with quantified error hierarchies and evidence rules. Agreement with the single educator reference rose from 0.818 to 0.928 in absolute terms, the mean gap fell from +1.625 to +1.041 marks, and reports differing by more than 10 marks dropped from four to none. Rubric and prompt changed together, calibration used the same reports, and one marker set the reference, so this is in-sample concordance, not validity.

## Key Findings

1. **Rewriting the specification moved agreement, with the model held constant.** The same GPT-5 configuration marked the same 40 reports twice and only the rubric and prompt differed; absolute agreement moved from the good band into the excellent band, and the average gap between AI and educator marks narrowed by 0.584 marks.
2. **The tail of large errors disappeared.** Four reports before calibration differed by more than 10 marks, including one 18 marks below the educator and three between 16 and 18 above; afterwards none did, and the largest gap was 8 marks.
3. **Case-level scatter, not average bias, was the main problem.** The spread of the 40 paired differences contracted from 6.531 to 4.368 marks while the average direction of the gap barely moved.
4. **Leniency at the bottom and severity at the top went away.** Differences were related to score level before calibration and unrelated afterwards, matching the AI distribution's convergence toward the educator's spread.
5. **Rank order improved alongside mark levels.** The model reproduced the educator's ordering of the reports more closely after calibration, so the gain was not merely a shift in the average.
6. **The added rules were concrete.** Calculation errors drew penalties of 20% to 40%, incorrect formulas at least 50%, missing components zero marks, and comparative claims without numerical support were capped at 40%.
7. **Residual disagreement remained consequential.** Several calibrated reports still differed by more than 5 marks, enough to matter for a student sitting near a pass or progression boundary.

## What reliability means when a model grades

Reliability in this study is narrow and technical: consistency between [[automated-assessment|AI-assisted grading]] and educator-assigned scores, examined as linear association, rank ordering, absolute agreement, and the spread of paired differences. That is a different question from [[assessment-validity|validity]], which asks whether the marks support defensible interpretations about what students learned. Rubric research has drawn the distinction for decades: analytic rubrics with exemplars can raise scoring consistency without guaranteeing that the scoring is right. The distinction matters more, not less, when the scorer is a model, because a system can reproduce a marker's pattern while sharing that marker's blind spots.

Laboratory reports sharpen the problem. Marking them requires holding several things at once — conceptual understanding, numerical accuracy, unit consistency, appropriate use of experimental data, and disciplinary conventions about evidence — while exercising tacit judgment about whether a computational slip invalidates a conclusion or where borderline work sits relative to a pass threshold. None of that tacit knowledge arrives with the prompt. The study therefore treats reliability as a property of the whole marking arrangement: the criteria, the evidence requirements, the model, and the human reference against which the model is checked. A model that correlates well across a cohort can still be wrong on the script that decides a grade.

## Which rubric and prompt features moved agreement

The first configuration paired a criterion-referenced rubric with qualitative descriptors and a standing instruction to apply high academic standards. It permitted implicit inference and compensatory partial credit, so a correct formula could absorb a calculation error, polished presentation could outscore stronger science, and an omitted compulsory section could be recovered elsewhere. The surface statistics looked respectable, but four reports diverged by more than 10 marks, and the model was lenient on weak work and severe on strong work.

The revision changed three things at once. It quantified an error hierarchy: calculation errors cost 20% to 40%, incorrect formulas at least 50%, and missing components the whole allocation. It tied credit to demonstrated evidence, so marks required explicit reasoning and comparative claims without numerical support were capped at 40%. And it replaced inference with a zero-assumption [[prompt-engineering|prompt]]: allocate within anchored bands, apply penalties in a fixed order, never supply a step the student did not write. Bands around the pass boundary were tightened, mandatory outcomes such as the LED series calculation gained priority, and conflicting evidence was flagged rather than averaged away. The calibrated distribution came much closer to the educator's spread, and the proportional bias disappeared. Because the rubric and prompt changed together, the study cannot say which feature carried the gain.

## How the comparison against human graders was set up

The design is within-subjects. Forty anonymized reports from one graduate Electrochemical Energy Storage Systems module, the complete cohort, were marked once by an experienced educator and once by GPT-5 under each configuration. The educator's marks came from the original module assessment, completed before the retrospective AI analysis, and the outcomes, task, scripts, and reference marks stayed fixed. The AI marked each report in a separate session with a uniform prompt, with no repeated runs.

Agreement was assessed several ways: Pearson and Spearman correlations, paired effect size, an intraclass correlation with absolute agreement, Bland–Altman limits, and a sensitivity analysis excluding gaps above 10 marks. Excluding those four raised the pre-calibration intraclass correlation to 0.904, showing how much the tail drove the summary; after calibration no case met the threshold, so estimates were unchanged. The authors also read the discrepant cases qualitatively to decide what to fix.

Two features limit what the comparison can claim. The revised rubric was written after inspecting discrepancies in the same 40 reports, so the result is an in-sample evaluation rather than validation on unseen work. With only one educator's marks available, the reference's own reliability could not be estimated, leaving open whether the AI converged on a good marker or merely this one.

## What a department should adopt before trusting AI marks

Treat the rubric and prompt as part of the assessment instrument rather than as setup detail. That means writing the error hierarchy before the first model run, anchoring performance bands explicitly, naming which evidence earns credit, and deciding in advance which omissions cannot be compensated. It also means recording the specification version used for each batch, so that a mark can be traced to the rules that produced it. The study's practical claim is that this specification work is where the leverage sits, not in shopping for a different model.

The workflow should also keep a human decision point, which is the core of any [[human-in-the-loop-ai|human-in-the-loop]] workflow. Aggregate agreement does not protect the student whose report sits two marks from a classification boundary, and the calibrated condition still left several reports more than 5 marks apart. A department can route boundary cases, large discrepancies, and reports with conflicting evidence to an educator while letting the model handle the routine middle. Before extending that arrangement to summative decisions, it needs evidence the study does not provide: a held-out cohort, at least two independent markers to establish human reliability, and repeated model runs to measure stochasticity. Until then the defensible use is decision support under supervision, with the educator accountable for the mark.

## What this means for practice

- **Instructors.** Write the penalty schedule and evidence rules before the first AI run, and require the model to mark only what the student demonstrably wrote rather than inferring missing steps.
- **Assessment designers.** Anchor each band to specific evidence and give compulsory components their own allocation, so a strong section cannot compensate for an absent one.
- **Administrators.** Fund rubric and prompt calibration as assessment-design work with educator time attached, and treat model choice as secondary to specification quality.
- **Quality assurance staff.** Require human review of scripts near pass, progression, or classification boundaries, of large AI-educator gaps, and of cases where the rubric evidence conflicts.
- **Researchers.** Validate any calibrated configuration on a held-out cohort with multiple independent markers before claiming reliability beyond the calibration sample.

## Limitations

- **One module, one cohort, one model, one marker.** Forty reports from a single graduate engineering module marked by GPT-5 against one educator's marks; generalization to other disciplines, levels, and models is untested.
- **In-sample calibration.** The revised rubric and prompt were developed after examining discrepancies in the same 40 reports later used for evaluation, so the improvement may partly reflect fitting to this dataset.
- **Combined manipulation.** Rubric and prompt changed simultaneously, so the study cannot separate the effects of error hierarchies, band anchors, evidence rules, and the zero-assumption instruction.
- **No human reliability estimate.** Only one educator's marks were available, so the reference standard's own consistency is unknown and agreement with it is not evidence of validity.
- **Single AI run per report.** Each report was marked once per condition, leaving model stochasticity unmeasured and the stability of the calibrated marks unknown.
- **Agreement, not consequences.** The study evaluates score correspondence, not whether the marks represent intended learning outcomes or produce fair decisions for individual students.

## Citation

Deepshikha, D., & Singh, N. (2026). [*Improving AI-assisted grading reliability through explicit rubric and prompt engineering*](https://doi.org/10.3389/feduc.2026.1968847). Frontiers in Education, 11. https://doi.org/10.3389/feduc.2026.1968847
