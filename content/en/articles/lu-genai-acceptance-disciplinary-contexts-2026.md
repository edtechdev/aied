---
title: "Generative AI Acceptance for Learning-Material Design Across Three Disciplinary-Institutional Contexts: Symmetric, Configurational and Predictive Evidence"
created: "2026-12-12T17:56:09-05:00"
updated: "2026-12-14T18:05:00-05:00"
type: article
authors: ["Dang-Nhac Lu", "Nhat-Quang Le", "Gia-Bao Lu", "Tuan-Ha Vu"]
venue: "Education Sciences"
doi: "10.3390/educsci16122080"
published: "2026-12-03"
evidence_context: educational
foundations: [learning-design]
technology: [generative-ai, technology-acceptance-model]
institutions: [institutional-ai-infrastructure]
ethics: [differential-effects-across-learner-groups]
methods: [quantitative-research]
research_method: [survey]
level: [higher ed]
audience: [researchers, administrators, faculty developers]
page_kind: [evaluation]
sources: ['raw/papers/lu-genai-acceptance-disciplinary-contexts-2026.md']
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-12"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-14"
    agent: hermes-agent

---

> **Synthesis:** Lu and colleagues (2026) surveyed 605 students and staff at six Vietnamese universities and grouped them into communication, engineering and economics. A technology acceptance model estimated on the pooled sample can report that a construct does not matter when it matters a great deal in some parts of that sample: perceived usefulness and perceived risk both look null when pooled, then diverge sharply by field — usefulness has no effect in communication and a substantial one in economics, while risk predicts intention only among engineering respondents. Using three analytical frames on the same respondents, they argue the acceptance mechanism is not one mechanism but three, and that [[differential-effects-across-learner-groups|averaging across disciplines]] describes no actual group. Their second finding runs against [[technology-acceptance-model|TAM]]'s dual-factor expectation: perceived risk correlates positively with intention in every field, which they read as salience — concern grows with exposure — rather than as deterrence.

## Key Findings

1. **The pooled model hid three effects.** Perceived usefulness and perceived risk were indistinguishable from zero in the pooled sample, and facilitating conditions sat on the significance boundary. Within fields, usefulness ranged from no effect to a substantial positive one, and risk from a small negative to a moderate positive.
2. **Each field has a different engine.** Social influence dominated among communication respondents, perceived usefulness among economics respondents, and perceived risk among engineering respondents. Explained variance was comparable across fields, between 0.470 and 0.524, so the fields are organized differently rather than modeled unevenly.
3. **Perceived risk moved with intention, not against it.** The association was positive in all three fields and strongest where technical command was greatest; adjusted for the other antecedents it stayed significant only in engineering. The authors read the scale as measuring how salient risks are to someone who has used the tool, since you cannot notice fabricated output without meeting it.
4. **The between-field differences are exploratory, not established.** Four differences were nominally significant among constructs that passed invariance testing; three survived false-discovery-rate control and none survived a Holm correction, and all four were smaller than the study's minimum detectable effect. Only the two risk differences rest on coefficients the measurement model separates in both fields compared.
5. **Engineering respondents did not distinguish the enablers.** Usefulness, ease of use, facilitating conditions and social influence collapsed into one undifferentiated judgment of whether the tool works, with three heterotrait-monotrait ratios above the threshold. This is why individual enabler coefficients within engineering are not interpreted one by one.
6. **Aggregating indicators cost nothing measurable.** Collapsing 26 indicators into five construct means produced no detectable loss of predictive accuracy, and a random forest matched the linear benchmark to within a rounding error. The authors read this as a limit on the case for indicator-level machine learning at this sample size.
7. **A null can be an artefact of aggregation.** The pooled model predicted acceptably well out of sample while describing no observed group, which is the paper's methodological claim: adequate prediction does not license substantive conclusions about a mechanism.

## What the study did

Data came from an online questionnaire fielded in October and November 2026 at six Vietnamese public universities, yielding 696 responses. Twenty uniform responders and 71 respondents under 18 were removed under rules fixed before analysis, leaving 605: 335 in communication and social sciences, 164 in engineering and technology, and 106 in economics and business. The instrument measured six constructs with 31 five-point items adapted from TAM and UTAUT and reworded for the task of designing [[learning-design|learning materials]] with generative AI.

Three analyses ran on the same respondents: a partial least squares structural model estimated pooled and per field, after measurement invariance testing; a fuzzy-set qualitative comparative analysis asking which combinations of conditions suffice for high intention; and a matched-fold comparison of five predictive models with a Shapley decomposition of indicator weights.

## Three fields, three mechanisms

The structural estimates by field are the paper's center. Perceived usefulness runs from −0.012 in communication to 0.344 in economics. Perceived risk runs from −0.037 in economics to 0.214 in engineering. Social influence, the largest pooled effect, is itself heterogeneous: 0.491 in communication, 0.276 in economics, and not significant in engineering.

The authors explain the pattern through epistemic culture rather than through tool properties. In a field whose professional product is public discourse, whether a tool is legitimate is settled collectively, and social influence is the mechanism of that settlement; in a field organized around instrumental value, usefulness is the criterion. The near-zero usefulness coefficient in communication is not indifference to efficiency, they argue, but evidence that efficiency is not the dimension on which the question is decided.

## Risk as salience

The risk result is the paper's most unusual claim and its most carefully hedged. Perceived risk correlated with intention at 0.280 in communication, 0.481 in engineering and 0.293 in economics, and all six risk items carried the same sign in all three fields. Economics respondents reported the highest mean risk (3.98 against 3.76 and 3.67) yet showed no adjusted effect, which undercuts a simple story about concern suppressing intention.

The authors consider acquiescent response style — every item is positively worded — and argue that a general disposition to agree is shared across all six constructs, so estimating risk alongside four other positive antecedents partials most of it out; the effect still survives in engineering and vanishes elsewhere. That difference between fields is what a person-level response style cannot explain. They present salience as the more parsimonious reading, not a demonstrated mechanism, and name the study that would test it: measuring prior exposure and modeling it as an antecedent of both salience and intention.

## Why the unit of analysis matters

The conclusion proposes a shift in what acceptance research studies. Most of it estimates one model at the level of the university; the evidence here suggests the operative unit is smaller, and that what drives adoption is less a property of the tool than a property of the community deciding whether using it is legitimate. The design cannot separate those, since two of the three fields are each represented by a single institution — the data identify a disciplinary-institutional context, not a discipline. That is also why the [[institutional-ai-infrastructure|institutional layer]] matters here: policy, norms and expectations are the medium in which a field's legitimacy judgment forms.

## What this means for practice

- **Administrators and policymakers.** A campus-wide survey that reports "staff find AI useful" may be averaging communities with opposite reasons for adopting it; disaggregate by field or department before writing policy from the mean.
- **Faculty developers.** Professional development pitched at individual usefulness will miss communication and arts faculty, whose adoption turns on collective legitimacy, and will overreach with engineering faculty, who already treat the tool as one undifferentiated verdict.
- **Instructors designing materials with AI.** Expect risk concern to rise as colleagues use the tool more, not less; treating expressed concern as resistance misreads what is usually informed awareness.
- **Researchers.** Run invariance testing as a gate rather than a formality, and report the smallest detectable effect before interpreting between-group differences — this study's four nominally significant differences were all below its own threshold.

## Limitations

- **Discipline and institution are confounded.** Communication and engineering are each one university, so a field difference cannot be separated from an institutional one, and a multi-institution replication is the study the authors say is needed.
- **The sample is a convenience sample drawn from an open link**, with no denominator and therefore no response rate; 64.6 per cent of respondents were women, but 27.4 per cent in engineering, which makes the communication-economics comparison the least exposed to a gender confound.
- **The perceived-risk reading is an interpretation.** It was formulated after the pattern appeared, the instrument is unbalanced and not reverse-keyed, and no exposure measure exists in a cross-sectional design.
- **The measurement model failed in one field.** Four constructs were not discriminable among engineering respondents, so only the two risk comparisons among the between-field differences are formed from coefficients the model separates.
- **No ethics committee reviewed the study.** The authors state that Vietnamese rules require committee review only for biomedical research, that no prospective review took place, and that a written institutional confirmation was issued after collection.
- **The paper's own recommendation is replication.** Convergence across three analytical frames is not replication across samples, and the authors say so plainly.

## Citation

Dang-Nhac Lu, Nhat-Quang Le, Gia-Bao Lu, & Tuan-Ha Vu (2026). [Generative AI Acceptance for Learning-Material Design Across Three Disciplinary-Institutional Contexts: Symmetric, Configurational and Predictive Evidence](https://doi.org/10.3390/educsci16122080). *Education Sciences*, 16, 2080. https://doi.org/10.3390/educsci16122080
