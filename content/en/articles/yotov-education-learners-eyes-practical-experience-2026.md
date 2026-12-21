---
title: "AI in education through the learners’ eyes: practical experience, perceptions, and challenges"
created: "2026-12-21T16:41:21-05:00"
updated: "2026-12-21T16:41:21-05:00"
published: "2026-03-06"
type: article
authors: ["Kostadin Yotov", "Silvia Gaftandzhieva", "Emil Hadzhikolev", "Stanka Hadzhikoleva", "Maria Gorgorova"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1717886"
source_url: "https://doi.org/10.3389/feduc.2026.1717886"
evidence_context: educational
page_kind: [evaluation]
research_method: [survey]
methods: [quantitative-research]
discipline: [learning sciences]
level: [higher ed, undergraduate]
audience: [administrators, instructors, researchers]
foundations: [ai-literacy]
pedagogy: [self-efficacy]
technology: [ai-technologies]
assessment: [academic-integrity]
ethics: [privacy]
institutions: [governance]
sources: ["raw/papers/yotov-education-learners-eyes-practical-experience-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [academic-integrity, ai-literacy, ai-technologies, critical-thinking, experiential-learning, governance, machine-learning, privacy, self-efficacy, student-experience]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Yotov et al. (2026) surveyed 138 students in two technology faculties at the University of Plovdiv “Paisii Hilendarski” to map their awareness, hands-on experience, perceived benefits and risks, and proposals for [[ai-technologies|AI]] in [[higher-ed|higher education]]. The cross-sectional questionnaire paired classical descriptive statistics with artificial neural networks to model how awareness and practice relate to confidence and attitudes. Students who understood AI capabilities reported more confidence and more use for self-study, and those with practical experience rated benefits higher and recommended tools to peers. Roughly a third rated the associated risks as high, led by dishonest use in assessment as an [[academic-integrity]] concern, reduced critical thinking, and [[privacy|data security]]. The authors argue that [[ai-literacy]] alone shapes little: [[self-efficacy|confidence]] and openness follow from guided practice, which points to institutional [[governance]], training, and hands-on integration over information campaigns. The sample was small, came from technology-oriented programs within a single month, and relied on self-report, so the results describe an already technical population.

## Key Findings
1. Students rated their awareness of AI capabilities high, with the largest group placing itself in the top band of the awareness index.
2. Confidence and actual use tracked awareness closely, while gender and year of study did not separate confident from hesitant students.
3. Self-rated practical experience was moderate, most often fairly good or good, and a small group did not use AI actively at all.
4. Willingness to recommend AI tools to peers rose with hands-on experience, which suggests recommendation works as a social signal grounded in real use.
5. Students named dishonest use during assessment, reduced critical thinking, and data security as their leading concerns.
6. Support for innovation measures was broad, with AI investment, data transparency, and training drawing the strongest backing.

## The instrument and the analytic mix

A custom questionnaire grew out of five latent constructs: awareness, practical experience, perceived benefits, risks, and attitudes toward innovation. An expert panel reviewed 40 draft statements, and the final instrument carried 50 questions in six sections on a five-point Likert scale, delivered through Google Forms with anonymous participation. Each section became a mean index between 1 and 5; internal consistency was adequate on all five, from 0.760 for Experience to 0.857 for Risk.

Analysis combined descriptive plots and Pearson correlations with cluster analysis and [[machine-learning]] models, including artificial neural networks and decision trees. The confidence model used three hidden layers with 10, 30, and 100 neurons and reached a root mean square error of 1.034. Participants were 138 [[undergraduate-education|bachelor's]] students from two technology faculties, aged 18 to 39, 86 men and 52 women, with first-year students the largest group at 34.1%.

## Practice, not awareness, carries the attitude

The survey answers its first research question directly: awareness tracked both confidence and actual use. Network plots show confidence rising almost linearly with the awareness index, and use of AI for self-study spreading along the same gradient. Self-rated experience sat mid-scale: 27% called it fairly good, 38% good, 12% excellent, and 9% scored below 3, which the authors take as a sign of non-use.

The index structure complicates that story. Practical experience correlated with perceived benefits at r = 0.543 and benefits with innovation at r = 0.538, while correlations with the risk index were negative. Most telling, awareness showed a near-zero correlation with the other indices, which yields the paper's central claim: information alone does not shift attitudes, and [[experiential-learning|hands-on practice]] with emotional engagement does. Recommending tools to peers behaved similarly, correlating 0.8 with the experience index once that item was held out of the calculation, which the authors read as trust built on shared use rather than instruction. Students reported most experience with chatbots for course-related search (4.29 out of 5) and least support from instructors in recommending tools (3.14).

## Risks students name themselves

The risk picture is not marginal. On the risk index, 8% placed risks in the low band, 61% in the moderate band, and 31% in the high band, with an overall average of 3.39. Dishonest use of AI during assessment led (R4 = 3.89), followed by reduced [[critical-thinking]] (R3 = 3.80) and data security (R5 = 3.80); rising inequality trailed at 2.97 and cost at 3.19. Ethical concern and potential misuse correlated at 0.698, and upper-year students rated the critical thinking risk higher.

Students want more than rules. The innovation index averaged 4.01, with every measure above 3.5. Investment in AI (4.19), transparency in the use of data collected through AI tools (4.17), and training sessions for faculty and students (4.10) led, while chatbots and strict regulations trailed. Strict regulation correlated weakly or negatively with most other items, which the authors interpret as a preference for balance over restriction. Read against the wider [[student-experience]] agenda, the pattern suggests students want capability and trust built together.

## What this means for practice

- **Instructors.** Schedule guided AI use into coursework and practical exercises, since confidence and uptake followed practice in these data.
- **Administrators.** Fund the three measures students backed most: AI investment, data transparency, and training for faculty and students.
- **Faculty developers.** Pair hands-on tool sessions with discussion of critical thinking and integrity, and target upper-year students, who rated those risks highest.
- **Assessment designers.** Treat dishonest use during assessment as the risk students themselves rank first, and teach acceptable use alongside integrity rules.
- **Researchers.** Add objective outcome measures such as GPA and course grades, then replicate across disciplines and institutions.

## Limitations

- The survey ran for one month at a single point in time with 138 students from two faculties.
- All participants studied technology-related programs in computer science, computer engineering, and communications, so the authors call the findings a “best-case scenario” for AI adoption.
- Every outcome is self-reported perception, and the authors note that objective achievement data are needed.
- The online questionnaire may have drawn students already interested in digital innovation.
- The design is cross-sectional and correlational, so the pathways discussed are proposed rather than tested.

## Citation

Yotov, K., Gaftandzhieva, S., Hadzhikolev, E., Hadzhikoleva, S., & Gorgorova, M. (2026). [AI in education through the learners’ eyes: practical experience, perceptions, and challenges](https://doi.org/10.3389/feduc.2026.1717886). Frontiers in Education, 11, 1717886.
