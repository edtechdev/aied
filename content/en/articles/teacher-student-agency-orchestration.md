---
title: "Balancing Teacher and Student Agency: Co-Orchestration Tool Design Supporting Real-Time Dynamic Pairing"
created: "2026-05-21T04:33:04-04:00"
updated: "2026-12-15T20:30:00-05:00"
type: article
foundations: [teacher-role, agency]
pedagogy: [collaborative-learning, scaffolding, self-regulated-learning, student-engagement]
technology: [human-in-the-loop-ai, intelligent-tutoring, knowledge-tracing]
methods: [design-based-research]
audience: [instructors, learners, educational technology developers, software developers, researchers, instructional designers]
level: [k 12]
sources: ['raw/papers/2605.18761.md']
confidence: high
discipline: [math education]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
research_method: [user study]
contributors: [editor]
doi: "10.1145/3816902"
---

> **Synthesis:** Yang et al. (2026) use participatory speed dating with 17 teachers and 13 students to map how control and [[agency|agency]] should be distributed across the three stages of *dynamic pairing* — before, during, and after pairing students between individual and [[collaborative-learning|collaborative learning]] modes. They frame findings within a hybrid-control design space and recommend **structured teacher guidance early, with progressively increasing student autonomy as activities unfold**. Neither teachers nor students wanted full control: both groups favored *shared* decision-making, converging on a "ready to collaborate" mechanism for timing and on teacher-led pairing with limited student role/partner input. The result is an actionable principle for human–AI co-orchestration tools in [[k-12]] classrooms.

## Key Findings

1. Both stakeholders rejected extreme control allocations: full teacher control risks eroding [[student-engagement|student engagement]] and [[self-regulated-learning|self-regulated learning]], while full student control risks chaotic [[student-engagement|classroom dynamics]], unproductive pairings, and added teacher workload — validating a [[human-ai-collaboration|human AI collaboration]] middle ground.
2. For collaboration *timing*, both teachers and students ranked "When students are ready" (a "Ready to collaborate" button) highest, converging on a shared-control mechanism that preserves teacher oversight while respecting student readiness and [[self-directed-learning|self-directed learning]].
3. For partner/role assignment, students preferred *structured teacher guidance* ("Teacher decides" ranked highest), while teachers favored a balanced "Teacher assigns, student chooses role" — both groups converged on shared decision-making that pairs teacher authority with limited student input.
4. For collaboration *content*, teachers favored "Teacher proposes, students decide" while students favored "Students propose, teacher decides"; both groups ranked full "Student choice" least preferred, citing immaturity and the risk of avoiding productive challenge.
5. For *productive collaboration*, teachers favored automated supervision ("System detects keywords") while students favored "Get help from NPC" automated assistance — both embraced [[human-in-the-loop-ai|human-in-the-loop]] support to monitor collaboration quality and reduce instructor burden.
6. Teacher preferences were consistently more unanimous than student preferences (higher Kendall's W across challenges), reflecting a more stable conception of [[teacher-role|teacher role]] and classroom management goals.

## The Tension in Real-Time Dynamic Pairing

The study addresses a core tension in AI-augmented classrooms: how to balance teacher orchestration with student [[agency|agency]] during dynamic transitions between individual and [[collaborative-learning|collaborative learning]] work. In the study context, individual learning means solving [[math-education|mathematics]] problems inside an [[intelligent-tutoring|intelligent tutoring]] system, while collaborative learning takes the form of [[learning-by-teaching|peer tutoring]] within the system, where one student assumes the Solver role and the other acts as Tutor by providing hints and corrective [[feedback|feedback]]. Real-time [[learning-analytics|learning analytics]] — tracking mastery via [[knowledge-tracing|Bayesian Knowledge Tracing]] and [[metacognition|metacognitive]] states — feed a teacher-facing orchestration tool that suggests when to pair, unpair, and reassign partners.

Prior research establishes the [[pedagogy|pedagogical]] value of combining individual and collaborative modes, with students making fewer errors and requesting fewer hints when instruction integrates both. Yet existing orchestration frameworks focus on teacher–AI or system-level distributions of control, leaving a gap in understanding how [[stakeholders|stakeholders]] *perceive* hybrid control across the different stages of a co-orchestration tool. The authors frame this through the theoretical hybrid-control lens of Eshel and Kohavi, which treats teacher and student control not as a zero-sum tradeoff but as two independent dimensions — student control and opportunities for [[self-directed-learning|self-directed learning]] — that both groups can exercise simultaneously. This connects [[scaffolding|scaffolding]] theory to social-organizational support, extending it from individual learning support to classroom-level coordination.

## Study Approach: Participatory Speed Dating

The [[research-methods-aied|researchers]] used participatory speed dating (PSD), a design method that combines storyboarding with rapid, structured evaluation to gather feedback from multiple [[stakeholders|stakeholders]] early in the ideation phase. Across two phases — idea co-generation with 5 participants and idea evaluation with 25 — 74 design ideas were generated and narrowed to 34 representative solutions spanning varied levels of hybrid control. A [[mixed-methods-research|mixed-method analysis]] triangulated [[quantitative-research|quantitative]] ranking data (means, standard deviations, and Kendall's W agreement coefficients) with [[qualitative-research|qualitative]] reasoning from affinity diagramming of participants' verbalized justifications.

The [[design-thinking|design process]] was organized around the three stages of the pairing process and seven "How Might We" challenges: **before pairing** (preparing for collaboration, choosing the right start time), **during pairing** (assigning roles and partners, selecting content, ensuring productivity), and **after pairing** (smooth transitions, evaluating collaboration to inform future pairings). This three-stage design space offers a structured lens for evaluating other orchestration tools, complementing [[ai-tutor-behavioral-evaluation|Niousha et al. (2026)]]'s focus on individual tutor performance with classroom-level coordination metrics.

## Preferences by Stage

**Before pairing.** Students valued quizzes, personality tests, and direct ways to share preferences with teachers to help the system understand their strengths and improve pairing — prioritizing a "good partner" over knowing the rules. Teachers, by contrast, preferred data-driven methods such as pairing rules and academic quizzes, distrusting personality tests as scientifically weak ("more noise than useful information"). Teachers leaned on experience and [[teacher-role|classroom management skills]] for factors like personality compatibility and social-emotional needs rather than standardized assessments.

**During pairing.** For timing, both groups favored "When students are ready," with students appreciating autonomy at their own pace and teachers valuing a signal they could act on. For partners and roles, students supported teacher-led control (citing teachers' better knowledge of skills and history), while teachers favored giving students some role choice to boost [[motivation|motivation]] and engagement. For content, both groups converged on hybrid options — "Teacher proposes, students decide" (teachers) and "Students propose, teacher decides" (students) — and both ranked full student choice lowest out of concern that students might avoid [[desirable-difficulties|challenge]] or lack maturity. For productivity, automated supports were favored by both, differing on whether assistance should supervise (teachers) or assist (students).

**After pairing.** The two challenges in this stage address ensuring smooth transitions back to [[self-regulated-learning|individual learning]] and evaluating collaboration outcomes to improve future pairings — underscoring that orchestration is an ongoing, iterative loop rather than a one-time event.

## What this means for practice

- **Instructors.** Phase the handover of control instead of fixing it once: keep structured teacher guidance through preparation and initiation, then cede decision-making to students as the activity unfolds and learners demonstrate readiness and [[self-regulated-learning|self-regulation]].
- **Instructors.** Gate the shift to collaboration on a readiness signal rather than the schedule — both teachers and students ranked "When students are ready" highest of the timing options, a mechanism that preserves teacher oversight while respecting student pacing.
- **Instructors.** Assign partners yourself but leave role choice open: students ranked "Teacher decides" highest for partner assignment, while teachers favored "Teacher assigns, student chooses role," giving students input where it costs the pairing quality nothing.
- **Instructors.** Keep content selection hybrid — propose the material and let students decide, or take their proposal and decide yourself — since both groups ranked full student choice lowest, citing immaturity and the risk of avoiding productive challenge.
- **Instructors.** Automate supervision of collaboration quality so pairing does not add to your workload: teachers favored system detection of keywords and students favored an in-system help option for getting unstuck.

## Limitations

- The sample is small and self-selected: 30 participants (17 teachers and 13 students) recruited through network connections, snowballing and social media, with Phase 1 running 5 co-generation sessions and Phase 2 running 25 evaluation sessions.
- The study captures stated preferences rather than classroom [[agency|agency]] in action: participants ranked 34 storyboard design ideas, 4 to 7 per challenge, in one-hour Zoom sessions and explained their reasoning, so no pairing decision was observed or measured in a live classroom.
- The design space is knowingly incomplete: the authors state that certain regions, such as the challenge with full student control, remain unmapped.
- The context is narrow — K-12 mathematics, pairing students inside an [[intelligent-tutoring|intelligent tutoring system]] that tracks mastery with [[knowledge-tracing|Bayesian knowledge tracing]] — so the rankings may not transfer to other subjects, ages, or tool designs.

## Citation

Yang, K. B., Liu, M., Xu, L., Rummel, N., & Aleven, V. (2026). [*Balancing Teacher and Student Agency: Co-Orchestration Tool Design Supporting Real-Time Dynamic Pairing*](https://doi.org/10.1145/3816902). *Proceedings of the ACM on Human-Computer Interaction*, 10(6), Article CSCW054.
