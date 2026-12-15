---
title: "Generative AI Acceptance for Learning-Material Design Across Three Disciplinary-Institutional Contexts: Symmetric, Configurational and Predictive Evidence"
created: "2026-12-12T17:56:09-05:00"
updated: "2026-12-15T05:55:00-05:00"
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
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
---

> **Synthesis:** Lu et al. (2026) asked whether the reasons students and staff intend to use [[generative-ai|generative AI]] to design learning materials are the same across academic fields. They [[quantitative-research|surveyed]] 605 students and staff at six Vietnamese [[higher-ed|universities]], grouped into communication, [[engineering-education|engineering]] and economics, and analyzed the same answers three ways. Pooled, a standard acceptance model found that [[technology-acceptance-model|perceived usefulness]] and perceived risk did not predict intention at all. Split by field, usefulness had no effect in communication and a substantial one in economics, social influence dominated in communication, and risk was the only predictor that mattered in engineering. In every field concern about risk moved with intention rather than against it, which the authors read as salience: people who know the tool notice its failures. The design cannot separate a field from its institution, so the findings describe three academic contexts rather than three disciplines. The practical claim is that a single campus-wide survey can report an average that no department recognizes as its own.

## Key Findings

1. **A pooled survey hid three different reasons to adopt.** Averaged together, usefulness and risk looked irrelevant; within fields they ranged from no effect to a substantial one, and in opposite directions.
2. **Each field settled the question on its own terms.** Communication respondents moved with social influence, economics respondents with usefulness, engineering respondents with perceived risk.
3. **Risk went with intention, not against it.** Concern about risk was associated with a greater intention to use the tool in every field, not less, and most strongly among engineers.
4. **The gaps between fields are provisional.** Only two of the four differences the study flagged rest on constructs the measurement model keeps separate in both fields compared.
5. **Engineers did not separate the enablers.** Among engineering respondents usefulness, ease of use, social influence and facilitating conditions collapsed into one judgment of whether the tool works.
6. **The outcome was intention, not use.** Respondents said whether they meant to use the tool; the study did not observe them doing it.

## What the study did

The data came from an open online questionnaire at six public universities in Vietnam in late 2026: 696 responses, reduced to 605 after removing respondents who gave the same answer to every item and those under 18. Communication and [[social-sciences-education|social sciences]] supplied 335, engineering and technology 164, economics and business 106. Nearly all were students, so the results speak to how [[learners|learners]] approach making their own study materials rather than to how lecturers design teaching. The instrument measured six familiar constructs — usefulness, ease of use, social influence, facilitating conditions, perceived risk and intention — reworded for designing [[learning-design|learning materials]] with AI.

Three analyses ran on the same respondents: a structural model estimated once on everyone and once per field, a configuration analysis of which combinations of conditions go with high intention, and a comparison of five predictive models. That design is the paper's point. Most acceptance research fits one model to one sample, describing a university rather than a discipline. Here the pooled model predicted intention reasonably well, yet the reasons it gave did not hold in any of the three groups.

## Three fields, three mechanisms

Pooled, only ease of use and social influence predicted intention; usefulness and risk did not, and facilitating conditions fell just short. Within fields the picture changed. In communication the only substantial predictor was social influence: whether colleagues and teachers treat the tool as legitimate. Usefulness had no effect, which the authors read not as indifference to efficiency but as evidence that efficiency is not the dimension where the question is settled.

In economics, usefulness had the largest effect of any predictor in any field. Instrumental demonstration is likely to be what works there: measured comparisons of preparation time and output quality on tasks the audience actually performs.

In engineering the enablers were not separable — usefulness, ease of use, social influence and facilitation all collapsed into one judgment of whether the tool works — so the only interpretable predictor was perceived risk. That is why the engineering findings rest on one coefficient, and why the authors call their sharpest claim exploratory.

The between-field differences that survive statistical correction are fewer than the headline suggests: only two of four rest on constructs the model keeps distinct in both fields. The authors also note that two of the three fields come from one institution each, so field and institution cannot be separated. The [[institutional-ai-infrastructure|institutional layer]] matters most where a program decides whether a use is legitimate. The practical claim is sturdier than the numbers: a campus-wide survey reporting "staff find AI useful" may be averaging communities with opposed reasons for adopting it, and splitting by department costs nothing.

## Risk as attention rather than aversion

The most unusual result is the risk finding. Perceived risk correlated positively with intention in all three fields, and strongest among the engineers. The authors consider a response-style explanation — every item is worded positively, so a general tendency to agree could produce this — and note that estimating risk alongside four other positive predictors removes most of it, yet the effect survives in engineering and vanishes elsewhere.

Their reading is salience: people who use the tool have met its failures, so concern grows with exposure rather than deterring use. The scale cannot test that, because the study is cross-sectional and asks nothing about prior exposure. If the reading is right, the response to concern in a technically engaged department is not reassurance but more information — teaching fabricated output, training-data bias and silent degradation as technical content. The authors call this an interpretation, not a demonstrated [[technology-acceptance-model|mechanism]].

## What this means for practice

- **Administrators.** Disaggregate before you decide. A campus-wide acceptance survey can report results that hold in no department; recording the respondent's faculty and estimating within groups costs no extra data collection.
- **Faculty developers.** Pitch by field. Usefulness and efficiency demonstrations are what economics faculty respond to, while communication faculty are moved by what respected colleagues treat as legitimate.
- **Instructors.** Expect concern about risk to rise as colleagues use the tool more, not to fall. Treating it as resistance misreads what is often informed awareness.
- **Researchers.** Report the smallest difference a sample could detect before interpreting between-group gaps, and run invariance checks as a gate rather than a formality; four nominally significant differences here were below the study's own threshold.

## Limitations

- Field and institution are confounded: communication and engineering are each one university, so a field difference cannot be separated from an institutional one.
- The sample is a convenience sample from an open link, with no denominator and therefore no response rate.
- The risk reading was formulated after the pattern appeared; the instrument is unbalanced, and no measure of prior exposure exists in a cross-sectional design.
- The measurement model failed within engineering, where four constructs were not distinguishable, so individual enabler coefficients in that field are not interpreted.
- The outcome is intention, not observed use, and more than nine in ten respondents were students.
- No ethics committee reviewed the study; the authors say Vietnamese rules require review only for biomedical research.

## Citation

Dang-Nhac Lu, Nhat-Quang Le, Gia-Bao Lu, & Tuan-Ha Vu (2026). [Generative AI Acceptance for Learning-Material Design Across Three Disciplinary-Institutional Contexts: Symmetric, Configurational and Predictive Evidence](https://doi.org/10.3390/educsci16122080). *Education Sciences*, 16, 2080. https://doi.org/10.3390/educsci16122080
