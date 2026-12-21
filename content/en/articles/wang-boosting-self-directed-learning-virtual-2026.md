---
title: "Boosting self-directed learning in virtual reality: the role of gpt-driven feedback for low achievers"
created: "2026-12-21T11:05:25-05:00"
updated: "2026-12-21T11:05:25-05:00"
published: "2026-04-28"
type: article
authors: ["Wei-Sheng Wang", "Chia-Ju Lin", "Yueh-Min Huang", "Ting-Ting Wu"]
venue: "Education and Information Technologies"
doi: "10.1007/s10639-026-14015-y"
source_url: "https://doi.org/10.1007/s10639-026-14015-y"
evidence_context: educational
page_kind: [evaluation]
research_method: [experiment]
methods: [quantitative-research, rct]
discipline: [learning sciences]
level: [higher ed, undergraduate]
audience: [instructors, instructional designers, researchers]
foundations: [agency]
pedagogy: [self-directed-learning, scaffolding]
technology: [generative-ai, virtual-and-augmented-reality]
assessment: [feedback]
ethics: [differential-effects-across-learner-groups, privacy]
sources: ["raw/papers/wang-boosting-self-directed-learning-virtual-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [adaptive-learning, agency, bloom-taxonomy, differential-effects-across-learner-groups, feedback, generative-ai, learning-analytics, privacy, quantitative-research, rct, scaffolding, self-directed-learning, self-regulated-learning, transfer-of-learning, virtual-and-augmented-reality]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Wang et al. (2026) ask whether a [[generative-ai]] assistant built on GPT-4 can supply the responsive feedback that self-directed VR courseware normally lacks, and whether such support matters most for students who start behind. Eighty-three [[undergraduate-education|undergraduates]] took part in a stratified [[rct]] of an embedded-AI course, randomized within prior-achievement strata to a GPT-supported or rule-based feedback system inside the same [[virtual-and-augmented-reality]] environment over 10 weeks. The GPT group scored higher on self-directed learning, motivation, cognitive level and two hands-on tasks, with subgroup gains concentrated among average and low achievers. The authors treat the assistant as [[scaffolding]] for [[self-directed-learning]], a construct they tie to learner [[agency]], rather than as a channel for answers. Three qualifications matter. The study is [[quantitative-research]] with small stratified cells and no usage logs, so guidance dose and novelty remain live explanations. The pattern also falls under [[differential-effects-across-learner-groups|differential effects across learner groups]], since an overall average would hide it. Finally, transcripts of learner-GPT interactions were deleted after each session, leaving [[privacy]] protection and auditability in tension. The contribution is a tested mechanism for [[feedback]] in immersive settings, not evidence of durable learning.

## Key Findings
1. The GPT-supported group outperformed the rule-based group on self-directed learning, learning motivation, cognitive level and hands-on performance.
2. Self-directed learning gains were strongest for average and low achievers, while high achievers showed only a marginal advantage.
3. Motivation improved at every achievement level and the group-by-level interaction was not significant, so the assistant did not narrow that gap.
4. Cognitive gains concentrated in the harder levels: low achievers improved on remember, understand and apply, while high achievers gained only on remember.
5. Low achievers gained most on hardware assembly, and on programming the GPT group outperformed the comparison group at every achievement level.

## One trigger, two feedback systems
The course taught embedded-AI hardware assembly and block-based programming in three units ordered by [[bloom-taxonomy]] level, each gated by an assessment. Both arms received feedback from the same triggers; what followed differed. The experimental system, GPTLAS, ran on the GPT-4 API with fixed decoding settings and a Socratic prompt that gave hints, withheld full wiring or code until a third unsuccessful attempt and an explicit request for a final check, and issued safety notices on electrical tasks. Learners spoke to it through a head-mounted microphone, transcribed in Traditional Chinese, with a sampled word error rate near 8%. Each task allowed 20 min and GPTLAS accepted at most 12 turns, after which it issued a final hint pack. The control system, TFMAS, escalated preset feedback by attempt count and offered no follow-up dialogue.

## Effects, effect sizes and the subgroup pattern
Groups were equivalent at pretest on all three measures (p > .05). Normality checks failed, so the authors ran a rank-based ANCOVA with group, achievement level, their interaction and pretest scores as covariates. Group main effects were significant for all outcomes (p < .001), with partial omega squared of 0.397 for cognitive level, 0.299 for self-directed learning and 0.397 for motivation. The group-by-level interaction was significant for cognitive level (p < .001, partial omega squared 0.150) and marginal for self-directed learning (p = .051), but not for motivation (p = .245). Follow-up tests showed the asymmetry: on self-directed learning, low achievers in the GPTLAS arm differed strongly (U = 8.5, r = .95), against r = .86 for average achievers and r = .49 for high achievers; on overall cognitive level the low-achiever effect reached r = .99. Assembly effects were large for low achievers (U = 11.5, r = .94) and absent for high achievers (p = .14), while programming favored GPTLAS at every level, including r = .98 for high achievers.

## What the pattern does and does not establish
The discussion hedges where the abstract does not: between-condition differences are called associations, prior attitudes toward language models and fine-grained time on task went unmeasured, and motivation gains are not assigned to emotional support over instrumental guidance. [[adaptive-learning]] of this kind turns a generic incorrect-wiring message into a pin-specific suggestion, the specificity low achievers were said to lack, and [[self-regulated-learning]] research would predict larger returns where self-monitoring is weakest. Yet feedback quality is not separated from quantity. Both arms shared a 20 min ceiling, but turn counts were not stored, so one learner could use the full 12-turn allowance while a peer asked two questions; [[learning-analytics]] logging is the next step. The measures also stop short of [[transfer-of-learning]]: the apply subscale shows within-domain application and no follow-up tested retention. With the self-directed learning interaction just above threshold, subgroup claims for that outcome rest on exploratory tests of small cells.

## What this means for practice
- **Instructors.** Add a model-backed channel to preset VR feedback and treat it as reachable support rather than an answer key, since the hint-first prompt is the intervention.
- **Instructional designers.** Specify in the course when hints escalate, when full solutions unlock, and what safety notices apply to hands-on tasks.
- **Educational technology developers.** Log turns and time on task per learner through a privacy-preserving channel so dosage can be separated from tool presence.
- **Researchers.** Power stratified designs for the subgroup contrast you intend to test, equalize access time, and measure expectancy or novelty against static feedback.

## Limitations
- One [[higher-ed|university]], 83 undergraduates, 10 weeks, no follow-up: retention and generalization remain untested.
- Turn counts and token volumes were not retained and transcripts were deleted, so feedback intensity and novelty cannot be ruled out.
- The motivation scale showed poor structural fit (CFI = 0.815, RMSEA = 0.218) despite acceptable reliability.
- Subgroup analyses for self-directed learning followed a marginal interaction (p = .051) and rest on small cells, so they are exploratory.
- Post-test low-achiever means for self-directed learning and learning motivation are identical (23.5 and 19.1) in two tables, an apparent transcription slip.

## Citation

Wang, W., Lin, C., Huang, Y., & Wu, T. (2026). [Boosting self-directed learning in virtual reality: the role of gpt-driven feedback for low achievers](https://doi.org/10.1007/s10639-026-14015-y). Education and Information Technologies, 31(14), 5423-5459.
