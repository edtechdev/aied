---
title: "Exploring the Potential of Multimodal AI to Support Collaborative Mathematics Learning in Elementary Classrooms"
created: "2026-12-23T09:00:02-05:00"
updated: "2026-12-23T09:00:02-05:00"
published: "2026"
type: article
authors: ["Mingyu Feng", "Melissa Lee", "Vivian Hsu", "Matt Miller", "TJ Marston"]
venue: "EdWorkingPaper No. 26-1656"
doi: "10.26300/es8v-j755"
source_url: "https://doi.org/10.26300/es8v-j755"
evidence_context: educational
page_kind: [evaluation]
research_method: [experiment]
methods: [rct, mixed-methods-research]
discipline: [math education]
level: [primary education]
audience: [administrators, educational technology developers, instructors, researchers]
foundations: [human-ai-collaboration, learning-design]
pedagogy: [collaborative-learning, problem-solving, scaffolding]
technology: [generative-ai, llm, multimodal, speech-and-voice-technologies]
assessment: [group-work, self-report-measures]
sources: ["raw/papers/feng-multimodal-ai-collaborative-math-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-23"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Feng et al. (2026) tested whether a [[multimodal|multimodal AI]] facilitator could strengthen [[collaborative-learning|collaborative mathematics learning]] in elementary classrooms and show up in achievement. In a cluster-randomized study with 20 teachers and 1,040 students in one Tennessee district, half the classrooms used OKO, a small-group consensus game in which speech and visual cues drive prompts that invite quieter students, ask for explanations, or help a stuck group; the rest continued with their usual mathematics software. Observations and teacher interviews documented frequent math talk, peer help, and explanation. System-generated collaboration scores climbed across weeks of use, though students' self-reported teamwork did not change. Achievement estimates were positive but not statistically significant in the randomized comparison. The authors present the results as early evidence of promise for AI that supports student-to-student interaction rather than becoming the main partner in the work.

## Key Findings
1. **Students talked about mathematics more than in control classrooms.** All six treatment teachers interviewed described students explaining reasoning and helping peers, while control lessons stayed teacher-directed.
2. **Participation was uneven across students and groups.** Shy or less confident students contributed less, higher-performing students often led, and some groups slid into telling a peer to "just put" an answer.
3. **System-generated collaboration scores rose with repeated use.** Model-adjusted scores increased by about 0.03 points per active week, a significant positive trend.
4. **Self-reported teamwork did not change.** After controlling for baseline scores, treatment and control students reported essentially the same teamwork, as did OKO users and controls.
5. **Achievement differences were positive but not significant.** After baseline adjustment, treatment students scored 1.40 RIT points higher on spring mathematics, short of the study's threshold.
6. **Students who actually used OKO showed larger gains.** Exploratory comparisons favored OKO users by 2.46 RIT points, but the gap shrank and lost significance once baseline differences were matched.
7. **AI can facilitate peer interaction without becoming the discussion partner.** OKO used speech and vision to prompt students to explain to one another rather than answering for them.

## A facilitator that keeps students talking
Collaborative mathematics depends on how students interact, not just on who sits together. Productive groups question, explain, and respond to one another's reasoning. Handheld consensus games had already shown that explaining disagreements raises learning (Roschelle et al., 2010). OKO adds a multimodal layer: speech recognition, large language models, and computer vision read students' talk, gestures, and attention, then decide whether to invite a quiet student, ask for reasoning, or offer a hint. The AI is meant to facilitate student-to-student talk, not join the group as a source of answers. That separates OKO from much recent [[generative-ai|generative AI]] work, where students query a chatbot directly and may interact with it more than with peers. The [[scaffolding]] here is deliberately light.

## What the classrooms looked like
Fieldwork ran from January through April 2026 in 11 schools in one Tennessee district. Teachers were randomized within school and grade blocks; control classrooms kept using Waggle, IXL, or Khan Academy. Observation notes and interviews with six treatment and three control teachers gave a consistent picture. Treatment students explained, corrected errors, tried several strategies, and turned to each other for help; control students were engaged but rarely discussed mathematics with one another. Teachers described students who seldom spoke in whole-class instruction participating more willingly. Participation was still uneven, and some groups slid into telling a peer to "just put" an answer. Teachers monitored and followed up more than they explained, a shift in [[teacher-role|teacher role]] that made room for student talk.

## Two measures of collaboration, two answers
OKO's own analytics suggested collaboration improved. Students' contributions were tagged for reasoning and reciprocity, averaged into weekly scores, and showed a small but reliable weekly gain. The Teamwork Scale for Youth told a different story: after baseline adjustment, treatment and control students reported the same post-study teamwork, and OKO users did not differ from controls. The authors read the gap as a measurement issue. Session scores sit close to the activity; the survey captures how students see themselves as collaborators in general. Repeated use may have taught the discourse moves the system rewards without shifting that self-image. They recommend validating system scores against human coding and adding measures nearer the task, such as brief [[self-report-measures|self-report measures]].

## Achievement: positive, not proven
The randomized comparison was the cleanest test and found no significant effect. After adjusting for winter scores and background, treatment students averaged 1.40 RIT points higher on spring MAP Growth and showed more excess growth, but neither difference reached the study's threshold. With few teachers the design was not fully powered, and implementation varied widely; teachers chose which students would use OKO, so only about half of those assigned did. Exploratory comparisons among actual users favored OKO users, while matching on baseline characteristics reduced the gap to a non-significant 1.72 RIT points. The direction is consistent; certainty depends on the analysis. These early [[math-education|mathematics education]] results warrant a larger trial and leave one question open: should OKO serve a whole class or targeted students?

## What this means for practice
- **Instructors.** Group students deliberately and watch for groups that slide into answer-giving; your role shifts toward noticing who is quiet and following up.
- **Educational technology developers.** Treat facilitation as a light-touch layer that prompts students to explain and respond, not a chatbot that supplies answers.
- **Curriculum designers.** Build consensus tasks around problems with plausible wrong answers, since disagreement starts the discussion.
- **Administrators.** Pilot before scaling: one short study in one district is early evidence of promise.

## Limitations
- One Tennessee district, mostly fifth-grade classrooms and 20 teachers, limits generalization and statistical power.
- Teachers selected which students used OKO, so user-level comparisons do not preserve randomization.
- System-generated collaboration scores were not validated against human coding of student talk.
- Observations were not designed for fine-grained discourse analysis, and scores may partly reflect familiarity with the activity.
- Achievement estimates were not statistically significant in the randomized comparison.

## Citation

Feng, M., Lee, M., Hsu, V., Miller, M., & Marston, T. J. (2026). [Exploring the Potential of Multimodal AI to Support Collaborative Mathematics Learning in Elementary Classrooms](https://doi.org/10.26300/es8v-j755) (EdWorkingPaper No. 26-1656). Annenberg Institute at Brown University.
