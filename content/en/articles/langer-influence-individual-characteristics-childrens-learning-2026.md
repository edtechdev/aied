---
title: "The influence of individual characteristics on children’s learning with a social robot versus a human"
created: "2026-12-21T20:09:18-05:00"
updated: "2026-12-21T20:09:18-05:00"
published: "2026-01-14"
type: article
authors: ["Allison Langer", "Jason R. Wilson", "Lauren Howard", "Peter J. Marshall"]
venue: "Scientific Reports"
doi: "10.1038/s41598-025-27476-x"
source_url: "https://doi.org/10.1038/s41598-025-27476-x"
evidence_context: educational
page_kind: [evaluation]
research_method: [experiment]
methods: [quantitative-research]
discipline: [learning sciences]
level: [primary education]
audience: [researchers, instructors, educational technology developers, parents and families]
pedagogy: [developmental-psychology]
technology: [educational-robotics, sensor-and-gaze-analytics]
sources: ["raw/papers/langer-influence-individual-characteristics-childrens-learning-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [adaptive-learning, developmental-psychology, educational-robotics, help-seeking, quantitative-research, sensor-and-gaze-analytics, student-modeling, trust]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Langer et al. (2026) compared how children behave with a social robot and a human instructor during the same tangram puzzle task. The study used a within-subject, [[quantitative-research|quantitative]] design in which 32 children completed the task with a Misty II robot and with a trained adult while gaze, social referencing, vocalizations and task time were recorded. Parents reported temperament, social skills and prior technology use, placing the work in a [[developmental-psychology|developmental psychology]] tradition. Children looked longer at the [[educational-robotics|robot instructor]], referenced a research assistant in the room more often, and rated the robot as friendlier and preferred it by a wide margin. Task time did not differ between the two instructors, although order effects favored the children who met the robot first. Age was the most consistent predictor of task time; most temperament and social-skill measures were unrelated to behavior, with perceptual sensitivity the exception for social referencing. The authors conclude that [[sensor-and-gaze-analytics|gaze and sensor measures]] reveal engagement that parent reports miss, and that robot tutors cannot assume children's traits carry over from human instruction.

## Key Findings
1. Children spent a larger share of the interaction looking at the robot instructor than at the human instructor.
2. Children looked to the research assistant in the room more often while working with the robot.
3. Children rated the robot as friendlier than the human and were far more likely to choose it for another round.
4. Task completion time did not differ between the robot and the human instructor overall.
5. Children who met the robot first improved their task time more on the second interaction than children who began with the human.
6. Older children finished the tangram faster with both instructors, while parent-reported temperament and social skills were largely unrelated to interaction behavior.
7. Perceptual sensitivity was negatively related to social referencing with the robot, but not with the human.

## Robot and human instruction: engagement without a time cost
Paired comparisons show children spent longer in the introduction with the robot (1.90 minutes) than the human (0.97 minutes), looked at it for a greater share of the interaction (0.48 versus 0.34), and referenced the research assistant 0.81 times per minute versus 0.06 times per minute. Task time was similar (3.47 versus 3.15 minutes), as were child vocalizations and instructor vocalizations. The authors read the gaze and social-referencing differences as signs of novelty and uncertainty: children may have checked the assistant's face for guidance about how to read an unfamiliar agent.

## Individual differences: one clear signal, many null results
Age correlated negatively with task time for both the human (r = -.44) and the robot (r = -.54) after correction: older children solved the tangram faster regardless of instructor. The only temperament association to survive correction was perceptual sensitivity, which correlated negatively with social referencing toward the robot (r = -.53). Surgency, shyness, the broader Child Behavior Questionnaire dimensions, the Social Skills Improvement Rating Scale and technology-use measures were all unrelated to behavior after correction, contrary to earlier reports linking surgency or shyness to robot interaction. Children's beliefs that the robot was alive (r = -.32) or had feelings (r = .25) also did not reach significance. The task also included a [[help-seeking|help-seeking]] prompt: one tangram piece was hidden.

## Order effects make the learning story harder to read
Because each child met both instructors, sequence also mattered. Children in the human-robot order took 4.26 minutes with the human and 3.10 minutes with the robot, while children in the robot-human order took 3.83 minutes with the robot and improved more on their second task with the human. The instructor-by-order interaction was significant for task time and vocalizations, with only 16 children in each order. The authors suggest children who met the robot first may have been more engaged, but the robot also spoke less in the human-robot order, which may explain slower second-task performance there. They call for larger samples and repeated interactions to separate novelty, practice and instructor effects.

## Trust, preference and the design of adaptive robots
Post-interaction ratings favored the robot on friendliness and willingness to play again, though trust and perceived intelligence ratings did not differ. Of the children, 93% chose the robot for another round, and a chi-square test confirmed the imbalance. The authors caution that the human instructor was trained to mirror the robot's scripted prompts and limited affect, so the preference finding is about this comparison, not robots in general. They also note that the robot was operated by a hidden human. For [[adaptive-learning|adaptive tutoring]], child-level measures such as temperament could feed [[student-modeling|student models]], while [[trust|trust]] and social referencing signal when a child is unsure rather than merely off task.

## What this means for practice
- **Educational technology developers.** Budget extra settling time for a robot and expect social bids to a nearby adult; children referenced the assistant more with the robot, so [[educational-technology-developers|teams building educational tools]] should budget settling time.
- **Instructors.** Do not infer learning from enthusiasm: task times matched the human condition, and the strong preference for the robot partly reflected the restrained human comparison.
- **Researchers.** Include a human condition, counterbalance instructor order and report order effects; sequence changed task time and vocalizations.
- **Parents and families.** Children's trust and perceived intelligence ratings did not differ between instructors, so enthusiasm is not evidence of perceived competence for [[parents-and-families|families]] or teachers.

## Limitations
- The sample was 32 children from a narrow demographic base (31 White; median household income \$100,000 to \$124,999) at one eastern US laboratory.
- Children interacted with each instructor for only a few minutes on one visit, so novelty and longer-term learning were not tested.
- Temperament and social skills came only from parent report; teacher reports or behavioral assessment would strengthen the measures.
- The robot was operated by a hidden human, and the human instructor imitated the robot's script and affect, so the human condition is an artificial baseline.
- The individual-difference correlations involved many tests; only age and perceptual sensitivity survived correction, and each order group had 16 children.

## Citation

Langer, A., Wilson, J. R., Howard, L., & Marshall, P. J. (2026). [The influence of individual characteristics on children’s learning with a social robot versus a human](https://doi.org/10.1038/s41598-025-27476-x). Scientific Reports, 16(1), 3488.
