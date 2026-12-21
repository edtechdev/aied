---
title: "Supporting online learners’ regulation skills with the help of learning analytics and generative artificial intelligence"
created: "2026-12-21T18:29:21-05:00"
updated: "2026-12-21T18:29:21-05:00"
published: "2026-02-16"
type: article
authors: ["Mutluhan Yilmaz", "Andrea Gauthier", "Mutlu Cukurova"]
venue: "Educational technology research and development"
doi: "10.1007/s11423-026-10595-1"
source_url: "https://doi.org/10.1007/s11423-026-10595-1"
evidence_context: educational
page_kind: [evaluation]
research_method: [quasi-experiment]
methods: [quantitative-research]
discipline: [learning sciences, statistics and data science education]
level: [higher ed]
audience: [instructors, researchers, learning analytics designers]
pedagogy: [self-regulated-learning]
technology: [learning-analytics, generative-ai]
assessment: [feedback, ai-feedback-quality]
ethics: [ai-use-disclosure]
sources: ["raw/papers/yilmaz-supporting-online-learners-regulation-skills-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [ai-feedback-quality, ai-use-disclosure, differential-effects-across-learner-groups, feedback, generative-ai, help-seeking, higher-ed, human-ai-collaboration, learning-analytics, quantitative-research, self-regulated-learning]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Yilmaz, Gauthier and Cukurova (2026) asked whether [[learning-analytics|learning analytics]] paired with [[generative-ai|generative AI]] can supply the individual [[feedback|feedback]] online learners need to build [[self-regulated-learning|self-regulated learning]] skills, and whether it reaches the students who struggle most. Their [[quantitative-research|quasi-experimental]] comparison ran in a nine-week introductory statistics module at a university in Türkiye, where 94 [[higher-ed|higher education]] students were profiled from Moodle log data into high and low regulation clusters and then assigned to feedback written by a tutor using a purpose-built dashboard or by a large language model. Independent raters scored the AI messages far higher for readability, and against the analytics labels they addressed the five regulation skills more reliably. Gains were narrow: low-cluster students who received AI feedback improved on goal setting and on the composite score, while high-cluster students and the other single skills did not change significantly. Because students did not know the source of their feedback, the [[ai-feedback-quality|feedback quality]] comparison also raises [[ai-use-disclosure|disclosure]] questions the authors leave open.

## Key Findings
1. Learning management system records separated students into high and low regulation profiles before any feedback was sent.
2. Messages drafted by generative AI were rated more readable than tutor messages by independent raters blind to the source.
3. Against the analytics record, AI feedback covered all five pillars and matched the polarity of the data more reliably.
4. Tutor feedback often omitted help-seeking and self-evaluation, so over half of that group received no comment on some components.
5. Low-regulation students given AI feedback improved their goal setting relative to comparable tutor-feedback peers.
6. The same students also gained on the composite regulation score, while the tutor group's mean rank fell.
7. High-regulation students showed no significant change under either feedback source.

## How the intervention was built

The course was a nine-week introductory statistics module delivered asynchronously on Moodle to 94 students at a university in Türkiye. Regulation was modeled with Ye and Pennisi's framework, which maps five pillars (goal setting, task strategies, time management, [[help-seeking|help-seeking]], self-evaluation) onto traces the platform already records. Log events were standardized and summarized into five proxies plus a composite; two indicators missing from the course were dropped. The first five weeks gave the baseline and weeks five to seven held the two feedback rounds. K-means clustering returned two profiles with a silhouette coefficient of 0.5774: 52 students high and 42 low, leaving 26 high and 21 low students per condition. A tutor using the RefleXED dashboard wrote the control messages; experimental messages came from ChatGPT-4 on a fixed prompt template, reviewed by the first author.

## Readability and alignment of the two sources

Raters blind to the source scored every message from 1 to 5 for grammar, clarity and coherence. Tutor messages averaged 2.4043 and AI messages 4.4149, a gap the Mann-Whitney test placed beyond chance (U = 300.5, p < 0.01). For reliability the authors treated the analytics-derived polarity of each pillar as ground truth and computed precision, recall and F1. AI feedback addressed all five pillars for every student and produced higher recall on negative feedback in four pillars, while the tutor matched or exceeded it on precision in some pillars. 27 pieces of positive tutor feedback never mentioned help-seeking and 46 never mentioned self-evaluation; in the positive self-evaluation cell F1 was 0.64 for AI and 0.22 for the tutor. Overall the AI wrote 138 negative messages out of 240 and the tutor 94 out of 241.

## Who benefited, and by how much

Distributions were non-normal, so the comparison used Mann-Whitney tests on mean ranks; pre-intervention ranks did not differ. Among low-cluster students the AI group outranked the tutor group afterwards on goal setting (mean ranks 26.17 against 16.83; U = 122.500, p = 0.012, r = 0.388) and on the composite score (U = 133.00, p = .028, r = .340), both moderate effects. Other pillars moved the same way without reaching significance: task strategies (p = .094), time management (p = .256), help-seeking (p = .083), self-evaluation (p = .057). The AI-low group gained rank on every pillar while the tutor-low group lost rank. High-cluster students showed no significant change, which the authors read as a possible ceiling effect.

## What the study adds

The comparison targets regulation processes measured by [[learning-analytics|analytics]] rather than feedback on writing, hands the control tutor a dashboard built to remove the expertise bottleneck, and treats the analytics record as ground truth rather than tutor text. Those choices argue for complementarity. The authors propose a [[human-ai-collaboration|combined]] model in which analytics identifies each profile, the model drafts text, and a tutor reviews it, and concede that a well-resourced tutor might still write better feedback than any model. The practical center is [[differential-effects-across-learner-groups|differential effects]]: scalable support can lift the lowest-regulation students without shifting those already succeeding.

## What this means for practice

- **Instructors.** Draft regulation feedback from learning management system traces with a structured prompt and a review step, and expect gains mainly in goal setting.
- **Learning analytics designers.** Derive regulation proxies from existing logs and cluster students before writing feedback.
- **Instructional designers.** Schedule feedback rounds after several weeks of behavior have accumulated, since delayed feedback suits reflection.
- **Administrators.** Budget the human check on every AI message as staff time.
- **Researchers.** Treat analytics labels as ground truth, analyze high and low profiles separately, and report pillar-level results.

## Limitations

- Students were blind to the feedback source, yet tone or style may still have signaled it.
- The tutor knew about the AI condition, so model quality and tutor expectation are not cleanly separable.
- Language models carry bias and inaccuracy, and reviewing every generated message is staff labor the workload comparison did not count.
- Log data capture only observable actions, so high engagement may indicate efficient regulation or inefficient persistence.
- With 94 students in one module, effects confined to the low cluster support no claim about wider populations or longer-term retention.

## Citation

Yilmaz, M., Gauthier, A., & Cukurova, M. (2026). [Supporting online learners’ regulation skills with the help of learning analytics and generative artificial intelligence](https://doi.org/10.1007/s11423-026-10595-1). Educational technology research and development, 74(3), 1223-1252.
