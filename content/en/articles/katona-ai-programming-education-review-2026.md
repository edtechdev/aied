---
title: "Enhancing programming education through AI-driven tools and innovative pedagogical models: a systematic study on student engagement, retention, and self-regulation"
created: "2027-01-02T08:00:00-05:00"
updated: "2027-01-02T08:00:00-05:00"
published: "2026-06-01"
authors: ["Katona, J.", "Katonane Gyonyoru, K. I."]
venue: "Journal of Computers in Education"
doi: "10.1007/s40692-026-00391-4"
source_url: "https://doi.org/10.1007/s40692-026-00391-4"
evidence_context: educational
page_kind: [synthesis]
research_method: [literature review]
methods: [meta-analysis-systematic-review]
discipline: [cs education]
level: [higher ed, k 12]
audience: [instructors, researchers, curriculum designers]
foundations: [human-ai-collaboration, computational-thinking]
pedagogy: [self-regulated-learning, motivation, scaffolding, project-based-learning, game-based-learning, collaborative-learning]
technology: [adaptive-learning, intelligent-tutoring, learning-analytics, conversational-ai]
assessment: [academic-integrity, automated-assessment, feedback, formative-assessment]
institutions: []
ethics: [equity-in-ai-education, privacy]
sources: ["raw/papers/katona-ai-programming-education-review-2026.md"]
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

> **Synthesis:** Katona and Katonane Gyonyoru (2026) synthesize 29 empirical studies, published between 2010 and 2023 and drawn from Scopus, on AI-driven tools embedded in flipped, gamified, project-based, collaborative and blended programming courses. A PRISMA-guided screen of 676 records, plus backward and forward citation searching, produced the final set. The authors read the studies through self-determination theory and a framework of six pedagogical models crossed with five outcome dimensions. Their central claim is that **pedagogical design does the work and AI supports it**: [[feedback|adaptive feedback]], [[automated-assessment|automated assessment]] and analytics help when they are tied to prepared tasks, structured practice and collaboration, and add little when bolted onto unchanged courses. The review is a thematic synthesis of small, heterogeneous studies from one database; it reports no effect sizes and presents its framework as heuristic rather than confirmatory.

*No new data: this is a systematic review of 29 published studies and collects no primary data.*

## Key Findings

1. **Instructional design does the work; AI supports it.** Adaptive platforms, automated feedback and analytics produced weaker or inconsistent gains when they were added without changing in-class teaching or using the data they generated.
2. **Flipped courses depend on what happens in class.** Moving first exposure online paid off when the freed time went to coding practice, peer discussion and instructor coaching; diagnostic platforms and in-video quizzes helped students arrive prepared.
3. **Game elements work best as progress markers.** Points, badges and levels were associated with persistence when they recognized small steps and effort; fixed leaderboards that ranked students demotivated the lowest performers.
4. **Authentic projects need visible structure.** Long builds shaped like real software, database or app work produced the deepest reported learning, but only with task breakdowns, milestone reviews and automatic test feedback.
5. **Collaboration helps, and AI hardly touches it.** Role rotation and skill-based pairing supported comprehension and retention; most studies of pair and group work used forums, shared editors or a learning management system rather than AI.
6. **Blended study hinges on self-regulation.** Flexible pacing helped students who could plan and monitor their own work; checkpoints, dashboards and instructor follow-up helped those who could not.
7. **The framework organizes evidence rather than settling questions.** Six model categories and five outcome dimensions make patterns visible, but the authors treat the result as a heuristic for design and future research.

## Search and selection

Sources were limited to Scopus. The query combined terms for five pedagogical models (flipped classroom, gamification, project-based learning, collaborative learning including pair programming, and blended learning) with programming and learner terms, and was filtered to peer-reviewed English journal articles published from 2010 to 2023. The authors follow PRISMA 2020 and report the flow: 676 records met the first three criteria; after independent screening, 604 were excluded, leaving 72 for full-text review; 48 were then dropped because AI was not explicitly applied or the report lacked enough information for analysis; backward and forward citation searching added five; 29 studies remained. Conference papers, book chapters, conceptual papers, reviews without meta-analysis and opinion pieces were excluded.

One author coded the studies; a second checked a subset, and two authors later coded results and discussion sections independently. No formal inter-rater reliability coefficient was calculated, and effect sizes could not be harmonized because reporting practices differed. The 29 studies were sorted into six pedagogical categories and read against five outcome dimensions, from engagement to teacher workload.

## What the studies report

The review counts as AI-driven a broad set of tools: adaptive platforms and intelligent tutoring such as ALEKS, [[automated-assessment|automated assessment]] of code such as Test My Code, CodeMaster and ITCH, in-video quizzes and student-response systems such as Socrative, gamified apps with recommendation engines such as 2TSW and Quiz Time!, chatbots, dashboards and educational robotics. Only some of these would be called AI in current usage. The search window ends in 2023, so the review does not cover the large language models that have since become common in programming courses.

Across flipped designs, the consistent report is that pre-class preparation plus in-class practice raises motivation and perceived understanding, with the largest benefit for less-prepared students. Effects weakened where platforms were added without new in-class pedagogy or systematic use of the generated data.

Gamification studies converge on points, badges, levels and immediate feedback being associated with motivation and more persistent practice. Tying badges to high-stakes grades raised anxiety, and static rank-order leaderboards demotivated students who stayed near the bottom. Adaptive difficulty and personalized hints, where present, linked game elements to mastery-oriented practice.

Project-based studies report the strongest learning gains for authentic, application-oriented work: databases, web systems and mobile apps with real or realistic clients. AI and data tools act there as [[scaffolding|scaffolding]], through automatic tests, dashboards and simulation environments that show which components fail. Guided templates early on, task breakdowns and milestone reviews were recurrent supports; too little structure left weaker students lost, while too much turned projects into scripts.

Collaborative studies report gains in comprehension, confidence and retention from structured pair work. Rotating driver and observer roles and pairing students with different experience levels helped both partners. Mismatched skill levels and personality conflicts were recurrent problems. AI support for collaboration was thin: most studies relied on shared editors, forums and course platforms, leaving analytics for pair dynamics largely prospective.

Blended designs worked when online material carried theory and class time carried guided practice, with checkpoints, quizzes and [[learning-analytics|learning analytics]] used to flag students at risk. The authors treat the tools as supporting [[self-regulated-learning|self-regulation]] rather than producing it; novices still had to plan and monitor their own study.

## Pedagogy first, with a motivational lens

The framework crosses six model categories, including flipped and blended, project-based, gamified and robotics designs, with five outcome dimensions. AI tools are assigned roles as tutor, assessor, recommender, motivational agent or analytics lens. Read through self-determination theory, the patterns line up with support for autonomy, competence and relatedness: flexibility and choice, informative feedback, and shared projects that give work an audience.

That reading yields three design principles: coherent learning journeys, orchestrated feedback and adaptivity, and designed collaboration and community. The review is explicit that these are interpretations of a small set of studies from a single database, not causal findings, and that trade-offs between autonomy and structure for novices remain unresolved.

The ethics section adds four issues that the included studies rarely test. Adaptive platforms and dashboards depend on student data, raising questions about privacy, transparency and over-monitoring. Uneven access to devices, bandwidth and software can widen gaps. Automated hints and generated solutions create [[academic-integrity|academic integrity]] and over-reliance risks unless assignments require explanations, debugging logs or reflection on suggestions. Finally, the authors position AI as an assistant that frees teachers from routine grading for mentoring and design feedback, not as a replacement.

## What this means for practice

- **Instructors.** Start from the in-class activity you want and choose the tool that supports it; a platform added to an unchanged lecture is the weakest combination here.
- **Instructional designers.** Build pre-class diagnosis, milestone checkpoints and role rotation into the course, and require students to explain or reflect on AI suggestions so that help does not become a shortcut.
- **Administrators.** Budget for scaffolding and staff time, not just licenses, and check device, bandwidth and data practices before mandating a platform.
- **Researchers.** Treat AI-supported pair work and adaptive scaffolding for novices as open questions; the review offers hypotheses, not measured effects.

## Limitations

- The evidence base is 29 studies from Scopus only, restricted to English peer-reviewed journal articles. Conference papers and other databases are missing, so publication and database bias are possible.
- The synthesis is thematic, with no meta-analysis or pooled effect sizes; heterogeneous reporting prevented the authors from harmonising statistics across studies.
- Screening reports a perfect agreement coefficient at one step, but coding of the included studies had no formal inter-rater reliability check.
- The six-by-five framework is described by the authors as heuristic. The review cannot test boundary conditions or trade-offs such as autonomy support versus structure for novice programmers.
- The search ends in 2023, so the findings do not cover generative AI or large language models. The included studies span primary classrooms to university courses, so transfer across levels is uncertain.

## Citation

Katona, J., & Katonane Gyonyoru, K. I. (2026). [*Enhancing programming education through AI-driven tools and innovative pedagogical models: a systematic study on student engagement, retention, and self-regulation*](https://doi.org/10.1007/s40692-026-00391-4). *Journal of Computers in Education, 13*(4), 1363–1405. https://doi.org/10.1007/s40692-026-00391-4
