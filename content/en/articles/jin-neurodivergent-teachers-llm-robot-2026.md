---
title: "“The Robot Was Listening to Me”: Exploring Neurodivergent Users as Teachers in LLM-Powered Human-Robot Collaboration"
created: "2026-12-08T14:54:35-05:00"
updated: "2026-12-15T05:55:00-05:00"
type: article
authors: ["Jin, S.", "Lowy, R.", "Chang, Y.", "Kang, D.", "Dong, J.", "Ha, S.", "Kim, J. G."]
published: "2026-12-05"
venue: "arXiv"
source_url: "https://arxiv.org/abs/2612.09151"
foundations: [human-ai-collaboration]
pedagogy: [learning-by-teaching, self-efficacy]
technology: [generative-ai, educational-robotics]
ethics: [neurodiversity, inclusive-learning]
level: [special education, higher ed]
audience: [instructors, researchers, educational technology developers]
research_method: [user study]
page_kind: [evaluation]
sources: ['raw/papers/jin-neurodivergent-teachers-llm-robot-2026.md']
confidence: low
evidence_context: non_educational
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-08"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
source_depth: full text
---

> **Synthesis:** Jin et al. (2026) report that [[neurodiversity|neurodivergent]] young adults with intellectual and developmental disabilities treated an [[llm|LLM]]-powered robot dog as a teachable partner, giving it more [[feedback|feedback]] and more environmental guidance than neurotypical participants, who treated it mainly as a tool. The robot's dialogic design took longer but was rated as more communicative, and several participants described feeling heard and companionable. The study was a small, single-site user study in a mock home with short object-finding interactions, so it supports design hypotheses about [[agency|agency]] in inclusive AI rather than claims about classroom learning.

## Key Findings

1. **Neurodivergent participants more often saw the robot as a social partner.** Nine of ten ND participants described it as a potential social partner, compared with six of eleven NT participants. Six of the nine ND participants specifically described a teachable partner, such as a child, baby, or dog that needs training.
2. **They intervened more often and taught rather than commanded.** ND participants entered feedback mode about twice per interaction, against just over once for NT participants, and used more words when giving feedback. They explored the robot’s capabilities first and broke failed multi-step commands into smaller steps.
3. **They used the environment as a teaching tool.** ND participants more often pointed to surrounding objects and spatial cues instead of naming the target’s location directly. NT participants more often gave target-based directions that prioritized speed.
4. **The dialogic robot was slower but preferred for interaction.** The dialogic agent took nearly three times longer than the efficient agent for both groups, yet participants saw no significant performance difference. Ratings of the robot’s communicative quality were higher for the dialogic agent, and ND participants preferred it more often than NT participants.
5. **Several ND participants reported [[self-efficacy|self-efficacy]] and companionship.** Seven of ten ND participants described a sense of being heard when the robot responded to their guidance, against three of eleven NT participants. Three ND participants gave the robot a name; no NT participant did.
6. **The study did not measure learning.** It took place in a mock home with short object-finding interactions, not a classroom or intervention, and it collected perceptions and interaction behavior rather than pre–post [[learning-gains|learning gains]].

## What the study tested

The authors built an LLM-powered robot dog that users could guide through a collaborative object-finding task in a mock home. The robot had to locate an apple that the participant could see but the robot could not see directly. Participants talked to it through a [[conversational-ai|chatbot]] interface, and the robot could either explain its decisions and accept feedback or follow a pre-computed efficient path with minimal dialogue.

The study used a within-subjects design: each participant worked with both agents, and the order was randomized. Ten young adults with intellectual and developmental disabilities were recruited through an inclusive [[higher-ed|postsecondary education]] program; eleven neurotypical young adults were recruited through university communities. ND participants were 19 to 33 years old (mean 25.2), and NT participants were 19 to 29 (mean 24.5). Each session lasted about an hour and included a tutorial, two interactions, [[self-report-measures|surveys]], and a semi-structured interview. Accessibility accommodations included visual tutorials, a researcher entering feedback on request, and survey questions read aloud.

The authors combined chatbot logs, survey ratings adapted from a human–robot [[trust|trust]] scale, and interview analysis. The [[quantitative-research|quantitative comparisons]] were non-parametric, and the interview themes were developed through independent coding and consensus.

## What neurodivergent participants did differently

The strongest pattern was a difference in stance. ND participants tended to treat the robot as something that could learn from them. They tested its abilities at the start, gave corrective feedback when it searched the wrong side of the kitchen or wandered into the living room, and adjusted their instructions after a failure. One participant described the robot as “kind of like a baby” and said she wanted it to learn by talking. Another compared her step-by-step correction to tutoring children: when the robot could not follow a multi-step command, she broke it into single steps.

NT participants more often treated the robot as a tool that should minimize their effort. They gave fewer feedback segments, more often named the target’s location directly, and described interventions as an inconvenience. One participant said he did not want to “micromanage” his tools. The two designs made this visible: the efficient agent finished much faster, but participants did not rate its performance higher, and the dialogic agent was rated as more communicative.

The [[qualitative-research|qualitative analysis]] also found more theory-of-mind attribution among ND participants: five of ten attributed both experience and agency to the robot, against two of eleven NT participants. That attribution should be read carefully. It is the authors’ coding of interview talk, not a measured belief, and it does not mean the robot actually understood or learned from the participant.

## Why this matters for inclusive AI design

The study connects to [[learning-by-teaching|learning by teaching]] outside the usual classroom or therapy setting. Most work on teachable agents assumes a student explaining to a software tutee; this study puts a physical, domestic robot in that role and asks whether the teaching stance survives outside a lesson. For ND young adults, it did: the robot’s responsiveness gave them a reason to keep explaining, correcting, and adjusting. That is a design hypothesis for [[human-ai-collaboration|human–AI collaboration]], not evidence of a learning effect.

It also complicates the efficiency default in [[educational-robotics|educational robotics]] and [[inclusive-learning|inclusive learning]]. A robot that completes the task quickly can be worse for agency than one that asks the user to teach it, even when both are rated equally capable. The paper’s practical claim is that designers should test whether an interaction leaves room for the learner to lead, not only whether it reduces time on task.

For [[neurodiversity|neurodivergent learners]], the result is a caution against designing AI as a passive support that acts on the learner. The ND participants in this study were not rejecting help; they were taking up the role of the competent guide. That is a different design target from compliance or task completion, and it is closer to the agency that [[special-education|special education]] research often names as a goal.

## What this means for practice

- **Instructors.** When using a teachable agent or robot with neurodivergent learners, frame it as a novice that needs guidance, and treat repeated correction as engagement rather than inefficiency.
- **Instructional designers.** Build feedback modes that accept short, concrete corrections and make the robot’s response visible. Preserve the learner’s control over when and how to intervene.
- **Educational technology developers.** Test with neurodivergent users before locking an efficiency-first interaction. A slower, dialogic design may produce more agency even when it performs worse on time.
- **Researchers.** Test whether the teaching stance transfers to classrooms, transition programs, and longer interactions, and measure learning outcomes rather than only perceptions.

## Limitations

- The sample is small and single-site: ten ND participants from one inclusive postsecondary program and eleven NT participants from one university community. The authors bound the findings to ND young adults with IDD, not to autistic adults, people with ADHD, or neurodivergent learners in general.
- The setting was a mock home with a simplified object-finding task and interactions of only two to three turns. It was not a classroom, a course, or a [[longitudinal-research|longitudinal]] learning intervention.
- The study measured interaction behavior, survey ratings, and interview themes; it did not measure learning gains or [[transfer-of-learning|transfer]].
- The two robot agents differed in several bundled features, not only in dialogic interaction, so the comparison cannot isolate which feature produced the preference.
- The statistical tests were exploratory, with a small sample and wide confidence intervals, and some comparisons were only suggestive.
- The paper is accepted at ACM Transactions on Human-Robot Interaction, but this version is an arXiv preprint, so the final published version may differ.

## Citation

Jin, S., Lowy, R., Chang, Y., Kang, D., Dong, J., Ha, S., & Kim, J. G. (2026). [“The Robot Was Listening to Me”: Exploring Neurodivergent Users as Teachers in LLM-Powered Human-Robot Collaboration](https://arxiv.org/abs/2612.09151). arXiv:2612.09151. Accepted at ACM Transactions on Human-Robot Interaction.
