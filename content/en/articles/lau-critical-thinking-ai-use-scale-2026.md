---
title: "Understanding critical thinking in generative artificial intelligence use: Development, validation, and correlates of the critical thinking in AI use scale"
doi: "10.1016/j.chbr.2026.101103"
created: "2026-11-28T20:30:41-05:00"
updated: "2026-11-28T21:40:00-05:00"
type: article
foundations: [critical-thinking, ai-literacy]
assessment: [educational-measurement, assessment-validity, self-report-measures]
technology: [generative-ai]
methods: [quantitative-research]
research_method: [instrument development]
discipline: [learning sciences]
audience: [researchers, assessment designers, instructors]
level: [higher ed, adult learning]
page_kind: [evaluation]
evidence_context: educational
confidence: high
sources: ['raw/papers/lau-critical-thinking-ai-use-scale-2026.md']
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-11-28"
    agent: hermes-agent
---

> **Synthesis:** Lau and colleagues developed and validated a 13-item measure of critical thinking in AI use across six studies with 1,341 adults, defining the construct as a disposition to verify the source and content of AI-generated information, to understand how models work and where they fail, and to reflect on the consequences of relying on them. The scale has three facets — verification, motivation to understand AI, and reflection on responsible AI — under a single higher-order factor, holds its structure across sex, and is moderately stable over one and two weeks. Its strongest evidence is [[educational-measurement|criterion validity]]: scores predicted accuracy on a realistic GPT-4o fact-checking task, including the harder case where the chatbot offered no usable evidence. Scores related to critical thinking disposition and need for cognition far more than to attitudes toward AI, which [[critical-thinking|the authors read]] as evidence that the construct measures scrutiny rather than enthusiasm.

## Key Findings

- **Critical thinking about AI is measurable as a disposition, not only as a skill.** Across six studies and 1,341 adults the authors built a 13-item measure of what a person tends to do with an AI output: check it, try to understand why the model answered as it did, and consider what relying on it implies.
- **Three facets sit under one general factor.** Verification, motivation to understand AI and reflection on responsible AI each hold together, load on a single higher-order factor, and keep that structure when tested for invariance across sex.
- **Scores predicted judgment on a task built to resemble real AI use.** In a chatbot fact-checking exercise, people who scored higher judged claims more accurately, and the largest advantage appeared when the chatbot offered no usable evidence — they went looking for corroboration instead of answering "unsure".
- **The verification facet carried most of the behavioral effect.** Where the criterion involved actually using an on-page source, it was verification — not motivation or reflection — that predicted extracting and applying it, which puts the practical lever in what a user does with an output.
- **The measure tracks general critical thinking, not enthusiasm for AI.** It correlated strongly with critical thinking disposition, moderately with need for cognition, weakly with actively open-minded thinking, and slightly *negatively* with positive attitudes toward AI: liking these tools says little about scrutinizing them.
- **The associated profile is openness, extraversion, positive affect and frequent use.** Agreeableness, conscientiousness and neuroticism were unrelated, and frequency of use was a small positive correlate — frequent users are not by that fact less critical.
- **Stability is moderate rather than fixed.** One-week and two-week retest coefficients sat in the .65 to .70 range, which makes the disposition a plausible target for instruction while ruling out treating a single administration as a stable individual verdict.

## From construct definition to a usable scale

The paper's starting problem is that the critical-thinking instruments in circulation were built for a pre-AI information environment. Those instruments assume a reader can inspect premises, evidence and inference steps; a [[generative-ai|generative AI]] output offers none of that. It is fluent, confident and produced by a process the user cannot see, so the available moves are different ones: check where the claim came from, test whether the tool can support it, decide how much confidence it deserves, and think about what dependence on it costs.

The authors anchor this in the heuristic-systematic model. Fluency, authoritative tone and a credible interface act as heuristic cues that invite acceptance; systematic processing requires both motivation and the ability to evaluate the content. That framing generates the three facets directly, and it also explains why the scale is not a knowledge test: it asks what a person tends to do, not whether they can recite how a transformer works.

Item generation began with a much larger pool and was reduced to 27 items through expert review and content validation, then to 13 after exploratory factor analysis in a sample of 270 adults. A separate sample of 376 confirmed the structure, with fit that improved to CFI = .99, TLI = .98, RMSEA = .04 and RMSR = .02 for the final short form. A third sample of 290 supplied the [[educational-measurement|nomological network]] and the discriminant comparisons; test-retest used 92 and 122 participants at one and two weeks.

## What the fact-checking task adds

Most [[self-report-measures|self-report]] scales of AI competence stop at the survey. Study 6 does not. Its 191 participants worked through a chatbot interface that made claims of the kind people actually ask a model for, with links that were variously working, broken, irrelevant or absent, and were asked to judge each claim true or false. Reflection was captured separately through a writing task scored both by self-report and by an LLM coder.

The pattern matters for how the construct should be taught. When evidence was present, high scorers used it; when it was absent, they went looking for corroboration rather than defaulting to uncertainty — the behavior a teacher would want to see when a student is handed a confident but unsupported answer. Self-reported verification frequency and method diversity moved in the same direction, but with small effects (R² = .02 and .03), which is the honest limit of the self-report half of the design.

## Where the evidence is thin

The samples are English-speaking, online or university-based, and mostly from the United States and Singapore; the authors ask for cross-cultural and organizational tests of invariance before the norms travel. No AI literacy measure was included, so the scale's incremental value over existing literacy instruments is untested — a gap that matters for anyone deciding which instrument to field. Domain knowledge in the fact-checking topics was not assessed, which leaves open whether the advantage is scrutiny or subject expertise. And the causal claims implied by the heuristic-systematic model were not tested: no manipulation varied fluency or authority cues.

## What this means for practice

- **Instructors.** treat verification as a routine to rehearse, not a virtue to praise. The behavioral evidence sits in checking claims and seeking corroboration when the tool cannot support itself, so a prompt that asks students to record where they looked is closer to the construct than a reminder to "think critically".
- **Assessment designers.** the 13 items cover verification, motivation and reflection, and the three do not move together. A course that only raises interest in how models work will not necessarily change what students check.
- **Researchers.** this is the first instrument in this literature with a task-based criterion, so it is a better outcome measure for intervention studies than another confidence survey — but pair it with an AI literacy measure, since the overlap is still unknown.
- **Instructional designers.** the fact-checking task is reproducible as a classroom activity — claims with working, broken, irrelevant and absent evidence — and it diagnoses the failure that matters most, accepting a fluent answer that has nothing behind it.

## Limitations

The evidence is cross-sectional apart from the retest samples, so change over time is inferred rather than observed. Nearly all data are self-report at the item level, with shared method variance between predictor and the self-reported criteria. The criterion task used a single model and a single topic set. Retest coefficients of .65 to .70 indicate substantial occasion variance, so individual-level decisions about a person should not rest on a single administration. And the samples overrepresent frequent AI users, which truncates the range at the low end of the disposition.

## Citation

Lau, G. R., Low, W. Y., Tay, L., Guevarra, Y. A., Gašević, D., & Hartanto, A. (2026). [*Understanding critical thinking in generative artificial intelligence use: Development, validation, and correlates of the critical thinking in AI use scale*](https://doi.org/10.1016/j.chbr.2026.101103). Computers in Human Behavior Reports, 22, 101103.
