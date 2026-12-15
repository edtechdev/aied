---
title: "Lecturer competence and self-perceived teaching effectiveness in higher education: the indirect association via AI adoption"
created: "2026-12-09T12:00:00-05:00"
updated: "2026-12-15T02:10:00-05:00"
type: article
authors: ["Doan, C. T.", "Tran, L. T.", "Vu, T. V."]
published: "2026"
venue: "Frontiers in Education, 11, 1972124"
source_url: "https://doi.org/10.3389/feduc.2026.1972124"
doi: "10.3389/feduc.2026.1972124"
technology: [generative-ai]
methods: [mixed-methods-research, quantitative-research]
assessment: [self-report-measures, feedback]
foundations: [teacher-ai-competency]
pedagogy: [self-efficacy]
level: [higher ed]
audience: [researchers, instructors, administrators]
research_method: [survey]
page_kind: [evaluation]
sources: ['raw/papers/doan-lecturer-competence-ai-adoption-2026.md']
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

> **Synthesis:** Doan et al. (2026) surveyed 385 [[teacher-role|instructors]] at Vietnamese [[higher-ed|higher education]] institutions to ask whether [[teacher-ai-competency|lecturer competence]] is associated with self-perceived teaching effectiveness, and whether AI adoption sits between the two. Competence and effectiveness both sat slightly above the midpoint of a five-point scale, and lecturers were more confident about explaining difficult concepts and producing intended outcomes than about developing their own teaching knowledge or building student interest. AI adoption also sat above but near the midpoint and stayed task-oriented: generating examples drew agreement, while finding new course resources did not. Under the hypothesized ordering, competence predicted adoption, adoption predicted effectiveness, and the indirect association was small but positive. The design is a single cross-sectional [[self-report-measures|self-report survey]], so the ordering is theoretical rather than observed. The practical signal is the ceiling: these lecturers use AI to make materials, not to [[personalized-learning|personalize]] or to integrate.

## Key Findings

1. **Competence was rated positively but unevenly.** Lecturers were most confident about explaining difficult concepts and least about regularly developing their own teaching knowledge, on a five-point scale.
2. **AI adoption sat in the neutral band.** Generating teaching examples drew the most agreement and identifying additional course resources the least.
3. **Adoption concentrated on preparation, not [[pedagogy|pedagogy]].** Organizing content, generating activity ideas and preparing [[assessment|assessment]] tasks drew agreement, while adapting materials to different student needs and exploring new AI-integrated tools did not.
4. **Self-perceived effectiveness showed the same unevenness.** Lecturers were most confident that their teaching produced intended learning outcomes and least that it helped students achieve those outcomes or stimulated interest in the subject.
5. **The indirect path was positive and small.** Competence predicted adoption and adoption predicted effectiveness, giving a modest indirect association beside a larger direct association.
6. **Neither gender nor degree level separated the constructs.** Competence did not differ by gender or between master's- and doctoral-qualified lecturers, and the qualification gap in AI adoption only approached significance.
7. **Open-ended accounts named conditions, not capabilities.** The instructors who answered the open items described [[technology-acceptance-model|perceived usefulness]], confidence, [[institutional-ai-infrastructure|institutional support]], [[ethics|ethical concerns]], and reliability as the considerations governing whether they used AI at all.

## What the adoption profile shows about task-level integration

The adoption table is a map of where AI enters the job, and it enters at the front. Lecturers agreed that they use AI to generate examples (3.63), organize content (3.55), brainstorm activities (3.54), and prepare assessment tasks (3.53). Every item describing pedagogical integration stayed neutral: designing learning activities (3.40), [[feedback|preparing feedback]] (3.30), differentiating materials (2.98), regular integration (3.28), and seeking new uses (3.21). The items that most clearly signal quality control sit in the same neutral band: revising [[generative-ai|AI-generated content]] scored 3.40 and evaluating AI-generated information before use 3.36, in a sample where 67.8 percent had used AI tools in class for more than two years. That verification gap is closer to an [[ai-literacy]] problem than to an access problem, and the adoption scale does not test it.

That profile tracks the competence ratings almost item for item. The same respondents were confident about explaining concepts (3.94) and activating participation (3.85) but neutral about using digital technologies to support teaching (3.38) and designing assessments aligned to outcomes (3.28).

AI use, in other words, clusters where the lecturers already feel strong and thins out where they do not. The paper's own reading is that adoption is at an early stage rather than resisted, and the descriptive data support the weaker claim: these are users of a drafting assistant, not designers of AI-mediated instruction.

## Why the mediation estimate cannot carry a causal reading

The [[mixed-methods-research|explanatory sequential design]] estimates the path model correctly for what it is — PROCESS Model 4 with 5,000 bootstrap resamples — but everything upstream of the estimate is concurrent. Competence, adoption, and effectiveness were measured in one Google Forms questionnaire, on one five-point scale, with positively worded items, at one point in time. The authors state the consequence plainly: lecturers who already believed their teaching worked may have been likelier to adopt AI, and general professional [[self-efficacy|confidence]] may have lifted all three ratings together. Reverse ordering fits the numbers as well as the hypothesized order does.

There is a second, quieter problem. The instrument is researcher-made, piloted on 35 staff with alphas of 0.71 to 0.91, and the paper reports that reliability and factor structure in the final sample remain unverified. So the three constructs are treated as separate without a final-sample test that they are. If the competence and effectiveness scales share item content — and several items read as near-mirrors, such as designing activities that promote participation on one scale and students participating meaningfully on the other — then part of the .46 total association is method, not teaching. The authors flag item overlap themselves as a limit until [[assessment-validity|discriminant validity]] is established.

## What the sample says about where confidence stops

The most useful pattern is the dip at the top of [[bloom-taxonomy|Bloom's taxonomy]]. Lecturers agreed their teaching produces intended outcomes (3.71), helps students correct misunderstandings (3.69), and improves understanding through feedback (3.67). They went neutral on whether it helps students understand key concepts (3.29), apply knowledge to new situations (3.35), think critically (3.34), or become interested in the subject (3.16). Confidence is highest for the observable, behavioral layer of teaching and lowest for the outcomes that are hardest to see and hardest to attribute.

That distribution is worth holding next to the null results. Gender differences were absent on all three constructs, and qualification differences were absent on two, with AI adoption the only near-miss. The authors are careful that non-significance is not evidence of no relationship, and they note that experience, teaching context, and institutional support were not measured. What the sample does show is that in a system undergoing rapid digital transformation, formal qualification and gender explain little of how lecturers rate themselves.

## What this means for practice

- **Instructors.** Audit where AI actually enters your week; if it is only examples and outlines, the feedback and differentiation tasks where students struggle most are still untouched.
- **Administrators.** Pair any AI license or [[edtech-platform|platform]] rollout with development of assessment design and digital pedagogy, since those were the two competence areas rated neutral in this sample.
- **Educational technology developers.** Build for the verification step as well as the generation step — revision and evaluation of AI output scored no higher than neutral among experienced users.
- **Researchers.** Treat concurrent mediation estimates in single-questionnaire designs as descriptive; establish discriminant validity of the scales before reporting an indirect effect.

## Limitations

- Cross-sectional and self-reported throughout: all three constructs came from one questionnaire at one time, so no temporal or causal ordering is established.
- Convenience sampling from 12 institutions with 385 valid responses; the authors state findings should not be generalized beyond this sample.
- Common-method variance is acknowledged but not estimated: positively worded items, a shared response scale, and favorable [[self-assessment|self-evaluation]] could produce the associations.
- Reliability and factor structure of the three scales in the final sample are reported as unverified, and item overlap limits interpretation until discriminant validity is shown.
- The [[qualitative-research|qualitative]] strand covers 112 volunteers and was not linked to individual [[quantitative-research|quantitative]] profiles, so it contextualizes rather than confirms the statistics.
- Only gender and academic qualification were tested as group differences; experience, discipline, and institutional support were not modeled.

## Citation

Doan, C. T., Tran, L. T., & Vu, T. V. (2026). [Lecturer competence and self-perceived teaching effectiveness in higher education: the indirect association via AI adoption](https://doi.org/10.3389/feduc.2026.1972124). Frontiers in Education, 11, 1972124.
