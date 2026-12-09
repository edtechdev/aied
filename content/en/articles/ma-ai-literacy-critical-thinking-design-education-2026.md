---
title: "Exploring the relationship between self-perceived AI literacy, student engagement, and critical thinking disposition in AI-assisted design education"
created: "2026-12-01T12:31:22-05:00"
updated: "2026-12-01T12:31:22-05:00"
type: article
published: "2026"
doi: "10.1057/s41599-026-09808-y"
sources: ['raw/papers/ma-ai-literacy-critical-thinking-design-education-2026.md']
confidence: low
evidence_context: educational
page_kind: [evaluation]
research_method: [survey]
discipline: [design education]
level: [undergraduate]
audience: [instructors, instructional designers]
pedagogy: [project-based-learning, experiential-learning]
technology: [generative-ai, ai-technologies]
assessment: [self-report-measures, self-assessment]
methods: [quantitative-research]
institutions: []
ethics: []
foundations: []
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-01"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Ma surveyed 72 students at the end of an eight-week interaction design course in which they had been encouraged to use [[generative-ai|generative AI]] tools at every stage, and asked whether [[ai-literacy|self-perceived AI literacy]] travels with a [[critical-thinking|critical thinking disposition]], and whether [[student-engagement|engagement]] is the route. The three measures correlated moderately, and engagement carried part of the AI literacy association with critical thinking while a direct association remained. The useful part is the dimension breakdown: of the four AI literacy dimensions, only *awareness* ran entirely through engagement — the students who understood what the tools were and where they failed were the ones who stayed involved, and their critical thinking disposition followed from that involvement. *[[ethics]]* associated with critical thinking directly, with no engagement route at all, and both *usage* and *evaluation* showed no significant indirect path. Because every measure is a [[self-assessment|self-assessment]] collected once, the study maps how these perceptions move together in one course rather than establishing what causes what.

## Key Findings

1. **The three self-assessments moved together moderately.** [[ai-literacy|AI literacy]] correlated with [[critical-thinking|critical thinking disposition]] at 0.409, critical thinking with [[student-engagement|engagement]] at 0.450, and AI literacy with engagement at 0.330, all significant at the 0.01 level.
2. **Engagement carried part of the association.** The total association between AI literacy and critical thinking was 0.398; with engagement in the model the direct path was 0.285 and the indirect path 0.113, whose bootstrapped confidence interval ran from 0.020 to 0.242.
3. **Awareness was the dimension that worked through engagement.** Awareness of AI associated with engagement at 0.526, and once engagement was controlled its direct path to critical thinking fell to 0.113 and was not significant, while the indirect path of 0.114 was.
4. **Ethics worked the other way.** Ethics associated with critical thinking at 0.338 in total and 0.277 directly, but its link to engagement was not significant (0.278), so there was no engagement route.
5. **Usage was the weakest dimension.** Use of AI tools associated with critical thinking at only 0.127, which was not significant, and its association with engagement was not significant either.
6. **Evaluation split the difference.** Evaluation associated with critical thinking at 0.259 with a significant direct path of 0.187, and an indirect path through engagement that did not reach significance.
7. **The disposition that moved most was analyticity.** AI literacy dimensions correlated with the analyticity, confidence and cognitive maturity facets of critical thinking more strongly than with curiosity and open-mindedness; the evaluation dimension alone correlated with analyticity at 0.424.

## What the study actually measured

Eighty design majors in their second and third year took an elective interaction design course, eight weeks at eight class hours a week, built around a project on solving a social problem. The instructor encouraged AI use throughout and structured the course in four phases: three weeks of lecture where students used text generation to look up concepts, two weeks of preliminary research with text and data-organization tools, one week of ideation, and two weeks of design implementation with image generation and text summarisation. At the end, an anonymous online survey collected self-assessments on three instruments — [[ai-literacy|AI literacy]] across awareness, usage, evaluation and ethics; [[student-engagement|student engagement]]; and [[critical-thinking|critical thinking disposition]] across seven facets — and eight [[self-report-measures|questionnaires]] were discarded as patterned or incomplete, leaving 72 valid responses, a 90% response rate.

The analysis is correlation and PROCESS-style mediation on those scores. [[student-engagement|Engagement]] satisfied the mediation role for the composite measure and for one of the four dimensions. Nothing in the design manipulates AI use, so the paths describe how self-perceptions co-vary among students in one course, not what produced what.

## Which dimensions of AI literacy carried the association

The composite result — engagement carrying part of the association — is the least interesting finding in the paper, and the authors treat it that way. The dimension split is what a designer can act on, because the four dimensions behave differently:

- **Awareness** — knowing what these systems do and do not do — is the one that ran entirely through engagement. It had the strongest link to engagement of the four (0.526), and once engagement was accounted for, it had no direct route left to critical thinking.
- **Ethics** had a significant direct path to critical thinking with no engagement route, which reads as a disposition that connects to [[critical-thinking|critical thinking]] on its own terms: students who say they think about the ethical questions are the ones who report analyzing and weighing.
- **Evaluation** had a direct path and no significant indirect one, so whatever connects judging AI output to critical thinking does not run through how involved the student is with the course.
- **Usage** had neither: frequency-of-use self-reports barely moved with either outcome. That is consistent with the wider finding that amount of [[generative-ai|generative AI]] use is a weak predictor of anything cognitive.

## Why this is weaker evidence than it looks

Three design choices bound what the study can claim. Every variable is a self-report on the same instrument at the same moment, so a student who says they think critically is also the student who says they are engaged with AI — shared method and [[self-efficacy|self-confidence]] can produce the correlations without any causal traffic. The sample is one elective course taught by the researcher, with a 72-student analysis sample, which is small for a mediation model with four correlated predictors. And the course encouraged AI use without recording how much of it happened, so the study cannot say what the students actually did with the tools; it measures their beliefs about their own literacy, not their literacy.

The authors are straightforward about this: they frame the findings as "self-perceived assessments of AI-assisted design learning rather than evaluations of the impact of AI on design learning performance or skill acquisition." Read as a map of how students' self-perceptions cluster, the paper is informative. Read as evidence that AI literacy builds critical thinking, it is not.

## What this means for practice

- **Design instructors.** Treat awareness as the leverage point, not tool fluency: the students who understood what the systems do were the ones whose engagement and critical thinking moved together.
- **Instructors assigning AI work.** Teach ethics as its own line of inquiry. In this sample it connected to critical thinking directly and had nothing to do with engagement.
- **Course designers.** Do not use frequency of AI use as a proxy for learning. Usage was the weakest dimension in the model on both outcomes.
- **Instructional designers.** Pair judgment tasks with engagement structures. Evaluation associated with critical thinking, but not through involvement, so feedback practice has to be scheduled rather than assumed.
- **Program leads reading studies like this.** Ask for behavior data before treating a self-report mediation model as a design brief; this one measures belief, not practice.

## Limitations

- **Cross-sectional self-report.** All three measures were collected once, after the course, from the same students, so common-method variance and [[self-efficacy|self-perception]] inflate the associations.
- **Small single-course sample.** 72 valid responses from one elective course taught by the author, with a 90% response rate and eight exclusions.
- **No usage data.** The researcher did not record how often or how long students used AI tools, or intervene in how they used them.
- **Mediation on correlated dimensions.** The four AI literacy dimensions correlate with each other, so the dimension-level paths estimate overlapping variance on a small sample.
- **Researcher is the instructor.** Students were assured the survey would not affect grades, but the author taught the course being evaluated.
- **Reported as in press.** The PDF is the publisher's article-in-press version; page numbers and any post-acceptance corrections are not available.

## Citation

Ma, J. (2026). [*Exploring the relationship between self-perceived AI literacy, student engagement, and critical thinking disposition in AI-assisted design education*](https://doi.org/10.1057/s41599-026-09808-y). *Humanities and Social Sciences Communications*.
