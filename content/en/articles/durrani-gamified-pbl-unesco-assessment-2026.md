---
title: "Teaching beyond AI: Gamified problem-based formative assessment aligned with UNESCO AI competency frameworks"
created: "2026-11-29T06:49:31-05:00"
updated: "2026-12-15T15:30:00-05:00"
type: article
authors: ["Durrani, U.", "Akpinar, M.", "Al Naymat, G."]
published: "2026"
venue: "Proceedings of ASCILITE 2026"
source_url: https://doi.org/10.65106/apubs.2026.3202
doi: "10.65106/apubs.2026.3202"
sources: ['raw/papers/durrani-gamified-pbl-unesco-assessment-2026.md']
source_depth: full text
confidence: medium
evidence_context: educational
research_method: [survey, thematic analysis]
page_kind: [evaluation]
level: [higher ed, undergraduate]
audience: [instructors, curriculum designers, administrators, assessment designers]
discipline: [business education, information technology]
technology: [generative-ai, edtech-platform]
pedagogy: [problem-based-learning, game-based-learning, motivation]
assessment: [formative-assessment, summative-assessment, ai-detection, automated-assessment, academic-integrity]
foundations: [ai-literacy]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-11-29"
    agent: hermes-agent
---

> **Synthesis:** Durrani, Akpinar, and Al Naymat evaluated saval.app, a classroom-only [[edtech-platform|gamified assessment platform]], across 12 weekly tutorials in an [[undergraduate-education|undergraduate]] business analysis unit (pre n = 41, post n = 44), then argued that UNESCO's 2024 AI competency frameworks describe what such [[formative-assessment|formative assessment]] already builds. All four [[motivation|ARCS]] dimensions stayed above the neutral midpoint, with the composite 81% positive, and the pre-post pattern matters more than the level: Confidence and Satisfaction each moved 0.01 while Attention fell 0.23. The authors read that flatness as durability rather than novelty.

The paper is two things at once: a small pre-post evaluation of one platform, and a policy argument about where assessment should happen. Only the first is tested here.

## Key Findings

- **Live assessment removes the integrity question instead of answering it.** A task completed in a room, in real time, with an instructor present has no practical route to outsourcing. That is a different model, not a better detector.
- **Motivation held for a full semester, which is the unusual part.** Confidence and Satisfaction each changed 0.01 between Week 1 and Week 12, while Attention, where novelty effects surface, fell 0.23. Read the flat dimensions as routine engagement, not an opening surge.
- **Confidence in independent application was the highest-rated item at 89%.** That item speaks to the integrity problem directly: a claim about what students can do unaided, not about what they scored.
- **The cohort started positive, so the post scores describe maintenance.** The pre-unit composite was already 4.09, so the study cannot show the platform raised motivation from a neutral baseline, only that it did not erode it.
- **UNESCO's levels name destinations, not routes.** The frameworks specify progression levels for teachers and students but say little about pedagogy. Problem-based classroom work is offered as one route to Apply, and repeated successful performance as the route to Create.
- **AI on the instructor's side is what makes the model scalable.** Automated grading, heatmaps, and segmentation let one instructor run open-response problems with a whole class instead of reading 30 answers to the same question.

## Why detection stopped being the lever

A University of Reading test found AI-generated submissions evaded institutional detection 94% of the time. A longitudinal study of 3,109 students found examination scores rose by nearly 22 percentage points after ChatGPT's release with teaching unchanged. Detection tools tested against genuinely human text have reported false positive rates above 60%, and Curtin University withdrew detection tools on accuracy grounds. The authors take the structural reading: if the form of assessment can be completed by AI, its [[assessment-validity|validity]] is in question regardless of what detector is pointed at it.

## What the platform does inside a tutorial

saval.app is deliberately classroom-only. The instructor sets challenge format, difficulty, and grading strictness before a scheduled tutorial, then launches a session-specific quiz code. Students join from their own devices, and the engine scores text, source code, mathematical expressions, and image submissions with criterion-referenced feedback within seconds. Six challenge formats and four game modes cover individual, survival, team, and inter-team play. Dashboards refresh every 10 seconds, and audit trails keep the instructor's judgment in the loop rather than delegating it to the model.

## What the semester measured

Forty-one students completed a 29-item pre-unit survey in Week 1 and 44 completed a 20-item post-unit survey in Week 12, both on five-point Likert scales across the four ARCS dimensions, with post-unit means tested against the neutral midpoint of 3.0. Reliability was high in both administrations (alpha between .931 and .982). Post-unit means ran from 3.91 for Attention to 4.07 for Confidence, with t(43) between 6.84 and 11.65 and p < .0001 throughout.

The pre-post comparison matters more than the levels. The composite moved from 4.09 (SD = 0.69) to 4.01 (SD = 0.75), and Attention accounted for most of the decline. Relevance slipped 0.07, Confidence 0.01, Satisfaction 0.01. Thematic analysis of the open-ended responses produced four themes: active engagement, understanding through application, social visibility through leaderboards, and openness to more sessions in other units.

## Where the UNESCO alignment does work

Both frameworks appeared in August 2024. The teacher framework defines 15 competencies across five dimensions, the student framework four. The authors map their intervention onto the student framework's Apply level, where judgment is exercised in realistic contexts, and read the 89% transfer item as an early indicator of Create rather than proof of it. Instructor-configurable grading and audit trails serve as the practical correlate of the ethics dimension. This is an argument by correspondence: the [[ai-literacy|AI literacy]] link is a hypothesis the study was not designed to test.

## What this means for practice

- **Instructors.** Move the assessment you care most about into timetabled class time before buying another integrity tool. A live, observed task cannot be outsourced, which costs class minutes rather than detector licenses.
- **Curriculum designers.** Treat near-zero motivational decline as the target, not a high end-of-semester rating. Measure at Week 1 and Week 12 so novelty and durability can be told apart.
- **Assessment designers.** Keep rubric control and audit access in human hands. The UNESCO argument depends on the instructor configuring and reviewing the grading, not on automated scores standing alone.
- **Administrators.** Fund the classroom time and preparation that [[problem-based-learning|problem-based]] formats create, since the scalability claim rests on AI absorbing marking rather than on cutting contact hours.

## Limitations

- A single cohort in one Business Analysis unit, with no control condition, so outcomes cannot be attributed to the platform rather than to the instructor or the cohort.
- The study measures motivation, not achievement. ARCS scores are student perceptions, and the UNESCO mapping is described as early behavioral indicators rather than evidence of learning.
- The baseline was already high (composite 4.09), so the post scores test maintenance rather than improvement.
- Pre and post samples differ (41 and 44) and the post instrument used fewer items per dimension, so item-level comparison across time is not like for like.

## Citation

Durrani, U., Akpinar, M., & Al Naymat, G. (2026). [*Teaching beyond AI: Gamified problem-based formative assessment aligned with UNESCO AI competency frameworks*](https://doi.org/10.65106/apubs.2026.3202). In *Proceedings of ASCILITE 2026: The Future is Connection* (pp. 916–925).
