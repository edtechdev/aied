---
title: "Classification AI vs Generative AI in grading and feedback"
created: "2026-11-29T06:49:31-05:00"
updated: "2026-12-15T15:30:00-05:00"
type: article
authors: ["Kainth, M."]
published: "2026"
venue: "Proceedings of ASCILITE 2026"
source_url: https://doi.org/10.65106/apubs.2026.3409
doi: "10.65106/apubs.2026.3409"
sources: ['raw/papers/kainth-classification-vs-generative-ai-grading-2026.md']
source_depth: full text
confidence: medium
evidence_context: educational
research_method: [secondary analysis, survey]
page_kind: [evaluation]
level: [higher ed]
audience: [assessment professionals, administrators, instructors]
technology: [machine-learning, human-in-the-loop-ai, llm]
assessment: [automated-assessment, feedback, rubrics, educational-measurement]
foundations: [human-ai-collaboration, teacher-role]
ethics: [automation-bias, explainable-ai]
institutions: [regulation, governance]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-11-29"
    agent: hermes-agent
---

> **Synthesis:** Kainth compares two ways of automating marking against criteria drawn from regulatory guidance: transparency, construct-relevant features, determinism, and specifiable training data. Per-question [[machine-learning|classification]] models trained only on an educator's own marking satisfy all four; prompted [[generative-ai|generative]] [[llm|LLMs]] satisfy none, though they can compose [[feedback|feedback]] a marker has already approved. Analytics from six institutions, covering approximately 166,000 marked questions and 39,500 essays, report 66.2% of questions marked in under one minute, 77.6% to 89.5% of suggestions accepted, and a quadratic weighted kappa of 0.93 for high-confidence essay predictions.

The question is where the model sits in the workflow, not which model wins. Ofqual (2024) holds that AI as sole marker does not comply with its regulations, the EU AI Act treats learning-outcome evaluation as high-risk, and most published evaluations are small laboratory studies. The author discloses a commercial interest in the platform studied.

## Key Findings

- **The architecture decides what can be audited.** Per-question classifiers have fully specifiable training data and repeatable outputs; prompted generative graders have neither.
- **Most questions were marked in under a minute.** About two-thirds of more than 100,000 questions were marked in under one minute, and nearly half of assignments in under five.
- **Confidence predicts agreement.** Acceptance rose from roughly three in five in the lowest confidence band to roughly nine in ten in the highest, across 15,400 suggestions.
- **Fine-grained rubrics are the boundary.** Exact accuracy was high on two-band rubrics but fell below half on five-band rubrics, recovering at high confidence.
- **Feedback reuse changes the economics.** Some 196,000 unique items were reused many times over at one [[higher-ed|university]], and somewhat more than once at another.
- **Markers never accepted everything.** Acceptance stayed high but never complete, the pattern human-in-the-loop design should produce.
- **Students did not report faster turnaround.** Most rated feedback more consistent, yet return times did not follow marking time.

## How the comparison was framed

Criteria come from regulatory guidance rather than benchmark scores: transparency to subject experts, decisions based on construct-relevant features, repeatability, specifiable training data, data volume, and where bias can enter. Per-question [[automated-assessment|classification]] is the only architecture that answers yes to the first four. Neural scoring is repeatable and specifiable, but its features cannot be constrained. Fine-tuned and prompted generative systems fail all four, and their bias can enter from pre-training data as well as from human marking.

Kainth does not read this as one-sided. A classifier cannot grade a question it has never seen marked, and it confines bias to marking the institution already moderates rather than removing it. Repeatability matters for appeals, since a grade that shifts between runs is hard to defend. The place found for generative models is after the marking decision: restructuring comments a marker has already approved, without touching the [[teacher-role|judgment]] behind them.

## What the deployment data show

The analytics are a retrospective, anonymized extract from six institutions: two universities, an apprenticeship provider, two vocational providers, and an online college. They cover approximately 166,000 marked questions across more than 15,000 assignments, 196,000 unique feedback items, 39,500 essays across 144 rubrics, and 15,400 suggestions from four institutions.

Acceptance ranged from 77.6% at Online College A to 89.5% at Vocational Provider A, while AI involvement in submissions ran from 27.0% to 69.3%; the highest acceptance did not come from the highest involvement. Essay accuracy fell as rubric bands increased, from 89% exact on two-band rubrics to 46% on five-band, with high-confidence predictions recovering to 83% on five-band. Adjacent accuracy stayed between 84% and 94%, and quadratic weighted kappa reached 0.76 to 0.81 for the full model and 0.85 to 0.93 for high-confidence predictions on the largest rubrics.

Two cells ran against that pattern, and the curve dipped in the 60–80% band, which contained 479 suggestions. An earlier comparison at one university, in a company white paper, not a peer-reviewed venue, put median per-script marking time at 11.2 minutes against 2.8 minutes on the platform, a 74% reduction, with written feedback rising by a factor of 7.2; interface and feedback bank contribute, so the figures are not attributable to AI alone.

## What markers and students said

Earlier pilots at three UK universities in 2022 and 2023, at institutions separate from the analytics, yielded questionnaires from 33 markers and 30 students. Among the largest marker group of 31, 90.3% reported marking faster, 51.6% significantly faster, and none slower; 80.6% found consistent feedback easier to provide and 93.5% wanted to continue. Students were more measured: 20 of 30 rated feedback more consistent and the same number higher in quality, 28 found it easy to view, 25 wanted to continue. The one divergence is turnaround, which depends on release schedules and moderation windows rather than marking speed.

## What this means for practice

- **Assessment professionals.** Specify confidence calibration rather than model family; acceptance tracked confidence from approximately 58% to 91%, which is what makes risk-based review defensible.
- **Instructors.** Keep detailed review for low-confidence suggestions; 46% exact agreement on five-band rubrics marks where the work should go to a person.
- **Administrators.** Ask suppliers for repeatability and fully specifiable training data, since Ofqual treats AI as sole marker as non-compliant.
- **Educational technology developers.** Expose a calibrated confidence score and feed accepted, edited, and overridden decisions back into training.
- **Institutions.** Confine generative models to composing marker-approved feedback, where no marking decision is delegated.

## Limitations

- Vendor-collected operational data from institutions that chose the platform, with no counterfactual or randomized comparison.
- The author is employed by the supplier, and the contrast with generative grading comes from published literature rather than a head-to-head test.
- Acceptance is a behavioral proxy open to automation bias, the calibration rates are approximate, and the 60–80% band rested on 479 suggestions.
- Confining bias to local marking does not remove it, and no demographic fairness audit was performed.
- Questionnaire data come from earlier pilots at three different universities, with one respondent at each of two marker sites, and no inferential statistics.

## Citation

Kainth, M. (2026). [*Classification AI vs Generative AI in grading and feedback*](https://doi.org/10.65106/apubs.2026.3409). In *Proceedings of ASCILITE 2026: The Future is Connection* (pp. 251–260).
