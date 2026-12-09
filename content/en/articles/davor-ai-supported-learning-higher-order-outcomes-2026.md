---
title: "Artificial intelligence-supported learning and higher-order cognitive outcomes: the mediating role of metacognitive self-regulation"
doi: "10.3389/feduc.2026.1855869"
created: "2026-09-23T12:30:00-04:00"
updated: "2026-09-23T13:15:00-04:00"
type: article
pedagogy: [metacognition, self-regulated-learning, scaffolding, problem-solving]
foundations: [cognitive-offloading, critical-thinking, ai-literacy]
technology: [generative-ai]
assessment: [self-report-measures]
methods: [quantitative-research]
ethics: [global-south]
audience: [researchers, instructors]
level: [higher ed]
research_method: [survey, structural equation modeling]
page_kind: [evaluation]
sources: ['raw/papers/davor-ai-supported-learning-higher-order-outcomes-2026.md']
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash
    role: drafting
    date: "2026-09-23"
    agent: hermes-agent
reviewed_by: [editor]

---

> **Synthesis:** Davor, Larbi, and Boateng (2026) ask whether the educational value of AI-supported learning lies in how students engage with AI rather than in the presence of the tool. Surveying 533 university students in Ghana and estimating a structural equation model with bias-corrected bootstrapping in AMOS, the authors model three interaction mechanisms: AI task [[scaffolding|scaffolding]], AI verification literacy, and [[cognitive-offloading|cognitive offloading]] tendency, with [[metacognition|metacognitive self-regulation]] as mediator. AI task scaffolding positively predicted both [[critical-thinking|critical thinking]] and [[problem-solving|technical problem-solving]], while a tendency to offload thinking onto the tool strongly predicted lower scores on both and lower metacognitive self-regulation. AI verification literacy had no significant direct effect on either outcome but showed significant indirect effects through metacognitive self-regulation, a full mediation pattern. The model explained 51.7% of the variance in critical thinking and 50.8% in technical problem-solving. The authors frame this as a duality: AI can strengthen higher-order thinking through structured guidance, or weaken it when learners delegate reasoning to the system.

## Key Findings

- **AI task scaffolding was positively associated with both outcomes.** Scaffolded tasks went with higher critical thinking and higher technical problem-solving, and also with somewhat better metacognitive self-regulation.
- **Cognitive offloading predicted the reverse.** Delegating thinking to AI was associated with lower critical thinking, lower technical problem-solving, and lower metacognitive self-regulation.
- **AI verification literacy had no direct effect.** It predicted neither critical thinking nor technical problem-solving on its own, though it did predict better metacognitive self-regulation.
- **All six hypothesized indirect paths were significant.** Every hypothesized route through metacognitive self-regulation held up under bootstrapped testing, which is how scaffolding, offloading and verification literacy reach the two outcomes.
- **The model explained substantial outcome variance.** It accounted for about half the variance in each outcome and about a third of the variance in metacognitive self-regulation, and the measurement model fit the data closely.

## What the study tested

This cross-sectional, [[quantitative-research|quantitative]] study surveyed 533 university students in Ghana, a setting of rapid [[generative-ai|generative AI]] adoption in West African [[higher-ed|higher education]]. The authors step away from perception-based, technology-acceptance models and instead specify a process model in which three forms of [[student-ai-interaction|AI interaction]] predict two higher-order cognitive outcomes through one regulatory mechanism. AI task scaffolding is defined as the extent to which an AI system breaks complex processes into simpler steps; AI verification literacy as the learner's capacity to question, assess, and validate AI-generated information; and cognitive offloading tendency as the habit of delegating cognitive processes to AI rather than reasoning independently. Paths were estimated with structural equation modeling in AMOS (version 23) using bias-corrected bootstrapping with 5,000 resamples. The measurement model held up, with Cronbach's alpha values from .801 to .924 and HTMT ratios between 0.514 and 0.755.

## Scaffolding helps, offloading hurts

The clearest signal is directional. When AI structured the task, students reported more [[critical-thinking|critical thinking]] and better [[problem-solving|technical problem-solving]], suggesting that well-designed AI scaffolding promotes active [[cognitive-psychology|cognitive processing]] rather than mere task completion. The effect on metacognitive self-regulation was real but modest (.102), and the authors are explicit about the limit: scaffolding alone is probably insufficient to build strong regulatory habits, since prior metacognitive ability, motivation, and [[self-efficacy|self-efficacy]] also shape how students plan, monitor, and evaluate their work. The reverse pathway is steeper. Cognitive offloading was the strongest negative predictor in the model and also depressed metacognitive self-regulation, which the authors treat as a structural constraint on cognitive development rather than a harmless study preference. All measures were [[self-report-measures|self-reported]], not objective tests.

## Why verification literacy needs metacognition

The most theoretically interesting result concerns [[ai-literacy|AI verification literacy]]. Questioning and validating AI output did not, on its own, predict higher critical thinking or problem-solving in this sample. It mattered only through metacognitive self-regulation, a full mediation pattern the authors call a metacognitive activation mechanism. The practical reading is that teaching students to fact-check AI is not enough by itself, since evaluative habits pay off when embedded in planning, monitoring, and [[reflection|reflection]] during the task. The authors conclude that cognitive gains depend on regulatory engagement rather than on AI use as such, so systems and assignments should prompt students to justify reasoning and track their own understanding rather than simply verify outputs after the fact.

## What this means for practice

- **Instructors.** Design the task, not the ban. Where AI scaffolds a task, breaking a complex problem into steps and [[prompt-engineering|prompting]] reasoning at each stage, students reported higher [[critical-thinking|critical thinking]] and [[problem-solving|problem-solving]]; where the prevailing habit is delegation, the coefficients run the other way.
- **Instructors.** Require the reasoning, not just the product. Tasks that ask learners to justify their reasoning, show intermediate steps, and [[evaluative-judgment|evaluate]] AI output before accepting it move cognitive work back onto the student, while tasks that reward only the finished product invite [[cognitive-offloading|offloading]] and erode [[self-regulated-learning|self-regulation]].
- **Instructors.** Build in planning, monitoring and reflection. Because verification literacy mattered only through [[metacognition|metacognitive self-regulation]], instructors should design prompts and checkpoints for each, and assess the process as well as the artifact.
- **Program designers.** Target regulation in AI-literacy programs, not tool fluency alone. The authors' institutional recommendation is specific: aim [[metacognition|regulation]] and [[self-regulated-learning|self-regulated learning]] work at students rather than training more tool features.

## Limitations

- **Cross-sectional design, so association rather than causation.** The model supports statistical relationships between scaffolding, offloading and outcomes, not causal claims about what changed them.
- **All six constructs were self-reported**, leaving social desirability and response inflation possible, and the outcomes capture perceived rather than demonstrated critical thinking and problem-solving.
- **A single national sample of Ghanaian university students**, so extension to other countries, systems and cultures needs caution; the authors call for cross-context validation alongside attention to fairness, bias and privacy.

## Citation

Davor, I., Larbi, E., & Boateng, F. O. (2026). [*Artificial intelligence-supported learning and higher-order cognitive outcomes: the mediating role of metacognitive self-regulation*](https://doi.org/10.3389/feduc.2026.1855869). Frontiers in Education, 11.
