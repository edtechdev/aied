---
title: "From psychological needs to knowledge practices: individual inquiry and shared learning in generative AI-supported vocational education"
created: "2026-12-02T13:05:00-05:00"
updated: "2026-12-15T15:30:00-05:00"
type: article
published: "2026-11-19"
doi: "10.3389/fpsyg.2026.1988409"
sources: ['raw/papers/liu-psychological-needs-knowledge-practices-vocational-2026.md']
confidence: medium
evidence_context: educational
page_kind: [evaluation]
research_method: [survey, structural equation modeling]
level: [higher ed]
audience: [instructors, curriculum designers]
pedagogy: [self-determination-theory, collaborative-learning, inquiry-based-learning]
technology: [generative-ai]
assessment: [self-report-measures]
methods: [quantitative-research]
foundations: [agency]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-02"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Liu surveyed 300 adult students in computing-related programs at seven vocational [[higher-ed|colleges]] in Nanchang, China, about a web design and development course they had just completed with [[generative-ai|generative AI]] available, and tested whether satisfaction of three basic psychological needs tracked two distinct knowledge practices. All three needs were positively associated with individual inquiry, the private work of finding and integrating missing knowledge; only [[agency|autonomy]] and competence were associated with sharing knowledge with classmates. Both practices were in turn associated with higher perceived [[learning-gains|learning effectiveness]], and relatedness reached effectiveness only through inquiry. [[self-determination-theory|Self-determination theory]] supplies the frame, but the design is a single cross-sectional self-report survey, so the paper reads its own results as associations, with generative AI as context rather than a measured treatment.

## Key Findings

1. **All three needs tracked individual inquiry.** Autonomy, competence and relatedness need satisfaction each had a positive association with knowledge acquisition — locating gaps, comparing explanations, integrating new material — and the three associations were of similar size.
2. **Sharing rested on a narrower base.** Autonomy and competence were positively associated with knowledge sharing; the relatedness coefficient was positive but missed the 0.05 threshold, so that hypothesis was not supported.
3. **Both practices tracked perceived effectiveness.** Acquisition and sharing each had a positive association with students' own rating of their learning, and the two were close in size.
4. **Relatedness reached the outcome only through inquiry.** Indirect associations through acquisition held for all three needs; through sharing they held for autonomy and competence but not for relatedness.
5. **Most of the variance stayed unexplained.** The model accounted for 24.4% of the variance in acquisition, 22.9% in sharing and 39.9% in perceived effectiveness.
6. **Scores clustered in the middle of the scale.** All six constructs averaged between 4.153 and 4.327 on seven-point scales, so the sample was neither starved nor saturated on any need or practice.
7. **No condition was necessary, and competence appeared everywhere.** No single need or practice passed the 0.90 necessity threshold; the highest consistency reached 0.751. Three combinations were associated with high effectiveness, competence was in all three, and two also included relatedness.
8. **The low-effectiveness patterns were left unfinished.** Four exploratory combinations were reported, but their proportional reduction in inconsistency fell below the 0.60 cut, so the author presents them as descriptions rather than findings.

## What psychological needs theory adds to AI-supported vocational learning

Generative AI lowers the cost of an answer in [[vocational-education|vocational]] computing courses, and that is precisely why the [[motivation|motivational]] question becomes interesting: a student who can obtain an explanation in seconds may still accept it uncritically, the risk of [[cognitive-offloading|cognitive offloading]], or may compare it, test it and rewrite it. [[self-determination-theory|Self-determination theory]] explains what pushes a learner toward the second pattern. Autonomy covers choice over method and task approach; competence covers the felt capacity to meet course demands, including judging whether generated content fits the task; relatedness covers acceptance and closeness among classmates.

The measures are deliberately course-bound: students rated the preceding four weeks of Web Design and Development, and relatedness referred to classmates, not to any relationship with a machine. That boundary limits how far the paper travels. It says nothing about [[ai-literacy|AI literacy]], prompt skill or trust in generated output, and it does not separate heavy users of AI from students who barely touched it. What it does offer is a motivational account of why two students in the same lab, with the same model available, might convert the same convenient answers into very different learning.

## Individual inquiry and shared learning came apart

The practices were modeled as parallel outcomes, not stages: each was regressed on all three needs, and both then predicted perceived effectiveness. Standardized coefficients for acquisition were 0.196 for autonomy, 0.238 for competence and 0.201 for relatedness. For sharing they were 0.173 for autonomy, 0.287 for competence and 0.151 for relatedness, the last with a confidence interval that crossed zero.

The indirect associations tell a more interesting story than the direct ones. Autonomy ran through acquisition at 0.039 and through sharing at 0.034; competence through acquisition at 0.043 and through sharing at 0.051; relatedness through acquisition at 0.039 but through sharing at 0.029, with an interval from −0.002 to 0.076. Feeling connected to classmates did not, on its own, translate into [[collaborative-learning|shared learning]] once the other needs were held constant.

Liu is careful about what this ordering does not mean. Separate significance tests are not coefficient comparisons, so the paper never claims relatedness matters less than competence for sharing, only that its unique association did not clear the bar. Two directional models were fitted as well: acquisition predicting sharing gave 0.125, the reverse 0.123, and neither improved fit, so the parallel specification stayed. The survey cannot say whether students prepare alone and then share, or share first and learn from the exchange.

## What the knowledge practices were

Both practices were measured as behavior frequency rather than belief. The instrument had 18 items, three per construct, on seven-point scales; the need and effectiveness items asked for agreement and the two practice items asked how often a behavior occurred, from never to always. Acquisition covered seeking relevant or missing knowledge and explanations. Sharing covered contributing knowledge, explanations and [[problem-solving]] methods to classmates. Neither was written to be AI-specific, which is the study's central measurement caveat: a student could score high on either by working with a textbook, a [[teacher-role|teacher]] or a classmate.

Psychometrically the instrument behaved acceptably for a short course-specific form. Reliabilities ran from 0.793 to 0.835, average variance extracted from 0.561 to 0.629, and the six-factor model fitted the data well, with a comparative fit index of 0.997 and a root mean square error of approximation of 0.013. Construct means sat between 4.153 and 4.327, close to the midpoint of the scale. The author is explicit that the need items were adapted from an established cross-cultural measure rather than reproduced, that the acquisition and sharing items were researcher-developed with conceptual debts to knowledge-management work, and that the item-level mapping still needs checking against the original data.

## What a vocational program should change

The proposals follow from the pattern, and Liu says so. In layout planning, code explanation and debugging, teachers can build in real choices and then require students to state the problem, compare alternative explanations, run and inspect the code, and account for each revision. That gives autonomy something concrete to attach to and makes competence visible: not "I understood the answer" but "I can show why it fits this task."

Evaluation should follow the same logic. Counting prompts or output volume says little about acquisition quality; explaining code logic, spotting an error and adapting a generated solution to course requirements are the observable traces. Shared projects can carry peer explanation, code review and exchange of problem-solving methods, with students explaining how they identified the problem and where their solution stops working. Competence support belongs in the [[curriculum-design|curriculum]] too: fact checking, comparing sources, judging professional relevance, recognizing output that misses the brief.

The relatedness result is the easiest to misread. A non-significant unique path does not license cutting peer work: relatedness still appeared in two of the three high-effectiveness combinations, and with only the three needs as conditions, their joint presence was associated with both high acquisition and high sharing. Keep the peer structure and evaluate it on contributions and task performance, not comfort.

## What this means for practice

- **Instructors.** Require the reasoning, not just the artifact: have students articulate the problem, compare two explanations, run the code, and justify each revision, so that inquiry is visible and assessable.
- **Instructors.** Treat connectedness as a design problem rather than a personality trait. Pair individual AI-assisted preparation with tasks that need a contribution to classmates, and check whether that contribution actually happens.
- **Curriculum designers.** Build competence for verification into the course — fact checking, source comparison, professional relevance, and recognizing output that misses the task — instead of assuming capable students will check by default.
- **Curriculum designers.** Do not read a weak relatedness-to-sharing path as permission to reduce [[group-work|group work]]; the configurational results put relatedness inside two of the three high-effectiveness combinations.
- **Administrators.** Judge AI integration by observable processing, such as explained code logic and recognized errors, rather than by tool-use counts or output volume.

## Limitations

- **One cross-sectional self-report survey.** All six constructs came from one [[self-report-measures|self-report]] questionnaire at one time point, so temporal order, causal mediation and objective learning gains are all out of reach, and common-method variance cannot be excluded.
- **Generative AI was never measured.** Tools, frequency, duration, task types and instructor support were not recorded, and the practice items were not AI-specific, so the study cannot attribute anything to a particular tool or support arrangement.
- **The outcome is a perception.** Perceived learning effectiveness is a self-rating, not a grade, project score or skills test.
- **Sampling was nonprobability.** 300 of 382 returned questionnaires were retained (78.5%), recruited through instructors at seven colleges in one city, with no claim to represent vocational students elsewhere.
- **The instrument is a short adapted form.** Need items were adapted rather than reproduced, practice and effectiveness items were researcher-developed, the 18-item form was not independently validated, and item-level mapping against the original data remains unverified.
- **Absence of evidence is not evidence of absence.** The relatedness path to sharing missed significance, which does not establish that relatedness is irrelevant, and the low-effectiveness configurations failed the consistency threshold and are exploratory only.

## Citation

Liu, S. (2026). [*From psychological needs to knowledge practices: individual inquiry and shared learning in generative AI-supported vocational education*](https://doi.org/10.3389/fpsyg.2026.1988409). Frontiers in Psychology, 17. https://doi.org/10.3389/fpsyg.2026.1988409
