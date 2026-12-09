---
title: "When AI advice agrees or disagrees with human judgment: trust, self-efficacy, psychological resilience, and adaptive responses in physical education"
published: "2026-10-21"
created: "2026-10-28T12:11:19-04:00"
updated: "2026-10-28T12:11:19-04:00"
type: article
foundations: [human-ai-collaboration, ai-education]
pedagogy: [self-efficacy, professional-training]
technology: [ai-technologies, conversational-ai]
methods: [quantitative-research]
ethics: [trust, trust-calibration]
research_method: [experiment]
level: [k 12, higher ed]
audience: [instructors, faculty developers]
page_kind: [evaluation]
sources: ['raw/papers/yang-ai-advice-agreement-trust-self-efficacy-pe-2026.md']
source_url: "https://doi.org/10.3389/fpsyg.2026.1972538"
doi: "10.3389/fpsyg.2026.1972538"
confidence: high
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-10-28"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers, links]
---

> **Synthesis:** Yang (2026) asked what happens to trust and self-efficacy when an AI recommendation contradicts a physical educator's judgment. The design is experimental but hypothetical: four between-subjects scenario experiments with 859 participants in total, in which participants judged a scenario, received a fabricated AI recommendation that either agreed or conflicted with that judgment, then rated [[trust|machine trust]], collaborative decision-making [[self-efficacy|self-efficacy]], and [[self-report-measures|self-reported]] adaptive responses. Conflict lowered trust, from 5.42 to 4.31 on the rating scale in the first study, and lowered self-efficacy in the second, and both losses carried through to fewer adaptive responses. Resilience cushioned the self-efficacy drop, and a stated rationale softened the trust drop. With no established advice accuracy and self-reported outcomes, this identifies response patterns, not better decisions.

## Key Findings

1. In Study 1 (168 participants), conflict reduced machine trust from 5.42 to 4.31 and adaptive behavior from 4.78 to 4.15, both large and reliable drops.
2. In Study 1 the trust pathway carried about two-thirds of the total effect on adaptive responses, with the rest direct.
3. In Study 2 (187 participants), conflict lowered both trust and self-efficacy, and each carried a negative indirect effect through to adaptive responses; the two routes were not distinguishable from each other.
4. In Study 3 (261 participants), conflict predicted lower self-efficacy, and resilience cushioned it: the drop among less resilient teachers was more than twice as steep as among more resilient ones.
5. In Study 4 (243 participants), supplying a rationale changed the conflict effect on trust: it was strong against a black-box recommendation and not distinguishable from zero when the system explained itself.

## Scenarios with a fabricated advisor

These are experiments, but not experiments on real student work or real coaching decisions. Participants read a physical education scenario about training load, an injury-risk alert, movement technique diagnosis, or a tactical decision, gave their own judgment, then saw an AI recommendation that varied only in whether it agreed with them. The recommendation was scripted: the paper states the [[ai-feedback-quality|AI feedback]] "was an experimental manipulation rather than genuine system output," and participants were debriefed. No athlete or record was involved, and the advice was never scored for correctness. That bounds the findings: this is evidence about how people react to being contradicted, not about whether the advice was good.

Two details narrow it further. Allocation was between subjects, but the retained files no longer hold the sequence-generation log, so the paper reports final cell counts without asserting how randomization was carried out; no study was preregistered.

## Two appraisals, one disagreement

Trust and self-efficacy are modeled as parallel mediators because they point in different directions: trust appraises the system's competence, self-efficacy one's own capacity to adjudicate discrepant information and still decide. That distinction is the paper's best contribution, and both Study 2 indirect paths excluded zero. It does not follow that they are independent. The mediators correlated at r = 0.538 in Study 2 and r = 0.460 in Study 3, the model cannot exclude a serial relation in which trust shapes efficacy, and the null contrast, B = -0.074, is a failure to detect a difference, not evidence that none exists.

## Buffers that are not automatically good news

Both moderators shrink a drop, and the paper refuses to call it improvement. With no objectively correct recommendation, a smaller decline in trust is equally compatible with appropriate reliance on sound advice and with over-trust in faulty advice; the same holds for self-efficacy, where maintained confidence may be resilience or unwarranted certainty. Rationale provision is the clearest case, since explanation can make a correct recommendation easier to accept and a wrong one harder to reject. Resilience also did not reverse the effect: at high resilience the conflict effect on self-efficacy was still -0.336.

## What this means for practice

For teachers and coaches, disagreement is itself the event to manage, not the content of the advice. A recommendation that conflicts with an instructor's read of a student depresses confidence in the system and in one's own capacity to adjudicate, and asking for its reasoning narrows that gap without closing it. The routine worth building is to treat disagreement as a prompt for evidence: state the basis for the human judgment, ask what the system weighted, and record the decision. For those who train coaches and physical educators, [[trust-calibration|calibration]] is a trainable appraisal rather than a fixed trait, and neither reflexive deference nor reflexive dismissal is the target. For designers, the rationale result is a hypothesis, not a validated intervention.

## Limitations

- All four studies used hypothetical scenarios with fabricated recommendations whose accuracy was never established, so calibrated skepticism cannot be separated from resistance, or appropriate confidence from overconfidence.
- Participants were [[k-12]] teachers, university instructors, coaches, and senior physical education majors with at least a year of experience, recruited through continuing-education platforms and professional associations; the paper does not report their country, screening records are incomplete, and the randomization log is missing.
- Scenario is confounded with study, the four samples were not tested for measurement invariance, and the two moderators were estimated in separate datasets rather than in one model. No study was preregistered and no multiplicity adjustment was applied.
- Outcomes are self-reports taken at one time point except in Study 3, where resilience was measured a mean of 52.6 h earlier but the outcome was never measured twice.

## Citation

Yang, H. (2026). [*When AI advice agrees or disagrees with human judgment: trust, self-efficacy, psychological resilience, and adaptive responses in physical education*](https://doi.org/10.3389/fpsyg.2026.1972538). *Frontiers in Psychology*, 17, 1972538.
