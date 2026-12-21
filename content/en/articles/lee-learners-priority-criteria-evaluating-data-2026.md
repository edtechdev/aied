---
title: "Learners’ priority criteria for evaluating data-driven learning tools: An analytic hierarchy process study with traditional and GenAI-based concordancers"
created: "2026-12-21T06:11:40-05:00"
updated: "2026-12-21T06:11:40-05:00"
published: "2026-06-18"
type: article
authors: ["Hansol Lee", "Jang Ho Lee"]
venue: "ReCALL"
doi: "10.1017/s0958344026100512"
source_url: "https://doi.org/10.1017/s0958344026100512"
evidence_context: educational
page_kind: [evaluation]
research_method: [survey]
methods: [quantitative-research]
discipline: [language learning, english education]
level: [higher ed, undergraduate]
audience: [instructors, researchers]
pedagogy: [self-directed-learning]
technology: [generative-ai, technology-acceptance-model]
assessment: [self-report-measures]
sources: ["raw/papers/lee-learners-priority-criteria-evaluating-data-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [generative-ai, hallucination-risk, language-learning, quantitative-research, self-directed-learning, self-report-measures, technology-acceptance-model, usability-research]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Lee and Lee (2026) ask how language learners weigh the criteria they use to judge data-driven learning tools, and whether those priorities match the tools they prefer now that [[generative-ai|generative AI]] can generate concordance lines. Starting from a learner-centered framework of six criteria (comprehensibility, semantic and syntactic relevance, pedagogical value, accessibility, and support for autonomous learning), they had thirty-five Korean EFL [[undergraduate-education|undergraduates]] complete an analytic hierarchy process task: a [[self-report-measures|structured self-report questionnaire]] analyzed with [[quantitative-research|quantitative multi-criteria methods]]. Learners ranked relevance to semantic learning highest and accessibility lowest, then judged a traditional British National Corpus concordancer against a custom GPT-based one. GPT scored higher on every criterion, with the widest gap on accessibility. The authors tie this pattern to the [[technology-acceptance-model|technology acceptance model]] and to [[self-directed-learning|self-directed learning]], and present the method as a way to weight learner values rather than average them. A single-campus sample and the absence of a sensitivity analysis temper the rankings.

## Key Findings

1. Learners weight semantic relevance highest and accessibility for independent use lowest, placing support for autonomous learning second.
2. Perceived pedagogical value and relevance to syntactic learning form a middle tier.
3. Weighted by learner priorities, the GenAI-based concordancer beats the traditional BNC tool overall.
4. The GenAI tool leads on all six criteria, with its widest advantage in accessibility for independent use.
5. Both tools score highest on semantic relevance, but the BNC is weakest on accessibility and the GenAI tool on comprehensibility.

## Six criteria and a pairwise instrument

Data-driven learning puts learners in front of authentic corpus data, usually concordance lines, to notice patterns and test hypotheses. In [[language-learning]], it is credited with building autonomy and data literacy. Lee and Lee drew six criteria from that literature: comprehensibility as a precondition for noticing, semantic and syntactic relevance as the content of learning, and accessibility, perceived value and autonomy support as conditions for sustained use.

Participants compared all pairs of the six criteria (15 questions on a 9-point scale), then the two tools on each criterion (six questions). Matrices were aggregated with geometric means and checked with a consistency ratio that reached 0.009, inside the 0.10 threshold. The authors argue weighting captures what mean ratings miss: averaging treats a tool that partly satisfies every dimension as equivalent to one that satisfies the dimensions learners value most.

## Where learners place the weight

Semantic relevance carried the largest weight, 0.230, ahead of autonomy support at 0.186 and perceived pedagogical value at 0.156. Syntactic relevance (0.149) and comprehensibility (0.141) followed, with accessibility for independent use last at 0.137. Semantic relevance counted 1.544 times as important as syntactic relevance and 1.679 times as important as accessibility.

The authors read the ordering as confirming two DDL claims: that corpus work serves meaning-focused vocabulary exploration and fosters independence. They also flag a mismatch: comprehensibility and ease of operation attract much researcher discussion yet learners placed both near the bottom, and AHP's independence assumption splits overlapping constructs apart.

## Two concordancers

Thirty-five [[english-education|English education]] majors at a private [[higher-ed|university]] in Seoul took part: 11 men, 24 women, mean age 21.7, English at B2 or C1. Each studied 10 target verbs from the lowest-scoring items on a course vocabulary test; five went to each condition, with 20 minutes per session across two weeks. The traditional condition used Tom Cobb's online concordancer to query the BNC. The GenAI condition used a GPT-4o "My GPTs" tool that returned 20 keyword-in-context lines per word without definitions.

With learner weights applied, GPT scored 0.726 against 0.274, leads of 2.17 to 3.76 times. The largest gap sat in accessibility, 0.109 against 0.029, even though that criterion carried the lowest weight, echoing a long [[usability-research|usability]] complaint about traditional concordancers. Semantic relevance gave 0.162 against 0.068; autonomy support gave 0.146 against 0.041. Both tools peaked on semantic relevance, yet the BNC bottomed out on accessibility and GPT on comprehensibility, at 0.101. GPT's weakest criterion still outscored the BNC's strongest.

## What the method adds and what remains open

The paper positions AHP as a complement to [[technology-acceptance-model|technology acceptance model]] studies and heuristic usability checklists. It suggests expert panels could prioritize criteria for program evaluation and teacher training, and pairwise logic could settle choices such as feedback formats or translanguaging. The data record perceptions only, so the authors call for experimental comparisons of outcomes; for GenAI-generated lines, the [[hallucination-risk|risk of fabricated examples]] is the objection the field has raised. A novelty effect is unresolved, and with 35 learners in one department the ordering mainly demonstrates the method.

## What this means for practice

- **Instructors.** Elicit learners' priorities before adopting a tool; expect them to value semantic usefulness and independent use over interface polish.
- **Educational technology developers.** Treat standalone operability as the differentiator: learners rated accessibility lowest yet split most sharply on it, so a tool that works without a technician can shift preference.
- **Curriculum designers.** Build a path from guided corpus work to unsupervised use, since autonomy support ranks second and a classroom-bound tool cannot realize that value.
- **Assessment designers.** Use pairwise weighting when comparing candidate tools, and report the consistency ratio alongside weights; 0.009 shows what a defensible group matrix looks like.
- **Researchers.** Pair AHP weights with outcome measures, since perception rankings cannot show whether learners who prize semantic relevance gain more.

## Limitations

- The sample was 35 English education majors at one Korean university, at CEFR B2 or C1, so the weights describe a narrow, advanced group; the authors present the study as feasibility work.
- AHP is not inferential and the design collected no learning-outcome data, so priorities cannot be linked to gains or tested for group differences.
- Geometric-mean aggregation obscures individual dispersion, and no sensitivity analysis was run although small weight changes can reorder rankings.
- A novelty effect cannot be excluded given participants' lack of prior exposure to a GPT-based concordancer.
- The traditional condition used one interface, Tom Cobb's BNC concordancer, so accessibility judgments may reflect that interface; the criteria were author-derived from a literature review, and criterion independence sits awkwardly with overlapping constructs such as comprehensibility and accessibility.

## Citation

Lee, H., & Lee, J. H. (2026). [Learners’ priority criteria for evaluating data-driven learning tools: An analytic hierarchy process study with traditional and GenAI-based concordancers](https://doi.org/10.1017/s0958344026100512). ReCALL, 38(3), 366-381.
