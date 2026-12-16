---
title: "How do the cognitive and behavioral patterns of primary school students with high and low self-efficacy differ in human-AI collaborative mathematical modeling?"
created: "2026-12-16T10:16:27-05:00"
updated: "2026-12-16T10:16:27-05:00"
type: article
published: "2026-12-14"
authors: ["Zhou, M.", "Shang, X.", "Niyazi, X.", "Wang, Y.", "Yang, X.", "Jia, Y."]
venue: "Frontiers in Psychology, 17, 2012687"
doi: "10.3389/fpsyg.2026.2012687"
source_url: "https://doi.org/10.3389/fpsyg.2026.2012687"
sources: ['raw/papers/zhou-self-efficacy-human-ai-mathematical-modeling-2026.md']
confidence: medium
evidence_context: educational
page_kind: [evaluation]
research_method: [network analysis]
audience: [instructors, researchers, educational technology developers]
level: [primary education, k 12]
discipline: [math education]
technology: [intelligent-tutoring, generative-ai, llm, learning-analytics]
pedagogy: [scaffolding, self-efficacy, metacognition, help-seeking]
assessment: [learning-gains]
methods: [quantitative-research, network-analysis]
foundations: [human-ai-collaboration]
institutions: []
ethics: []
contributors: [editor]
source_depth: full text
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-16"
    agent: hermes-agent
---

> **Synthesis:** Zhou et al. (2026) ask how fifth graders with high and low [[self-efficacy|self-efficacy]] differ in cognition and interaction when a chatbot supports a mathematical modeling task. In one session at a public primary school in western China, 108 students solved a single modeling problem alone for 15 minutes and then worked with a Socratic chatbot built to give hints rather than answers. The authors compared the top and bottom scoring groups on a self-efficacy sources scale and analyzed their dialogue logs with [[network-analysis|epistemic network analysis]] and lag sequence analysis. High scorers' cognitive networks tied partial model construction to correct solutions, and their sequences moved between proposing ideas, monitoring, challenging the bot, and [[help-seeking|help-seeking]]. Low scorers' networks clustered around incomplete comprehension and incorrect models, and their sequences centered on emotional expression, clarification, and agreement. Both groups received the same [[scaffolding|scaffolding]]; they differed in how they organized it into their own regulation. The single-session comparison of extreme groups describes association, not what self-efficacy or the chatbot caused.

## Key Findings

1. **High scorers tied model construction to correct solutions.** Their networks joined partial models to complete solutions; low scorers' networks gathered around incomplete comprehension and incorrect models.
2. **Both groups worked on modeling, but organized it differently.** Relationship construction and model solving dominated both; the contrast lay in which elements they connected and how strongly.
3. **High scorers cycled through monitoring, challenge, and help.** Their sequences ran from metacognitive regulation to critical challenge and then help-seeking, with a loop between proposals and monitoring.
4. **Low scorers cycled through emotion, help, clarification, and agreement.** Expressing emotion and seeking help were tightly linked; clarifying the chatbot's reply was often followed by accepting it.
5. **The same chatbot played different roles.** High scorers used it to test and revise models; low scorers used it mainly for immediate explanations, confirmation, and reassurance.
6. **The group contrast is descriptive, not causal.** The networks separated sharply, but the sequence findings were exploratory within-group patterns, and the design could not test causes.

## How the study was run

The study ran from June to November 2025 in a public [[primary-education|primary school]] in western China. Of 114 fifth graders, 108 had complete chatbot logs. Each solved one modeling problem from the fifth-grade [[math-education|mathematics]] curriculum, working alone for 15 minutes and then with a chatbot for 20 minutes. The chatbot ran on ByteDance's Coze Space platform (Doubao-Seed-1.6) and used [[socratic-method|Socratic questioning]]: stage-specific prompts, no direct answers, and a neutral tone.

Self-efficacy came from the Student Math Self-Efficacy Sources Scale, covering mastery experience, vicarious experience, social persuasion, and physiological state (internal consistency 0.86). Students were split at the mean plus or minus half a standard deviation into high (n = 41), middle (n = 36), and low (n = 31) groups; the middle group was dropped. Utterances were coded for 13 cognitive nodes and seven behaviors; agreement was 0.806 for cognitive codes and 0.833 for behavioral codes.

## What the cognitive networks showed

Epistemic network analysis put the groups on opposite sides of the first axis (t(49.37) = 5.32, p < .001, Cohen's d = 1.34). High scorers' strongest connections involved partial model construction (B3), failed solving (C0), and complete, correct solving (C1), with a strong B3–C1 link. Low scorers' networks involved understanding the task without analyzing relationships (A1), failing to build connections (B0), attempting but misconstructing a model (B2), and failed solving (C0); higher-level nodes sat amid early-comprehension and error nodes. For the authors, the difference is organizational: high scorers kept building, solving, and revising in one working cluster.

## What the interaction sequences showed

Lag sequence analysis found a monitoring loop in the high group: initiated statement and metacognitive regulation ran both ways (IS ↔ MR), regulation led to critical challenge and then help-seeking (MR → CC → HS), and critical challenge and clarification response repeated. The low group's strongest chain ran among emotional expression, help-seeking, and critical challenge (EE ↔ HS ↔ CC), with emotion–help strongest; clarification was followed by acceptance and agreement (CR → AA, AA → AA). The authors caution that these are within-group patterns: MR → CC and CC → CC reached the adjusted-residual threshold only in the high group, which does not establish a between-group difference.

## What the pattern suggests, and what it cannot show

High self-efficacy was associated with keeping construction, solving, and revision active together and treating an error as something to investigate. Low self-efficacy was associated with using the chatbot for immediate explanation and confirmation, which eased uncertainty without a sustained revision cycle.

Students were grouped by a scale of self-efficacy sources, not task-specific modeling confidence, and only extreme bands were compared. With no non-chatbot condition or prior mathematics measure, the authors call for fading scaffolds and describe the patterns as associations. In [[human-ai-collaboration|human-AI collaboration]], the signal after an explanation is whether the student proposes or checks something; a quick "I see" followed by agreement suggests the exchange closed.

## What this means for practice

- **Instructors.** After a chatbot explains a step, ask the student to restate or test it rather than accept "I see"; when a student proposes a model and asks for a check, let them keep the lead.
- **Instructional designers.** Require a prediction or check before the hint, so low-confidence students do not settle into clarification-then-acceptance routines.
- **Educational technology developers.** Treat repeated clarification followed by agreement as a signal to prompt a concrete next step, not to explain again.
- **Researchers.** Test group differences directly, and include the middle band and a non-chatbot condition in follow-ups.

## Limitations

- Self-efficacy was measured as sources, not task-specific modeling confidence; grouping compared only extreme bands and dropped 36 students.
- One school, one session, one task, 108 students; no baseline mathematics measure, no controls for digital literacy or prior AI use, and no non-chatbot condition.
- The ENA axes explained 5.85% and 13.53% of variance; lag sequence analysis tested many transitions without family-wise error control.
- Logs capture talk with the chatbot, not learning or final model quality, so no learning or transfer claim follows.

## Citation

Zhou, M., Shang, X., Niyazi, X., Wang, Y., Yang, X., & Jia, Y. (2026). [*How do the cognitive and behavioral patterns of primary school students with high and low self-efficacy differ in human-AI collaborative mathematical modeling?*](https://doi.org/10.3389/fpsyg.2026.2012687). Frontiers in Psychology, 17, 2012687.
