---
title: "Mapping the landscape of AI-driven feedback in education: a scoping review"
created: "2026-12-03T21:51:41-05:00"
updated: "2026-12-15T17:42:00-05:00"
type: article
published: "2026"
doi: "10.3389/feduc.2026.1799346"
sources: ['raw/papers/lipnevich-ai-driven-feedback-scoping-review-2026.md']
confidence: medium
evidence_context: educational
page_kind: [synthesis]
research_method: [literature review]
discipline: []
level: [secondary, higher ed]
audience: [researchers, instructors, policymakers]
pedagogy: []
technology: [generative-ai]
assessment: [feedback, ai-feedback-quality, assessment, automated-essay-scoring]
methods: [meta-analysis-systematic-review]
institutions: []
ethics: [automation-bias, privacy]
foundations: [theories-and-frameworks]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-03"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Lipnevich et al. (2026) report that a PRISMA [[meta-analysis-systematic-review|scoping review]] of 104 empirical studies published between 2008 and 2024, narrowed from more than 32,000 deduplicated records with the help of AI-assisted screening. It maps who studied [[feedback|AI-driven feedback]], with which tools, in which countries, and at which educational levels, then asks what those studies actually found. The verdict splits. Learners and instructors rate [[ai-feedback-quality|AI feedback]] favorably and often cannot distinguish it from teacher feedback; the studies that measured learning tell a narrower story, with teacher feedback frequently remaining superior and hybrid arrangements pairing AI with [[human-in-the-loop-ai|human oversight]] consistently outperforming AI working alone. The authors call the result a historical snapshot.

## Key Findings

1. **Most of what is known about AI feedback is knowledge about one product.** Forty-one of the 104 studies examined [[generative-ai|ChatGPT]], 22 examined bespoke systems, and 19 named no platform. Exactly one put a purpose-built system head to head with a general-purpose model.
2. **Teacher feedback still wins on quality, and human-AI hybrids win outright.** Where studies compared sources directly, teacher feedback often remained superior (Steiss et al., 2024), yet [[feedback]] combining AI output with teacher oversight consistently outperformed AI-only conditions (Pahi et al., 2024). That pairing is the load-bearing result, not a caveat.
3. **Approval ratings run well ahead of [[learning-gains|learning gains]].** Twenty-four studies examined perceptions, and instructors judged only about 30% of GPT-generated messages to need significant rewriting (Wan and Chen, 2024). But only nine of the 24 linked attitudes to any performance measure, leaving open whether the warmth reflects [[assessment-validity|pedagogical value]] or novelty.
4. **The map is Asian and tertiary.** Fifty-five came from Asian countries, 30 from China alone, against 15 from the United States, seven from Europe, four from Latin America, and two from Africa. Seventy-six studied [[higher-ed]] students; primary and [[secondary-education]] together accounted for 13.
5. **Latency, not intelligence, is where the measurable effects sit.** A delay of roughly one to three seconds optimized performance in the single study that manipulated timing (Shi and Deng, 2024), and gains were larger when participants knew they were working with AI. Only 13 studies collected interaction data, so most reported effects have no observed mechanism.
6. **[[ethics]] are discussed far more than they are studied.** Privacy and [[academic-integrity|academic integrity]] recur across the sample, but fairness was never tested: no study examined whether systems perform differently across demographic groups or [[neurodiversity|neurodivergent learners]]. The reviewers call the near-absence of work on [[bias-mitigation|algorithmic bias]] a striking gap.

## What the review actually covered

The reviewers searched ProQuest Dissertations & Theses Global and Web of Science on 31 July 2024, closing on 24 September. After deduplication, 32,580 records went into ASReview LAB, an [[active-learning]] tool that ranks records by predicted relevance. The stopping rule was loose: screening ended at 3% of the set, roughly 1,000 titles and abstracts, or after 100 consecutive screens with no new inclusion, so records ranked low were never seen by a human. Survivors moved to Rayyan for full-text review; 278 were sought, four could not be obtained, and 274 were read. Of those, 170 failed eligibility, mostly for not studying AI and education together, leaving 104 studies from 2008 to 2024. A pilot on ten randomly selected studies fixed the coding frame; one researcher coded the full set, a second coded 20% independently, and agreement reached a kappa of 0.87.

The shape that emerges is lopsided. Experimental designs (49) and [[mixed-methods-research|mixed-methods designs]] (44) carry the sample; content analysis, used in 53 studies, was the most common technique, usually judging the quality of AI comments rather than their effect on a learner. Samples skew toward university students: 76 drew on [[higher-ed]], 93 sampled students at all, and only 12 sampled educators. [[english-education|English as a foreign language]] was the largest subject area, at 34 studies.

## The gap between liking feedback and learning from it

The review's most useful move is taxonomic. It separates studies that asked people how AI feedback felt from studies that measured whether it worked, and refuses to let the first stand in for the second. Perceptions were warm: students called the output personalized and useful, instructors grew more open once they understood the tool's limits, and in several comparisons neither group could reliably spot machine-written comments.

That reading is defensible and slightly dangerous. Nine of the 24 perception studies linked attitudes to a performance measure, so for the other fifteen the enthusiasm is unanchored — consistent with a novelty effect, a real improvement, or relief at faster turnaround. The 24 performance studies, nine of them quasi-experiments with pre/post designs, complicate the picture: gains appeared, but clustered where a teacher stayed in the loop. Three constructs — how feedback is rated, how it scores on a [[rubrics|rubric]], and what a learner does differently afterward — get reported in the same vocabulary.

## Why the hybrid result survives the noise

The review cannot pool its studies. What it does instead is name the conditions under which results turn favorable: studies that trained students or teachers, involved teachers in developing or curating the feedback, and paired AI with human oversight did consistently better than standalone deployments. That pattern held across the contexts the reviewers could compare, which is why hybrid design reads as a finding rather than a hedge.

It also resolves a puzzle in the wider literature. Kaliisa and colleagues' 2026 [[meta-analysis-systematic-review|meta-analysis]] of 41 studies found no statistically significant average difference between AI and human feedback on performance or perception. Read alone, that is a null result; read against this review, it is an artifact of averaging — if AI feedback helps under some conditions and hurts under others, a pooled mean cancels the two. Task complexity, implementation design, and teacher mediation are precisely what effect-size aggregation cannot see. Effectiveness, on this account, is a property of the arrangement rather than of the model.

## What the map leaves unmeasured

Two absences are structural. The first is silence on who the feedback is for. No study examined differential performance across demographic groups, learner characteristics, or neurodivergent populations; primary and secondary schooling together contributed 13 studies; [[global-south|low-income countries]] barely appear. Bias in automated feedback is a live risk this literature did not test.

The second is the teacher. AI was the principal feedback source in most of the sample; only 11 studies involved instructor feedback at all. Among the 22 studies of purpose-built systems, exactly one focused on primary school teachers. Where teachers did appear, they were usually asked whether they liked the output, which is a different question from whether their [[teacher-role|professional judgment]] improved the feedback students received. A field that treats hybrid design as its central recommendation has studied the human half thinly — and the count of [[student-ai-interaction|interaction data]] in 13 studies suggests the same on the learner side.

## What this means for practice

- **Instructors.** Treat AI output as a first draft to be edited, not a verdict to forward; the strongest result in the sample is that pairing it with your own judgment beats using it alone.
- **Course designers.** Build the pairing into the workflow as a named step with a time budget, rather than leaving students to reconcile contradictory machine and teacher comments alone.
- **Administrators.** Ask vendors for evidence that their system performs comparably across learner groups. The review found no such evidence, and its absence should not be read as fairness.
- **Teacher educators.** Teach [[ai-ed-evaluation|evaluation of AI]] feedback as a [[feedback-literacy]] skill, including its failures on complex tasks; structure, content logic, and coherence are where machine judgment was weakest.
- **Program evaluators.** Measure what students do after receiving feedback, not only how they rate it. Perception surveys are cheap and plentiful; the blind spot is shared with most course evaluations.

## Limitations

- The search closed on 24 September 2024. Later work, including most research on newer reasoning-capable models, is absent, so the review reads as a snapshot rather than a current account.
- One researcher coded all 104 studies; a second independently coded 20%. A kappa of 0.87 is strong evidence about that fifth of the sample and says nothing about the rest.
- ASReview's stopping rule — 3% of the set, or 100 screens without an inclusion — has no validated threshold, and excluded abstracts were never manually verified.
- Two databases only, and English only. That likely over-represents dissertations and anglophone journals while missing research from exactly the contexts the review calls understudied.
- Heterogeneity precluded pooling. With no standardized outcome measures, the review describes a landscape but cannot estimate an effect; the timing result rests on a single study.
- Four full texts were unobtainable, and studies outside active-learning settings were excluded by design, narrowing the instructional formats covered.

## Citation

Lipnevich, A. A., Taranto, C. A., DeLuca, C., Nukpetsi, E., Rickey, N., Hopfenbeck, T., Carter, E., & McGrane, J. (2026). [*Mapping the landscape of AI-driven feedback in education: a scoping review*](https://doi.org/10.3389/feduc.2026.1799346). Frontiers in Education, 11, 1799346.
