---
title: "AI-enhanced gamification in education: an integrative review of trends, impacts, and corrective role potential"
created: "2027-01-02T08:00:00-05:00"
updated: "2027-01-02T08:00:00-05:00"
published: "2026-03-11"
authors: ["Adi, P. N.", "Köhler, T.", "Triyono, M. B.", "Priyanto", "Handayani, S. A.", "Maruanaya, R. F."]
venue: "Journal of Computers in Education, 13(3), 1183-1212"
doi: "10.1007/s40692-026-00387-0"
source_url: "https://doi.org/10.1007/s40692-026-00387-0"
evidence_context: educational
page_kind: [synthesis]
research_method: [literature review]
methods: [meta-analysis-systematic-review]
discipline: [learning sciences]
level: [higher ed]
audience: [instructors, researchers, instructional designers]
foundations: []
pedagogy: [motivation, student-engagement, game-based-learning]
technology: [adaptive-learning, personalized-learning, learning-analytics, generative-ai]
assessment: [feedback]
institutions: []
ethics: [equity-in-ai-education, privacy]
sources: ["raw/papers/adi-ai-gamification-review-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2027-01-02"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Adi et al. (2026) argue that artificial intelligence can **correct the failure modes of points-and-badges design** rather than merely add novelty to it. Their integrative review follows the Whittemore and Knafl procedure and builds on 61 empirical and conceptual papers published from 2003 to 2025, alongside a bibliometric scan of Scopus and ScienceDirect for scale. The authors report that adaptive difficulty, real-time guidance, personalized pathways, and engagement monitoring address reward dependency, superficial "fast leveling," and unequal participation. Their AI Corrective Role Framework names four such mechanisms and pairs them with a three-phase implementation cycle. The framework rests on a core of ten studies, six of them for its empirical grounding, and most evidence comes from short-term prototypes rather than longitudinal trials, so the corrective claim is plausible but not demonstrated.

*No new primary data were collected: the article is an integrative review of 61 published studies plus a bibliometric analysis of Scopus and ScienceDirect records.*

## Key Findings

1. **AI is positioned as a correction to gamification, not a replacement.** The review treats adaptive systems as fixes for named defects of static mechanics: extrinsic reward dependency, shallow achievement, and uneven participation.
2. **Four mechanisms carry the corrective claim.** Adaptive difficulty, intelligent feedback and guidance, dynamic adaptation of content and pathways, and time regulation that flags mechanical "grinding."
3. **Motivation is reported as more durable, not simply higher.** Studies link adaptive rewards and challenges to sustained engagement, while fixed points and leaderboards are tied to novelty decay.
4. **Learning-outcome evidence is mixed.** Some adaptive courses report better performance and critical thinking; other studies find limited effects where game elements crowd out instructional quality.
5. **Output has grown exponentially and shifted toward education.** Bibliometric counts rise steeply through 2025, and social science overtakes computer science as the leading category in the journal database.
6. **K-12 is the thinnest area.** Only three included studies address compulsory schooling; most are higher education or cross-level, and the authors treat the gap as a research priority.
7. **The framework is a hypothesis.** Its mechanisms are mapped to a small set of studies, and the authors call for longitudinal tests of the phased implementation model.

## How the review was assembled

Selection did not start from a database query. It started from seven highly cited seed articles published between 2003 and 2014, chosen to represent three pillars: AI in education, gamification theory, and gamification in practice. From that set the authors ran two-way snowballing, scanning reference lists backward and using Google Scholar to find later papers that cited the seeds. They added a manual hand-search of tables of contents for *Computers & Education* and *Computers in Human Behavior* across the full period.

That process produced 150 records, which were screened in Zotero. After duplicate removal and title-and-abstract screening, 63 papers went to full text. Two were removed because they were methodological guides rather than analytic data, leaving the sample of 61. Quality was appraised with a different instrument per study type: 19 systematic reviews with an AMSTAR adaptation, 26 empirical studies with CASP checklists, and 16 conceptual papers with a clarity rubric. Appraisal rated 41 studies high and 14 moderate; six limited studies were used only as supporting evidence.

The synthesis then narrowed in two steps. Ten studies examined AI and gamification together, and six of those addressed adaptation, feedback, or assessment closely enough to ground the framework. That funnel is the main reason to read the model as an interpretation of a small evidence base rather than as a summary of the whole corpus.

## A field in rapid, uneven growth

The bibliometric layer used the query (AI OR Artificial Intelligence) AND Gamification AND Education in Scopus and ScienceDirect, run on 24 November 2025. The authors describe a J-curve: slow output before 2015, steady growth to 1,176 Scopus items by 2019, then sharp acceleration to 6,144 in 2025, with ScienceDirect reaching 1,059. Disciplinary mix shifts between the two databases. Scopus stays anchored in computer science at 29.0%, while in ScienceDirect social sciences (23.6%) edges ahead of computer science (21.6%). The authors read that inversion as a move from system architecture toward pedagogical questions.

Level coding was done by hand, because neither database indexes it. Of the 61 studies, 12 address higher education, three address K-12, and 46 are cross-level or conceptual. Higher education work clusters after 2020, while K-12 work appears sporadically. The technology mix follows the same timeline: adaptive and personalized systems dominate, [[learning-analytics|learning analytics]] and predictive models are the second strand, intelligent agents and tutoring systems provide interactive support, and [[generative-ai|generative AI]] enters for content and narrative generation from 2023 onward. Points, badges, and leaderboards remain the most common strategy, but post-2020 work moves toward personalized quests and fully adaptive pathways.

## What the evidence shows and what the framework proposes

Across the reviewed studies, AI-personalized challenges and rewards sustain [[student-engagement|student engagement]] better than static mechanics. In large online courses, AI-driven gamification has been linked to higher completion and participation. Outcome claims are weaker: adaptive higher education courses are associated with performance and critical-thinking gains, and personalized challenge sequences are said to reduce fast leveling, but some included studies report mixed results where rewards overshadowed instruction. The inclusion argument is that [[adaptive-learning|adaptive learning]] and tailored [[feedback|feedback]] reduce engagement gaps tied to gender, prior knowledge, or learning style. This is the review's most optimistic claim, and it rests on a handful of studies.

The corrective framework converts those reports into four mechanisms. Adaptive difficulty calibration matches challenge to proficiency. Intelligent feedback and guidance replaces status updates with competency-oriented direction. Dynamic adaptation keeps pathways and narratives aligned with learner profiles. Time regulation detects rapid, unthinking input and intervenes with pauses or harder challenges. The authors also give AI a second role: aggregating learner data into dashboards for instructors, curriculum designers, and administrators.

A phased model operationalizes the framework as diagnosis, deployment, and analysis. In K-12 the authors cast AI as a teacher's co-pilot: teacher-mediated diagnosis, behavioral intervention, and class-level alerts. In higher education they cast it as a negotiator: student-selected pathways, misconception-driven side quests, and open learner models that prompt reflection. Both versions are proposals. The review reports no trial of the phased model, and the K-12 branch rests on three studies.

## What this means for practice

- **Instructors.** Invest in difficulty calibration and competency-based guidance before adding more rewards; the mechanisms the review ties to corrective effects are adaptive challenge and informative feedback, not point volume.
- **Instructional designers.** Specify the four mechanisms as testable requirements in a build, and decide in advance how engagement data will trigger a change of task, narrative, or pace.
- **Administrators.** Ask vendors for learning evidence rather than engagement metrics alone. The review finds short prototypes and self-reported motivation, not evidence of durable gains.
- **Researchers.** Treat the framework as a hypothesis: test it with longitudinal designs, K-12 samples, and outcome measures that separate retention from participation.

## Limitations

- Selection relies on citation networks around seven seed papers plus two journal tables of contents. It is defensible for an integrative review but not a full database search, so relevant work outside those networks may be missing.
- The corrective framework is grounded in ten studies and six for its empirical basis. The remaining corpus supports trend claims, not mechanism claims.
- Most cited designs are short-term prototypes, and much of the outcome evidence is reported motivation and engagement rather than measured retention. The authors concede the scarcity of extended studies and the unresolved question of whether motivation survives novelty.
- K-12 evidence amounts to three studies, so the developmental contrasts between school and university settings are reasoned proposals, not findings.
- Ethical issues such as privacy, algorithmic bias, and surveillance are reviewed as concerns. The article reports no measures of them, and the quality appraisal sits in appendices that this text does not reproduce.

## Citation

Adi, P. N., Köhler, T., Triyono, M. B., Priyanto, Handayani, S. A., & Maruanaya, R. F. (2026). [*AI-enhanced gamification in education: an integrative review of trends, impacts, and corrective role potential*](https://doi.org/10.1007/s40692-026-00387-0). *Journal of Computers in Education, 13*(3), 1183–1212. https://doi.org/10.1007/s40692-026-00387-0
