---
title: "Exploring the impact of ChatGPT on college students’ mathematical creativity: A quasi-experimental study"
created: "2026-12-20T04:38:46-05:00"
updated: "2026-12-20T12:25:00-05:00"
published: "2026-05-28"
type: article
authors: ["Liu, Z.", "Li, G.", "Zuo, H.", "Lu, Y.", "Feng, J."]
venue: "Australasian Journal of Educational Technology"
doi: "10.14742/ajet.10564"
source_url: "https://doi.org/10.14742/ajet.10564"
evidence_context: educational
page_kind: [evaluation]
research_method: [quasi-experiment]
methods: [quantitative-research]
discipline: [math education]
level: [higher ed]
audience: [instructors, researchers]
pedagogy: [creativity, self-efficacy, motivation, metacognition]
technology: [generative-ai]
sources: ["raw/papers/liu-chatgpt-mathematical-creativity-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [cognitive-offloading, creativity, generative-ai, higher-ed, math-education, metacognition, motivation, prompt-engineering, regulation, self-assessment, self-efficacy, student-ai-interaction, undergraduate-education]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Liu et al. (2026) asked whether using [[generative-ai|ChatGPT]] changes what [[higher-ed|college students]] produce on open-ended mathematical creativity tasks, and whether it also changes the confidence and [[self-assessment|self-evaluation]] that surround that work. The quasi-experiment compared 124 [[undergraduate-education|undergraduates]] who solved four geometry tasks with ChatGPT against peers who solved them with paper and pencil, and it measured [[creativity]] as fluency, flexibility and originality. Students with ChatGPT produced more varied, more numerous and rarer solutions, reported higher [[self-efficacy]] and [[motivation|interest]], and rated the task as easier and less effortful. The gains came with a calibration problem: within the ChatGPT group, self-ratings of performance bore no relationship to actual scores, and students who found the tool more useful tended to overestimate their work more. The between-group test of self-evaluation bias was not significant, so the overconfidence claim rests on exploratory correlations rather than a confirmed group difference. The authors read this through hybrid human–[[regulation|AI regulation]]: co-creation raises demands on [[metacognition]] even as it improves the product.

## Key Findings

1. **ChatGPT use raised all three creativity scores.** Solutions produced with the tool scored higher on flexibility, fluency and originality, with the strongest effects on the first two; prior ChatGPT experience did not change the picture.
2. **Students felt more confident with the tool.** Self-efficacy for solving the task was higher in the ChatGPT group, and the same students rated their confidence higher when working with ChatGPT than without it.
3. **Confidence did not track performance.** In the ChatGPT group, self-efficacy was barely related to solution scores, and self-evaluations were unrelated to actual creativity.
4. **The overestimation claim is weaker than the headline.** The bias index did not differ significantly between groups; the evidence for poorer calibration comes from exploratory correlations, including a link between perceived usefulness and overestimation.
5. **The task felt easier, not harder.** Students with ChatGPT rated the task more interesting, less difficult and less demanding of mental effort.
6. **Prior experience did not matter.** Whether students had used ChatGPT before was unrelated to creativity, self-efficacy or any of the perceptual measures.
7. **They took longer, not less time.** Students with ChatGPT averaged 72 minutes on the task, longer than the control group, so lower perceived effort coincided with more time on task.

## What the task measured and what changed

Creativity was measured with four adapted open-ended geometry tasks scored for flexibility (number of answer categories), fluency (correct answers per category) and originality (rarity), with inter-rater agreement between 0.83 and 0.90. The experimental group worked from a structured prompt set covering multiple solutions, varied side lengths, task reminders, error-checking and shape combinations, so the comparison was structured human–AI co-creation versus unsupported solo work in [[math-education]]. The authors acknowledge that a third condition using human-delivered prompts would have isolated the AI effect more cleanly.

Controlling for prior ChatGPT experience, the tool produced large gains in flexibility and fluency and a smaller gain in originality. The means show the contrast: flexibility 15.12 versus 12.50, fluency 29.25 versus 23.73, originality 4.82 versus 3.78. Prior experience had no effect on any of the three scores. The authors frame the result as evidence about a particular kind of [[prompt-engineering|prompted]] co-creation, not mathematical creativity in general.

## Confidence, calibration and the metacognitive cost

Students using ChatGPT reported higher self-efficacy, and the same students were more confident with the tool than without it. The more interesting result concerns judgment. The bias index, which compares self-evaluation with scored performance, showed no significant difference between groups on flexibility, fluency or originality. Within the ChatGPT group, however, self-evaluations were essentially unrelated to actual scores, perceived usefulness was unrelated to performance, and perceived usefulness was positively associated with overestimation. Read together, the correlations suggest that students who leaned on the tool judged their work more generously without producing more. The authors connect this to hybrid human–AI regulation: co-creation demands monitoring, verification and self-assessment, and the tool may reduce the very Self-Assessment that keeps performance and confidence aligned. Because the correlations are cross-sectional and the group comparison null, the direction and size of the effect remain open.

## A lighter task that took longer

The subjective picture was favorable: interest was 81.17 in the ChatGPT group against 73.27 in the control group, perceived difficulty was 68.65 against 75.94, and invested mental effort was 69.92 against 79.14 on 100-point scales. Yet sessions ran 72 minutes on average (standard deviation 7) with ChatGPT against 60 minutes (standard deviation 5) without it. The authors note that more time gives more opportunity to generate and refine solutions, and they did not model time as a covariate. The effort finding is therefore ambiguous: students felt they worked less hard while spending longer, which could reflect [[cognitive-offloading|offloaded]] effort, a more iterative [[student-ai-interaction|interaction]], or both. They rated the tool's usefulness at 65.40 on the same 100-point scale.

## What this means for practice

- **Instructors.** Adopt a "humans first, ChatGPT second" workflow: students produce an initial solution alone, then use the tool to refine it and must explain what changed and why.
- **Instructional designers.** Assess the process, not just the product. Collecting pre- and post-AI versions and prompting logs distinguishes creative iteration from acceptance of generated output.
- **Educational technology developers.** Build self-monitoring into the interface, through prompt-revision dashboards, reflective prompts and a tiered mode giving novices more structure than experienced users.
- **Researchers.** Treat overestimation as a hypothesis; measuring calibration directly, with time on task recorded, would show whether co-creation misleads self-judgment.
- **Administrators.** Embed AI literacy work on evaluating outputs and reflecting on co-creation in existing courses rather than treating tool access as the intervention.

## Limitations

- The paper calls itself quasi-experimental yet states that students were randomly assigned to conditions; the design is ambiguous as reported.
- There was no group that received the structured prompts without ChatGPT, so the prompt support and the AI are confounded.
- Tasks were geometry-only, the setting was one Chinese university, and volunteers earned credit, inviting self-selection.
- Students with ChatGPT worked longer on average (72 against 60 minutes), and time was not modeled as a covariate.
- The overconfidence conclusion rests on exploratory within-group correlations; the bias index did not differ between groups.
- Prior ChatGPT experience was a single five-point item, and the authors note that unmeasured beliefs and motivation may explain group differences.

## Citation

Liu, Z., Li, G., Zuo, H., Lu, Y., & Feng, J. (2026). [Exploring the impact of ChatGPT on college students’ mathematical creativity: A quasi-experimental study](https://doi.org/10.14742/ajet.10564). *Australasian Journal of Educational Technology, 42*(2), 39–59.
