---
title: "AI-supported cultural-analysis workflows and expert-rated student design quality: a classroom comparison"
created: "2026-12-04T09:13:27-05:00"
updated: "2026-12-04T09:28:00-05:00"
type: article
published: "2026"
sources: ['raw/papers/tang-leong-cultural-analysis-workflow-design-quality-2026.md']
confidence: medium
evidence_context: educational
page_kind: [evaluation]
research_method: [quasi-experiment]
discipline: [design education]
level: [undergraduate, higher ed]
audience: [instructors, instructional designers, researchers]
pedagogy: [scaffolding, creativity]
technology: [generative-ai]
assessment: [assessment, evaluative-judgment]
methods: [quantitative-research]
institutions: []
ethics: []
foundations: []
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-04"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Tang and Leong compared two versions of a text-to-image design workflow in an undergraduate cultural-creative design course in southern China. Classes using a structured Material–Behavior–Spirit workflow, which records cultural analysis in cards that can feed image-generation requests, submitted work that eight blinded judges rated 0.73 points higher on a seven-point scale than work from classes using a basic workflow on the same platform (4.37 versus 3.64; 95% CI 0.34 to 1.12). The difference held across all ten secondary criteria and widened to 0.98 points across every rated submission, but intact classes, retrospective allocation, and uneven image provenance mean the study supports the [[scaffolding|scaffolded]] package as a whole rather than any single component.

## Key Findings

1. **The structured workflow was rated higher.** In the fully linked sample of 106 students and 119 submissions, overall quality averaged 4.37 in the supported condition and 3.64 in the basic condition, a 0.73-point difference on the seven-point scale.
2. **The difference was not confined to one criterion.** All ten secondary criteria moved in the same direction, by 0.60 to 0.87 points, including intangible cultural meaning and visual-formal quality.
3. **The full rated set showed a larger gap.** Across 170 students and 199 submissions, supported work averaged 4.59 and basic work 3.61, a difference of 0.98 points.
4. **Judges rated a single common factor.** The eleven criteria correlated at r = .77 on average, Cronbach's alpha was .97, and the first principal component explained 79.0% of rating variance, so criterion-level differences are not independent evidence.
5. **Provenance was uneven between conditions.** Every image could be traced to a documented generation session in 42 of 98 supported submissions (42.9%) but 77 of 101 basic submissions (76.2%), a difference the authors analyze rather than dismiss.

## What the supported workflow added

The platform, the MBS Cultural Analytics Assistant, gave both conditions the same canvas, image models, and dialogue mentor. The supported condition added three card types for material, behavior, and spirit analysis; a deterministic function that assembled card text into an editable generation request; a stage tracker organizing work as decode, translate, and realize; and a [[reflection]] sequence asking students to judge whether an image carried the intended spirit and to revise it.

That combination is best understood as [[scaffolding]] built around disciplinary representation. Students in the basic condition wrote free-form requests that a general-purpose agent rewrote and expanded, which could add scene and cultural detail but also detached the request from the student's analysis. The supported pipeline quoted card text verbatim and added fixed technical constraints, keeping the analysis and the prompt in the same representation.

## How the work was judged

Eight judges rated 199 submissions on an eleven-criterion [[rubrics|rubric]], seeing image series and titles but not condition labels, student names, or written interpretations. They produced 1,082 valid ratings. The strong common factor means the rubrics behaved more like a global quality judgment than like eleven separable skills, and the authors report composite differences for intangible cultural meaning (0.78), concrete cultural content (0.79), and visual-formal quality (0.64) to show where the shift sat.

The rating design has an important check: each of the four supported class means exceeded each of the three basic class means, and the observed unit-level difference was the largest of the 35 possible assignments of four units to the supported condition (p = 1/35 = .029). That is a small-unit permutation argument, not a substitute for random assignment, but it makes a chance ordering less plausible.

## Why allocation and provenance limit the claim

Classes were allocated by a lottery the instructor described retrospectively, on 6 November 2026, after ratings had been collected; no contemporaneous record of the draw existed, so the authors analyze the study as a quasi-experiment with nonequivalent intact groups. Prior grades were unavailable in a form that could be linked to individual students, so the comparison is unadjusted for [[learning-gains|prior achievement]].

The provenance gap is a second threat. Fully linked submissions were a minority in both conditions and a much smaller share of supported work, so the primary sample is selected on whether images could be traced. Sensitivity checks kept point estimates positive, but among top-up visual-communication-design students the fully linked difference was 0.77 points with an interval spanning zero (95% CI −0.24 to 1.78), and inference varied by the clustering method used.

## What this means for practice

- **Design instructors.** Require students to record their cultural analysis before generating images, and let that record feed the prompt, so the thinking is not re-encoded loosely at the generation step.
- **Instructional designers.** Treat provenance as part of the assignment: ask students to keep a traceable generation history, both for assessment and for their own revision work.
- **Program leaders.** Judge such workflows by the quality of submitted work, not by how polished individual images look, since the two conditions differed on judged quality while both used generative models.
- **Researchers.** Randomize allocation prospectively, hold the task constant, and strip titles from the rating display; the present design cannot separate prompt coupling from the other workflow components.

## Limitations

- One course, one cultural theme, and supported classes all in visual-communication design; replication across briefs and disciplines is untested.
- Allocation was reported retrospectively and could not be verified, so the comparison is quasi-experimental and unadjusted for prior achievement.
- The primary sample retained only submissions whose images could all be traced, and linkage rates differed sharply by condition (42.9% versus 76.2%).
- Judges saw submission titles and were not asked to guess the condition, leaving room for title-driven impressions.
- No task without the platform was administered, so the study cannot show whether students carried the workflow's choices into independent design work.

## Citation

Tang, Y., & Leong, W. Y. (2026). [*AI-supported cultural-analysis workflows and expert-rated student design quality: a classroom comparison*](https://doi.org/10.3389/feduc.2026.2037549). Frontiers in Education, 11, 2037549.
