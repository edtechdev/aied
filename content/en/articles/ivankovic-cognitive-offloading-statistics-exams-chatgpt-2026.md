---
title: "Cognitive Offloading in the Classroom: Evidence from Written and Oral Statistics Exams Before and After ChatGPT"
created: "2026-12-03T06:18:50-05:00"
updated: "2026-12-03T06:18:50-05:00"
type: article
published: "2026"
sources: ['raw/papers/ivankovic-cognitive-offloading-statistics-exams-chatgpt-2026.md']
confidence: medium
evidence_context: educational
page_kind: [evaluation]
research_method: [longitudinal study]
discipline: [statistics and data science education]
level: [higher ed, undergraduate]
audience: [assessment designers, instructors]
pedagogy: []
technology: [generative-ai]
assessment: [oral-assessment, assessment-validity, summative-assessment, learning-gains]
methods: [longitudinal-research, quantitative-research]
institutions: []
ethics: []
foundations: [cognitive-offloading]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-03"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Comparing eight academic years of grades in one introductory statistics course at a Croatian [[business-education|business school]], Marija Ivanković reports that written midterm scores fell relative to oral exam scores after ChatGPT's release in November 2022, with a difference-in-differences estimate of −0.211 points on a 0–1 scale. Because the [[oral-assessment|oral exam]] requires unaided, real-time reasoning and the written midterms do not, the divergence is read as [[cognitive-offloading|cognitive offloading]]: preparation with [[generative-ai|generative AI]] left less understanding than written scores had implied. Ivanković states plainly that student-level AI use was never observed, so the mechanism remains plausible rather than demonstrated. The result bears on [[statistics-and-data-science-education|statistics education]], where written problem sets remain the default evidence of competence.

## Key Findings
1. **The formats moved in opposite directions.** Mean written scores fell from 0.684 to 0.462 on the first midterm (MT1) and from 0.569 to 0.379 on the second (MT2), while the oral exam rose from 0.600 to 0.704. Every test on the written drops was significant at conventional levels, and the oral rise held under all three tests the author reports.
2. **The differential estimate is the headline.** The treated × post interaction is −0.211, the largest term in the model. Neither the treated term (0.027) nor the post term (0.003) is distinguishable from zero, so there was no baseline written–oral gap and no common post-2022 shift.
3. **The gap widened at the release date rather than drifting.** Event-study estimates run −0.222 (2018/19), −0.149 (2019/20), and −0.273 (2020/21) before ChatGPT, then −0.537 (2022/23), −0.668 (2023/24), −0.254 (2024/25), and −0.448 (2025/26), against a 2017/18 baseline of zero.
4. **Dropping the examiner-change years barely moves it.** Re-estimated without 2022/23 and 2023/24, the interaction is −0.201, against −0.211 in the full model.
5. **Failure did not become relatively more likely; perfection did become rarer.** The logit for a zero score gives 0.455, not significant, while the logit for a perfect score gives −1.161.
6. **The oral exam's own controls absorbed much of its movement.** The examiner-change indicator enters at 0.221, and the share of oral scores at exactly 1.0 rose to 81% in both 2022/23 and 2023/24 before falling to around 21% in 2024/25–2025/26.

## What the study actually measured

The records come from Statistics 1 at the Zagreb School of Economics and Management, a required introductory course taught February to June. The sample covers 340 students across eight academic years, 2017/18–2020/21 and 2022/23–2025/26, with 2021/22 excluded because records are missing. The design is [[longitudinal-research|longitudinal]] only administratively: same course, different students.

Each student contributes three scores — two written midterms (MT1, MT2) and one oral examination — all feeding a [[summative-assessment|summative]] course grade, so every observation is a high-stakes graded outcome rather than a research instrument. Scores arrived pre-scaled to [0,1], with bonus values above 1.0 capped. Because ChatGPT shipped in November 2022 and the course runs in spring, the entire 2022/23 year counts as post-treatment, giving four years on each side.

The comparison is between formats, not students. The written midterms are the exposed condition; the oral exam is the control, on the argument that a live, supervised examination leaves no room for real-time tool use. The [[quantitative-research|quantitative]] model is a difference-in-differences regression with treated and post indicators, their interaction, and two controls: the oral exam's weight in the final grade and an indicator for the 2022/23–2023/24 examiner change. Standard errors are clustered by student; the same specification is re-run as a logit for zero and perfect scores; a saturated event study traces the written-minus-oral gap year by year.

## Why the written–oral divergence matters more than the drop

A written midterm and an oral exam in the same course should index the same competence, so a change in preparation should move both formats together. What Ivanković reports is a divergence, with the whole effect in the interaction term — the signature of a format-specific change, not a general decline in student quality.

The inference concerns [[assessment-validity|assessment validity]] rather than achievement. If the oral exam still elicits unaided statistical reasoning at roughly its old level, then the written midterm's claim to measure the same construct is what weakened after late 2022. A written score that once certified "this student can solve these problems" came to certify something narrower: that the student can produce these answers when help is available during preparation. The construct did not change; the instrument's relationship to it did.

Timing supplies the second half. The gap was already negative before ChatGPT — written exams were harder by 0.149 to 0.273 points — but stable, with overlapping confidence intervals across the three pre-ChatGPT years. It then jumped to −0.537 and −0.668 in the two years after release, and narrowed to −0.254 and −0.448 without returning to baseline. A pre-existing trend would widen gradually; a level shift at the transition is what the estimates show.

Ivanković acknowledges the confounds. The profile of enrolling students could have changed. The written exams could have been written or graded differently. The course itself changed: the oral exam's weight rose from 10% to 20% in 2024/25, and the oral examiner changed during 2022/23 and 2023/24. That examiner change is the most serious problem: it falls exactly on treatment onset and coincides with the two largest gap estimates. The paper's answer is the re-estimation that drops those years, returning −0.201, and the concession that the later narrowing could be adaptation or noise.

## What the shape of the loss suggests

Where the distribution moved is more informative than the mean. If AI-assisted preparation left students without the material, written exams should show more zeros than oral exams after 2022. They do not: the zero interaction is 0.455 (p = 0.215). The raw share of exact zeros on MT1 rose from 0% in 2020/21 to roughly 21–25% in most post years, but that rise does not survive the controls. What moved is the top: perfect written scores became less likely relative to oral ones (−1.161, p = 0.063, marginal). Together the two margins describe students who still attempt problems and earn partial credit but less often finish cleanly — a plausible signature of fragile procedural fluency, and an awkward fit beside the [[learning-gains|learning gains]] reported elsewhere for ChatGPT tutoring on well-structured mathematics tasks.

A duller explanation fits the same shape. If written exams became slightly harder or marking stricter, mid-distribution scores fall and perfect scores grow rarer while zeros stay put. Nothing in aggregate scores separates that from offloading, which is why the paper claims consistency, not evidence.

## Why this is weaker evidence than it looks

The treatment is a date, not a behavior. No student is recorded as having used ChatGPT, so four later cohorts are compared with four earlier ones, and a student who never opened the tool is coded identically to one who used it nightly. The −0.211 averages over a mixed population whose affected share is unknown.

The oral examiner changed in the two years when the gap widened most. Excluding them preserves the result but removes the observations where the effect is largest, so the check shows persistence, not independence.

The written exams are undocumented as instruments. No record of item content, difficulty, or marking scheme across eight years leaves exam drift open, with unknowable direction. The oral benchmark is not clean either: with 81% of scores at exactly 1.0 in 2022/23 and 2023/24, the scale is visibly compressed at the ceiling, so the two means are not obviously the same quantity.

Two internal problems compound this. The methods say the zero-and-one-inflated Beta model would be confirmed against alternatives before conclusions were drawn, but the standard Beta won on AIC in every year-by-exam combination, after which boundary shares were read descriptively. And the oral ceiling is given as "up to 41%" in the methods and 81% in the findings; one figure is wrong, and the discrepancy is not reconciled.

Finally, with 340 students spread over eight years and one year missing, student clustering does not address year-level shocks. This is a conference paper, not a peer-reviewed article, and its hypothesis predicted declines in both formats; only one declined.

## What this means for practice

- **Instructors in quantitative courses.** Add a short oral defense to written midterms — one problem explained aloud — because written scores alone appear to have stopped certifying unaided competence.
- **Assessment designers.** Freeze the exam blueprint and record [[rubrics]] year to year; prior documentation is the only defense against exam drift.
- **Program directors.** Disaggregate by format before concluding learning held up; a flat mean can hide a falling written component.
- **Institutional researchers.** Collect student-level AI-use data at assessment, even as a brief [[self-report-measures|self-report]], so the mechanism can be tested rather than inferred.

## Limitations

- No individual AI-use data; the post indicator is a date, so offloading is inferred, not observed.
- The examiner change coincides with treatment onset, and the drop-years re-estimation cannot recover counterfactual oral scores; the oral weight also rose from 10% to 20% in 2024/25.
- Written exam content, difficulty, and grading are undocumented, with no item-level data.
- One course, one institution, 340 students, small year-level units; generalization is limited.
- 2021/22 is missing, leaving three estimated pre-ChatGPT years.
- Beta outperformed the specified inflated model in every cell.

## Citation

Ivanković, M. (2026). [*Cognitive Offloading in the Classroom: Evidence from Written and Oral Statistics Exams Before and After ChatGPT*](https://www.heic.hr/wp-content/uploads/2026/09/HEIC_2026_Book_of_Abstracts_FINAL.pdf). *Book of Abstracts, 14th Higher Education Institutions Conference*, Dubrovnik, Croatia, 3–4 September 2026, pp. 14–15.
