---
title: "Functional and cognitive dependence on generative AI and academic procrastination among university students: a moderated mediation model of self-regulated learning and academic stress"
created: "2026-12-27T08:10:52-05:00"
updated: "2026-12-31T13:10:00-05:00"
type: article
published: "2026-12-23"
authors: ["Wu, S."]
venue: "Frontiers in Psychology"
source_url: "https://doi.org/10.3389/fpsyg.2026.2045175"
doi: "10.3389/fpsyg.2026.2045175"
sources: ['raw/papers/wu-genai-dependence-procrastination-2026.md']
source_depth: full text
confidence: high
evidence_context: educational
page_kind: [evaluation]
research_method: [survey]
discipline: [learning sciences]
level: [higher ed, undergraduate]
audience: [instructors, administrators, researchers]
foundations: [cognitive-offloading]
pedagogy: [self-regulated-learning, anxiety-and-stress, metacognition]
technology: [generative-ai]
assessment: [self-report-measures]
methods: [quantitative-research]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-27"
    agent: hermes-agent
---

> **Synthesis:** Wu (2026) separates two forms of [[cognitive-offloading|cognitive offloading]] among undergraduates using [[generative-ai|generative AI]] and asks which one predicts putting academic work off. A cross-sectional survey of 648 full-time [[undergraduate-education|undergraduates]] at six Chinese public [[higher-ed|universities]] distinguished functional dependence — leaning on a [[conversational-ai|chatbot]] to execute tasks such as gathering information or handling coursework — from cognitive dependence, handing over analysis, organization and judgment. Students reported the first more often, yet cognitive dependence was the stronger correlate of delay. Metacognitive [[self-regulated-learning|self-regulation]] accounted for part of both links, and more for cognitive dependence, while [[anxiety-and-stress|academic stress]] sharpened the pathway: under high stress, students with weaker self-regulation showed a much steeper route from dependence to delay. Because every measure was self-reported at one time point, the associations are not causal. Wu argues for graded rules that allow GenAI for routine work while requiring students to form and evaluate ideas themselves, taught alongside study-regulation and stress-management support.

## Key Findings

1. **Delegating judgment predicts delay more than delegating tasks.** Students who handed analysis and judgment to GenAI reported more academic procrastination than those who mainly used it to execute coursework, even though the second pattern was more common.
2. **Task-level reliance is the more common habit.** Undergraduates leaned on GenAI more for ready-made answers, information gathering and task management than for core analytical work, and the two forms were only moderately related.
3. **Weaker self-regulation carries part of the link.** Metacognitive self-regulation accounted for about a fifth of the association for task-level use and just over a quarter for analytical outsourcing, while both direct paths stayed significant.
4. **Academic stress steepens the pathway.** When stress was high, the negative association between self-regulation and procrastination nearly doubled, and the indirect routes from both kinds of dependence almost doubled with it.
5. **Both kinds of dependence keep a direct association with delay.** Even after accounting for self-regulation and background factors, both dimensions remained linked to procrastination, which Wu reads as other routes such as speed illusions or diminished task familiarity.
6. **The author proposes graded rules rather than a ban.** Institutions should allow routine assistance such as polishing or formatting while requiring students to do thesis formation, synthesis and critical evaluation themselves, with staged portfolio evidence.

## What the survey measured

The survey ran from September to December 2025 at six public universities in three Chinese provinces, recruiting full-time undergraduates who had used conversational GenAI for coursework in the previous six months. Of 760 questionnaires returned, 648 passed attention checks and a completion-time screen and formed the analysis sample. Dependence was measured with the functional and cognitive subscales of a validated Chinese undergraduate [[ai-dependence|AI Dependence]] Scale: functional items cover reliance on GenAI to execute tasks and complete coursework, cognitive items cover delegating analytical thinking, concept organization and critical judgment. The emotional-dependence and loss-of-control items were left out, so the study speaks to task-related offloading rather than dependence as a whole. [[self-regulated-learning|Self-regulation]] came from the metacognitive self-regulation subscale of the Motivated Strategies for Learning Questionnaire, stress from the Perception of Academic Stress Scale, and [[self-report-measures|self-reported]] procrastination from a Chinese version of the Aitken Procrastination Inventory.

## What the analysis showed

Estimated with ordinary least squares path analysis and bootstrap resampling, controlling for gender, age, grade, major and weekly GenAI use, both dependence dimensions were associated with procrastination, and cognitive dependence more strongly (β = 0.356 against 0.211; the contrast was significant). Both kept a direct association once self-regulation entered the model, and the indirect route through self-regulation was more than twice as large for cognitive dependence. Self-regulation predicted lower procrastination, and academic stress moderated that second-stage link: at high stress the negative slope nearly doubled, and the conditional indirect associations of both dependence types roughly doubled as well. Wu also compared the hypothesized ordering against two alternatives — stress as an antecedent of dependence, and a reversed sequence — and found the latent covariance structure fit the hypothesized model better, though a cross-sectional survey cannot settle the order.

## Why the two kinds of dependence differ

Wu reads the gap between the two dimensions as evidence that the type of [[cognitive-offloading|offloaded]] work, not the amount of use, carries the risk. Functional dependence leaves high-level goal setting and evaluation with the learner, so its link to delay may run through an illusion of speed: overestimating how quickly a task can be done and starting late. Cognitive dependence removes the planning, monitoring and judgment that regulation depends on, which may explain why it is more tightly bound to weaker metacognitive self-regulation, and why students used to outsourcing core analysis may find the work less familiar and more intimidating. Academic stress then sharpens the picture: when demands are high, students with weak regulation struggle most to resist short-term mood repair. That ordering — stress acting on the outcome side rather than pushing students into reliance — runs against the more common model of stress as an antecedent of dependence.

## How the results sit with earlier findings

Earlier work on AI dependence and delay often treated reliance as a single quantity. [[chi-ai-dependence-academic-procrastination-2026|Chi, Zhang, and Jia (2026)]] surveyed 530 medical undergraduates and found a third used AI heavily without procrastinating more than light users, which pointed at pattern rather than volume; Wu's two dimensions supply one candidate pattern and a measured contrast. [[ai-dependency-self-efficacy-stress-2024|Zhang et al. (2024)]] modeled academic stress as the antecedent that pushes students into dependency, whereas this survey locates stress as a moderator of what dependence predicts, and its structural comparisons favor that ordering. A parallel line ([[genai-learning-procrastination-planned-behavior-2026|Li, Huang, and Cui, 2026]]) measures GenAI-assisted learning procrastination — delay in starting AI-supported study despite an intention to use it — and reports the opposite association between frequency of use and delay; this survey measures general academic procrastination instead. The comparison is useful mainly for what it leaves open: none of these studies tracks dependence, regulation, stress and delay together across time.

## What this means for practice

- **Instructors.** Spell out which GenAI uses are allowed — polishing, formatting, locating sources — while requiring students to form arguments, synthesize evidence and evaluate claims themselves.
- **Instructors.** Ask for staged evidence such as outlines, prompt logs and notes on what was checked, so planning and monitoring stay visible in the submitted work.
- **Administrators.** Prefer graded usage policies to blanket bans, and pair GenAI guidance with study-planning support and stress management around assessment peaks.
- **Researchers.** Test the ordering longitudinally, and measure the proposed routes — speed and comprehension illusions, competence anxiety — rather than inferring them from cross-sectional paths.

## Limitations

- Of 760 questionnaires returned, 648 survived screening; recruitment was convenience sampling through course groups and student forums at six public universities in China, so estimates may not transfer to other systems.
- All constructs were self-report scales completed at one sitting, so shared method variance, recall and social desirability cannot be ruled out despite the common-method checks.
- The design is cross-sectional; the structural comparisons favor the hypothesized sequence, but bidirectional models — weaker regulation producing dependence, or delay producing closer reliance near deadlines — remain plausible.
- Only two subscales of the AI Dependence Scale were used, so the findings cover functional and cognitive dependence, not emotional dependence or loss of control.
- University identifiers were withheld to protect anonymity, so clustering of students within the six institutions could not be modeled.

## Citation

Wu, S. (2026). [*Functional and cognitive dependence on generative AI and academic procrastination among university students: a moderated mediation model of self-regulated learning and academic stress*](https://doi.org/10.3389/fpsyg.2026.2045175). *Frontiers in Psychology, 17*, 2045175.
