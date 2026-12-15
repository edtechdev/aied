---
title: "Bespoke: Generating MOOC-Quality Industry-Personalized Lecture Videos at Scale"
created: "2026-09-23T09:29:49-04:00"
updated: "2026-12-15T17:42:00-05:00"
type: article
published: "2026-09-22"
sources: ['raw/papers/bespoke-industry-personalized-lecture-videos-2026.md']
confidence: high
page_kind: [framework, evaluation]
research_method: [system development, user study]
discipline: [cs education]
level: [graduate, adult learning]
audience: [instructors, instructional designers, educational technology developers]
pedagogy: [video-education, professional-training, lifelong-learning]
technology: [generative-ai, llm, personalized-learning, rag, speech-and-voice-technologies]
assessment: [educational-measurement]
methods: [ai-ed-evaluation, usability-research]
ethics: [legal-issues-and-risks]
foundations: [learning-design, human-ai-collaboration]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash
    role: drafting
    date: "2026-09-23"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
---

> **Synthesis:** Puech et al. (2026) report that Bespoke takes a human instructor's existing [[video-education|lecture]] transcript and regenerates the whole lecture — slides, narration, and charts — for a stated professional audience and duration. From a set of graduate lectures it produced videos across healthcare, finance, energy, and a generic audience, at about \$0.22 of API cost per minute. Twenty-five domain-matched experts rated a subset of them on a five-point [[rubrics|rubric]] anchored at "a standard MOOC lecture's quality," judging 87% at or above that bar. Quality held across industries, durations, and a held-out set of lectures; voice, slide timing, and layout were the recurring defects.

## Key Findings
1. **Experts judged most regenerated lectures MOOC-comparable.** Reviewers placed 87% of the 92 videos at or above the rubric midpoint, defined as comparable to a standard [[online-teaching-and-learning|MOOC]] lecture.
2. **Overall [[ai-ed-evaluation|quality]] averaged 3.42 out of 5.** Nearly half the videos scored at the top of the scale, so the set sat above the midpoint rather than merely at it.
3. **Content was the strongest dimension.** Accuracy and scope averaged just over 4 out of 5, with nearly all videos at or above the midpoint and most at 4 or above; factual errors were rarely flagged.
4. **Personalization depth ran ahead of audience calibration.** [[personalized-learning|Industry framing]] averaged 3.86 against 3.52 for the audience dimension, and naming a specific industry added about a third of a point.
5. **Production was weakest, and voice drove it down.** Production averaged 3.41 out of 5, with voice the lowest-rated item, and nearly a third of videos fell below the midpoint on it.
6. **Quality held on the held-out set.** Lectures unused during development scored 3.36 against 3.51 for the development set, and medium and long videos did not differ reliably.
7. **A video minute cost about \$0.22 in API calls.** Generation ran Claude Sonnet against GPT with a bound of three refinement iterations; a typical video cost about \$5.

## A pipeline that compiles artifacts instead of pixels
Bespoke is a directed acyclic graph with a fixed stage order and one branch: a generate–validate–refine loop that always terminates. Five stages write audience-specific objectives, plan the lecture around a retrieved domain paper, write narration, build slides and charts in parallel, and reveal slide elements as the narrator reaches them. Objectives precede content, following [[learning-design|backward design]], and Mayer's multimedia principles serve as generation prompts and named validation criteria. Nothing is rendered as pixel video: slides are HTML with rendered math and charts are generated code, because text-to-video models struggle with equations. Cross-model review has Claude Sonnet 4.6 generating and GPT-5.2 checking, so no model grades only its own output.

## Who judged the videos, and at what cost to precision
Twenty-five reviewers with teaching or research experience in healthcare, finance, energy, or [[machine-learning|machine learning]] rated a 92-video subset — the largest coverable under a 120-minute, 6-video cap per person — assigned so each [[video-education|lecture video]] went to a reviewer listing all of its topics. Every video was seen once (k = 1), which spread the panel across more of the corpus instead of collecting repeat ratings. A random-intercept model attributes about 35% of residual variance to the reviewer (ICC = 0.35), and the paper reports reviewer-clustered intervals. Those reviewers left 235 free-text comments and recorded confidence at a mean of 3.33.

## What the free-text comments locate
The dimensions separate cleanly in the comments. [[pedagogy|Pedagogy]] and production tracked overall [[ai-ed-evaluation|judgment]] most closely (Spearman ρ = 0.68 and 0.66), while content correlated weakly (ρ = 0.46) precisely because 99% of videos already cleared 3 on it. Voice drew 27 remarks, mostly pronunciation: several videos read "30" as "three zero," repeated across the entire video in at least six cases. Slide visual quality and layout drew 31 and 30 comments and produced content spoken before it appeared, unused space, and cropped plots. Reviewers noticed when reveal worked — "it makes the slides easier to follow while the speaker is explaining the concepts" — while a few said the delivery "lacks soul."

## Audience-level regeneration beside recommendation and Q&A
The paper positions its lever against two neighbors: [[recommender-systems-and-learning-paths|recommendation]], which chooses among videos that already exist, and in-video Q&A, which adds interaction to a fixed recording. Regenerating a lecture for a stated professional group changes what the artifact contains rather than how it is routed. It also differs from the closest compile-to-video system, LASEV, by producing lectures of 5 to 45 minutes instead of one-minute examples. Generic-audience versions were no neutral baseline: shorter than the seed and conversational in register, they still averaged B1 = 3.65.

## What this means for practice
- **Instructors.** Repurpose a seed transcript you already own instead of re-recording: at about \$0.22 per video minute, an industry variant is cheap enough to trial.
- **Instructional designers.** Spend the human pass where reviewers located the defects — voice, reveal timing, and slide rendering — rather than on audience calibration (B2 = 3.52).
- **Administrators.** Clear rights before scaling: generated variants inherit the seed instructor's copyright and any citation obligations from retrieved case studies.
- **Educational technology developers.** Compile slides, narration, and charts rather than generating pixel video, and route duration arithmetic, missing images, and overflow to code.

## Limitations
- Nothing here shows learning: the study measures expert judgment of video quality, and a learner study of learning, transfer, completion, or engagement is future work.
- Each video was rated once by one reviewer (k = 1), so no inter-rater agreement statistic exists; a random-intercept model puts about 35% of residual variance on the reviewer (ICC = 0.35).
- Reviewers were instructors, TAs, and doctoral researchers rather than practitioners in the target roles, recruited unpaid through the university's MOOC service; no institutional review was sought.
- Energy is thinly covered (n = 7; G = 3.43) against healthcare n = 32 and finance n = 22, and the industry increment on B1 is unresolved under clustering (0.25, p = 0.11).

## Citation
Puech, R., Agarwal, D. K., Santamaría Escobar, A., & Bertsimas, D. (2026). [Bespoke: Generating MOOC-Quality Industry-Personalized Lecture Videos at Scale](https://arxiv.org/abs/2609.26540). arXiv:2609.26540.