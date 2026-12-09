---
title: "Students’ knowledge about self-regulated learning with generative AI – Development and validation of a situational judgment test"
created: "2026-12-07T09:10:00-05:00"
updated: "2026-12-07T09:10:00-05:00"
type: article
authors: ["Naujoks, N.", "Händel, M."]
published: "2026-12-04"
venue: "EdArXiv preprint"
source_url: "https://doi.org/10.35542/osf.io/pg2jc_v1"
doi: "10.35542/osf.io/pg2jc_v1"
foundations: [ai-literacy]
pedagogy: [self-regulated-learning, metacognition, motivation]
technology: [generative-ai, llm, conversational-ai]
assessment: [assessment, educational-measurement, self-report-measures, psychometrically-aware-ai]
methods: [quantitative-research]
research_method: [instrument development, survey]
discipline: [learning sciences]
level: [higher ed]
audience: [researchers, instructors, administrators]
page_kind: [evaluation]
sources: ['raw/papers/srl-genai-situational-judgment-test-2026.md']
confidence: high
evidence_context: educational
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-07"
    agent: hermes-agent
---

> **Synthesis:** Asking students whether they are good at using AI measures confidence, not competence. This paper builds a situational judgment test (SJT) that instead asks students to judge which learning strategy is more useful when studying with [[generative-ai|generative AI]], scored against expert ratings. Two scenarios — planning a study project and creating a summary — each span the forethought, performance and self-reflection phases of [[self-regulated-learning|self-regulated learning]]. Across 49 pairwise comparisons the instrument showed satisfactory Rasch reliability (EAP/PV = .87) and a two-dimensional structure (latent r = .69). Students' judgments matched experts on 55.11% of comparisons, and the scores correlated r = .42 with a general strategy-knowledge test while showing no correlation with [[self-efficacy|self-efficacy]] for GenAI and a negative correlation (r = -.30) with the belief that AI is more objective than humans. For [[ai-literacy|AI literacy]] [[assessment|assessment]], the result is a usable alternative to [[self-report-measures|self-report scales]] that routinely overstate what learners can actually do.

## Key Findings

1. **The test measures conditional strategy knowledge, not attitudes.** Students read a study scenario and choose which of two strategies is more useful for learning with [[generative-ai|GenAI]]; their choices are scored against expert consensus, so a high score means their judgments resemble experts' judgments.
2. **Construction combined interviews and expert review.** The items came from a literature review and problem-centered interviews with 18 students, and content validity was checked by 48 self-regulated learning and AI scholars before the main study.
3. **The final scale has 49 usable comparisons.** Two pairwise comparisons were excluded after Rasch screening, and the remaining items spread from -2.15 to 1.24 logits with separation S = 4.42 and separation reliability .95.
4. **Reliability is good for a short instrument.** EAP/PV reliability was .87 and WLE reliability .86; a two-dimensional model fit better than a unidimensional one, χ²(2) = 78.20, p < .001, with a latent correlation of r = .69 between the planning and summarizing dimensions.
5. **Most students' judgments only partly match experts.** Average ability was M = -0.02 (SD = 0.87), and students agreed with expert rankings on 55.11% of the comparisons — better than chance, far from mastery.
6. **Convergent and discriminant evidence supports the construct.** Scores correlated r = .42 with a strategy-knowledge test for self-regulated learning without GenAI, showed no linear correlation with GenAI self-efficacy (.00 to .03), and correlated r = -.30 with the machine heuristic — the belief that AI output is more objective than human judgment.
7. **Group differences were small.** Students in education did not differ from students in other disciplines (p = .343, η² = .01), while male students scored slightly higher (p = .017, η² = .03).

## What the instrument measures

The target construct is conditional knowledge: knowing which strategy fits a situation, not knowing that a strategy exists or feeling capable of using it. Each scenario walks through the three phases of [[self-regulated-learning|self-regulated learning]] — forethought, performance, self-reflection — and asks students to compare two plausible strategies, one of which experts rated as more useful for learning rather than for finishing quickly.

That design deliberately separates strategy knowledge from the dispositions that self-report scales mix together. A student can feel confident with [[llm|LLMs]], enjoy using them, and still choose the strategy that produces a fluent answer with no learning. The near-zero correlations with GenAI self-efficacy and the negative correlation with the machine heuristic are the evidence that the test is picking up something different from enthusiasm.

## What the validation found

The Rasch analysis is the substantive contribution. Item fit was acceptable across the comparisons, the difficulty range covers a plausible ability spread, and the person-fit screen removed 26 respondents whose response patterns were inconsistent — leaving 191 students in the final analyses from 218 who completed the questionnaire. Reliability above .85 is unusual for a test this short, and it means the instrument can be used for individual feedback, not only group research.

Two findings complicate a simple "students are unprepared" story. Discipline made no difference, so the gap is not confined to non-education students. Gender produced a small advantage for men, and the authors report it without a mechanism; it should be treated as a difference to monitor rather than an explanation.

## Why this matters for AI literacy assessment

Most [[ai-literacy|AI literacy]] instruments ask learners to rate their own skills, and those ratings correlate weakly with performance. This test offers institutions a short, scenario-based alternative that can be scored objectively and used before and after an intervention. Its limitation is the mirror of its strength: it measures judgments about strategies, not whether students actually regulate their learning when a chatbot is open in another window.

For [[assessment|assessment]] design, the instrument suggests a practical pattern. Instead of asking "how well do you use AI?", present a concrete study task and ask which of two approaches will produce more learning, then check the answer against expert judgment. That is cheap to administer and hard to fake.

## What this means for practice

- **Instructors.** Use scenario comparisons as a pre-course diagnostic. Ask students to choose between two study strategies with AI and explain the choice; the reasoning exposes whether they are optimizing for completion or for understanding.
- **Program designers.** Pair any AI-literacy workshop with a strategy-knowledge measure rather than a satisfaction survey, and re-test after the intervention.
- **Researchers.** Treat self-report AI literacy and strategy knowledge as separate constructs. The near-zero correlation here means one cannot stand in for the other.

## Limitations

- The test covers two scenarios only — planning a study project and summarizing content — so it does not represent coding, exam preparation or translation tasks, which the authors name as likely to require different knowledge.
- The sample was German higher-education students, 60.9% female and concentrated in education programs, so norms for other populations are not established.
- Validity evidence is cross-sectional and correlational; the paper does not show that scores predict actual learning or [[transfer-of-learning|transfer]].
- The comparison measures were themselves self-reports, which limits how strongly discriminant validity can be claimed.
- Person-fit screening removed 26 respondents, and the resulting N = 191 differs from the N = 192 reported in the abstract.

## Citation

Naujoks, N., & Händel, M. (2026). [*Students’ knowledge about self-regulated learning with generative AI – Development and validation of a situational judgment test*](https://doi.org/10.35542/osf.io/pg2jc_v1). EdArXiv preprint.
