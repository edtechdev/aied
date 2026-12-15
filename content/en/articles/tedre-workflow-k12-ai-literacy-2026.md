---
title: "Workflow-Focused Approach to K-12 AI Literacy"
source_url: "https://doi.org/10.1109/FIE68827.2026.11806988"
created: "2026-12-11T16:20:00-05:00"
updated: "2026-12-15T02:10:00-05:00"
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
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
---

> **Synthesis:** Tedre et al. (2026) argue that [[k-12|K–12]] [[ai-literacy|AI literacy]] has been organized around the wrong unit. Concept lists, [[prompt-engineering|prompting]] practice, isolated mechanism demonstrations, and app-building projects each teach something real, but none guarantees that a learner can trace how data becomes a model becomes an output. The paper proposes workflow orientation and a property called line-of-sight: the extent to which a learning environment lets a learner connect system behavior back to data, intermediate transformations, and human decisions. It illustrates the idea with three tools — an image classifier builder, a social media [[simulation|simulator]], and a browser-based [[llm|language model]] trainer — and names what each still hides: scale, optimization, and platform economics. The tools make the pipeline visible; [[teacher-role|teachers]] must still name what it leaves out. This is a conceptual synthesis with no new data and no learning-outcome comparison; the authors present workflow design as a well-argued hypothesis, not a tested method.

## Key Findings

1. **Existing approaches each solve one part.** Concept lists build vocabulary, prompting builds critical use, visualizers build intuition, and design projects build ownership; none connects the stages.
2. **Line-of-sight is the design property to look for.** It describes how far a tool lets learners trace output back to data, transformations, and choices.
3. **Five lenses describe that property.** Sequential visibility, causal traceability, iteration, human decision points, and [[ethics|ethical]] connections are analytical lenses, not validated scores; they were never scored.
4. **Human choices are the center of the workflow.** Learners define categories, collect data, adjust models, and decide what outputs do, which makes behavior contingent.
5. **Learners' own data makes the chain concrete.** When students collect the images or choose the text, they explain outputs from properties they already know.
6. **The tools hide scale.** A classifier trained on a handful of images appears to work because an invisible pre-trained model and data pipeline carry the load.
7. **The learning claim is untested.** There are no outcome data and no comparison with concept, prompting, or mechanism approaches; the authors call for research.

## What the paper is

This is a [[qualitative-research|qualitative]] cross-case synthesis, not an experiment. The cases were chosen by intensity sampling as information-rich examples of AI literacy in three domains: classification, recommendation, and [[generative-ai|generative AI]]. No new data were collected and no participants recruited; no coding scheme or comparison condition is reported, and the analysis draws on published descriptions and empirical findings from earlier studies of the three tools. Those prior studies involved novice [[learners|learners]] in [[primary-education|elementary]] and [[secondary-education|middle school]] classrooms, grades four through nine, aged 10 to 15. They supply the evidence about what learners did with the tools; this analysis collects no new outcome data. The comparison asks four questions: which workflow stages each tool addresses, how learners interact with data, training, and deployment, what ethical discussion becomes possible, and what stays hidden. It also critiques four approaches: concept inventories, prompting, mechanism visualizers, and design projects. Each gives learners something useful, and each leaves the connections between stages for someone else.

## What the three cases show

In the Generation AI Teachable Machine, learners define labeled classes, collect examples by webcam or upload, train a model, test it, attach an action to each result, and deploy it as a phone app. Because one environment holds every step, the app's behavior stays attached to the data and categories the learner chose; an app that warns of bears but not cats, and the child can say why. Somekone moves the same logic into a domain where the workflow is normally invisible. Learners browse a simulated feed while a second view shows what is captured, how signals aggregate into a profile, and how ranking turns profiles into recommendations and filter bubbles; changing the ranking changes what appears. The Little Language Machine makes generative AI itself the workflow: learners configure layers and vocabulary size, tokenize a corpus, watch loss fall as text moves from random characters toward coherence, prompt the model, and fine-tune or deploy it. Across the three, the paper claims four connections normally left implicit: learners' own data to system behavior, mechanism to real-world consequence, individual action to collective dynamics, and system development to human labor. The last is asserted more than shown, since industrial data labeling appears in none of the tools.

## Where the line of sight stops

The paper is candid about limits. Scale and infrastructure are ambiguous: the tools run small datasets and simplified models, so the difference between a two-million-parameter model and a two-trillion-parameter one disappears. Internal optimization stays partly opaque even where loss curves are visible. None of the tools supports [[critical-thinking|critical analysis]] of ownership, labor, [[governance|governance]], or platform economics, which must come from teacher-led discussion. And direct manipulation may create a false impression of controllability. The [[misconceptions|misconception]] risk is sharpest: a child who trains a cat-dog classifier on eight photographs sees it work and may think eight are enough, because the pre-trained backbone is invisible. A further tension goes unresolved: the paper faults design-focused approaches for emphasizing the finished artifact over causal understanding, yet all three cases are [[edtech-platform|platforms]] where children build artifacts. Its cases place decision points inside a traceable chain. Evidence that students traced the chain comes from earlier studies of the same tools, several by the same group, not this analysis; the five dimensions were never scored or tested for reliability.

## What this means for practice

- **Teachers.** Choose tools by what students can trace, not by what they can produce; an app with hidden data decisions teaches less than one whose training data can be edited.
- **Curriculum designers.** Sequence the workflow in causal order, name each decision point, and leave time for a second training run; that run is where learners test causal claims.
- **Teacher educators.** Expect four misconceptions: a few examples suffice, behavior is inherent in the algorithm, classroom systems are controllable, and platform economics appear in an interface.
- **Instructional designers.** Pair the tool with teacher-led discussion of ownership, labor, and governance; the tool will not surface those questions.
- **Tool developers.** Surface pre-training, compute, and data provenance where possible; otherwise a clear classroom chain still teaches a false model of scale.

## Limitations

- Conceptual cross-case synthesis: three purposively chosen cases, no new data, no comparison condition or learning outcome.
- Cases are tools the author group built or studied, described from their own accounts.
- Line-of-sight is operationalized as five heuristic dimensions but never measured or checked for reliability.
- Evidence covers novice learners in grades 4 to 9; each tool simplifies scale, so conclusions about industrial AI do not follow.
- The paper concedes that socio-technical context needs separate [[scaffolding|scaffolding]]; claims concern what a design makes visible, not what students learn.

## Citation

Tedre, M., Pope, N., Vartiainen, H., & Roos, T. (2026). [*Workflow-Focused Approach to K-12 AI Literacy*](https://doi.org/10.1109/FIE68827.2026.11806988). 2026 IEEE Frontiers in Education Conference (FIE).
