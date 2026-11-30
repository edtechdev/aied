---
title: "Choice Diversity in Educational Recommender Systems: User Perspectives"
created: "2026-11-30T08:08:11-05:00"
updated: "2026-11-30T08:08:11-05:00"
type: article
authors: ["Songer, R. W.", "Yamamoto, T."]
published: "2024"
venue: "Intelligent Technologies in Education, advanced online publication"
sources: ['raw/papers/songer-choice-diversity-educational-recommender-systems-2024.md']
source_depth: full text
confidence: high
evidence_context: educational
research_method: [experiment, survey]
page_kind: [evaluation]
level: [undergraduate, graduate]
audience: [researchers, educational technology developers, instructors]
discipline: [cs education]
technology: [recommender-systems-and-learning-paths, personalized-learning, student-modeling]
assessment: [self-report-measures]
methods: [quantitative-research, usability-research]
pedagogy: [cognitive-psychology, self-regulated-learning, student-experience]
foundations: [learning-design]
connected_concepts: [recommender-systems-and-learning-paths, personalized-learning, student-modeling, usability-research, cognitive-psychology, self-regulated-learning, student-experience]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-11-30"
    agent: hermes-agent
---

> **Synthesis:** Songer and Yamamoto gave 61 Japanese engineering students a topic-search task inside a recommender they could not see into, then compared what the students said about the lists with what the system had served. Mean list diversity ran from 0.828 under an accuracy-maximizing ranking to 0.960 under one with no accuracy bias, yet usefulness, novelty, accuracy and satisfaction all rated at or above 5.5 on a seven-point scale across all participants, and the topics students chose were about equally varied whatever they had been shown (0.913 to 0.943). What moved evaluations was the user: need for cognitive closure, and whether the diversity question arrived before or after the task.

Educational [[recommender-systems-and-learning-paths|recommenders]] are still specified by their hit rate: return the items most similar to what a learner has already opened, then ask whether the system predicted the next choice. That pushes lists toward near-duplicates, the opposite of what a student browsing an unfamiliar topic needs, and few studies keep the diversity of the served list apart from the diversity of what the learner decides.

## Key Findings

- **The lists differed sharply; the ratings did not.** Mean list diversity was 0.828 under the accuracy-maximizing algorithm, 0.922 under the semi-accurate one and 0.960 under the accuracy-free one, while median usefulness, novelty, accuracy and satisfaction sat at 5.5 or above across all participants, with no cohort difference on any of the four.
- **Choice diversity was flat.** The topics participants finally selected averaged 0.913, 0.938 and 0.943 across the three algorithms, a far narrower band than the lists that produced them: students converged on similarly varied topics whether fed near-duplicates or near-strangers.
- **Accurate exposure shifted preference toward similarity.** On a scale running from novel to similar, the accuracy-free cohort's median preference was 4.5 against 6.0 in both accurate cohorts.
- **Satisfaction hung on different qualities in different cohorts.** Perceived usefulness tracked satisfaction among all first-experiment participants and in both accurate cohorts, but in the accuracy-free cohort novelty carried satisfaction and made the lists feel useful.
- **Where the diversity question sat changed the weighting.** In the second experiment all participants received accuracy-free lists; the 15 who answered the preference item before the task kept a median preference of 3.0 and bound accuracy to usefulness and satisfaction, while the 16 asked afterward reported 6.0, with only usefulness and satisfaction linked.
- **Preference and disposition each moved the ratings.** In the first experiment, participants who preferred similar recommendations rated the lists as more useful and were more satisfied; in the second, a higher need for predictability went with lower perceived usefulness.

## The statistics, as reported

The manipulation held and the questionnaire did not register it. List diversity separated the first-experiment cohorts (one-way ANOVA F(2, 27) = 265.433, p < .001); chosen-topic diversity did not (F(2, 27) = 1.489, p = .244). Kruskal–Wallis tests found no cohort difference on the four quality items and one on preference for similarity (χ²(2) = 10.857, p < .01), which a Dunn test with Bonferroni correction (α = .017) attributed to the accuracy-free cohort, at common-language effect sizes of CL = .870 and CL = .835 against the two accurate cohorts. Satisfaction correlated with usefulness at .80 overall and .45 in the accuracy-free cohort, where novelty correlated with satisfaction at .76 and with usefulness at .67. In the second experiment, where every list was accuracy-free, the cohorts were matched on list diversity (F(1, 29) = .258, p = .616) and chosen-topic diversity (F(1, 29) = 2.263, p = .143); preference for similarity was the only cohort difference (χ²(1) = 6.007, p < .05; CL = .752). Pooled across all five cohorts, preferences differed (χ²(4) = 17.6, p = .001), with the pretest cohort (M rank = 19.83) separated from both accurate cohorts. Satisfaction correlated with usefulness at .64 across all 61 participants, and need for predictability correlated with usefulness at −.67 in the posttest cohort.

## What the manipulation could and could not reach

The three algorithms drew ten suggestions per search from 654 GitHub Topics and their community descriptions, scored by cosine similarity over TF-IDF vectors, with Japanese descriptions machine-translated. The accuracy-maximizing algorithm returned the ten most similar topics in order, the semi-accurate one ten random topics from those at least one standard deviation above the mean similarity, and the accuracy-free control ten random topics from anything sharing a relevant word with the search.

The contrast was real but compressed. Even the most similar list averaged a cosine distance of 0.828, closer to unrelated than to identical: short topic descriptions barely overlap even when the topics are siblings, so an accuracy objective could not manufacture the narrow, repetitive list the filter-bubble argument predicts.

The choice measure was compressed from the other end. Chosen-topic diversity is the mean cosine distance across a participant's selections, and in the first experiment that set holds three topics, so three pairwise distances carried the outcome. Ten participants per algorithm also limit the null result: the study shows that a spread of that size went undetected, not that served diversity is irrelevant to the [[student-experience|student experience]]. A [[usability-research|user-centered evaluation]] can measure that gap but cannot say whether a wider spread would have registered.

## Why disposition outweighed the list

The construct is need for cognitive closure, the desire for a firm answer and the aversion to ambiguity, measured with ten items from the Japanese Need for Closure Scale, five each for decisiveness and need for predictability. The subscales pull in opposite directions: decisiveness has been linked to a taste for complexity, need for predictability to discomfort with ambiguity. In the second experiment, participants who needed predictability more reported less useful recommendations; in the first, participants who preferred similar recommendations reported more useful and more satisfying ones. The authors' explanation is processing effort — accuracy-free lists cost more to evaluate, and the cost falls hardest on learners who would rather not be surprised — though the study measures dispositions and ratings, not the effort between them. The reading fits the [[cognitive-psychology|cognitive psychology]] of closure and decision making.

The priming result is the actionable one and the fragile one. The second experiment's cohorts differed only in where a single item about preferred diversity appeared, before the task for 15 participants and after it for 16: the first leaned slightly toward novel recommendations and bound accuracy to usefulness and satisfaction, the second drifted toward similarity. Read as priming, one question changed which quality carried the evaluation; read conservatively, cohorts of 15 and 16 in one session cannot carry that weight, and the first experiment, which asked only after use, supplies no baseline.

Preference and exposure still interact. Pooled across five cohorts, the group that answered before use preferred novel recommendations more strongly than either group that had seen an accuracy-biased algorithm, and the more accurate a group's lists, the stronger its stated preference for similarity. Whether accurate lists teach learners to want accuracy, or learners who want accuracy rate accurate lists higher, cannot be settled here. That matters for [[personalized-learning|personalized learning]]: a system adapting to a stated preference may be adapting to a preference its own rankings produced.

## What this means for practice

- **Instructional designers.** Set the recommendation objective per activity — similarity-ranked lists where each step depends on the last, wider pools for exploration — and give students a visible control over width, the part of [[self-regulated-learning|self-regulated learning]] a ranking usually takes away.
- **Educational technology developers.** Log served-list diversity and chosen-set diversity as separate fields: a dashboard carrying only clicks and completion cannot tell a ranking that widened a learner's options from one that foreclosed them.
- **Instructors.** Tell students what a course recommender optimizes and give them a way to widen the pool, since participants who could not see the algorithm rated every list as good.
- **Learning analytics designers.** Treat trait-based tailoring of a [[student-modeling|student model]], such as widening lists for learners who dislike ambiguity, as an opt-in refinement visible to the learner rather than a hidden default.
- **Researchers.** Report the diversity of what participants chose alongside the diversity of what they were shown, and size the choice set so the outcome measure has room to move.

## Limitations

- Both samples were volunteers from one Japanese department of information and computer engineering, 30 students in the first experiment and 31 in the second, with no controls for learning preferences or topic familiarity.
- The task ran in a laboratory on a fictional course scenario, in one session with a fixed time limit, so it cannot speak to behavior under real enrollment consequences.
- The preference item forced a choice between novel and similar recommendations, hiding combined qualities such as serendipity, and the Japanese wording used a word meaning "unexpected" for novelty but one meaning "new" for preference.
- The cumulative need-for-closure score was unreliable (α = .209 in the first experiment, .37 in the second), so cognitive closure could be analyzed only as two separate subscales.
- Median quality ratings across all first-experiment participants were 5.5 or higher, so a ceiling in the scale, rather than genuine indifference, could explain why the cohorts looked alike.
- Priming was operationalized as the placement of one preference item, and the first experiment asked it only after use, so induced preference cannot be separated from pre-existing preference.

## Citation

Songer, R. W., & Yamamoto, T. (2024). *Choice Diversity in Educational Recommender Systems: User Perspectives*. *Intelligent Technologies in Education*, advanced online publication.
