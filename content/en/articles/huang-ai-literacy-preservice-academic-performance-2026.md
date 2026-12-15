---
title: "More than just knowledge: the interaction effects of AI literacy on pre-service teachers’ academic performance"
created: "2026-12-09T12:00:00-05:00"
updated: "2026-12-15T05:55:00-05:00"
type: article
authors: ["Huang, J.", "Wei, Y.", "Zhang, L.", "Ba, S.", "Tian, J.", "Zheng, Y.", "et al."]
published: "2026"
venue: "Frontiers in Psychology, 17, 2013477"
source_url: "https://doi.org/10.3389/fpsyg.2026.2013477"
doi: "10.3389/fpsyg.2026.2013477"
foundations: [ai-literacy]
pedagogy: [prior-knowledge]
assessment: [assessment, rubrics]
methods: [quantitative-research]
level: [higher ed, undergraduate]
discipline: [teacher education]
audience: [researchers, faculty developers, curriculum designers]
research_method: [case study]
page_kind: [evaluation]
sources: ['raw/papers/huang-ai-literacy-preservice-academic-performance-2026.md']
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

> **Synthesis:** Huang and colleagues (2026) ask whether six elements of [[ai-literacy|AI literacy]] pay off evenly in pre-service teachers' [[learning-gains|academic performance]], or only in combination. Ninety-eight educational information technology majors at one southern Chinese [[higher-ed|university]], enrolled in a 16-week blended course titled [[ai-education|Artificial Intelligence in Education]], wrote term papers that two raters coded for Knowledge, Thinking, Awareness, Capability, Application, and [[creativity|Creativity]], then sat a two-hour final [[summative-assessment|examination]]. Splitting the cohort at the mean score of 85 gave 55 higher and 43 lower performers. A chi-square test found no association between performance group and the coded elements overall, yet Thinking, Awareness, and Application were each more frequent in the higher group, and expert-weighted composite scores were higher as well. A stepwise regression explained 36 percent of the variance in examination scores, with Application the only element carrying a main effect and five two- or three-way interactions carrying the rest. Several interactions are negative, which is the paper's central claim: more [[teacher-ai-competency|AI competency]] is not uniformly better.

## Key Findings

1. **The overall distribution of AIL elements did not distinguish the two performance groups.** No pattern across the six coded elements separated them; the chi-square result sat far from the conventional threshold, so any difference had to be sought element by element.
2. **Three elements were more frequent in the higher-performing group.** Thinking, Awareness and Application each appeared significantly more often in their work, while Knowledge, Capability and Creativity did not.
3. **Composite AIL scores were higher in the high-performance group.** The expert-weighted median was 0.43 against 0.24, a gap the authors describe as moderate in size by their own effect measure.
4. **Only Application had a main effect in the regression.** Application was the one element that independently predicted examination scores, and the retained model accounted for 36 percent of the variance.
5. **Knowledge interacted with both Awareness and Capability.** Awareness was positively associated with performance only when Knowledge evidence was present, while Capability was positively associated whether or not Knowledge evidence was present, a difference that reached significance.
6. **Three three-way interactions were retained, and two were negative.** Thinking combined with Awareness and Capability, and Knowledge with Capability and Application, each pulled performance down, while Thinking with Capability and Application pushed it up.
7. **Experts ranked Thinking and Application as the most important elements.** Seventeen experts distributing 20 points across the six elements produced weights of 0.286 for Thinking, 0.238 for Application, 0.190 for Capability, 0.143 for Awareness, 0.095 for Creativity, and 0.048 for Knowledge.

## How term papers became an AIL measure

The [[educational-measurement|measurement]] is the inventive part and the most challengeable. Each term paper of at least 1,000 words had to analyze a scenario in four tiers: describe the setting, name the educational problem, explain its causes, and propose an AI-based solution. The six elements come from [[bloom-taxonomy|Bloom's classification of educational objectives]]. A coding [[rubrics|rubric]] then scored each element as present or absent, where present required at least one explicit and substantively developed passage. Cohen's kappa ranged from 0.65 for Capability and 0.67 for Application to 0.87 for Knowledge, with an average above 0.75. The course supplying the papers ran for 16 weeks across seven units, each pairing [[video-education|lecture videos]] with forum discussion, readings, and quizzes in a structure the authors describe as intended to help students retain and [[transfer-of-learning|transfer]] what they learned.

That binary coding is deliberately generous about what counts as evidence and strict about what does not: a paper that names a tool without explaining its use scores zero on Application, a paper that states that AI carries risks without explaining one scores zero on Awareness, and the Thinking element requires [[computational-thinking|computational]] or algorithmic reasoning rather than a bare conclusion. The authors are careful to say that a zero means no identifiable evidence in the paper, not an absent competence, which is the right reading and also the study's largest inferential gap.

Composite scores then apply weights from an analytic hierarchy process, where 17 educational technology experts allocated 20 points across the elements. This is a normative ranking, not an empirical estimate, and the authors say the weights served only to build composite scores.

## Why the chi-square and the element tests disagree

The paper reports both that the frequency distribution of AIL elements did not differ by performance group and that three individual elements did. The chi-square treats the six-element profile as a single contingency table, where several small differences in opposite directions can cancel, while the element tests look at each dimension alone.

The authors acknowledge the tension and reach for explanations rather than dismissing it. They note that their coding drew on term papers while achievement was measured by a timed final [[assessment|examination]], so [[critical-thinking|critical thinking]] and the willingness to experiment with new technology may not have been captured by either instrument. The higher group's papers also more often showed Awareness, Thinking, Application, and Creativity, while Knowledge and Capability evidence was more frequent in the lower group's papers.

With 98 participants and six elements plus all possible interactions, the element-level tests are numerous and unadjusted for multiplicity, so the differences are best read as descriptive patterns.

## Why capability can subtract from performance

The interaction results are where the paper makes its argument. Knowledge alone did little: its main effect was not significant, and the authors suggest that declarative knowledge without the capacity to apply it may even be counterproductive. Capability, by contrast, was associated with higher scores in both knowledge states.

The negative three-way terms are harder to interpret and the authors treat them as exploratory. In one, participants with Knowledge and Capability evidence who also showed Application scored lower than those with Knowledge and Capability but no Application. Their explanation is that the final examination asked students to describe how they would use AI rather than to display conceptual mastery, so students with richer conceptual knowledge may have written more conceptual answers and lost marks. In another, Thinking and Capability negatively moderated the Awareness-performance relationship, which the authors read as capability constructs inhibiting performance when they intersect with [[cognitive-psychology|cognitive processing]] and attitudinal orientation.

These are post hoc readings of a small-sample model. Some interaction cells contained few observations and no resampling-based stability analysis was run, so the sign and size of any single term should be treated as a hypothesis.

## What the design can support

The study is a single-course, single-institution design with a convenience sample of 98 pre-service teachers, 19 men and 79 women. The term papers and the examination assessed related content, so part of their association may reflect shared subject knowledge or general academic ability.

The stepwise regression compounds this. Selection with all possible interactions in a sample this size will find terms that fit the particular cohort, and the reported R² of 0.36 is an in-sample figure. The authors describe the regression as exploratory, which is the correct framing but also limits what a reader can carry away.

What survives is the descriptive finding that the six elements did not move together, and that teaching AI concepts without application may produce students who can talk about AI but not use it.

## What this means for practice

- **Instructors.** Design AI coursework so conceptual knowledge is exercised through application, since knowledge alone showed no main association with performance in this study.
- **Curriculum designers.** Treat the six elements as a profile rather than a checklist, and do not assume more AI content raises performance.
- **Administrators.** Ask programs to assess AI competency through artifacts students produce, not only examinations that reward recall.
- **Researchers.** Replicate the interaction structure in larger, cross-institutional samples before using it to prescribe sequencing in [[teacher-education|teacher education]] curricula.

## Limitations

- The sample is 98 pre-service teachers in one course at one university, with a gender imbalance attributed to convenience sampling.
- Coding captured evidence in term papers rather than underlying competence, and may reflect paper length, topic choice, writing ability, or outside assistance.
- Composite scores depended on expert-derived weights, and their robustness under equal or alternative weighting was untested.
- The six indicators were not mutually exclusive, so group comparisons may not account for within-participant dependence.
- Higher-order interactions came from stepwise regression in a small sample, some cells held few observations, and no resampling-based stability analysis was conducted.

## Citation

Huang, J., Wei, Y., Zhang, L., Ba, S., Tian, J., Zheng, Y., et al. (2026). [More than just knowledge: the interaction effects of AI literacy on pre-service teachers’ academic performance](https://doi.org/10.3389/fpsyg.2026.2013477). Frontiers in Psychology, 17, 2013477.
