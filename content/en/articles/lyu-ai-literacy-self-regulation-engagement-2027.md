---
title: "Examining the Model of Learners' AI Literacy, Self-Regulation and Engagement in AI Education"
created: "2027-01-02T07:00:00-05:00"
updated: "2027-01-02T07:00:00-05:00"
published: "2027"
type: article
authors: ["Lyu, D."]
venue: "European Journal of Education"
doi: "10.1111/ejed.70994"
source_url: "https://doi.org/10.1111/ejed.70994"
evidence_context: educational
page_kind: [evaluation]
research_method: [survey, structural equation modeling]
methods: [quantitative-research]
discipline: [language learning]
level: [higher ed]
audience: [instructors, researchers]
foundations: [ai-literacy]
pedagogy: [self-regulated-learning, metacognition]
technology: [generative-ai]
assessment: []
institutions: []
ethics: []
sources: ["raw/papers/lyu-ai-literacy-self-regulation-engagement-2027.md"]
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

> **Synthesis:** Lyu (2027) tested whether self-regulation carries part of the link between [[ai-literacy|AI literacy]] and learner engagement among 534 university EFL students. The cross-sectional survey measured AI literacy (awareness, use, evaluation, ethics), self-regulation for AI-based learning, and classroom engagement, then fitted a structural equation model with bootstrapped indirect effects. AI literacy was positively associated with self-regulation and engagement, self-regulation was the stronger predictor of engagement, and the indirect path through self-regulation was significant while a direct path remained, a pattern of partial mediation. The model explained 20.1% of the variance in engagement. Because all three constructs came from one self-report questionnaire at one time point, the sequence is a modeled association rather than evidence that AI literacy causes engagement.

## Key Findings

1. **All three constructs moved together, but AI literacy's links were weak.** AI literacy correlated positively with self-regulation and with engagement, while the strongest bivariate association was between self-regulation and engagement.
2. **Self-regulation was the strongest predictor of engagement.** In the structural model its path to engagement was much larger than the direct path from AI literacy.
3. **AI literacy carried only a small share of self-regulation.** It explained 4.4% of self-regulation variance, so AI knowledge appears to be a limited input into how learners plan and monitor work with it.
4. **Self-regulation partially mediated the AI literacy–engagement link.** The indirect path was significant, and the direct path stayed significant after the mediator entered, so regulation does not account for the whole association.
5. **The model left most engagement variance unexplained.** AI literacy and self-regulation together accounted for 20.1%, and the author treats the remainder as room for other influences.
6. **AI literacy is framed as a learning-process competency.** It is treated as entangled with cognitive, metacognitive, and behavioral processes; judging when to trust, revise, or reject AI output belongs inside self-regulation.

## Design and sample

Lyu surveyed 534 students in [[higher-ed|higher education]] who were studying English as a foreign language, recruited by convenience sampling from English-language programs. Eligibility required current enrollment and prior experience with AI-enabled activities or educational software. The sample averaged 21.45 years (SD 3.00; range 17–30), was 58.8% female, and was 57.12% domestic with the rest international students from Asia, the Middle East, Africa, and Europe. Most were undergraduates across four years; 52 were graduate students. Participants completed an anonymous online questionnaire after institutional ethics approval.

Three existing instruments were adapted to the AI-supported EFL context with minor wording changes. AI literacy was measured with a 12-item scale (Wang et al., 2023) covering awareness, use, evaluation, and ethics on a five-point agreement scale. Self-regulation came from the 36-item SRAILS (Yurt, 2025), which spans four subscales and nine facets: motivation sources, self-efficacy, cognitive and [[metacognition|metacognitive strategies]], time and task management, and environment, rated by frequency from 1 (never) to 5 (always). Engagement came from the 24-item Classroom Engagement Inventory, with cognitive, affective, behavioral-effort, behavioral-compliance, and disengagement facets, the last reverse scored. Internal consistency in this sample was adequate: alpha was .77 for AI literacy, .94 for self-regulation, and .85 for engagement. A confirmatory factor analysis supported a three-factor measurement model (CFI .918, TLI .911, RMSEA .047, SRMR .052), with composite reliability from .82 to .95 and average variance extracted from .50 to .63.

## Results

Item-level means sat near the midpoint of the five-point scales: 2.99 (SD 0.51) for AI literacy, 2.99 (0.55) for self-regulation, and 3.00 (0.46) for engagement. The sample reported moderate levels on all three. Pearson correlations were positive for every pair: .21 between AI literacy and self-regulation, .23 between AI literacy and engagement, and .42 between self-regulation and engagement.

The structural model reproduced these patterns with latent variables and fit acceptably (CFI .917, TLI .910, RMSEA .047, SRMR .053). AI literacy predicted self-regulation (β = .21, p < .001), self-regulation predicted engagement (β = .38, p < .001), and AI literacy kept a direct path to engagement (β = .15, p = .001). The predictors explained 4.4% of the variance in self-regulation and 20.1% of the variance in engagement. Bootstrapping with 5,000 resamples produced an indirect effect of .080 (95% CI [.037, .132]) through self-regulation, alongside a direct effect of .150 (95% CI [.058, .241]) and a total effect of .230. Because both paths were positive and significant, the author describes partial mediation.

Harman's single-factor test put the first unrotated factor at 32.46% of variance, under the usual 50% screening threshold. The author treats that result as preliminary evidence against common-method bias, not as a definitive check.

## What the mediation does and does not show

Self-regulation was the stronger predictor of [[student-engagement|engagement]], while AI literacy's association with regulation was modest. On the author's reading, knowing how to use and evaluate AI is a limited input into whether learners plan, monitor, and reflect on AI-assisted work. AI literacy is therefore described as a competency embedded in cognitive, metacognitive, and behavioral processes, not a single technology skill. Judging when to trust, revise, or reject AI output is placed inside [[self-regulated-learning|self-regulated learning]] in these settings, rather than beside it.

That reading sits next to a caution the paper cites. Galindo-Domínguez et al. (2026) found that learners with strong self-regulatory tendencies could still become overly dependent on AI, delegating much of the cognitive work while retaining control of the process. Lyu states that the present findings do not settle that tension: the model shows an association between regulation and engagement, not that regulation prevents dependence. The small share of self-regulation variance tied to AI literacy, and the 79.9% of engagement variance left unexplained, both point to omitted influences.

The practice proposals follow the regulation path. For EFL instructors, the author sketches a cycle around AI tasks: learners state goals and write their own prompts before using AI; while working, they revise prompts, compare AI feedback with instructor and peer feedback, and check AI explanations of language points; afterward they write a short reflection on which suggestions they used and why. In writing, one suggested sequence is to draft a paragraph independently, ask AI for feedback on cohesion and syntax, check that feedback against an instructor's rubric, then justify each edit.

## What this means for practice

- **Instructors.** Build a planning, monitoring, and reflection cycle around AI tasks: learners set goals and write their own prompts first, compare AI feedback with instructor or peer feedback, then justify what they kept and what they rejected. The stronger regulation path suggests these routines deserve more attention than tool tutorials alone.
- **Instructional designers.** Make AI evaluation visible in outcomes, activities, and rubrics, for example by asking students to submit prompts, AI feedback, revisions, and a short justification. Since two predictors left four-fifths of engagement variance unexplained, AI integration should not be treated as a standalone engagement intervention.
- **Administrators.** Fund professional development in AI evaluation and self-regulation, and publish guidance on attribution, data privacy, and academic integrity. These are the paper's recommendations for institutions, not tested effects.
- **Researchers.** Test the ordering the model assumes with longitudinal or experimental designs and behavioral traces such as logs and revision records. The current survey cannot show whether AI literacy and regulation produce engagement, whether engagement produces them, or how the two interact with self-efficacy, task difficulty, or over-reliance.

## Limitations

- The design is cross-sectional and collected at one time point, so the paths describe associations. The author states that no causal claims can be made, and reverse or reciprocal ordering remains plausible.
- The sample is a convenience sample of college EFL students, with no response rate reported. The paper says the findings cannot be generalized to groups with different backgrounds or contexts.
- All three constructs came from self-report questionnaires. Common-method variance, social desirability, and misreading of items are possible; the Harman test is a weak control, as the author acknowledges.
- Students' actual AI use was not reported: which tools, how often, for which tasks, and with what degree of reliance. Two students with the same score could be using AI very differently.
- The model explains 20.1% of engagement variance and 4.4% of self-regulation variance, so unmeasured factors remain. The author lists self-efficacy, motivation, task difficulty, feedback literacy, technological anxiety, metacognitive knowledge, and over-reliance as candidates for later work.

## Citation

Lyu, D. (2027). [Examining the Model of Learners' AI Literacy, Self-Regulation and Engagement in AI Education](https://doi.org/10.1111/ejed.70994). *European Journal of Education, 62*(1), e70994. https://doi.org/10.1111/ejed.70994
