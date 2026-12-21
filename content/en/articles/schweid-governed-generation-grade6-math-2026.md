---
title: "Governed Generation Compared Against High-Quality Instructional Materials: An Expert Test of Grade 6 Mathematics Lessons"
created: "2026-12-21T09:07:36-05:00"
updated: "2026-12-21T09:07:36-05:00"
type: article
published: "2026-12-18"
authors: ["Jason Schweid", "Peter Coe", "Lisa Keller", "Laurence Holt"]
venue: "arXiv preprint"
source_url: "https://arxiv.org/abs/2612.31081"
doi: "10.48550/arXiv.2612.31081"
evidence_context: educational
page_kind: [evaluation]
research_method: [design and evaluation study]
discipline: [math education]
level: [middle school]
audience: [instructors, curriculum designers, administrators, educational technology developers, researchers]
foundations: [curriculum-design, ai-education]
technology: [generative-ai, llm, cognitive-diagnosis]
methods: [quantitative-research, benchmark]
sources: ["raw/papers/schweid-governed-generation-grade6-math-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [curriculum-design, math-education, generative-ai, llm, cognitive-diagnosis, benchmark, quantitative-research, learning-design, ai-education]
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Schweid et al. (2026) test whether a curriculum engine can produce Grade 6 [[math-education|mathematics]] lessons that experienced coaches judge usable and high-quality beside established high-quality instructional materials. The engine, Resolve, fixes cognitive-diagnostic specifications and explicit [[learning-design|instructional designs]] before any text is written, then uses a [[generative-ai|generative AI]] [[llm|model]] to generate lessons, supports, and assessments — a process the authors call governed generation. In a quasi-blinded comparison, mathematics coaches rated a generated lesson about the same or better for a novice teacher with ten minutes to prepare in 70% of pairs against Illustrative Mathematics and Eureka Math. Coaches judged the generated lessons higher in quality than Eureka Math but did not reliably distinguish them from Illustrative Mathematics. The authors frame this as evidence of sufficiency, not mechanism or effectiveness: [[curriculum-design|curriculum design]] is judged by coaches rather than students, the unit was also the development unit, and no single-prompt comparison isolates governance.

## Key Findings
1. **Governance did not prevent usable lessons.** Coaches rated the generated lesson about the same or better than the published lesson for a novice teacher in 70% of pairs, clearing the bar fixed in advance.
2. **Quality was judged above Eureka Math but level with Illustrative Mathematics.** Coaches preferred the generated lesson in 10 of 13 Eureka Math pairs, while the Illustrative Mathematics comparison was split.
3. **Generated lesson parts were rated mathematically sound and instructionally plausible.** Coaches flagged no mathematics errors in the generated parts and rated their instructional soundness about on par with Illustrative Mathematics.
4. **Generated parts were more runnable for a novice.** Two-thirds gave the target teacher enough to run the part, against 58% for Illustrative Mathematics and 37% for Eureka Math.
5. **Phase ratings favored generated lessons but not reliably.** Coaches rated 76% of generated lesson phases strong against 61% of published phases, while no phase difference reached statistical significance.
6. **Preparation time tracked the preference.** Coaches selected the generated lesson in nearly every pair where it needed less preparation than the published lesson, and rarely where it needed more.
7. **The design cannot attribute quality to governance.** Without a single-prompt comparison, it cannot separate the specifications and reviewer edits from the language model itself.

## What the study compared

Resolve builds a curriculum blueprint from libraries of psychometric, cognitive-science, and instructional-design specifications, then uses large language models to generate lesson prose, supports, and assessments; its specifications draw on [[cognitive-diagnosis|cognitive diagnostic assessment]] in the evidence-centered design tradition. Governance means every part of a lesson traces to those specifications. Fourteen experienced mathematics coaches compared 40 quasi-blinded pairs of Grade 6 lessons from one Resolve ratios unit with lessons from Illustrative Mathematics or Eureka Math. Each pair was seen by one coach, with names hidden. Coaches made two kinds of judgment: usability for a defined novice teacher teaching alone with ten minutes to prepare, where a 60% decision rule was fixed in advance, and quality in their own view, reported descriptively. The authors also judged lesson parts and phases, and checked whether preparation time predicted the coach's choice.

## What the coaches judged

On usability, coaches rated Resolve about the same or better in 28 of 40 pairs (70%; bootstrap 95% CI 55–83%): 18 of 27 against Illustrative Mathematics and 10 of 13 against Eureka Math. They rated Resolve better in 21 pairs and the published lesson better in 12, a difference within chance. At the part level, 66% of Resolve parts gave the target teacher enough to run them, against 58% for Illustrative Mathematics and 37% for Eureka Math. On quality in the coach's own view, Resolve was judged higher than Eureka Math in 10 pairs, tied in 2 and lower in 1 (sign test, p = .01), while against Illustrative Mathematics coaches chose Resolve higher in 8 pairs, tied in 8 and chose Illustrative Mathematics in 11 (p = .65). Across all pairs, 76% of Resolve lesson phases were rated strong against 61% of published phases, though no single phase difference was statistically reliable. Preparation time closely tracked the choice: coaches picked Resolve in 9 of 10 pairs where it needed less preparation, and in 2 of 13 where it needed more.

## What the evidence does and does not establish

The study's claim is sufficiency rather than superiority. It cannot say whether governance improved the lessons, because there was no comparison against lessons generated from a single prompt; the model, the specifications, and the content lead's edits all travelled together. It also cannot speak to whether the unit is coherent as a whole, since coaches rated each lesson on its own, and it cannot say whether teachers could teach the lessons or students would learn from them. The authors note three further constraints. The evaluated unit was also the development unit, regenerated about four times while the pipeline was tuned, making this an in-sample test. The developers designed the study, prepared lesson copies, paid the coaches and analyzed the data, and 13 of the 14 coaches had taught or coached with Illustrative Mathematics. Finally, the comparison used open editions of both curricula, and flattening Resolve lessons for review removed interactivity and nearly doubled their length relative to Illustrative Mathematics. For [[math-education|mathematics education]], the result is a [[benchmark|benchmark]] on design quality, not an effectiveness trial.

## What this means for practice

- **Instructors.** Treat a generated lesson as a draft to test against its learning goal, and check whether a new colleague could run it in the time available.
- **Curriculum designers.** Write the learning model and design specifications down before generating text, so lesson parts and assessments trace to one blueprint.
- **Administrators.** Ask for a blinded comparison against named high-quality materials before replacing them, and require student-outcome evidence next.
- **Educational technology developers.** Compare generated lessons with named comparators in quasi-blinded pairs and report results separately by comparator rather than pooled.
- **Researchers.** Test whole-unit coherence and student learning, and add a single-prompt baseline so the governance contribution can be separated from model capability.

## Limitations

- Coaches rated lessons, not teaching or learning; the "students reaching the goal" figures are coach expectations rather than student outcomes.
- All lessons came from one Grade 6 ratios unit and were rated lesson by lesson, so the study says nothing about the unit's coherence.
- The evaluated unit was also the development unit and was regenerated about four times, making this an in-sample test of the pipeline.
- The developers designed and analyzed the study and paid the coaches; 13 of 14 coaches had taught or coached with Illustrative Mathematics.
- Without a single-prompt comparison, the design cannot attribute lesson quality to the specifications and designs rather than to the language model or reviewers' edits.
- The study used open editions of both curricula, and flattening lessons for review removed interactivity and changed their length.

## Citation

Schweid, J., Coe, P., Keller, L., & Holt, L. (2026). [*Governed Generation Compared Against High-Quality Instructional Materials: An Expert Test of Grade 6 Mathematics Lessons*](https://arxiv.org/abs/2612.31081). arXiv preprint arXiv:2612.31081.
