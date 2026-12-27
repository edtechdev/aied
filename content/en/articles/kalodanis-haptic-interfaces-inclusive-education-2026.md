---
title: "Adaptive AI-Driven Haptic Interfaces for Inclusive Education: A PRISMA-ScR–Reported Scoping Review and Conceptual Regulatory, Reliability, and Risk Framework Under the EU AI Act"
created: "2026-12-27T05:35:00-05:00"
updated: "2026-12-27T05:58:00-05:00"
published: "2026"
type: article
sources: ["raw/papers/kalodanis-haptic-interfaces-inclusive-education-2026.md"]
authors: ["Konstantinos Kalodanis", "Vassilios Papadimitriou"]
venue: "AI in Education"
doi: "10.3390/aieduc2040038"
source_url: "https://doi.org/10.3390/aieduc2040038"
evidence_context: educational
page_kind: [synthesis, framework]
research_method: [literature review, policy analysis, theoretical analysis]
methods: [meta-analysis-systematic-review]
discipline: [learning sciences]
level: [k 12, special education]
audience: [administrators, instructors, policymakers, researchers]
foundations: []
pedagogy: []
technology: [adaptive-learning, human-in-the-loop-ai]
assessment: []
ethics: [accessibility, assistive-technology, inclusive-learning, legal-issues-and-risks, privacy]
institutions: [regulation, governance]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-27"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-27"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Kalodanis and Papadimitriou (2026) combine a closed-loop technical model, a PRISMA-ScR-reported [[meta-analysis-systematic-review|scoping review]] of 18 peer-reviewed studies, a doctrinal analysis of the EU AI Act, and four hypothetical deployment profiles into one [[governance|governance]] workflow for [[adaptive-learning|adaptive]] haptic interfaces in [[inclusive-learning|inclusive education]]. The review documents [[accessibility|accessibility]] uses that are heterogeneous, short-term, and mostly laboratory based, yet consistent about the need for semantic checking of generated tactile graphics, user calibration, and fallback modes. The legal analysis argues that a haptic device is not high-risk because disabled learners use it; intended purpose, the statutory prohibitions, the Annex III(3) education use cases, and a narrow derogation decide [[regulation|classification]]. The authors reframe reliability as bounded, monitored performance with tested [[human-in-the-loop-ai|human oversight]], and they treat [[privacy|privacy]] of disability-related data as a separate condition. Nothing is tested: the risk weights, the veto rule, and the four profiles are hypotheses for expert review and calibration. [[assistive-technology|Assistive technology]] research supplies the evidence base; the framework supplies the compliance questions.

*This page summarizes a conceptual paper. It reports no new data: the closed-loop model, the operational-risk weights, and the four deployment profiles are design hypotheses, not tested results. The study counts and findings quoted here come from the authors' own scoping review of published studies.*

## Key Findings

1. The authors found no common validation approach across haptic-assisted learning studies and declined to pool results into an effectiveness estimate.
2. Using a haptic interface with disabled learners does not by itself make a system high-risk; intended purpose and the specific Annex III(3) education use case determine classification.
3. A renderer that only converts educational content into tactile form falls outside Annex III(3) but still needs a separate Article 6(1) product check.
4. An adaptive scaffold that estimates mastery and selects the next exercise evaluates learning outcomes and profiles learners, which makes the narrow Article 6(3) derogation unavailable.
5. The authors propose six risk domains with weighted scores and a severity veto, but no weight, cutoff, or threshold is validated.
6. The verification protocols treat human override and time-to-safe-state as measured performance claims rather than as presence checks.
7. The four deployment profiles demonstrate internal consistency only; no experiment, simulation, or classroom pilot was run.

## What the review could and could not establish

The evidence component is a targeted scoping review reported to PRISMA-ScR, guided by Arksey and O'Malley and JBI methods. Source-restricted web searches covered ACM Digital Library, IEEE Xplore, MDPI journals, and ACL Anthology from January 2020 to July 2026, yielding 49 records. A revision-phase citation search added more, and 18 peer-reviewed studies were included in total, six from the initial search and twelve from citation searching. No protocol was registered, and per-source hit counts and reasons for screening exclusions were not retained.

The included work covers touchscreens, electrotactile chart displays, vibrotactile wearables, and force-feedback devices. Most evaluations are short laboratory tasks, with a few [[teacher-role|teacher]] surveys and reviews. Findings converge on requirements rather than on effect sizes: active exploration can support mental representation of three-dimensional graphics, audio-tactile touchscreens can be comparable to conventional formats for some tasks, and machine-generated tactile images need semantic verification. Teachers asked for materials they could modify quickly and for support with production. The authors argue that fewer than three studies share a task, modality, population, and metric, so pooling would mislead.

## Disability is not the classification trigger

The regulatory section walks the Act in order rather than reading vulnerability as a risk category. Article 5 is screened first: it prohibits exploiting age, disability, or socioeconomic vulnerability where the statutory harm conditions hold, and it prohibits inferring emotions in education institutions except for medical or safety reasons. Neither provision labels a haptic device as high-risk on its own. Article 6 then separates product-safety routes from the Annex III(3) education list, which covers access, admission, and placement; evaluating learning outcomes, including when results steer learning; assessing the appropriate education level; and monitoring prohibited behavior during tests.

The distinction is the intended purpose. A tactile renderer that leaves every educational decision with a teacher sits outside Annex III(3), though Article 6(1) still requires identifying a specific Annex I product route. An interface that estimates mastery, chooses the next exercise, and profiles the learner does evaluate outcomes and steer learning, and profiling forecloses the Article 6(3) derogation. Where a provider claims non-high-risk status for an Annex III system, Article 6(4) requires a documented assessment before market placement and Article 49(2) requires registration. High-risk status then triggers Articles 9 through 15 as cumulative duties, while the GDPR adds separate conditions on [[privacy|disability data]] and on solely automated decisions.

## Reliability as a bounded, monitored property

The technical model treats the interface as a loop: sensors, pre-processing, an adaptive policy, a safety layer that the policy cannot bypass, and actuators, with the learner's response re-entering as input. Error is not an additive sum. The authors model context-conditioned loss across perception, model, adaptation, safety, actuation, and context terms, allowing nonlinear interaction and amplification through feedback. Worst-case behavior is assessed separately from average performance, and any output outside the constraint set triggers abstention, rollback, or a tested non-adaptive mode.

Reliability here means the chance of completing the intended educational task within set limits for a specific user, task, and setting over time. The authors reject constant-failure-rate formulas imported from hardware. The verification table lists candidate indicators such as end-to-end latency, rendering error, pattern recognition, false adaptation rate, calibration, subgroup fairness, [[human-in-the-loop-ai|human override]] time, logging completeness, and fail-safe availability, each with a baseline, precision-based sample rationale, decision rule, and post-launch window. None of the thresholds is validated. Human oversight is measured under fatigue, novel inputs, and adversarial conditions rather than checked for existence.

## Four profiles, one hardware family

Four hypothetical deployments share the same system family and differ in authority. In a tactile renderer, teachers approve content and the system makes no decisions. In bounded scaffolding, the system adjusts cue intensity and pace while an educator retains authority. In automated assessment and level assignment, scores drive progression or placement. In test-behavior monitoring, anomaly flags reach an authorized reviewer. Each profile is mapped to the legal gates and scored on six domains: impact on decision making, autonomy, data sensitivity, vulnerability, failure severity, and oversight weakness.

The illustrative formula weights severity and oversight most heavily, and a non-compensatory veto applies when severity is rated highest, when oversight is weakest in a consequential use, or when a catastrophic failure mode lacks a verified control. Two profiles trip the veto. The ordering of profiles does not change across three weight vectors, which the authors offer as a coherence check only. They call the scores author-assigned assumptions, note that a laboratory pattern may confuse learners in a busy classroom, and recommend starting with non-adaptive rendering before phasing in bounded adaptation.

## What this means for practice

- **Instructors.** Check generated tactile graphics for semantic accuracy with the intended learners, and keep a tested non-adaptive format available when an adaptation fails or confidence is low.
- **Educational technology developers.** Make the safety layer non-bypassable, log every adaptation, and treat override success and time-to-safe-state as measured requirements rather than features on a checklist.
- **Administrators.** Write the intended purpose into procurement terms and separate accessibility functions from assessment, placement, and test-monitoring workflows so the interface does not become the decision-maker.
- **Policymakers.** Screen disability-related uses against the Article 5 prohibitions, then classify by intended purpose; treating disability itself as a high-risk marker misreads the Act.

## Limitations

- The scoping review is targeted and English-only, uses source-restricted web searches, registered no protocol, and retained neither per-source hit counts nor title and abstract exclusion reasons.
- Eighteen heterogeneous studies, many of them short laboratory tasks, cannot establish educational effectiveness; the publication-year pattern is not a bibliometric trend.
- The closed-loop model, the six domains, the weights, the veto rule, and all four deployment profiles are author-assigned hypotheses with no expert elicitation or validation.
- No experiment, simulation, or classroom pilot was run; the scenarios check internal consistency only and cannot show reliability or legal compliance.
- The legal analysis is time-bound to the consolidated text of July 2026 and to non-binding Commission draft guidance, so the classification worksheet is an analytical aid, not legal advice.

## Citation

Kalodanis, K., & Papadimitriou, V. (2026). [*Adaptive AI-Driven Haptic Interfaces for Inclusive Education: A PRISMA-ScR–Reported Scoping Review and Conceptual Regulatory, Reliability, and Risk Framework Under the EU AI Act*](https://doi.org/10.3390/aieduc2040038). *AI in Education, 2*(4), 38. https://doi.org/10.3390/aieduc2040038
