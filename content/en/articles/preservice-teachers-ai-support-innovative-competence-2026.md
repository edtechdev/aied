---
title: "Pre-Service Teachers' Perceptions of AI Technological Support and School-Based Intelligent Environment Support: Model-Based Indirect Associations with Innovative Competence via AI Self-Efficacy and Self-Regulated Learning"
created: "2026-09-30T12:23:02-04:00"
updated: "2026-12-15T17:06:00-05:00"
type: article
sources: ['raw/papers/10.3390_bs16081378.md']
confidence: high
published: "2026"
doi: "10.3390/bs16081378"
page_kind: [evaluation]
research_method: [survey, structural equation modeling]
discipline: [teacher education]
level: [higher ed, undergraduate]
audience: [instructors, faculty developers, researchers, administrators]
foundations: [ai-education, teacher-ai-competency, teacher-role, limitations-in-aied-research]
pedagogy: [self-regulated-learning, self-efficacy]
technology: [ai-technologies, technology-acceptance-model]
assessment: [self-report-measures]
methods: [quantitative-research]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash
    role: drafting
    date: "2026-09-30"
    agent: hermes-agent
reviewed_by: [editor]
---

> **Synthesis:** Liu, Zhang, and Du surveyed 3,003 pre-service teachers across 12 provinces in mainland China in one cross-sectional wave and asked whether two kinds of perceived AI support — [[ai-technologies|AI technological support]] and perceived school-based intelligent environment support — were associated with innovative competence, and whether AI [[self-efficacy|self-efficacy]] and [[self-regulated-learning|self-regulated learning]] carried model-based indirect associations. Both supports showed positive associations with innovative competence (standardized paths 0.128 and 0.251), and both mediators showed significant bootstrap indirect associations. The patterns differed by support type: AI technological support rose across middle-to-upper quantiles of innovative competence, while school-based intelligent environment support followed an inverted U shape, strongest at low-to-middle quantiles. Because all five variables were measured in one survey period, no causal direction is established.

## Key Findings

- **Both supports were positively associated with innovative competence.** In the structural model, both paths were positive, and the school-based intelligent environment path was roughly twice the size of the AI technological support path.
- **The two mediators were also associated with the outcome.** AI [[self-efficacy|self-efficacy]] and [[self-regulated-learning|self-regulated learning]] each carried a positive path to innovative competence, close to equal in size.
- **Under AI technological support, the efficacy route was the larger indirect association.** The indirect route through AI self-efficacy accounted for about three-fifths of that support's total association, against about half for the parallel route through self-regulated learning, and the gap between them was statistically reliable.
- **Under school-based intelligent environment support, the pattern reversed.** There the self-regulated learning route carried about thirty percent of the total association against under twenty percent for AI self-efficacy, and that reversal was statistically reliable as well.
- **The two supports had different profiles across the competence range.** AI technological support was weakest among the least innovative students and strengthened steadily toward the most innovative, while school-based intelligent environment support was strongest in the lower middle of the range and fell sharply at the top.
- **AI interest tracked innovative competence more strongly than AI use.** On a five-point scale, students rated their innovative competence at about 3.8 overall, with innovation practice lowest and innovation willingness highest. AI interest level explained far more of the variation in that competence than AI usage frequency did; urban household registration, higher family income, a parental degree, humanities majors and above-undergraduate grade all showed somewhat higher competence, and gender and institution type differences were not significant.

## How the study was built

The empirical base was a questionnaire returned by 3,214 respondents, of which 211 were excluded as invalid, leaving 3,003 valid responses (93.43%). Participants were pre-service teachers at undergraduate and professional master's levels, recruited from [[higher-ed|higher education]] institutions in 12 provinces in eastern, central and western mainland China through multi-site convenience sampling via institutional collaboration networks rather than probability sampling — a limitation the authors state directly. All five core constructs were [[self-report-measures|self-reported]] on 5-point Likert scales: pre-service teachers' innovative competence (9 items across innovation willingness, readiness and practice), self-regulated learning (5 items), AI self-efficacy (6 items), and the two support measures (11 items in total). Reliability was high (overall Cronbach's alpha 0.959; item loadings 0.60 to 0.85). Analysis used difference tests, quantile regression, and structural equation modeling with bias-corrected percentile bootstrap mediation tests; the five-factor measurement model fit adequately (χ²/df = 9.624, RMSEA = 0.054, CFI = 0.953).

## Reading the mediation contrast

The authors deliberately specified AI self-efficacy and self-regulated learning as parallel mediators, on the grounds that social cognitive theory does not establish a unidirectional ordering between them, and they label the indirect magnitudes as model-based statistical pathways rather than evidence of distinct causal psychological mechanisms. The substantive contrast is that perceived support from AI tooling runs more strongly through confidence in using AI, whereas perceived support from the school's intelligent environment runs more strongly through self-regulated learning. In the specified model, school-based intelligent environment support also had the larger direct path estimate of the two supports.

## What this means for practice

- **Faculty developers.** Treat the two supports as different levers. School-based intelligent environment support carried the larger direct association with innovative competence, so resources, [[edtech-platform|platforms]] and collaboration networks are where a program-level intervention starts.
- **Instructors.** Pair every AI tool with confidence building. Under AI technological support, most of the association ran through AI [[self-efficacy|self-efficacy]], so [[scaffolding|scaffolding]] that lowers [[anxiety-and-stress|technology anxiety]] and gives early successful AI use matters as much as access.
- **Learning-support designers.** Make self-regulation part of the provision. Under school-based intelligent environment support, self-regulated learning carried the larger indirect share, so build planning, monitoring and [[reflection|reflection]] routines into intelligent environments, and watch for [[cognitive-offloading|cognitive offloading]] where the platform pre-structures the work.
- **Administrators.** Target AI interest, not hours logged. AI interest level explained far more of the variation in innovative competence than AI usage frequency did, and the study cannot say which came first, so frame campaigns around curiosity and purpose rather than usage counts.

## Limitations

- **The design is cross-sectional.** All five variables were measured in one survey period, so neither temporal ordering nor causal direction can be established; pre-service teachers with higher innovative competence may be the ones who seek out AI support in the first place. The parallel-mediator specification is also a modeling choice, and a serial or reciprocal relation between AI self-efficacy and self-regulated learning remains possible.
- **All measures are single-source self-report.** Every construct came from the same questionnaire, completed by the same respondents, in the same period, so social desirability and common-source bias may inflate or deflate the associations. The authors' checks (a single-factor comparison and an unmeasured latent method factor) did not indicate serious common method bias, but the data source remains a single one.
- **Sampling was not probability-based.** Recruitment ran through institutional collaboration networks rather than a national sampling frame, so the sample should not be treated as representative of pre-service teachers in China, and applicability to other countries, cultures and [[teacher-education|teacher education]] systems is untested.
- **The support measures are broad.** AI technological support captured an overall perception and did not distinguish [[generative-ai|generative AI]], [[intelligent-tutoring|intelligent tutoring systems]], feedback tools or [[simulation|simulation]] environments, so the analysis cannot say which AI tool types drive the associations.

## Citation

Liu, X., Zhang, M., & Du, J. (2026). [Pre-Service Teachers' Perceptions of AI Technological Support and School-Based Intelligent Environment Support: Model-Based Indirect Associations with Innovative Competence via AI Self-Efficacy and Self-Regulated Learning](https://doi.org/10.3390/bs16081378). *Behavioral Sciences*, 16(8), 1378.