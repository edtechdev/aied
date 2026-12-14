---
title: "Modeling Students' Acceptance of Generative Artificial Intelligence in Higher Education: Evidence From an Institution-Wide Initiative"
doi: "10.1002/fer3.70060"
created: "2026-12-13T08:54:10-05:00"
updated: "2026-12-14T18:05:00-05:00"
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
connected_concepts: [technology-acceptance-model, student-experience, institutional-ai-infrastructure, academic-integrity, theories-and-frameworks, self-report-measures]
connected_articles: [teo-ai-adoption-tertiary-meta-analysis-2026, lu-genai-acceptance-disciplinary-contexts-2026, alrahmi-org-drivers-ai-adoption-he-2026, akbaba-nursing-ai-experiences-tam-2026]
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-14"
    agent: hermes-agent

---

> **Synthesis:** Tang and colleagues (2026) set a [[technology-acceptance-model|technology acceptance]] study inside a coordinated institutional program rather than a single course. Ten authors at the University of South Carolina report on 189 students taught by nine faculty fellows in a "Teaching with AI" fellowship, surveyed in fall 2024 after the fellows had integrated [[generative-ai|generative AI]] into their courses. The structural model reproduces the canonical acceptance chain with one instructive break: perceived usefulness strongly predicts both attitude and intention, perceived ease of use predicts usefulness and intention, and the direct path from ease of use to attitude is not statistically significant. The authors read that break as evidence that easy is now the baseline and that students form [[student-experience|evaluations]] of these tools on the value they add to learning, not on how little effort they demand. Because the design is cross-sectional, single-institution, and self-reported, it establishes the shape of the relationships among students in this program without showing that the fellowship caused them.

## Key Findings

1. **Usefulness, not convenience, carries the model.** Students who believed generative AI improved their learning held more favorable attitudes and intended to use it more, and that usefulness pathway accounted for the strongest links in the model.
2. **Ease of use still mattered, but indirectly.** Students who found the tools easy to operate judged them more useful, and ease of use retained a small direct effect on intention, so usability is a supporting condition rather than the driver.
3. **Ease of use did not shift attitudes directly.** The path from ease of use to attitude was not statistically significant, which breaks the textbook TAM sequence and points to usefulness as the route through which usability reaches evaluation.
4. **Students were already comfortable; they were less convinced of value.** Ease of use averaged highest of the four constructs and varied least, while usefulness, attitude, and intention clustered lower, just above the midpoint of the scale.
5. **The program, not a single classroom, framed the exposure.** Faculty across education, music, economics, and social work had built AI into their courses through a structured fellowship, so students met AI as an intentional instructional resource rather than an incidental tool.
6. **The sample is one institution and one semester.** A cross-sectional, self-reported survey of students nested in nine fellows' courses, with no measure of actual use, so the findings describe acceptance among these students, not the effect of the initiative.

## The campus, the fellows, and the survey

The setting is a single university in the Southeast of the United States. In spring 2024 it created a "Teaching with AI" fellowship and selected nine faculty members from a larger applicant pool, spanning education, music, economics, and social work and ranks from professor to instructor. Fellows integrated AI into their courses and distributed a Qualtrics survey to students in those AI-integrated classes during fall 2024, under IRB approval and with voluntary, anonymous participation.

The survey drew 205 responses and retained 189 after removing records that did not answer the acceptance items. The respondents were 86 male and 98 female, with one non-binary student and two who declined to answer, and 144 identified as white. Most were juniors (93) or sophomores (67), alongside 20 seniors, two freshmen, five master's students, and one doctoral student. Their average interest in AI was 3.10 on a five-point scale (SD = 0.92) and their rating of AI's importance for jobs or internships was 3.57 (SD = 0.96), so the group entered the courses neither enthusiastic nor indifferent.

The instrument is an adapted [[self-report-measures|self-report]] acceptance scale of 13 items on a seven-point Likert scale, covering perceived ease of use, perceived usefulness, attitude, and intention, with wording adjusted for AI in coursework. Internal consistency was good for all four constructs: ease of use at α = 0.84 and ω = 0.85, usefulness at 0.88 and 0.88, attitude at 0.89 and 0.90, and intention at 0.87 and 0.87.

## What the structural model shows

Descriptively, ease of use was the outlier: 5.80 out of 7 (SD = 0.96), the highest mean and the smallest spread. Usefulness averaged 4.95 (SD = 1.19), attitude 5.11 (SD = 1.36), and intention 5.24 (SD = 1.05). Students found the tools easy to operate without being equally sure they were worth using.

The measurement model fit adequately. The confirmatory factor analysis returned χ²(59) = 151.17, p < 0.001, a χ²/df ratio of 2.56, CFI of 0.93, TLI of 0.91, and SRMR of 0.06, though the robust RMSEA of 0.095 sat marginally above the 0.08 guideline and the authors treat that as a caution. Standardized loadings ran from 0.63 to 0.95, average variance extracted from 0.62 to 0.75, and the heterotrait–monotrait ratios from 0.56 to 0.79, so the four constructs stayed empirically distinguishable despite correlations between 0.54 and 0.78.

The structural model fit comparably, with CFI of 0.93, TLI of 0.91, robust RMSEA of 0.09, SRMR of 0.06, and a χ²/df ratio of 3.06. Ease of use predicted usefulness at β = 0.541 (SE = 0.089, p < 0.001), and usefulness predicted attitude at β = 0.579 (SE = 0.125, p < 0.001). The direct path from ease of use to attitude was not significant, at β = 0.227 (SE = 0.141, p = 0.106). Intention was predicted by attitude at β = 0.385 (SE = 0.103, p < 0.001), by usefulness at β = 0.228 (SE = 0.087, p = 0.008), and by ease of use at β = 0.210 (SE = 0.073, p = 0.004).

## Why ease of use stopped moving attitude

The unsupported path is the part worth thinking about, and the authors offer three explanations. The first is a ceiling problem: ease of use averaged 5.80 with the smallest standard deviation in the model, so a variable that nearly everyone rates highly has little room to explain differences in anything else. Contemporary [[generative-ai|chat tools]] are built for conversational use, which makes low effort a baseline expectation rather than a differentiator.

The second explanation is mediation. Ease of use may work on attitudes by first raising perceived usefulness: a tool that is easy to operate lets a student attempt more, and the benefit they observe is what changes their evaluation. Under that reading, the direct ease-to-attitude path is not missing so much as absorbed.

The third is that attitudes have other sources the model does not carry. The paper's literature review dwells on [[academic-integrity|integrity]] worries, fairness, and acceptable use, and the authors note that perceived risk was never measured. Their middling usefulness and attitude means may reflect students weighing benefit against normative concern at the same time. For a program like this one, that gap matters: a fellowship can make a tool easier to meet and easier to use, but it cannot supply the judgment about when use is appropriate, which the discussion argues has to come from explicit guidance.

The institutional frame is the paper's distinctive contribution to the [[theories-and-frameworks|acceptance literature]]. Earlier TAM work on AI usually sampled one course or one tool; here the exposure was coordinated across nine courses in four fields, which the authors argue is what lets students see discipline-specific applications and form a usefulness judgment rather than a novelty reaction. The design cannot test that claim, and the authors say so: nothing in a one-group survey isolates the effect of the fellowship itself.

## What this means for practice

- **Instructors.** Show the learning payoff before the interface: demonstrate how generative AI improves a specific piece of work in your course, since usefulness carried the model and a tour of features does not build it.
- **Faculty developers.** Treat ease of use as a floor rather than a goal when planning faculty development; the tools already rate high on that dimension, so spend the time on assignment redesign and on what students should notice about their own learning.
- **Administrators.** Pair the access and training side of an AI initiative with explicit guidance on integrity and acceptable use, because the acceptance model here does not include the risk perceptions that the same literature finds consequential.
- **Instructional designers.** Build AI into tasks where its contribution is visible and course-specific, such as feedback cycles or worked examples in the discipline, rather than adding a general-purpose tool students can already use on their own.

## Limitations

- One institution, one semester, and one fellowship cohort of nine faculty; the design cannot separate the program's influence from the selection of the faculty who applied to it.
- The design is cross-sectional and self-reported, which leaves common method bias unaddressed and cannot show whether stated intention turns into sustained use.
- Actual use was not measured; the outcome is intention, and the authors note that behavioral, longitudinal, or multi-source measures are the missing next step.
- Demographic variables were not entered as controls, so age, gender, prior technology experience, and academic background may account for variation the model attributes to its constructs.
- Students were nested within nine fellows' courses but the clustering was not modeled, so instructor- and course-level dependencies cannot be separated from individual-level relationships.
- Perceived risk, social influence, and institutional trust were left out, and the authors propose them as additions for a fuller account of adoption in higher education.

## Citation

Tang, H., Wang, S., Rees-White, G., Xu, Y., Ince, O., Stoeltzner, M., Byxbe, A., Qiao, S., Roy, O., & Washington, G. (2026). [Modeling Students' Acceptance of Generative Artificial Intelligence in Higher Education: Evidence From an Institution-Wide Initiative](https://doi.org/10.1002/fer3.70060). *Future in Educational Research*.
