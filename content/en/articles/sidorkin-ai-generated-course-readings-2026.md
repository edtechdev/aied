---
title: "From One-Size Texts to Tailored Readings: Student Experiences with AI-Generated Course Materials"
doi: "10.55982/openpraxis.18.3.1141"
created: "2026-09-14T11:10:12-04:00"
updated: "2026-10-28T01:06:31-04:00"
type: article
foundations: [ai-literacy, curriculum-design]
pedagogy: [scaffolding]
technology: [adaptive-learning, generative-ai, personalized-learning]
methods: [mixed-methods-research]
ethics: [hallucination-risk, trust-calibration]
research_method: [case study, thematic analysis]
level: [higher ed]
sources: ['raw/papers/sidorkin-ai-generated-course-readings-2026.md']
confidence: high
audience: [instructors, curriculum designers]
---

> **Synthesis:** Sidorkin (2026) documents a proof of principle in which weekly readings for a graduate educational leadership course were generated on demand by an AI "Class Companion", replacing a commercial textbook and implementing what the author calls *dual tailoring* along two dimensions at once: interest (sector, professional role, local examples) and [[reading-education|comprehension level]] (pacing, definitions, [[scaffolding|scaffolded steps]]). Surveying 24 students and analyzing 4,487 pages of reading logs, the study finds that students rated the readings as useful preparation and that 75 percent agreed they learned more than in a comparable course without AI, while the artifact analysis confirms measurable, non-cosmetic differentiation between logs. The boundary conditions are equally clear: readings often lacked internal traceability, citation practice was inconsistent, and over-specific institutional claims appeared without supporting evidence, producing a stance of bounded trust rather than blanket acceptance. A secondary finding is that the workflow functioned as implicit training in [[ai-literacy|critical engagement with probabilistic text]], as students learned to request checkable evidence and to refuse explanations that exceeded their warrants.

## Key Findings

1. **AI-generated readings were accepted as a workable textbook substitute, with reservations.** In a [[higher-ed|graduate]] course, 83 percent rated assignment support effective, 88 percent reported their AI skills grew, and 75 percent said they learned more than in a comparable course, while assessing knowledge and skills drew the only "Not effective" votes.
2. **Dual tailoring is a real instructional configuration, not a slogan.** Interest tailoring adapted readings to the learner's professional context (community college, CSU, UC, private nonprofit), role (department chair, HR analyst, dean, student affairs) and problem type, while comprehension-level tailoring adjusted pacing, definitions, vocabulary density and depth on request. Both dimensions ran through the same mechanism, iterative prompting, so students requested a first-pass reading and then asked targeted follow-ups to reframe, deepen, simplify or localize it.
3. **Artifact analysis shows tailoring markers were frequent but uneven.** In a systematic page sample across ten logs, dictionary-based tailoring markers averaged about 52 per 10,000 words and ranged from 39 in one log to 74 in another, so [[personalized-learning|personalization]] was structural but variable in intensity.
4. **Logs shared a backbone while diverging in context.** Pairwise textual similarity stayed moderate across logs and the rank ordering held under robustness checks, while comprehension prompts reliably produced denser scaffolding: definitional markers ran three to nine times higher after such prompts, and the clearest cases layered a definitional explanation over a procedural one anchored in a higher-[[educational-policy-ai|education policy]] scenario.
5. **Internal traceability was weak, and citation practice inconsistent.** Only about 0.80 percent of the 4,487 pages carried APA-style in-text citations and roughly 0.53 percent carried URLs — the classic [[hallucination-risk|sourcing]] problem of [[generative-ai|generative AI]] coursework — and where sources did appear, Wikipedia sat alongside peer-reviewed work without labels students could use.
6. **Over-specific institutional claims were the most consequential failure mode.** About 1.03 percent of pages paired "Sacramento State" or "Sac State" with assertive policy verbs, producing claims about revised retention, tenure and promotion policies or CSU Executive Orders that provided no verifiable citation. Sidorkin argues that specificity raises the cost of error in instructional settings, and that the fix is not to avoid AI generation but to treat it as draft production under instructor review, followed in the next semester by a [[rag|retrieval-augmented]] design anchored in curated sources.
7. **Verification behavior was present, learnable, and uneven.** Of 837 student turns across logs B through K, 23 (about 2.7 percent) contained conservative risk-aware moves such as correcting AI assumptions ("that is inaccurate I work in student housing at UC Davis"), demanding checkable cases, or stating confusion early; two logs contained no such turns at all. Survey comments reinforce a [[trust-calibration|bounded trust]] profile, with four of 24 respondents using dependence language, one naming the need for "[[teacher-role|teacher]] oversight," and one describing themselves as "somewhat codependent on the AI for reassurance and structure."

## What this means for practice

- **Instructors.** Treat AI generation as draft production under review, not finished text: APA-style in-text citations appeared on only about 0.80 percent of the 4,487 pages, and about 1.03 percent paired "Sacramento State" with assertive policy verbs about retention, tenure and promotion rules or CSU Executive Orders. Position the assistant as a fallible guide rather than an authority, use applied activities such as case analysis and [[simulation|simulations]] as the quality-control layer, and treat the [[pedagogy|pedagogical]] payoff of visible quality variance plus required verification as a hypothesis rather than a finding.
- **Instructors.** Require follow-up interaction rather than one-shot readings — the course asked for at least three follow-up questions per reading, and definitional markers ran 3.4x to 8.7x higher after comprehension-oriented prompts than in baseline explanatory text, which surfaced otherwise latent comprehension gaps and produced the raw material for on-demand [[adaptive-learning|adaptive]] [[scaffolding|scaffolding]] of the kind students valued for its contextual specificity, adjustability and clarity.
- **Designers.** Curate vetted sources into the assistant's knowledge base and label source types explicitly, so students infer quality from labels rather than context: Wikipedia appeared on about 1.65 percent of pages alongside peer-reviewed anchors such as (Freeman, 1984) and (Coombs, 2007), with no visible differentiation.
- **Instructors.** Name and model verification moves instead of assuming a critical stance emerges on its own: only 23 of 837 student turns (about 2.7 percent) contained a correction of the assistant, a demand for checkable evidence, or an early statement of confusion, so these moves should be modelledUS with excerpts from the course's own interaction archive and normed through peer practice.
- **Designers.** Budget the hidden labor the approach implies — [[prompt-engineering|prompt design]], output review and verification [[scaffolding|scaffolding]] — and plan [[educational-development|faculty development]] alongside any rollout, because the workload is lower than authoring a textbook but not zero.

## Limitations

- Evidence comes from a single graduate educational leadership course: 24 students completed the survey and consented to participation, on [[self-report-measures|self-reported]] perceptions rated on 4-point scales, with no control condition.
- The artifact analysis covers reading logs B through K only (Log A was excluded because it used chat links rather than the standardized PDF format), sampled at 1/5-page intervals and coded with dictionary-based markers rather than human judgment, over 13,728 to 22,034 words per log.
- Internal traceability was weak across the corpus — about 0.80 percent of pages carried in-text citations, URLs appeared on roughly 0.53 percent, and DOI strings were essentially absent — so most claims could not be audited from within the artifact itself.
- Transferability to undergraduate or large-enrollment settings remains untested, and the five design principles the author draws from the study are presented as a hypothesis rather than a demonstrated outcome.

## Citation

- Sidorkin, A. M. (2026). [From One-Size Texts to Tailored Readings: Student Experiences with AI-Generated Course Materials](https://doi.org/10.55982/openpraxis.18.3.1141). *Open Praxis*, 18(3), 506-522.
