---
title: "Enhancing digital art education with artificial intelligence: A case study of learning with AI in a computational art module"
created: "2026-11-30T08:13:28-05:00"
updated: "2026-11-30T08:13:28-05:00"
type: article
authors: ["Leng, T."]
published: "2026"
venue: "Developing Academic Practice, April 2026"
source_url: https://doi.org/10.3828/dap.2026.12
doi: "10.3828/dap.2026.12"
sources: ['raw/papers/leng-digital-art-education-computational-art-module-2026.md']
source_depth: full text
confidence: high
evidence_context: educational
research_method: [case study, quasi-experiment, survey]
page_kind: [implementation, evaluation]
level: [undergraduate]
audience: [instructors, curriculum designers, educational technology developers, researchers]
discipline: [arts education]
technology: [generative-ai, machine-learning, multimodal]
assessment: [peer-assessment, authentic-assessment]
methods: [mixed-methods-research]
foundations: [curriculum-design, learning-design]
ethics: []
connected_concepts: [arts-and-media-education, project-based-learning, creativity, generative-ai, ai-literacy, learning-design, assessment-validity]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-11-30"
    agent: hermes-agent
---

> **Synthesis:** Leng's case study compares two versions of one Year 3 computational art module for fifty-seven digital media arts students at Xi'an Jiaotong–Liverpool University: six of the twelve existing production groups were taught to build [[generative-ai|generative AI]] into their project work, six were told to use traditional methods, and every group worked to one brief and one set of marking criteria. No marks comparison is reported. The post-project survey found that approximately 70% said AI let them focus less on repetitive tasks, and a majority rated Stable Diffusion inside TouchDesigner more intuitive than the generative systems they already knew. The contribution is a teachable [[learning-design|framework]] for embedding a model inside an existing visual programming environment, not evidence that AI raised attainment.

[[arts-and-media-education|Digital art education]] is now organized around tools that are replaced faster than a degree can be revised. The paper cites Foster's observation that diffusion models have displaced GANs as the default for visual generation, which means a technical unit can teach a canonical method that is already obsolete by the time its first cohort graduates. A studio module therefore has to decide where the model sits: as a separate topic taught alongside practice, or as a component inside the pipeline students already build in.

## Key Findings

- **The unit of assignment was the group, not the student.** Fifty-seven Year 3 digital media arts students worked in twelve existing production groups of four or five, and the groups were randomly assigned six to the test condition and six to the control. Because the groups pre-existed and individuals were not assigned, the author describes the design as quasi-experimental.
- **No marks comparison appears in the paper.** The abstract states that assessment results indicate AI improved student outcomes, but the results section reports only survey distributions. No project scores, rubric totals, or test-versus-control comparison of work is presented, so the outcome claim is the author's inference rather than a reported finding.
- **Both conditions rated the project about equally demanding.** In the test group, 21% found the project very complex, 45% moderately complex, and 24% slightly complex; in the control group the corresponding figures were 27%, 55%, and 18%, with no student in either group choosing either extreme. The distributions are close, and the author reads that as evidence that the marking criteria were fair to both conditions.
- **The benefit students named was relief from repetitive work.** Approximately 70% agreed that AI enabled them to focus less on repetitive tasks (3% always, 13% often, 53% sometimes), which is a self-report about workflow rather than a measure of time saved or of better work.
- **The embedded model was rated more intuitive by a majority, not by consensus.** Asked to compare Stable Diffusion inside TouchDesigner with the traditional generative systems they had learned, 13% strongly agreed and 45% agreed it was more intuitive, 38% were neutral, 3% disagreed, and none strongly disagreed.
- **Prior exposure was uneven and the repertoire was wide.** Approximately 55% of students in both groups reported using AI image-generation tools always, often, or sometimes before the module, while 45% reported seldom or never. During the module students worked across seven modes: image generation, chatbots, audio generation, 3D model generation, code generation, pose recognition, and facial analysis, with image generation and chatbots the most frequent.

## Two workflows, one brief

The comparison the module actually ran is between two ways of doing the same [[project-based-learning|project-based assessment]]. Every group received the same assessment brief and the same three marking criteria: technical execution, aesthetic quality, and peer review of participation, leadership, and communication. The only designed difference was instruction. The test groups were encouraged and taught to integrate AI into their development; the control groups were told to use traditional methods. That makes AI a route through the assignment rather than an additional subject, and it means the study cannot separate the effect of the tools from the effect of being told the tools were welcome.

The shared platform was TouchDesigner, a node-based visual programming environment whose Python scripting makes a model callable from inside a patch. The same adaptable framework was set up for both conditions, with AI integration intended for the test groups. Students processed visual data and signals, simulated 2D and 3D effects, and built interactive interfaces while learning generative algorithm topics. Assessment included peer review of group process, and the analysis stays at the level of group and cohort reports rather than individual scores, leaving the group an unexamined source of variance.

## A framework meant to be replaced

The pedagogical bet is that students should meet a model as a component with inputs, outputs, and failure modes rather than as a service that produces answers. The workshop on text-to-image generation was built around that idea. Students generated images from the proposition "the watermelon is not here" and were asked to treat the [[creativity|creative]] interest as residing in the glitches produced by absence and negation rather than in a clean translation of text into image. That exercise teaches the limits of literal interpretation by making the model fail in a way students can see and discuss.

The second half made the pipeline concrete: a pre-built Stable Diffusion component inside TouchDesigner processed each frame from a video camera feed under the guidance of a text prompt, with the framework handling the mixing of textual and visual data, the local embedding of the model, and the image-processing steps. The design choice that matters for [[ai-literacy|AI literacy]] is the pre-built component. Students did not have to assemble an inference stack, so the technical effort went into what the model did to their material. The author links this arrangement to the similar complexity ratings across conditions, though the survey measures perception, not the work students did.

## What a post-project survey can establish

The survey ran after the projects were assessed, used a five-point agreement scale, and added short-answer items. It can describe how students experienced the module; it cannot show what they learned. There is no baseline measure of skill or prior project work, no validated instrument, and no reliability reported for items presented one distribution at a time. The qualitative material is illustrative: one student described pairing AI with data-processing tools and interface elements inside the visual programming environment; another described using AI to automate parts of research and development for the presentation and the project. Neither speaks to quality of output.

The author is candid that fifty-seven students across twelve groups, in one module at one university, make this a pilot rather than a generalizable result. Read against the abstract, the gap is instructive: "most student groups" incorporating AI into research and development is asserted without a count, and improved outcomes are asserted without marks. For [[assessment-validity|assessment validity]], the module had an unusually clean chance to test that claim, since identical criteria and marked projects were already in place. The marks went unanalyzed, so the strongest evidence remains satisfaction with the workflow and with the tool's usability.

## What this means for practice

- **Instructors.** Teach the model where students already work, as a component inside their existing environment with defined inputs and observable failure modes, rather than as a separate unit on AI tools.
- **Curriculum designers.** Fix the AI-free baseline before adding AI to a brief. Identical criteria across conditions are what make a comparison possible later, and that decision belongs in the brief, not in the analysis.
- **Educational technology developers.** Ship a working component and a prompt designed to fail interestingly. Local embedding and a pre-built node removed setup cost that would otherwise have consumed studio time.
- **Assessment designers.** Decide in advance which marks would demonstrate the outcome you intend to claim, and collect them; a module that already marks every project can record the comparison at almost no additional cost.
- **Researchers.** Randomize and analyze at the level of the group when the course is organized in groups, and report how many groups did what, since an unquantified "most groups" cannot be checked.

## Limitations

- The study covers one module, one institution, and one cohort of fifty-seven Year 3 students, and the author presents it as a pilot, not a generalizable finding.
- No marks, rubric scores, or baseline work are reported, so nothing in the paper establishes a learning or attainment difference between conditions.
- The instructor designed and taught both conditions, and no blinding or independent rating of project quality is described.
- Randomization used intact production groups, so pre-existing group dynamics and composition remain uncontrolled, and with six groups per condition the number of independent units is small.
- The control condition is defined only as "traditional methods", and about half had used AI image generation before the module, so the contrast is instructional encouragement, not access.

## Citation

Leng, T. (2026). [*Enhancing digital art education with artificial intelligence: A case study of learning with AI in a computational art module*](https://doi.org/10.3828/dap.2026.12). *Developing Academic Practice*.
