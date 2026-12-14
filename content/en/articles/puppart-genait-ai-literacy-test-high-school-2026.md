---
title: "GenAIT: an objective generative AI literacy test for high school students and its associations with LLM use and perceptions"
created: "2026-12-13T08:10:00-05:00"
updated: "2026-12-13T08:10:00-05:00"
type: article
authors: ["Brett Puppart", "Kristjan-Julius Laak", "Jaan Aru"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.2014414"
published: "2026-12-10"
evidence_context: educational
foundations: [ai-literacy]
technology: [generative-ai, llm, technology-acceptance-model]
assessment: [educational-measurement, assessment-validity, item-response-theory]
methods: [quantitative-research]
research_method: [instrument development, survey]
level: [secondary, k 12]
audience: [researchers, curriculum designers, instructors, administrators]
page_kind: [evaluation]
sources: ['raw/papers/puppart-genait-ai-literacy-test-high-school-2026.md']
confidence: high
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-13"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-14"
    agent: hermes-agent

---

> **Synthesis:** Puppart, Laak and Aru note that most tests of [[ai-literacy]] ask students how confident they feel, which measures a belief rather than knowledge of how the technology works, and build an 18-item multiple-choice test of conceptual knowledge about [[generative-ai]] covering technical, practical and human-impact content, validated with [[item-response-theory|item response theory]] on 7,432 Estonian high school students. The instrument fits a single dominant dimension and a three-parameter model, and its reliability is adequate for comparing groups while varying sharply across the score range. The associations are the surprising part. Students who reported using [[llm]] more often scored lower on demonstrated knowledge, and the [[technology-acceptance-model|acceptance]] variables barely moved with it, so favorable perceptions carried no information about understanding. The authors read the combination of frequent use and weak conceptual grasp as a risk of misplaced trust rather than as a measure of readiness, and they are explicit that this is one component of [[educational-measurement|measurement]] in a construct with skills and applications they did not test.

## Key Findings

1. **Eighteen items fit one dominant dimension.** Confirmatory factor analysis supported approximate unidimensionality in the validation sample, and a three-parameter model that allows for guessing fit better than the simpler alternatives.
2. **Reliability is adequate for groups and uneven across the range.** Marginal reliability was .72 and KR-20 was .69, while conditional reliability ran from .55 at the fifth percentile to .89 at the ninety-fifth, and only about 61% of students sat where precision exceeded the .70 benchmark.
3. **More use went with less knowledge.** GenAIT scores correlated negatively with general LLM use frequency at −.16 and with school-related use at −.19, small to medium associations that held after adjustment for cognitive reflection, completion time and attention checks.
4. **Perceptions did not track understanding.** The association with perceived usefulness was −.05 and the association with perceived ease of use was not statistically significant at .01, in a sample with self-report reliabilities of .76 and .69.
5. **Technical content was the hardest.** Correct-response rates ran from 19.9% to 48.1% on technical items, against 21.4% to 81.8% on practical and 33.4% to 65.2% on human-impact items.
6. **Adoption is not understanding.** The authors conclude that frequent use and favorable attitudes should not be read as evidence of conceptual grasp, and that instruction should go beyond operating tools and writing prompts.
7. **The test measures knowledge only.** Skills and application in authentic tasks are outside its scope, and the authors state that it should not be treated as a comprehensive measure of the construct.

## How the test was built

The blueprint divided generative AI literacy into technical, practical and human-impact domains, and items were written against documented [[misconceptions]] rather than against a tool's interface. Expert review covered relevance, clarity and comprehensiveness, and a pilot preceded the main study.

The sample was split. Item selection used a development subsample of 3,737 students with a 20-item version, and two items were removed: one with a negative loading and discrimination plus a significant fit statistic, and one whose discrimination was strong but whose loading was weak and whose content overlapped other prompting items. Four other flagged items were retained after weighing deviation size against content coverage. The resulting 18-item form was then evaluated on the validation subsample of 3,695 students.

## What the psychometrics show

In the validation sample the three-parameter model fit well, with an RMSEA of .013 and a CFI of .990, and all discrimination parameters were positive and ranged from 0.59 to 4.23, item difficulties from −1.71 to 2.05, and pseudo-guessing from 0.00 to 0.33. Local dependence was not detected, with a largest off-diagonal Q3 of .035, and raw scores tracked latent estimates at a Spearman correlation of .97, which is why the authors report raw scores.

The test information curve peaks above the middle of the trait distribution. That shape is the instrument's main practical constraint: it separates students in the middle and upper range well and conflates those at the bottom, so a low score is a weaker statement than a high one. A distractor analysis adds a second caution, since on three items a single wrong option drew more responses than the keyed answer, which leaves open whether the item was misread or the misconception is genuinely common.

## Knowledge, use and perceptions

The correlational pattern is consistent across specifications. Domain-level analyses found negative associations with use in all three content domains, from −.06 to −.16 for general use and −.10 to −.17 for school-related use, while ease of use was unrelated to every domain score. The authors treat the domains as content groupings, not subscales, and say so.

Their interpretation is pedagogical. Students reported using these tools several times a week, including for schoolwork, while answering many conceptual items incorrectly, particularly on how generation works. Incomplete mental models are a plausible route to misplaced trust, and the paper cites experimental evidence of over-reliance in the same population. What the design cannot do is order the relationship: a cross-sectional survey cannot tell whether weak understanding leads to heavy use, whether heavy use displaces the effort that would build understanding, or whether a third factor drives both.

## What a school should take from it

The practical claim is about what a literacy program should teach. Operating a tool and [[prompt-engineering|writing a prompt]] are procedural skills that a student can acquire without learning how output is produced, why verification matters or what the ethical stakes are, and this sample appears to have acquired the procedures without the concepts. That argues for foundational content in any AI curriculum, and against reading adoption statistics as evidence that a curriculum worked.

For measurement, the lesson is about matching an instrument to a decision. A [[self-report-measures|test]] in this range supports comparisons between classes, schools or programs, and it does not support classifying an individual student, particularly near the bottom of the scale. Adding easier items is the authors' own recommendation for extending the range.

## What this means for practice

- **Curriculum designers.** Build the technical strand around how generative models produce output rather than around tool operation, since prompt technique can be learned without the mental model the test measures.
- **Instructors.** Treat confident, frequent use as a reason to check understanding rather than as evidence of it, and ask students to explain a model's behavior before trusting their judgments of its output.
- **Researchers.** Use GenAIT for group comparisons and add easier items when a study needs to discriminate among lower-scoring students, because precision below the mean is the instrument's known limit.
- **Administrators.** Judge an AI literacy initiative by demonstrated knowledge, not by adoption counts, since the two moved in opposite directions in this sample.

## Limitations

- **Knowledge only.** Skills, application in authentic tasks and the rest of the construct were not measured, so a GenAIT score is one component of literacy.
- **Attitudes may have leaked into the human-impact items.** The authors acknowledge that values and attitudes could influence responses to ethical and societal content and cannot rule it out.
- **Precision is weakest where many students sit.** The test measures the lower end poorly, several items carry misfit or low-discrimination flags, and easier items are needed.
- **External validity evidence is thin.** The main evidence for a theoretically expected association came from a small pilot, and convergent, discriminant and predictive evidence remain to be established.
- **Invariance and clustering went untested.** Data-protection limits blocked differential item functioning and grade or gender invariance, and without school identifiers the standard errors ignore clustering within schools.
- **The associations are correlational.** Reading comprehension, general ability and school-level factors were not controlled, so direction and mechanism remain open.

## Citation

Puppart, B., Laak, K.-J., & Aru, J. (2026). [GenAIT: an objective generative AI literacy test for high school students and its associations with LLM use and perceptions](https://doi.org/10.3389/feduc.2026.2014414). *Frontiers in Education*, 11, 2014414. https://doi.org/10.3389/feduc.2026.2014414
