---
title: "Design and application of an AI- and AR-enhanced serious game for interactive learning in the Blue Calico Museum in China"
created: "2026-12-21T12:17:52-05:00"
updated: "2026-12-21T12:17:52-05:00"
published: "2026-04-11"
type: article
authors: ["Yulin Yan", "Jiajia Zhao", "Euitay Jung"]
venue: "Scientific Reports"
doi: "10.1038/s41598-026-45304-8"
source_url: "https://doi.org/10.1038/s41598-026-45304-8"
evidence_context: educational
page_kind: [evaluation, design case]
research_method: [experiment, design and evaluation study]
methods: [design-based-research, quantitative-research]
discipline: [arts education]
level: [higher ed, undergraduate]
audience: [instructors, researchers, educational technology developers]
pedagogy: [game-based-learning, self-regulated-learning]
technology: [generative-ai, virtual-and-augmented-reality]
assessment: [learning-gains]
sources: ["raw/papers/yan-design-application-enhanced-serious-game-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [ai-avatars-and-synthetic-instructors, assessment-validity, cognitive-load-theory, design-based-research, game-based-learning, generative-ai, learning-gains, quantitative-research, self-regulated-learning, self-report-measures, storytelling-in-education, virtual-and-augmented-reality]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Yan, Zhao and Jung (2026) report the design and field evaluation of DyeVerse, a museum-based serious game on the intangible heritage of Nantong blue calico. The work combined [[design-based-research]] with a [[quantitative-research]] comparison of 60 undergraduate students at the China Blue Calico Museum, who used either a full AI and augmented reality version or a basic version without intelligent functions and then completed knowledge tests and a user experience questionnaire. The full version paired [[virtual-and-augmented-reality|augmented reality]] pattern recognition and navigation with a [[generative-ai]] non-player character, "Master Wu", built on a large language model interface that answered visitor questions in natural language. The authors frame the task-driven, narrative structure as a [[game-based-learning]] environment that supports [[self-regulated-learning]]: players set goals, monitor progress through feedback and return to exhibits with new questions. Post-test [[learning-gains]] were substantially larger in the experimental group, and players rated interactivity, fun and usability higher. Immersion and emotional engagement moved only slightly, and no experience comparison reached statistical significance.

## Key Findings

1. The full AI and AR game produced substantially higher post-test knowledge scores than the comparison condition.
2. Baseline knowledge was equivalent across groups, so the post-test gap is unlikely to reflect prior understanding.
3. Improvement scores were positive in the experimental group and exactly zero in the control group.
4. Interactivity showed the clearest experience advantage, with the AI guide credited for keeping players engaged.
5. Fun and usability leaned toward the technology-rich version, while immersion and emotional engagement moved only slightly.
6. No experience comparison reached statistical significance, though one interactivity item came close.
7. Participants reported picking up cultural content incidentally from the tasks, and most would recommend the experience.

## How the game was built

DyeVerse was developed through preliminary research, system development, field testing and data analysis. The preliminary stage drew on literature, observation, interviews and a survey of 221 valid responses with a Cronbach's alpha of 0.702. Cultural elements covered pattern design, production techniques, regional folk culture, ecological symbolism and auspicious meaning.

The design mapped game mechanics to learning mechanics through the LM-GM framework. Players act as blue calico inheritors, work through three progressive levels and reconstruct a "Secret Manual of Blue Calico" by scanning patterns and tools with a phone camera. "Master Wu" serves as an [[ai-avatars-and-synthetic-instructors|AI guide]]: queries pass from the Unity client to a DeepSeek backend, with answers returned as text and voice, and [[storytelling-in-education|narrative]] framing sets tasks. The augmented reality layer uses Unity with the Vuforia SDK and recognition assets below 1.5 MB for lower-end devices. Five modules cover character creation, guidance, recognition, tasks and navigation on Android and iOS.

## What the trial measured

Sixty [[undergraduate-education|undergraduates]] (30 per group, average age 22, 20 males and 40 females) were randomly assigned. On the 10 multiple-choice knowledge items, the groups began at comparable levels: pre-test means of 4.20 and 4.47, t = -0.786, df = 58, p = 0.435, Cohen's d = -0.205. Afterwards the experimental group averaged 8.27 against 4.47 for the control, t = 12.133, p < 0.001, Cohen's d = 3.133, η2 = 0.717. Gain scores were 4.07 (SD 1.552) for the game group and 0.00 (SD 0.000) for the control, with the unequal-variance row reporting t = 14.350, df = 29.000 and Cohen's d = 3.709.

The questionnaire held 15 items in five three-item dimensions on a five-point scale. Means favored the game on fun (3.16 against 3.04), immersion (3.23 against 3.09), usability (3.58 against 3.35), interactivity (3.57 against 2.94) and emotional engagement (3.02 against 2.77). The largest item difference was item 12, about influencing the game, at p = 0.072; no dimension comparison is reported as significant. The abstract nevertheless claims significant advantages in interactive engagement and emotional identification that the item table does not support.

## Tensions and what the study adds

Three reporting problems qualify the headline effect. First, the control condition is described twice: as a basic game version without intelligent functions, and as a traditional museum visit. Second, the control post-test mean of 4.47 repeats its pre-test mean exactly and the improvement standard deviation is 0.000 across 30 participants, implying that no score changed, without discussion. Third, effect sizes above 3 on a 10-item test sit beside experience differences of a fraction of a point, and the questionnaire called the short version of the User Experience Questionnaire is analyzed as five three-item dimensions.

The design strengths are real: the LM-GM mapping makes each mechanic's learning intent explicit, the mobile stack avoids headset costs, and the deployment shows modest asset budgets can work. The authors themselves attribute modest immersion and emotional engagement to a goal-oriented structure that keeps players focused on task completion, and note weak repeat-use appeal and a risk of AI answers drifting from verified heritage facts.

## What this means for practice

- **Instructors.** Use the game as a task-based field assignment with pre-visit goals and a debrief that revisits scanned patterns.
- **Instructional designers.** Write the learning-to-game mechanic mapping before building, as the LM-GM table does.
- **Educational technology developers.** [[educational-technology-developers|Development teams]] should treat a phone-only build on Unity with Vuforia and a hosted language model keeps cost low, but cap recognition assets and route AI answers through cultural review.
- **Researchers.** Specify the control condition, vary the pre and post forms, add a delayed post-test and analyze interaction logs rather than [[self-report-measures|self-report]] scales alone.
- **Institutions.** Plan for repeat play and for older or less digitally fluent visitors, since scanning and dialogue impose a [[cognitive-load-theory|cognitive load]] the current interface does not address.

## Limitations

- The sample of 60 undergraduates from one local [[higher-ed|university]], averaging 22 years, limits generalization to families, older visitors and tourists.
- Testing reused the same 10 items on the same day, so [[assessment-validity|validity]] and long-term retention remain open.
- The zero-variance control group and the two descriptions of its condition are unexplained.
- Interview and behavioral data were collected, but interaction frequency, task dwell time and navigation paths were not analyzed.
- No costs, staffing or maintenance figures are reported, so affordability rests on the technical stack alone.

## Citation

Yan, Y., Zhao, J., & Jung, E. (2026). [Design and application of an AI- and AR-enhanced serious game for interactive learning in the Blue Calico Museum in China](https://doi.org/10.1038/s41598-026-45304-8). Scientific Reports, 16(1), 16903.
