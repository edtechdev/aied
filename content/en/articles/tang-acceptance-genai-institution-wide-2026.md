---
title: "Modeling Students' Acceptance of Generative Artificial Intelligence in Higher Education: Evidence From an Institution-Wide Initiative"
doi: "10.1002/fer3.70060"
created: "2026-12-13T08:54:10-05:00"
updated: "2026-12-15T05:55:00-05:00"
type: article
authors: ["Hengtao Tang", "Sicheng Wang", "Gareth Rees-White", "Yanfeng Xu", "Oz Ince", "Michael Stoeltzner", "Allison Byxbe", "Shan Qiao", "Omar Roy", "Gloria Washington"]
venue: "Future in Educational Research"
published: "2026"
evidence_context: educational
foundations: [theories-and-frameworks]
pedagogy: [student-experience]
technology: [generative-ai, technology-acceptance-model]
assessment: [self-report-measures]
methods: [quantitative-research]
institutions: [institutional-ai-infrastructure]
research_method: [structural equation modeling, survey]
discipline: [social sciences education]
level: [higher ed, undergraduate, graduate]
audience: [administrators, faculty developers, instructors, researchers]
page_kind: [evaluation]
sources: ['raw/papers/tang-acceptance-genai-institution-wide-2026.md']
confidence: high
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-13"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-14"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
connected_concepts: [technology-acceptance-model, student-experience, institutional-ai-infrastructure, academic-integrity, theories-and-frameworks, self-report-measures]
connected_articles: [teo-ai-adoption-tertiary-meta-analysis-2026, lu-genai-acceptance-disciplinary-contexts-2026, alrahmi-org-drivers-ai-adoption-he-2026, akbaba-nursing-ai-experiences-tam-2026]
---

> **Synthesis:** Tang et al. (2026) surveyed students who met [[generative-ai|generative AI]] in courses taught by [[teacher-role|faculty]] in a coordinated campus fellowship, to see what makes students willing to keep using it. Across nine fellows' courses at one [[higher-ed|university]], students rated the tools easy to use but only moderately useful for their learning, and the study's structural model found that usefulness carried more weight than convenience in their attitudes and their intention to use. Ease of use mattered mainly because it made the tools seem more useful; its direct link to attitude was not significant. The authors read that as a sign that [[usability-research|usability]] has become a baseline expectation, with students asking whether the tool adds value to their work. Because the design is one cross-sectional survey of [[self-report-measures|self-reported]] intention in one semester at a single university, it shows how these students' views fit together, not whether the fellowship changed them or whether stated intention becomes use.

## Key Findings

1. **Usefulness carried the strongest path to intention.** Students who believed generative AI improved their learning held more favorable attitudes and planned to use it more; usefulness was the strongest pathway in the model.
2. **Ease of use helped mainly by making the tool seem useful.** Students who found the tools easy to operate judged them more useful, and ease of use kept a small direct link to intention.
3. **Ease of use did not shift attitudes directly.** The direct path from ease of use to attitude was not significant, so convenience reached evaluation through perceived usefulness instead of on its own.
4. **Students found the tools easy but were only moderately convinced of their value.** Ease of use scored highest and varied least; usefulness, attitude, and intention sat lower, just above the middle of the scale.
5. **A coordinated program framed the exposure.** Students met generative AI in courses whose instructors had joined a structured teaching fellowship, rather than meeting it as an incidental tool.
6. **The design cannot show the fellowship caused these views.** The study surveyed students in one university for one semester, relied on self-report, and did not measure actual use.

## The setting and the survey

One university in the Southeastern United States created a "Teaching with AI" fellowship in spring 2024 and chose nine faculty members from a larger applicant pool. The fellows came from education, music, economics, and social work, and from professor to instructor, and each built [[generative-ai|generative AI]] into a course in a way that fit the subject. They sent the same anonymous survey to students in those courses.

The instrument was an adapted [[technology-acceptance-model|technology acceptance model]] scale covering four constructs on a seven-point range: perceived ease of use, perceived usefulness, attitude, and intention. After removing records that did not answer the acceptance items, the analysis covered the remaining students in the cohort. Most were sophomores or juniors, and most identified as white. Their average interest in AI and their rating of its importance for jobs sat between moderate and high, so the group was neither enthusiastic nor indifferent.

## What the model found

Students rated ease of use highest and gave it the narrowest spread. Usefulness, attitude, and intention were lower and closer together, just above the midpoint of the scale. So the group found the tools easy to operate without being equally sure the tools were worth using for coursework.

The structural model kept the familiar shape of the acceptance model. Ease of use predicted usefulness. Usefulness predicted both attitude and intention. Attitude predicted intention, and ease of use also had a small direct link to intention. The direct path from ease of use to attitude was the one relationship that did not hold up, and the model fit the data acceptably, though the authors treat one measurement index cautiously.

That pattern matters for how a program talks about its tools. A feature tour can show that the interface is friendly without changing what students think the tool is for. The path that carried the most weight ran through whether students believed the tool improved their learning, which is a judgment a course can inform by showing the tool at work on the actual task.

## Why ease of use may have stopped moving attitudes

The authors offer three explanations for the missing path. The first is a ceiling: almost everyone already finds generative AI easy to use, so ease has little room to explain differences in attitude. The second is mediation: ease may raise usefulness first, and the value a student then sees is what changes the evaluation. The third is that attitudes have other sources the model did not measure. The paper's literature review raises [[academic-integrity|academic integrity]], fairness, and acceptable use, and the authors note that perceived risk was never part of the model.

The institutional setting is the study's distinctive contribution to the [[theories-and-frameworks|acceptance literature]]. Earlier work often sampled one course or one tool; here exposure was coordinated across several courses in different fields, which the authors argue helps students see [[discipline-specific-aied|discipline-specific]] applications and form a usefulness judgment rather than a novelty reaction. The design cannot test that claim, and the authors say so: a single-group, single-semester survey does not isolate the effect of the fellowship.

## What this means for practice

- **Instructors.** Show how the tool improves a specific piece of work in your course before teaching features; usefulness, not a feature tour, is what predicts students' intention to use it.
- **Faculty developers.** Treat ease of use as a floor rather than a goal. Spend workshop time on assignment design and on helping students see what changed in their work.
- **Administrators.** Pair access and training with explicit guidance on integrity and acceptable use; the authors point to those concerns as missing from the model.
- **Instructional designers.** Build generative AI into tasks where its contribution is visible and course-specific, such as [[feedback|feedback]] cycles or [[worked-examples|worked examples]] in the discipline.
- **Researchers.** Move beyond stated intention to actual use and multi-course samples; this study supports the shape of the model, not the effect of the fellowship.

## Limitations

- One university, one semester, and nine fellows' courses; the design cannot separate the program's influence from the selection of faculty who applied.
- The design is cross-sectional and self-reported, which can inflate relationships and cannot show whether stated intention becomes sustained use.
- Students were nested within courses but that clustering was not modeled, and demographic variables were not entered as controls.
- Perceived risk, social influence, and institutional trust were not measured; the authors propose them as additions for a fuller account.
- The [[educational-measurement|measurement model]] fit acceptably but not uniformly, and one fit index sat above the usual guideline.

## Citation

Tang, H., Wang, S., Rees-White, G., Xu, Y., Ince, O., Stoeltzner, M., Byxbe, A., Qiao, S., Roy, O., & Washington, G. (2026). [Modeling Students' Acceptance of Generative Artificial Intelligence in Higher Education: Evidence From an Institution-Wide Initiative](https://doi.org/10.1002/fer3.70060). *Future in Educational Research*.
