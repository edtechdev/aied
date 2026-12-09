---
title: "AI-supported cultural-analysis workflows and expert-rated student design quality: a classroom comparison"
created: "2026-12-04T09:13:27-05:00"
updated: "2026-12-09T12:20:00-05:00"
type: article
authors: ["Tang, Y.", "Leong, W. Y."]
published: "2026"
venue: "Frontiers in Education, 11, 2037549"
source_url: "https://doi.org/10.3389/feduc.2026.2037549"
doi: "10.3389/feduc.2026.2037549"
technology: [generative-ai, prompt-engineering]
pedagogy: [scaffolding, creativity]
foundations: [design-thinking, learning-design]
assessment: [rubrics, educational-measurement]
methods: [quantitative-research]
level: [undergraduate]
discipline: [design education]
audience: [instructors, researchers, curriculum designers]
research_method: [quasi-experiment]
page_kind: [evaluation]
sources: ['raw/papers/tang-leong-cultural-analysis-workflow-design-quality-2026.md']
confidence: medium
evidence_context: educational
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-09"
    agent: hermes-agent
source_depth: full text
---

> **Synthesis:** Tang and Leong (2026) compare two ways of teaching an undergraduate [[design-education|cultural-creative design course]] on the same platform and image-model family. In the supported workflow, students analyzed a cultural object with Material–Behavior–Spirit cards, could assemble card text into an [[generative-ai|image-generation request]], and followed a stage tracker, a dialogue mentor and a reflection sequence. In the basic workflow they kept free-form notes and wrote their own requests, which a general-purpose agent rewrote and expanded. Eight judges rated 199 submissions from 170 students blind to condition on an eleven-criterion rubric, producing 1,082 ratings; the primary analytic sample was 119 submissions from 106 students whose images were all traceable to documented generation sessions. Overall quality averaged 4.37 in the supported condition and 3.64 in the basic condition on a seven-point scale, a difference of 0.73 points on the rating scale, with a confidence interval clear of zero, or 0.98 points across all rated work. The design is a quasi-experiment with intact classes, so the result is an association rather than a causal claim.

## Key Findings

1. **The supported workflow was rated higher on overall quality.** In the fully linked sample, means were 4.37 (SD 0.65) and 3.64 (SD 0.66), a difference of 0.73 points (CR1 95 percent interval 0.34 to 1.12); across all 199 rated submissions the difference was 0.98 points (0.53 to 1.42).
2. **The difference ran across the whole rubric.** All ten secondary criteria favored the supported workflow, by 0.60 to 0.87 points in the fully linked sample (BH q < .05) and by 0.84 to 1.17 points across all rated work (BH q < .01).
3. **No criterion group gained disproportionately.** The exploratory composites differed by 0.78 points for intangible cultural meaning, 0.79 for concrete cultural content and 0.64 for visual-formal quality, and the intangible-minus-concrete gap was 0.00 points [−0.17, 0.16].
4. **The top-up comparison was imprecise.** Among top-up visual-communication-design classes the fully linked difference was 0.77 points (CR1 95 percent interval −0.24 to 1.78); restricting to visual-communication-design students gave 0.84 (0.06 to 1.62) under CR1, but the CR2 interval included zero (−0.50 to 2.19).
5. **Traceability differed sharply by condition.** Every image was linked to a documented generation session in 42 of 98 supported submissions (42.9 percent) and 77 of 101 basic submissions (76.2 percent), and unlinked supported submissions were rated higher than linked ones (4.73 versus 4.29).
6. **Students used the two interfaces very differently.** Exported MBS completeness averaged 77.9 percent for supported users and 1.7 percent for basic users, and supported users logged 202 versus 63 minutes of canvas editing (difference 139.00 min, CR1 95 percent interval 0.90 to 277.11).
7. **Perceived outcomes were similar even though judged quality was not.** Second-questionnaire means were 5.32 versus 4.91 for satisfaction, 5.48 versus 5.30 for perceived cultural translation depth, and 5.54 versus 5.53 for [[creativity|creative agency]], with only creative agency meeting the equivalence criterion.

## What the comparison can and cannot attribute to the workflow

The [[learning-design|intervention]] was a package, and no component can be isolated. [[prompt-engineering|Prompt coupling]] — the reuse of recorded cultural analysis as generation text — is the most theoretically interesting candidate, but the logs give it limited support. Card wording appeared in 17.4 percent of supported generation requests, and only 13 of 932 supported session records (1.4 percent) combined earlier card wording with a strict traceable path to a rated image. Other components could carry the difference: the [[scaffolding|stage tracker]], the [[reflection|reflection sequence]], heavier use of the [[student-ai-interaction|dialogue mentor]], the structured generation specification that quoted student text and added fixed constraints, and different request processing by the general-purpose agent in the basic condition.

Image-model version is a second confound. Version 5.0 accounted for 95 percent of the average basic student's generation sessions but 44 percent of the average supported student's sessions, and across the 1,482 requests for 90 percent of basic and 46 percent of supported requests. Restricting to model 5.0 left a positive point estimate of 0.75 points in the fully linked sample, but its uncertainty depended on the inference method (Webb p = .070, CR2 p = .137). The authors also note that allocation was reconstructed from the instructor's retrospective account, with no contemporaneous record of the class lottery, so they analyze the study as a comparison of nonequivalent intact groups.

## Why the rating difference is one impression rather than a profile

The [[rubrics|rubric]] behaved as a single dimension. Across 1,055 individual ratings carrying all eleven criteria, criteria correlated at r = .77 on average, Cronbach's alpha was 0.97, and the first principal component explained 79.0 percent of the variance; for student means the average correlation was .88 and the first component explained 89.5 percent. The structure was similar within each condition, so the common factor is not an artifact of the condition difference. The authors read the result as a change in the overall impression the series made on judges, not in a narrow band of cultural criteria.

Reliability data and visible cues qualify that interpretation. Single-rating agreement on overall quality was low (ICC(2,1) = .335), the six-judge mean reached ICC(2,6) = .75, and the projected agreement for the mean of 5.44 ratings was .73. Judge-specific differences on identical works ranged from 0.14 to 1.77 points, and the spread of those differences was larger than under any other assignment of unit labels. Judges did not see condition labels, names or written interpretations, but they did see student-entered titles, and supported images were more often in portrait format (75.2 percent versus 46.7 percent). The rubric also shares vocabulary with the MBS scaffold, which the authors name as a halo risk rather than dismiss.

## What the provenance audit reveals about AI-assisted studio work

The provenance audit is the design's most transferable element. An image counted as linked only when the rated resource matched, exactly and for the same student, the output of an artwork record created no later than the submission, and that record named an eligible generation session with the same owner and canvas. The result was that fewer than half of supported submissions could be traced image by image, against about three quarters of basic submissions. Of the 164 unlinked images, 163 matched no earlier artwork record of the same student, and most had storage paths of the kind used for ordinary file uploads; the records cannot show whether they were platform outputs saved and re-uploaded, images made with other tools, or edited versions.

For rubrics and [[assessment|studio assessment]], this is a warning about what judges are actually rating. In the supported condition, unlinked submissions scored higher than linked ones, so the all-rated difference may include work produced or edited outside the documented sessions. The authors therefore treat the fully linked comparison as primary and report a trimming range of 0.22 to 1.25 points to show how far that estimate could move if linkage were selective with respect to quality. An [[edtech-platform|assessment platform]] that records each submitted image's origin would let assessors know what kind of work they are judging, a modest requirement with direct consequences for [[educational-measurement]].

## What this means for practice

- **Instructors.** Ask students to document the practice and meaning behind an object, not only its visible features, and require the analysis, the request text and the image to be kept together so the contribution of the tool is visible.
- **Curriculum designers.** Pilot the supported workflow as a package; the study did not identify which component produced the difference.
- **Educational technology developers.** Preserve provenance: log generation sessions, keep the model-directed text alongside the student's request, and expose both to instructors at submission.
separate workflow effects from model-version effects, and record allocation prospectively if causal language is intended.

## Limitations

- The study covered one course and one cultural theme, and all supported classes studied visual-communication design.
- Allocation was reported retrospectively, with no contemporaneous record of the draw, so departures cannot be ruled out.
- The primary sample depends on which images could be traced, and linkage rates varied widely between units (23.8 to 67.9 percent among supported units).
- Prior grades could not be linked to individual students, so the comparison cannot show how much of the difference predated the course.
- Judges saw titles and were not asked to guess conditions, and the image-model versions used differed between conditions.
- Submission rates differed (68.3 percent supported, 82.1 percent basic), and assigning extreme scores to non-submitters moved the estimate from 0.22 points to −0.77.

## Citation

Tang, Y., & Leong, W. Y. (2026). [AI-supported cultural-analysis workflows and expert-rated student design quality: a classroom comparison](https://doi.org/10.3389/feduc.2026.2037549). Frontiers in Education, 11, 2037549.
