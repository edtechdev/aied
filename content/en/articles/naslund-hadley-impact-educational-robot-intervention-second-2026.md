---
title: "Impact of an educational robot-based intervention on second-graders computational thinking skills: experimental evaluation of the Irûmi program in Paraguay"
created: "2026-12-21T05:01:26-05:00"
updated: "2026-12-21T05:01:26-05:00"
published: "2026-07-18"
type: article
authors: ["Emma Näslund-Hadley", "Juan Manuel Hernández-Agramonte", "Humberto Santos", "Pablo Zoido"]
venue: "Educational technology research and development"
doi: "10.1007/s11423-026-10675-2"
source_url: "https://doi.org/10.1007/s11423-026-10675-2"
evidence_context: educational
page_kind: [evaluation]
research_method: [experiment]
methods: [rct]
discipline: [cs education, stem education]
level: [primary education, k 12]
audience: [instructors, curriculum designers, policymakers, researchers]
foundations: [computational-thinking]
pedagogy: [experiential-learning]
technology: [educational-robotics]
assessment: [assessment]
ethics: [equity-in-ai-education, global-south]
institutions: [educational-policy-ai]
sources: ["raw/papers/naslund-hadley-impact-educational-robot-intervention-second-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [assessment, assessment-validity, collaborative-learning, computational-thinking, educational-measurement, educational-policy-ai, educational-robotics, equity-in-ai-education, experiential-learning, global-south, primary-education, rct]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Näslund-Hadley et al. (2026) evaluate Irûmi, a robot-based program for second-grade students in Paraguay, with a cluster [[rct|randomized controlled trial]] across a large school sample. The program raised students' [[computational-thinking|computational thinking]] by 0.089 standard deviations on an [[assessment]] combining Bebras and Computational Thinking Test tasks. Gains appeared in abstraction, algorithmic thinking and evaluation, while decomposition, automation and generalization showed no reliable change and debugging showed a small negative estimate. Beyond the tested curriculum, the program increased girls' preferences for [[stem-education|STEM]] toys and their gender flexibility, lifted students' attitudes toward technology, and moved teachers toward greater classroom technology use and more positive attitudes. Because implementation varied across schools and outcomes were measured about a month after the intervention, the estimate reads as a lower-bound short-term intention-to-treat effect. Its contribution is an experimental test of [[educational-robotics|educational robotics]] with [[experiential-learning|hands-on]] activities in a middle-income [[global-south]] context, adding [[equity-in-ai-education|gender equity]] and [[educational-policy-ai|education policy]] evidence to a literature with limited experimental evidence from middle-income countries.

## Key Findings

1. The program produced a small positive effect on second-graders' overall computational thinking, estimated at 0.089 standard deviations, with gains in abstraction, algorithmic thinking and evaluation while decomposition, automation and generalization showed no reliable change.
2. Debugging showed a small negative estimate, so the debugging content did not register as measured skill at this age.
3. Girls' STEM toy preferences and views on who can play with those toys shifted more than boys'.
4. Students in treated schools reported more positive attitudes toward technology.
5. Teachers became more likely to use robots and notebooks, grew more positive toward educational technology and gained on some computational thinking tasks.
6. A high-fidelity subsample showed a larger effect, indicating that implementation quality matters.

## Program design and delivery

Irûmi, "companion" in Guaraní, combined 18 classroom activities with a robot kit, coding cards and navigation boards. Activities moved from unplugged sequencing games to robot familiarization, then to loops, conditions and debugging. Students built instruction sequences, scanned coding cards through the robot's sensors and ran them on writable boards. A second-grade teacher led during the contraturno, the opposite school shift, over 11 weeks and 36 class hours. Teachers received four workshops totaling 29 h through a Training-of-Trainers model. The design fits [[experiential-learning|experiential learning]]: students worked in groups, rotated roles between robot and programmer and solved problems by trial and error, a [[collaborative-learning|collaborative]] routine reinforced in teacher training.

## How the trial was designed

The study randomized schools rather than classrooms, assigning 104 schools to Irûmi and 103 to normal instruction, stratified by department and rural or urban area. The final sample included 1,871 students (925 treatment and 946 control) and 160 teachers in [[primary-education|public primary schools]]. The main outcome was a global score from 11 tasks adapted from the Bebras Challenge and the Computational Thinking Test. The team estimated intention-to-treat effects with ordinary least squares, adjusting for baseline scores, student demographics, school characteristics and randomization strata, with standard errors clustered by school. Instruments were adapted to Paraguay, piloted and validated by the Ministry of Education and Sciences, steps supporting [[assessment-validity|assessment validity]]. In the restricted sample of schools completing more than 75 percent of activities with teachers at all four workshops, the estimate rose to 0.176 SD.

## Results and tensions

The full-sample effect on computational thinking was 0.089 standard deviations. Abstraction (0.136 SD), evaluation (0.143 SD) and algorithmic thinking (0.086 SD) improved; decomposition (0.074 SD), automation (-0.060 SD) and generalization (-0.009 SD) were not statistically significant; debugging was negative (-0.081 SD). The authors point to measurement limits and young children's developing working memory.

Other outcomes moved more. Among girls, the STEM Toy Preference Index rose 0.152 SD and the STEM Toy Gender Flexibility Index 0.196 SD, while boys' changes were not statistically significant. Students' attitudes toward technology rose 0.228 SD. Teachers were 82 percentage points more likely to use robots and 18 pp more likely to use notebooks, and their attitudes toward new technologies rose 0.293 SD. Teacher computational thinking gains appeared on Way Home 1 (0.155 SD) and Trapped robot (0.206 SD).

The tension is that the curriculum covered loops, conditions and debugging while those estimates were flat or negative, and the overall effect is small. The authors treat the full-sample estimate as a lower bound; the study adds a large-scale [[educational-measurement|educational measurement]] of computational thinking, attention to girls' attitudes, and a setting outside high-income countries.

## What this means for practice

- **Instructors.** Use the kit as scaffolded instruction, not free play: gains followed structured progression from unplugged sequencing to card-based [[cs-education|programming]], and classes covering more activities showed larger effects.
- **Curriculum designers.** Assess debugging and conditions separately, because overall gains masked flat decomposition and a negative debugging estimate.
- **Educational technology developers.** Design for shared use and low maintenance: the program targeted three students per robot, and charging, card reading and startup problems were the most common difficulties.
- **Policymakers.** Budget for training and logistics, not just hardware: 69 percent of teachers attended all four workshops, 41 percent of schools received tutor visits, and 35 percent started late.
- **Researchers.** Report intention-to-treat and implementation-adjusted estimates side by side and follow cohorts beyond one month: the restricted-sample effect was 0.176 SD against 0.089 SD.

## Limitations

- Delivery varied: training ran from one to four workshops, schools completed an average of 14.7 of 18 activities, 25 percent received materials late, and 41 percent received tutor visits.
- Outcomes describe a short-term evaluation about one month after implementation, so persistence and transfer remain unknown.
- The setting is a specific group of public primary schools in seven Paraguayan departments, limiting generalizability.
- The intervention was brief, approximately 36 h over a three-month period, with no measures of mechanisms behind girls' changed preferences or spillover to other subjects.
- The tests combine Bebras and Computational Thinking Test tasks, and several tasks measure multiple skills; negative debugging may reflect measurement limits as much as learning.

## Citation

Näslund-Hadley, E., Hernández-Agramonte, J. M., Santos, H., & Zoido, P. (2026). [Impact of an educational robot-based intervention on second-graders computational thinking skills: experimental evaluation of the Irûmi program in Paraguay](https://doi.org/10.1007/s11423-026-10675-2). Educational technology research and development.
