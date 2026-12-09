---
title: "MarlenAI: An Agentic Development Environment for Extended Reality and Creative Coding in Higher Education"
created: "2026-12-05T10:40:00-05:00"
updated: "2026-12-05T20:30:00-05:00"
type: article
evidence_context: educational
page_kind: [design case]
research_method: [system development, user study]
level: [higher ed]
audience: [educational technology developers, instructors, researchers]
technology: [llm, generative-ai, pedagogical-agent, virtual-and-augmented-reality]
pedagogy: [creativity, project-based-learning]
confidence: medium
sources: ['raw/papers/palazuelos-marlenai-xr-creative-coding-2026.md']
source_url: "https://doi.org/10.3390/mti10120130"
doi: "10.3390/mti10120130"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-05"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers, links]
---

> **Synthesis:** Palazuelos-Alvarado and colleagues (2026) describe MarlenAI, a browser-based development environment for [[virtual-and-augmented-reality|extended reality]] and creative coding that bundles a code editor, live graphics preview and a Copilot-style chat agent into one page that runs client-side. Their field study followed 40 [[undergraduate-education|undergraduate]] [[cs-education|computer science]] students through ten weeks of a computer graphics course, using a combined technology-acceptance and [[usability-research|usability]] questionnaire. [[technology-acceptance-model|Perceived usefulness]] averaged 4.42 out of 5, ease of use 4.55 and intention to use 4.39, and the system scored 81.44 on the System Usability Scale, an A on the Sauro-Lewis curved scale. The authors are direct that this measures perception rather than learning: no outcome data were collected, the students were theirs, and the ratings arrived after grades were known.

## Key Findings

1. **Students rated it useful and easy to use.** Means on the five-point acceptance scale were 4.42 for perceived usefulness, 4.55 for ease of use and 4.39 for intention to use, across 40 undergraduates after ten weeks.
2. **Usability landed in the top decile.** The System Usability Scale mean was 81.44 with a standard deviation of 14.1, which the authors place at grade A and near the 90th percentile of the instrument's normative database.
3. **Usefulness carried the path to intention.** In an exploratory PLS-SEM model, perceived usefulness was associated with attitude and with intention to use, consistent with the technology-acceptance model the study adopted.
4. **The environment removes installation as a barrier.** Everything runs in the browser from a template, including compilation and a live preview across Three.js and p5.js, which matters for a course where setup time competes with studio time.
5. **The agent is embedded, not bolted on.** The chat agent sits beside the editor and the preview, so a student can ask about code and see the result render without switching tools, the same integrated-workflow pattern other studies report students valuing.
6. **Nothing here measures learning.** The study records what participants said about the system, not what they built, retained or transferred, and the authors list that first among their limitations.
7. **The design is reproducible.** The architecture is client-side and template-driven, which is what makes it a design contribution rather than a product report.

## What the system is

MarlenAI is a web application that starts a project from a template targeting a rendering engine, Three.js for 3D or p5.js for 2D creative coding, and provides file handling, compilation, a live graphics preview and an AI chat agent in a single interface. The agent is conversational: a student pastes code or describes an error and receives an explanation or a suggested change in the same window where the result appears.

The architectural choice that matters pedagogically is that it runs client-side. Nothing is installed, so a lab machine, a loaner laptop or a browser on a home computer behaves the same, and the gap between "I have an idea" and "I can see it render" is one click. For [[virtual-and-augmented-reality|XR]] teaching, where toolchain setup is a known attrition point, that is the contribution.

## What the study measured

Forty undergraduate computer science students used the environment for ten weeks in a computer graphics course, completing 2D and 3D [[creativity|creative coding]] projects. At the end they completed a questionnaire combining the Technology Acceptance Model constructs with the System Usability Scale, and the authors estimated an exploratory path model by partial least squares.

The results are uniformly positive and the authors treat them accordingly. They note that they built the system and taught the course, that the questionnaire was administered after students had presented projects and received grades, that it carried no weight in any grade, and that use of the built-in agent was not logged, so the study cannot say how much any student used it or which model they chose. That list is unusually candid for a design paper and it bounds what the numbers can support: this is a usability result from a friendly population.

## Why it still counts as evidence

Design research in this corpus often has to establish that a tool is usable before anyone can ask whether it teaches. MarlenAI's contribution is the demonstration that a full creative-coding environment with an embedded agent can run in a browser at a usability level students rate highly, which is a precondition for the harder study. The gap the paper leaves is the one its own limitations name: whether students who use the agent build the same understanding of graphics pipelines as students who debug unaided, and whether the agent's presence changes what they attempt.

That question is the same one the [[intelligent-tutoring|tutoring]] and offloading literature keeps arriving at from other directions, and this study does not answer it. It supplies a platform on which it could be asked.

## What this means for practice

- **Educational technology developers.** Keep the agent inside the same surface as the output: the usability result depends on the preview and the chat sharing a window, not on the model.
- **Instructors.** Adopt a browser-based environment where lab setup is the bottleneck, but log agent use if you want to know what it changed; this study could not.
- **Researchers.** Pair a TAM and SUS administration with a build-quality or transfer measure before claiming a learning effect, and survey before grades are released.
- **Administrators.** Treat a usability score as a procurement input rather than an outcome; it says the tool is usable, not that the course now teaches more.

## Limitations

- Perception only: no measure of what students built, retained or transferred, and no comparison group.
- One course, one institution, 40 students, taught by the system's own authors.
- Questionnaire administered after exams and grades, with no grade weight, which invites a courtesy effect the authors acknowledge.
- Agent use was not logged, so the study cannot relate outcomes to how much the tool was used or which model was selected.
- The path model is exploratory and small-sample, with no holdout sample.

## Citation

Palazuelos-Alvarado, S. A., Barrón-Estrada, M. L., Zatarain-Cabada, R., Bátiz-Beltrán, V. M., & Ibáñez Espiga, M. B. (2026). [MarlenAI: An Agentic Development Environment for Extended Reality and Creative Coding in Higher Education](https://doi.org/10.3390/mti10120130). *Multimodal Technologies and Interaction, 10*, 130. https://doi.org/10.3390/mti10120130
