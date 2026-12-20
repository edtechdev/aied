---
title: "What Should Students of Machine Learning Still Learn?"
created: "2026-12-18T09:20:15-05:00"
updated: "2026-12-20T12:25:00-05:00"
type: article
authors: ["Frochte, J."]
venue: "arXiv preprint (cs.CY)"
published: "2026-12-17"
doi: "10.48550/arXiv.2612.28743"
source_url: "https://arxiv.org/abs/2612.28743"
evidence_context: educational
foundations: [ai-literacy, critical-thinking, curriculum-design, ai-education, agentic-ai]
technology: [llm, machine-learning]
assessment: [assessment, oral-assessment, evaluative-judgment]
methods: [qualitative-research]
discipline: [cs education]
level: [higher ed]
audience: [curriculum designers, instructors, researchers]
page_kind: [commentary]
research_method: [secondary analysis]
sources: ["raw/papers/frochte-ml-curriculum-census-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-18"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-18"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Frochte (2026) argues that because [[agentic-ai|AI agents]] can now carry out a [[machine-learning|machine-learning]] analysis from start to finish, introductory courses should teach less producing and more judging: setting the goal of an analysis, checking whether its result can be right, and answering for it. To establish a baseline, the paper reports a census of 224 introductory ML and AI modules at 134 public German institutions, coded from module handbooks written before agents were widely available. In 59% of the modules that name a product as an aim, no learning outcome asks students to evaluate or interpret a result, and comparing against a naive baseline appears as an outcome in no module. A quarter of modules require no practical work that students must pass. The paper closes with five design principles for lab work, including a [[higher-ed|university]]-provided common agent, passing tied to an oral discussion without it, and time for judging taken from routine steps the agent now handles.

## Key Findings

1. **Producing no longer needs to be the goal.** Applying methods is the most common stated outcome, yet agents now supply that work; understanding remains the basis for judging their output.
2. **Evaluation is rarely required.** In 59% of modules with a product as an aim, no outcome asks for evaluating or interpreting a result, even at the level of computing standard quality measures.
3. **Checking for errors is almost absent.** Comparing a result with a naive baseline is named as an outcome in no module, and overfitting in the outcomes of one.
4. **Goals go untaught.** Deriving the goal of an analysis from a practical need appears in 15% of programs, while 89% state requirements engineering for software.
5. **A quarter of modules lack binding practical work.** In 57 of 224 modules nothing obliges a student to produce work that could be checked or defended.
6. **The census leans to low-level actions.** Apply is the largest Bloom share, and appraising statements have a median share of 16% within a module.
7. **Five principles for labs.** Provide one agent for all students, make passing depend on a discussion without it, leave something the agent cannot supply, hand over goal-setting, and reclaim time for checking.

## The position and the census

The argument rests on two observations. First, an agent can deliver a complete analysis, but it is not necessarily correct: in a study of agents on data-science tasks most pipelines contained a methodological failure such as data leakage, and leakage went with better scores. Second, judging depends on understanding, because to check or defend a result one has to know why it looks the way it does. Frochte argues that producing shrinks as an **outcome** while producing as a **learning activity** stays, since students need a repertoire of methods and knowledge of when each fails. The pocket-calculator analogy makes the split concrete: hand calculation lost value, estimating a result gained value, and knowing what an integral is remained the basis; with an agent, checking weighs even more because the agent chooses steps and can be wrong on a correctly stated task.

## What the handbooks say

The census covered mandatory or core elective introductory modules on ML and AI at public German institutions, using descriptions dated up to 2024 so that they show the starting point before agents. Coding 1,890 learning-outcome statements by [[bloom-taxonomy|Bloom level]] and by kind of work (knowing, producing, appraising) gives 35% knowing, 29% producing, and 19% appraising, the rest non-specific. At the module level, 73% state that students apply a method, and 41% of statements sit at the apply level. The gap is in the check: of 224 modules, 203 name a product as an aim, and 120 of those say nothing about evaluating it. Only ten modules state the full path from formulating a problem through selecting a method to an evaluated result. In program handbooks, deriving an analysis goal appears in 24 of 157 programs, and only five modules ask students to defend their own solutions.

## What practical work would have to look like

Frochte derives five principles for labs and exercises with binding assignments. Provide the same agent to all students (D1), because an open lab otherwise lets each student's budget decide what tool they use and leaves nobody able to say who did the work. Make passing depend on a short discussion without the agent (D2), in which the student explains a baseline choice or the expected error on new data; the oral form already exists but its subject becomes the student's own work. Leave the student something the agent does not supply (D3), such as which information is available at prediction time or which naive baseline applies. Hand over the goal of the assignment step by step (D4), ending with a client's request in the client's own words. Take the time for judging from the routine steps the agent handles (D5), and make students explain, predict, and deliberately break the agent's code so the interaction is generative rather than passive. Because [[ai-education|AI education]] courses are usually graded by written examination, a module without required practical work first needs that work.

## What this means for practice

- **Curriculum designers.** Write explicit outcomes for checking a result, comparing it with a naive baseline, and estimating the error expected on new data.
- **Instructors.** Place lab assignments just beyond what the provided agent can do alone, and test this by letting the agent attempt the assignment and grading its output like a submission.
- **Instructors.** Base part of the grade on a short [[oral-assessment|oral defense]] of the student's own work, prepared from the submission itself.
- **Program leaders.** Give the goal-setting step a home somewhere in the program, since few programs teach it in the ML module.
- **Administrators.** Staff the oral discussions into the module workload, because judging takes time even when agents handle the routine steps.

## Limitations

- The census covers one country, Germany, though module descriptions follow a shared European Higher Education Area format; shares may not transfer elsewhere.
- Module descriptions state intentions, not what happens in classrooms, and the single-module shares depend on how outcomes were coded.
- The program-level keyword search gives lower bounds, since keyword matching can miss paraphrases.
- The position rests on assumptions that are not tested for ML: that judging requires understanding, that graduates will direct agents, and that agents cannot take over goal-setting or accountability.
- Claims about current agent capability carry a date, since agents change quickly.
- No empirical test of the five design principles is reported; the paper calls for them to be evaluated with agents and students.

## Citation

Frochte, J. (2026). [*What Should Students of Machine Learning Still Learn?*](https://arxiv.org/abs/2612.28743). arXiv:2612.28743.
