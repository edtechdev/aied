---
title: "Generative Artificial Intelligence-Assisted Self-Directed Learning among University Students from a Human-Computer Interaction Perspective: Interaction Patterns, Cognitive Biases, and the Dilemma of Learner Agency"
created: "2026-12-09T12:00:00-05:00"
updated: "2026-12-31T13:10:00-05:00"
type: article
authors: ["Wang, B."]
published: "2026"
venue: "Computers and Artificial Intelligence, 3(7), 37-49"
source_url: "https://doi.org/10.70267/cai.v3n7.3749"
doi: "10.70267/cai.v3n7.3749"
technology: [generative-ai, llm]
methods: [qualitative-research]
foundations: [agency, human-ai-collaboration, cognitive-offloading]
pedagogy: [self-directed-learning, metacognition]
ethics: [trust-calibration, automation-bias]
level: [higher ed]
audience: [researchers, instructors, educational technology developers]
research_method: [literature review]
page_kind: [framework]
sources: ['raw/papers/wang-genai-self-directed-learning-hci-2026.md']
confidence: medium
evidence_context: educational
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-09"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
source_depth: full text
---

> **Synthesis:** Wang (2026) argues that the educational value of [[generative-ai|generative AI]] in university study cannot be read off use frequency or assignment quality, because the answers students get and the learning they keep are two different outcomes. The paper is a narrative and theoretical review of 31 sources, nine of them empirical studies of [[higher-ed|university students]], organized around [[student-ai-interaction|interaction patterns]], the [[human-ai-collaboration|cognitive division of labor]], and [[agency|learner agency]]. Its contribution is a concept, interaction cost asymmetry: the gap in time, operations, and subjective effort between the pathway that produces a usable answer and the pathway that verifies and reflects on it within the same task. Wang proposes a model in which that cost gap shapes pathway selection, which shapes task performance and independent learning, and derives three testable propositions. No data are collected. For [[self-directed-learning]] and [[trust-calibration]], the value is an operational vocabulary for why fluent answers can crowd out the checking that makes them educational.

## Key Findings

1. **The paper defines interaction cost asymmetry as a design variable.** It is the difference in time, operations, and subjective effort between the answer-acquisition pathway and the verification-reflection pathway, compared within the same task and starting point.
2. **The empirical literature it reviews shows a lopsided pattern.** In dialogue-record analysis by Zhu and colleagues, goal-directed searching and knowledge acquisition were prominent while autonomous planning, evaluation of generated content, and [[metacognition|metacognitive monitoring]] were limited; the author calls this a structural imbalance in interaction.
3. **Task gains and [[learning-gains|learning gains]] dissociate.** Fan and colleagues ran a randomized experiment with 117 university students and found essay scores improved more in the ChatGPT group, while knowledge acquisition and [[transfer-of-learning|transfer]] showed no corresponding significant advantage.
4. **Meta-analytic evidence is positive overall and flat on metacognition.** Chen and Cheung synthesized 57 studies and 97 effect estimates, finding positive overall learning outcomes but no statistically significant improvement in metacognitive outcomes.
5. **The model yields three falsifiable propositions.** Higher expected verification cost raises the probability of adopting an answer unverified; integrating source location into the interface improves AI-free performance through verification and [[self-explanation|self-explanation]]; and assessment rules moderate the effect of cost on pathway choice.
6. **The review rests on a purposive base of 31 sources.** These include nine empirical studies of university students, one meta-analysis of higher education outcomes, 16 sources on foundational theory and methods, three on literacy and institutional norms, and one cross-domain design study.
7. **Design proposals come from adjacent evidence, not from this model.** Cognitive forcing that asks users to judge first reduced overreliance on erroneous AI advice in an experiment with 199 participants, though the more effective designs received lower subjective ratings.

## What the model adds beyond adoption and frequency counts

The move Wang makes is to put the interface, rather than the student's disposition, at the center of the explanation. A [[llm|chat interface]] makes answer acquisition nearly free: one request, one fluent response, one usable draft. Verification stays expensive: finding the original source, switching tools, comparing explanations, deciding what is uncertain. The model names that gap, treats it as something a designer can widen or narrow, and predicts that [[learners|learners]] under time pressure will take the cheap pathway — not because they [[trust|trust]] AI too much, but because the alternative costs more within the same task.

Two features distinguish this from a restatement of [[cognitive-offloading]]. First, it separates the two outcome endpoints: performance and time during the assisted stage, and retention and transfer after AI is removed. Second, it makes pathway selection the mediator rather than the outcome, which turns an attitude question into a behavioral one that logs can capture. Wang also keeps [[self-regulated-learning]] separate from self-directed learning — the first is planning, monitoring, and [[reflection|reflection]] during execution, the second the arrangement of goals and resources — which matters because the model's outcome measures belong to the second. The paper is careful about lineage, noting that the account inherits the effort-accuracy trade-off and [[cognitive-load-theory|cognitive load theory]] without claiming a new psychological law, and that time, operations, and subjective effort do not share a unit and should not be collapsed into a single score without validation.

## The evidence the review leans on, and where it thins

The empirical base is unevenly distributed across the claims. The frequency and perception claims draw on large [[self-report-measures|self-report]] surveys — 1,190 [[undergraduate-education|undergraduates]] at one university, 1,001 U.S. college students, 1,781 students in a correlational study of [[critical-thinking|critical thinking]] and self-directed learning — and surveys of that kind describe use, not learning. The separation of task gains from learning leans on a small number of experiments, principally Fan's 117 students. The claim that planning and verification are rare in practice rests on a single dialogue-record study, which the author explicitly flags as needing cross-institutional validation rather than national proportions.

The conceptual vocabulary also carries weight it has not yet earned. "Shallow copying" is presented as an analytical working concept, not a mature construct with a measurement paradigm, and the model's arrows are explicitly not estimated. That honesty is worth noting because the propositions are stated in a form that could be tested and could fail: Wang says the model and its design implications should be revised if reducing verification cost turns out not to change pathway selection or independent outcomes.

## From mechanism to interface, and the cost of the fix

The design section translates each risk into a component with a proposed validation indicator. For [[automation-bias|acceptance of errors]], collect the learner's judgment before showing the suggestion and release [[feedback|feedback]] step by step. For trust mismatch, put claims and sources side by side, mark unsupported content, and keep a revision history. For shallow copying, require self-explanation and an AI-free test. For the risk of excess [[scaffolding]], fade prompts as independent performance improves.

The most useful caution is empirical rather than theoretical: the cognitive-forcing study found that the designs which most reduced overreliance were also rated least favorably by users. A system that makes verification cheap by making it compulsory will be less popular than one that does not, which is a product decision as much as a [[pedagogy|pedagogical]] one. The assessment-rule proposition is the structural lever — if independent explanation and AI-free transfer count toward grades, verification stops being an unpaid extra step — and it is also the one an institution can pull without changing any software. That connects the interaction design argument to [[academic-integrity]] and to how courses define [[assessment|what counts as the work]].

## What this means for practice

- **Instructors.** Ask for a judgment before the AI output is shown and require an AI-free attempt on a parallel task; those two moves convert verification from optional to load-bearing.
- **Administrators.** Change what is graded before changing what is licensed: assessment rules that count independent explanation and transfer performance do more than another tool purchase.
- **Educational technology developers.** Instrument the pathway, not the click — log whether sources were opened and whether a claim was checked, and treat low verification rates as a design signal rather than a learner deficit.
- **Researchers.** Test the propositions as stated: manipulate source accessibility, measure pathway selection from logs, and report AI-free retention and transfer alongside assisted-stage performance.

## Limitations

- This is a conceptual paper with no primary data: the model's arrows are proposed, not estimated, and no pathway in it has been tested here.
- The review is narrative and purposive, with 31 sources selected thematically; the author states the classification is not a screening count for a [[meta-analysis-systematic-review|systematic review]].
- The evidence assembled is mostly self-report survey work plus short-term experiments in particular disciplines, so long-term retention and cross-context transfer remain open.
- "Shallow copying" is an analytical working concept without an established measurement paradigm, and the structural-imbalance claim derives from one dialogue-record study.
- The interface proposals rest on adjacent findings, such as a cognitive-forcing experiment in AI-assisted decision making, rather than on direct tests of this model in university learning.
- Trust calibration is treated conceptually; the paper offers no procedure for estimating whether a learner's trust matches a given system's actual reliability.

## Citation

Wang, B. (2026). [Generative Artificial Intelligence-Assisted Self-Directed Learning among University Students from a Human-Computer Interaction Perspective: Interaction Patterns, Cognitive Biases, and the Dilemma of Learner Agency](https://doi.org/10.70267/cai.v3n7.3749). Computers and Artificial Intelligence, 3(7), 37-49.
