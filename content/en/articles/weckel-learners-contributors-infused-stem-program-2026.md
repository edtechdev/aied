---
title: "From learners to contributors: how an AI-infused STEM program shaped youth identity and initiated them to an AI-future"
created: "2026-12-20T17:23:34-05:00"
updated: "2026-12-20T17:23:34-05:00"
published: "2026-07-31"
type: article
authors: ["Mark Weckel", "Preeti Gupta", "Katherine S. Moore", "Rachel Chaffee", "Irene Lee", "Gabrielle Rabinowitz", "Safinah Ali"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1811339"
source_url: "https://doi.org/10.3389/feduc.2026.1811339"
evidence_context: educational
page_kind: [evaluation]
research_method: [survey, interviews]
methods: [mixed-methods-research]
discipline: [stem education, science education]
level: [secondary, k 12]
audience: [researchers, instructors, curriculum designers]
foundations: [ai-literacy, learner-identity]
pedagogy: [self-efficacy, belonging]
technology: [machine-learning]
ethics: [equity-in-ai-education]
sources: ["raw/papers/weckel-learners-contributors-infused-stem-program-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [ai-literacy, belonging, career-development-and-readiness, equity-in-ai-education, generative-ai, inquiry-based-learning, k-12, learner-identity, machine-learning, mixed-methods-research, self-efficacy, situated-learning, stem-education]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Weckel et al. (2026) report on SRMPmachine, an out-of-school-time program that infused [[machine-learning]] into a science research mentoring program for high [[k-12|school]] students. A 150-hour summer institute preceded a year of mentored research, framing ML as a tool for scientific inquiry rather than a separate subject. Using a [[mixed-methods-research]] time-series design that combined repeated survey waves with retrospective interviews and poster analysis, the authors traced [[ai-literacy]], [[self-efficacy]], [[belonging]], and an emerging [[learner-identity]] as an AI person. Knowledge and skills rose across the institute and were retained months later, with the largest gains among youth from groups underrepresented in AI, which the authors read as evidence that [[equity-in-ai-education]] can be designed into program structure. Survey measures of attitudes and belonging detected no change, while interviews described what the authors call informed ambivalence: more ethical awareness and more differentiated views of AI's societal role. The study is descriptive, with no control group and a self-selected sample.

## Key Findings
1. A summer institute built around ML produced substantial gains in participants' ML knowledge and skills that persisted through the research year.
2. Youth from groups underrepresented in AI entered with lower scores and made the largest gains, narrowing the gap with their peers by the end of the internship.
3. Self-efficacy for learning ML rose modestly after the institute, though patterns suggest some youth may have selected into ML projects because they already felt capable.
4. Survey measures of attitudes toward AI and sense of belonging to an AI community detected no change across the program.
5. Interviews described an engaged shift toward informed ambivalence, in which curiosity about AI coexisted with caution about its risks and ethical stakes.
6. Participants described growing belonging once they could speak the language and practices of ML, although many treated that membership as tentative.
7. Poster and artifact analysis showed youth who pursued ML projects could explain their pipelines, justify model choices, and name the limits of their results.

## How the program was built

SRMPmachine added an ML Science Institute to SRMP, the American Museum of Natural History's yearlong research mentoring program. Roughly 40% of the curriculum addresses ML/AI fundamentals and ML in scientific inquiry; the rest covers community building, research skills, science communication, and a week of fieldwork at Black Rock Forest. Three learning objectives organize the [[inquiry-based-learning|inquiry-based]] work, and the third asks students to judge when ML should not be used, through checklists, flowcharts, and cases such as COMPAS. The ML pipeline is the curricular backbone, with bias interrogated at each step. Students who chose ML projects then spent nine months on authentic slices of a scientist-mentor's research in teams of three, presenting at a public symposium.

## Surveys and interviews tell different stories

Institute participation carried a moderate positive effect on ML knowledge and skills, F(1.31, 51.25) = 13.974, p < 0.001, ηp² = 0.193, with scores rising from pre-Institute (M = 0.545; SD = 0.141) to post-Institute (M = 0.696; SD = 0.137), d = 1.370. Post-Internship scores showed no further gain but retained an advantage over baseline, d = 0.493, and internship focus made no difference, F(1, 38) = 0.020, p = 0.889. Self-efficacy rose modestly after the Institute, p = 0.003, ηp² = 0.087, from M = 3.786 to M = 4.190, and did not vary by demographic group. Attitudes showed no detectable change, F(1.4, 54.59) = 3.085, p = 0.071, and neither did belonging.

The authors read the divergence as a real tension. They suggest that informed ambivalence, holding excitement and caution at once, registers at the midpoint of a bipolar scale, the same place as indifference; alternatively, the program may genuinely not have moved these constructs at the population level. Interview coding was audited by three raters (Cohen's kappa 0.567 to 1.000), and poster analysis by two (mean 0.89).

## Informed ambivalence, equity, and the language of AI

Interviews found participants moving from binary views of AI as threat, convenience, or mystery toward differentiated accounts centered on data, power, and misuse. Belonging appeared as a social achievement: youth said learning the vocabulary let them be "a person within that world," consistent with [[situated-learning]]. Underrepresented youth, 71% of the sample, entered with lower scores (pre-Institute, p-adj = 0.002, d = 1.36) and posted the largest gains, with the difference gone by the post-Internship survey; contrasts for that group reached d = 1.19 and d = 1.31. Many recast AI as a transferable competency across medicine, law, environmental research, or policy, which [[career-development-and-readiness]] describes. Anxiety clustered around [[generative-ai]] and ChatGPT, and a few youth remained uninterested in AI work.

## What this means for practice
- **Curriculum designers.** Treat ethical judgment as a full curricular objective, with time for when not to use ML, and sequence unplugged activities before code.
- **Instructors.** Teach the vocabulary and practices of ML early, since interviews suggest language is the gateway to feeling part of the AI community.
- **Administrators.** Fund near-peer support, alumni presentations, public symposia, and emotionally safe settings; respondents tied belonging and confidence to them.
- **Researchers.** Pair attitude and belonging surveys with interviews, because midpoint scores blend ambivalence with disinterest.
- **Policymakers.** Support out-of-school [[stem-education|STEM]] programs that embed AI within authentic inquiry, where underrepresented youth posted the largest gains.

## Limitations
- The design lacks a control group and relies on a self-selected sample; 42 of 60 enrolled youth consented and completed all three surveys, and 17 were interviewed.
- Interviews were conducted by program staff, and the authors acknowledge possible social desirability bias despite probes for frustration and doubt.
- The ML Concept Inventory was written alongside the Institute curriculum, so it may be insensitive to learning during the less structured internship.
- Attitude and belonging instruments were adapted from other domains, and small subgroup counts limit finer demographic analysis.
- The underrepresented group definition (non-White male or non-Asian male) is coarse, and the data are not publicly available.

## Citation

Weckel, M., Gupta, P., Moore, K. S., Chaffee, R., Lee, I., Rabinowitz, G., & Ali, S. (2026). [From learners to contributors: how an AI-infused STEM program shaped youth identity and initiated them to an AI-future](https://doi.org/10.3389/feduc.2026.1811339). Frontiers in Education, 11, 1811339.
