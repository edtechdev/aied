---
title: "Understanding and Modeling Technology Adoption in a New Era: A Cross-Sectional Study on Higher Education Teachers’ Adoption and Use of Generative Artificial Intelligence"
created: "2026-12-21T16:30:09-05:00"
updated: "2026-12-21T16:30:09-05:00"
published: "2026-03-11"
type: article
authors: ["Izabella Jedel", "Adam Palmquist", "Miralem Helmefalk"]
venue: "Technology, Knowledge and Learning"
doi: "10.1007/s10758-026-09967-6"
source_url: "https://doi.org/10.1007/s10758-026-09967-6"
evidence_context: educational
page_kind: [evaluation]
research_method: [survey]
methods: [quantitative-research]
discipline: [learning sciences]
level: [higher ed]
audience: [instructors, administrators, faculty developers, researchers]
pedagogy: [self-efficacy]
technology: [generative-ai, technology-acceptance-model]
ethics: [privacy]
sources: ["raw/papers/jedel-understanding-modeling-technology-adoption-era-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [generative-ai, hallucination-risk, higher-ed, privacy, professional-training, quantitative-research, self-efficacy, teacher-ai-competency, technology-acceptance-model, trust-calibration]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Jedel et al. (2026) test whether an extended [[technology-acceptance-model|unified theory of acceptance and use of technology]] proposed for AI tools explains how teachers in [[higher-ed|higher education]] adopt and use [[generative-ai|generative AI]] in their teaching. In a cross-sectional [[quantitative-research|quantitative]] survey, 128 teachers recruited by snowball sampling from the authors' networks rated their perceptions of GenAI, and the authors estimated the model with partial least squares structural equation modeling. Perception of model error predicted performance expectancy, which predicted behavioral intention, which in turn predicted frequency of use; computer [[self-efficacy]] predicted effort expectancy. Effort expectancy and social influence did not predict intention, and facilitating conditions proved empirically indistinguishable from effort expectancy, so the construct was dropped. The authors read the pattern as evidence that adoption models built for earlier information systems need adapting to GenAI. Two qualifications matter: the model explained intention well yet predicted poorly out of sample, and the design is a small, self-selected snapshot of general GenAI rather than a named tool. To limit identifiability, the survey excluded age and gender, an unusual [[privacy]] safeguard.

## Key Findings
1. Teachers who judged generative AI output to be relatively free of errors were more likely to expect performance gains from using it.
2. Performance expectancy carried the adoption chain: teachers who expected gains intended to keep using GenAI, and that intention corresponded to more frequent reported use.
3. Computer self-efficacy reduced the effort teachers perceived in learning the tools, yet perceived effort had no bearing on their intention to adopt them.
4. Social influence, the expectations of colleagues and important others, did not predict teachers' intention to use GenAI.
5. Facilitating conditions could not be distinguished empirically from effort expectancy, so the construct was removed and its two hypotheses went untested.
6. The model accounted for a moderate share of behavioral intention but predicted out-of-sample responses no better than a simple linear benchmark overall.

## The model and the sample

The framework operationalizes the AI adoption agenda that Venkatesh (2022) grounded in UTAUT. Alongside performance expectancy, effort expectancy, social influence and facilitating conditions, the authors added computer self-efficacy, perception of model error and innovative climate, omitting interventions because the study asked about GenAI in general rather than a named tool. Nine hypotheses followed.

The survey ran from 8 February to 18 March 2024. Participants averaged 13.19 years of teaching experience (SD = 9.29); 30% taught professional sciences, 30% engineering and technology, and 20% humanities. All constructs except frequency of use used a 7-point scale; frequency of use was one four-point item and averaged 2.11.

## What the structural model found

Measurement checks pruned the model first. One facilitating conditions indicator loaded at 0.276 and was dropped, then the remaining items correlated with effort expectancy at an HTMT value of 1.028, above the 0.900 threshold, so the construct was removed because the resources needed to use GenAI overlap with knowing how to use it; two hypotheses went untested.

Perception of model error predicted performance expectancy (0.62, p < 0.001), performance expectancy predicted behavioral intention (0.69, p < 0.001), and intention predicted frequency of use (0.51, p < 0.001). Computer self-efficacy predicted effort expectancy (0.63, p < 0.001). The paths from effort expectancy to intention (0.107, p = 0.189), innovative climate to social influence (0.203, p = 0.062) and social influence to intention (0.122, p = 0.058) were not significant. Behavioral intention reached a moderate R2 = 0.69, while performance expectancy (R2 = 0.38), effort expectancy (R2 = 0.40) and frequency of use (R2 = 0.26) were weak and social influence was below weak (R2 = 0.041). Out-of-sample prediction against a linear benchmark was low.

## Why effort and social influence fell away

The authors weigh measurement against technology. Studies differ in which GenAI they ask about, whether assessment, chatbots or ChatGPT in general, and how heavily they rewrite UTAUT items; these items were only lightly adapted, which may have flattened the effort and social influence paths. They also note that natural-language use makes operating effort trivial, shifting difficulty to producing accurate content, a concern beside [[hallucination-risk|hallucinated output]], and that teachers who treat GenAI as a co-creative peer may weight colleagues' signals less (Mollick, 2024). The model error path reads as a [[trust-calibration|calibration]] judgment: teachers who trust output to be reliable expect more from it.

## What the study adds

To the authors' knowledge, this is the first operationalization of Venkatesh's individual, technological and environmental factors for higher education teachers. It confirms the performance expectancy chain while adding perception of model error and computer self-efficacy, and documents where the model frays: facilitation merges with effort, and constructs that explain intention well still predict out-of-sample performance badly. The authors advise institutions to help teachers form realistic expectations about model error rather than assume access alone shifts use, pointing toward [[teacher-ai-competency|teacher AI competence]] and [[professional-training|professional development]].

## What this means for practice

- **Instructors.** Treat model error as the lever: show where GenAI output fails, ask learners to check results, and build confidence as a skill.
- **Faculty developers.** Pair hands-on support with expectation-setting about error rates: self-efficacy shaped perceived effort, but effort did not move intention.
- **Administrators.** Assume colleague enthusiasm will not carry adoption; explicit institutional endorsement and reliable access are more plausible levers.
- **Researchers.** Build GenAI-specific measures of effort and social influence, separate tools and purposes, and replace self-reported frequency with observed use.

## Limitations

- The cross-sectional design cannot establish causal direction, and the study measures adoption rather than classroom learning outcomes.
- Snowball sampling from the authors' networks produced 128 respondents and limits representativeness; actual use was not observed, and some teachers may have had limited knowledge to report on.
- Items were adapted from UTAUT2 without GenAI-specific wording, which the authors say may explain the null paths, and use rested on one item.
- Facilitating conditions failed the measurement model, so two hypotheses went untested, and overall predictive power was low; the authors call the findings indicative.

## Citation

Jedel, I., Palmquist, A., & Helmefalk, M. (2026). [Understanding and Modeling Technology Adoption in a New Era: A Cross-Sectional Study on Higher Education Teachers’ Adoption and Use of Generative Artificial Intelligence](https://doi.org/10.1007/s10758-026-09967-6). Technology, Knowledge and Learning, 31(4), 2315-2332.
