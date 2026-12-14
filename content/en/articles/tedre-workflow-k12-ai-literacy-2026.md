---
title: "Workflow-Focused Approach to K-12 AI Literacy"
source_url: "https://doi.org/10.1109/FIE68827.2026.11806988"
created: "2026-12-11T16:20:00-05:00"
updated: "2026-12-11T16:20:00-05:00"
type: article
published: "2026"
sources: ['raw/papers/tedre-workflow-k12-ai-literacy-2026.md']
confidence: low
contributors: [editor]
evidence_context: educational
discipline: [cs education]
level: [k 12]
methods: [design-based-research]
research_method: [design and evaluation study]
audience: [instructors, curriculum designers]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-11"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-14"
    agent: hermes-agent

---
> **Synthesis:** Tedre and colleagues argue that [[k-12]] AI literacy has been organized around the wrong unit. Concept lists, prompting practice, isolated mechanism demonstrations and app-building projects each teach something real, but none guarantees that a learner can trace how data becomes a model becomes an output. The paper proposes workflow orientation and names its central property line-of-sight: the extent to which an environment lets a learner connect system behavior back to data, intermediate transformations and human decisions. Three tools are analyzed as cases — an image classifier builder, a social media simulator and a browser-based language model trainer. The synthesis is qualitative and the comparisons conceptual: the paper states that whether workflow designs improve learning has not been tested.

## Key Findings

1. **Four established approaches each solve one problem and leave the next unsolved.** Concept inventories give shared vocabulary, prompting work supports critical use, visualisers build intuition, design projects support ownership. None binds the stages into a chain a learner can follow from data to output.
2. **Line-of-sight is the paper's contribution.** It is the extent to which an environment lets a learner connect system behavior to the data, transformations and decisions that produced it. The property belongs to the design, not the learner, which makes it a criterion for choosing tools.
3. **Five heuristic dimensions operationalise it.** Sequential visibility, causal traceability, iteration and refinement, human decision points, and ethical-societal connections. The authors call them analytical lenses rather than standardized measures and apply no scores across the cases.
4. **Human decisions, not mechanisms, are the center of gravity.** Learners define categories, curate data, adjust models and decide what outputs do, which the paper says counters the belief that algorithmic behavior is inevitable by restoring visible [[agency]].
5. **Learners' own data carries much of the argument.** Because students collected the images, produced the traces or chose the source material, they can explain outputs from properties they already know — and motivation rises with comprehension.
6. **The design hides scale, and the paper says so.** A classifier built from a handful of photographs appears to work because the model arrived pre-trained on millions of images; two-million-parameter models stand in for systems orders of magnitude larger.
7. **The comparative learning claim is untested.** There are no outcome data and no comparison against concept, prompting or mechanism approaches. The authors call for research on whether workflow affordances are associated with learning, conceding that the pedagogical case is an argument.

## Study Design & Method

This is a qualitative cross-case synthesis, not an experiment. Cases were chosen by intensity sampling, following Creswell, as information-rich examples of AI literacy in three domains the authors judge relevant to children's lives: image classification, recommendation and generative AI. The analysis draws on published descriptions and empirical findings from earlier studies of the three tools. No new data were collected, no participants recruited, and no coding scheme or comparison condition is reported.

The cases are the Generation AI Teachable Machine, a browser platform for building and deploying machine learning apps; Somekone, an explainable social media simulator with a parallel view of the data behind the feed; and the Little Language Machine, a no-code environment for training small language models in the browser. The prior studies involved novice learners in elementary and middle school classrooms, grades 4 to 9, aged 10 to 15.

Analysis was organized around four questions: which workflow stages each tool addresses, how learners interact with data, training and deployment, what ethical or societal discussion becomes possible, and what stays hidden. Findings are reported as affordances and limitations rather than effects, and the dimensions served as comparison lenses rather than scores.

## What the three cases make traceable

The first case is the most complete pipeline. In the Generation AI Teachable Machine, children define labeled classes, collect examples by webcam or upload, train a model, test it, attach an action to each result, and deploy it as a phone app. Because one environment holds every step, the app's behavior stays visibly attached to the data and categories the learner chose. The paper's example is an app that warns of bears but not cats, and the child can say why.

Somekone moves the same logic into a domain where the workflow is normally invisible. Learners browse a simulated feed while a second view shows what is captured — viewing time, likes, clicks — how signals aggregate into a profile, and how ranking turns profiles into recommendations and filter bubbles. Changing the ranking changes what appears, making the recommender an object of experiment.

The Little Language Machine makes generative AI itself the workflow. Learners configure layers and vocabulary size, tokenise a corpus, watch loss fall as text moves from random characters toward coherence, prompt the model, and fine-tune or deploy it. The visualization of next-token probabilities and parameter updates is the closest any of the three comes to showing mechanism.

Across the three, the paper claims four connections normally left implicit: learners' own data to system behavior, mechanism to real-world consequence, individual action to collective dynamics, and system development to human labor. That last one is asserted more than shown, since industrial data labeling appears in none of the tools.

## Where the line of sight stops

The paper is candid about four limits. Scale and infrastructure are ambiguous: the tools run small datasets and simplified models, so the difference between a two-million-parameter model and a two-trillion-parameter one disappears. Internal optimization stays partly opaque even where loss curves are visible. None of the tools supports critical analysis of ownership, labor, governance or platform economics, which must come from teacher-led discussion. And direct manipulation may create a false impression of controllability.

A further tension goes unresolved. The paper faults design-focused approaches for emphasising the finished artifact over causal understanding, yet all three of its cases are platforms on which children build artifacts. The distinction it draws is that its cases place decision points inside a traceable chain — an argument about design, not a finding about what learners do with it. The evidence that students actually traced the chain comes from earlier studies of the same tools, several by the same author group, not from this analysis, and the five dimensions were never scored or tested for reliability.

The misconception risk is the sharpest practical point. A child who trains a cat-dog classifier on eight photographs sees it work and concludes that eight photographs are enough, because the pre-trained backbone that makes it possible is invisible. The design that produces line-of-sight inside the classroom also produces a false model of what machine learning costs. The implication is that line-of-sight is a matter of degree rather than a property a tool has.

## Connection to the broader knowledge base

The argument intersects work on [[ai-literacy]] frameworks and on [[curriculum-design]] for school computing, where sequencing is usually settled before anyone asks what the sequence explains. It also speaks to work on [[critical-thinking]] with generative tools: prompting trains judgment about text while leaving its production opaque. Its closest relative is [[scaffolding]] research, since the workflow supports reasoning a learner must eventually supply alone. What it adds is a criterion testable at the level of a tool rather than a curriculum.

## What this means for practice

- **Teachers.** Choose tools by what students can trace, not by what they can produce. A finished app with hidden data decisions teaches less than one whose training set can be edited.
- **Curriculum designers.** Sequence the workflow so stages appear in causal order and decision points are named. Leave time for iteration; the causal reasoning comes from the second training run, not the first build.
- **Teacher educators.** Expect four misconceptions: that a few examples suffice, that behavior is inherent to the algorithm, that classroom systems are controllable, and that platform economics appear in an interface.
- **Tool developers.** Surface the pre-training, compute and provenance layers, or the design will teach a false model of scale no matter how clear the classroom chain is.

## Limitations

- The synthesis is comparative by argument. Three purposively chosen cases cannot establish that workflow designs outperform concept, prompting or design approaches.
- The cases are tools the author group built or studied, described from their own published accounts: partly the designers' account of their own work.
- Line-of-sight is operationalized as five heuristic dimensions but never measured or checked for reliability, so comparisons rest on the authors' reading.
- The empirical base covers grades 4 to 9 only, and each tool simplifies scale so heavily that conclusions about industrial AI systems do not follow.
- The paper concedes that learning outcomes are untested and that socio-technical context needs separate scaffolding, so its claims concern what a design makes visible, not what students learn.

## Citation

Tedre, M., Pope, N., Vartiainen, H., & Roos, T. (2026). [*Workflow-Focused Approach to K-12 AI Literacy*](https://doi.org/10.1109/FIE68827.2026.11806988). 2026 IEEE Frontiers in Education Conference (FIE).
