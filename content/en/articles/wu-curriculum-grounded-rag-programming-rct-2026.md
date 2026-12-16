---
title: "Curriculum-grounded retrieval-augmented generation in programming education: Response quality, student perceptions, and performance in a randomized controlled trial"
created: "2026-12-02T07:33:00-05:00"
updated: "2026-12-16T03:20:22-05:00"
type: article
authors: ["Wu, T.-T.", "Lee, H.-Y."]
published: "2026"
venue: "International Journal of STEM Education"
source_url: https://doi.org/10.1186/s40594-026-00664-5
doi: "10.1186/s40594-026-00664-5"
sources: ['raw/papers/wu-curriculum-grounded-rag-programming-rct-2026.md']
source_depth: full text
confidence: high
evidence_context: educational
research_method: [experiment]
page_kind: [synthesis]
level: [higher ed]
discipline: [cs education]
audience: [researchers, curriculum designers, educational technology developers, instructors]
foundations: [curriculum-design, cognitive-offloading]
pedagogy: [prior-knowledge, student-ai-interaction]
technology: [rag, generative-ai, technology-acceptance-model, prompt-engineering]
assessment: [learning-gains, self-report-measures]
methods: [rct, quantitative-research]
ethics: [trust, trust-calibration, hallucination-risk]
connected_concepts: [curriculum-design, cognitive-offloading, prior-knowledge, student-ai-interaction, rag, generative-ai, technology-acceptance-model, prompt-engineering, learning-gains, self-report-measures, rct, quantitative-research, trust, trust-calibration, hallucination-risk]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-02"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-16"
    agent: hermes-agent
---

> **Synthesis:** Wu and Lee randomized first-year undergraduates in an introductory [[cs-education|Python course]] at a Taiwanese public [[higher-ed|university]] to a curriculum-grounded [[conversational-ai|chatbot]] or a standard [[llm|large language model]] chatbot that shared the model, messaging interface and [[pedagogy|pedagogical]] prompt. The treatment bundled retrieval over course materials, source citation, curricular constraints, a structured response format and uncertainty signaling, so the trial estimates the bundle rather than any one feature. On sampled query-response pairs, out-of-scope constructs fell from 38% to 7% and expert-rated [[curriculum-design|curriculum alignment]] rose; grounded students also submitted projects sooner and passed more tests. The study shows what grounding a course chatbot can buy when the alternative is an equally fluent general model, though the authors attribute no gain to a single feature.

Most work on [[rag|retrieval-augmented generation]] treats retrieval as a remedy for [[hallucination-risk|hallucination]]: the model states something false, and evidence corrects it. Wu and Lee name a second failure. A response can be entirely accurate and still be unusable by a beginner, because it introduces functions, modules and solution strategies the course has not taught. They call this response dispersion — constructs or approaches beyond the curriculum covered at the time of the query, regardless of factual correctness — and measure it as the proportion of distinct constructs that fall outside the materials available through that week. That reframes what an evaluation must check, and sets the trial's limit.

## Key Findings

- **A correct answer can still be out of scope.** Coders counted each distinct out-of-scope construct once per response. The grounded configuration averaged 0.35 out-of-scope constructs against 2.85, so 7% of the constructs it presented fell outside the course against 38% of the standard chatbot's, and it offered 1.08 alternative solutions against 2.25.
- **Alignment, not accuracy, produced the largest expert-rated gap.** Three blinded experts rated on five-point scales: alignment 2.73 to 4.42, pedagogical appropriateness 3.38 to 4.15, factual accuracy 3.82 to 4.28. The smallest gap is the finding: a general model already answers introductory Python correctly, just off-curriculum.
- **Students found it more useful and more trustworthy, and equally easy to use.** On seven-point scales, usefulness was 5.58 against 4.32, trustworthiness 5.45 against 3.89, and ease of use 5.82 against 5.68, the last indistinguishable between conditions.
- **All three coursework outcomes moved.** Submission 18.42 h against 24.56 h, completion rate 91.51% against 79.87%, code correctness 82.68% against 71.35%, and a composite performance index about one standard deviation apart.
- **Query volume did not differ; weekly regularity did.** 27.5 queries against 23.2, 5.2 active weeks of six against 4.5, and regular use 90.6% against 73.6%. The composite difference survived adjustment for query volume.

## Dispersion is a scope problem

The warrant is [[cognitive-load-theory|cognitive load]]. A novice handed five alternatives for slicing a string must read, evaluate and reconcile material the instructor has not taught; those demands are extraneous, arising from presentation rather than difficulty.

Two patterns fit that account without testing it: the alignment advantage was largest for data structures (d = 2.68) and smallest for control structures (d = 1.85), and the submission gap widened from d = 0.52 in Week 2 to d = 1.15 in Week 7 as projects grew harder. Load itself was never measured, so what survives is a measurement consequence: scoring only factual error will call the two systems closer than they are.

## One bundle, five features

Both conditions ran on GPT-4.1-mini through the same LINE interface with a parallel pedagogical prompt. Only the grounded prompt required document-and-page citation, course terminology, course-aligned examples, a five-part structure and an explicit statement when retrieved material was insufficient.

The design buys participant-level validity and gives up feature-level attribution: visible citations plausibly raised trust on their own, and structure plausibly changed how usable responses felt. Source transparency, 4.53 against 1.92 (d = 3.70), confirms the citation feature was implemented — and that students could see which system they had.

## Trust carries more than ease of use

The cascade runs from response quality through usefulness and [[trust|trustworthiness]] to performance. The [[technology-acceptance-model|technology acceptance model]] covers the first half; trust is added because a novice cannot readily check a plausible explanation. Trustworthiness carried 45.0% of the total condition difference, ease of use 2.5%, and usefulness 37.8% in the simple specification.

The moderation result is the least secure: the trustworthiness pathway was larger at lower baseline ability (0.49) than at the mean (0.36) or one standard deviation above it (0.24, interval including zero), and the index of moderated mediation was − 0.010 — a gradient that fits the expertise reversal effect, under which guidance helps students with [[prior-knowledge|little prior knowledge]] and grows redundant for those who can filter for themselves. But the interaction for the composite was not significant, so it covers the trust path, not the performance gain. Perceptions were collected in Week 8, after all six projects, so success may have produced the ratings rather than the reverse.

## How large the differences were

The contrast is wide wherever the study measured an outcome, and narrowest exactly where a general model already performs. Dispersion itself separated sharply, at d = 1.95 for the count of out-of-scope constructs and 2.13 for their share; the blinded expert scales at d = 2.23 for alignment, 1.08 for appropriateness and 0.68 for accuracy. Perceptions moved less evenly — usefulness at d = 1.22, trustworthiness at 1.50, ease of use at 0.17 with p = .387 — and the coursework outcomes ran at 18.42 h against 24.56 h for submission (d = 0.80 for the 6.14 h gap), 91.51% against 79.87% completion, and 82.68% against 71.35% of tests passed. The composite performance index differed by d = 1.04. Query volume did not differ significantly (p = .071, d = 0.35); active weeks of use did (d = 0.63). With query count covaried the composite difference held, F(1, 103) = 25.11, p < .001, partial η² = 0.196, and the source-transparency item — 4.53 against 1.92, d = 3.70 — is how the authors show the citation feature was delivered rather than assumed.

## What this means for practice

- **Instructors adopting a course assistant.** Score scope, not only accuracy: count the constructs in sampled responses that the class has already met.
- **System designers.** Treat the curriculum as a retrieval and prompt boundary: narrow retrieval over course artifacts, cited pages, and a statement of what the material does not cover.
- **Curriculum leads.** Expect gains where the course has local conventions: dispersion mattered most for data structures, least for control structures.
- **Teachers reading satisfaction surveys.** Week-8 ratings summarize the whole term, not the responses, and citations can raise trust merely by looking checkable.
- **Researchers.** Report exposure, and treat its adjustment as diagnostic. Query volume is not attention, and other tools went unlogged.

## Limitations

- The randomized estimand is the bundle; no component is identified, as the authors concede.
- The cascade is exploratory: ten multivariate models on 106 students, one retrospective measurement of perceptions, and a saturated path that fits by construction.
- The 120 pairs were treated as independent although drawn from 53 students per condition, and the conditions answered unmatched queries.
- Quality was rated at output level but perceptions and performance per student, so the streams do not link experienced quality to outcomes; label blinding left citations visible, scope was coded without reference to correctness, load was never measured, and the setting is one course on one model stack.

## Citation

Wu, T.-T., & Lee, H.-Y. (2026). [*Curriculum-grounded retrieval-augmented generation in programming education: Response quality, student perceptions, and performance in a randomized controlled trial*](https://doi.org/10.1186/s40594-026-00664-5). *International Journal of STEM Education*.