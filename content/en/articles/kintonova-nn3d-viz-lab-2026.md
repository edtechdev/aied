---
title: "NN 3D Viz Lab for Transparent Interaction with Neural Network Models in an Educational Environment"
created: "2026-12-27T05:35:00-05:00"
updated: "2026-12-27T05:35:00-05:00"
published: "2026"
type: article
sources: ["raw/papers/kintonova-nn3d-viz-lab-2026.md"]
authors: ["Aliya Kintonova", "Aigerim Kismanova", "Khursand Atazhanov", "Ainur Yeltay", "Nurdaulet Beketov"]
venue: "Information"
doi: "10.3390/info17121201"
source_url: "https://doi.org/10.3390/info17121201"
evidence_context: educational
page_kind: [evaluation]
research_method: [system development]
methods: [benchmark]
discipline: [cs education]
level: [higher ed]
audience: [instructors, instructional designers, educational technology developers, researchers]
foundations: [ai-literacy]
pedagogy: []
technology: [visualization, machine-learning]
assessment: []
ethics: [explainable-ai]
institutions: []
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-27"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Kintonova et al. (2026) describe NN 3D Viz Lab, a browser-based laboratory that combines 32 built-in scenes, seven specialized visualizers, and user-created workspaces for exploring [[machine-learning|neural networks]]. The evidence is computational rather than human: independent recalculations of fixed examples, 39 source-module checks, 45 synthetic training runs, representative browser integration tests, and a single-device rendering [[benchmark|benchmark]]. These support the tested implementation paths and show that a default preprocessing defect, normalization before splitting, was corrected in a local build. The authors state plainly that the work establishes neither learning gains, cross-device reliability, nor an advantage of three-dimensional over two-dimensional presentation.

## Key Findings

1. The lab collects 32 built-in scenes under seven visualizers and adds a separate section for user-created workspaces.
2. Independent recalculations matched the parameter counts, logic-function truth tables, gradient-descent steps, and analytical gradients of the fixed examples.
3. All 39 selected source-module checks passed on a pinned revision, covering the scene catalogue, graph blocks, data splitting, and saved-weight restoration.
4. A newly executed Two Moons run reached 92% held-out accuracy, reported as a separate case from an earlier documented state.
5. Repeated runs across three synthetic generators showed accuracy improving with dataset size but varying widely by seed on the spiral task.
6. Browser tests covered one scene per visualizer and a corrected default graph; export, import, and reload preserved the saved model.
7. Frame rate stayed near the display ceiling for all four tested network sizes on one laptop, while the largest network held 4288 connections.

## What the lab contains and how it is framed

The system is a static site built from HTML, CSS, and JavaScript modules, with Three.js for 3D rendering and custom numerical code rather than an external machine-learning library. Thirty-two built-in scenes are grouped in six thematic sections and served by seven visualizers: a fully connected network view (mlp, six scenes), a layered stack view (stack, sixteen), token views (tokens, three), scatter views (scatter, three), a function-surface view (surface, one), a training view (train, two), and a gridworld view (gridworld, one). A shared scene component handles camera, lighting, labels, and object selection, so interaction mechanics stay constant across content.

Each scene carries a computational-status label: actual computations, in-browser training, or simplified illustration. The paper treats this labeling as the core design idea for [[explainable-ai|transparency]], because an architecture animation, a trained classifier, and a staged demonstration response have different evidential status. Synthetic images stand in for image datasets; the names MNIST, Fashion-MNIST, and CIFAR-10 do not indicate evaluation on the official test sets. User-created workspaces sit in a separate "My" section with two types, a fully connected network and a block graph, and are not counted among the 32. The authors frame the lab as support for introductory study and for [[ai-literacy|AI literacy]], and insist that model weights and accuracy are not a model of the learner's knowledge.

## Checking the mathematics and the pinned code

The authors recalculate a small set of fixed examples independently in Python with NumPy at double precision: parameter counts, the four inputs of AND and XOR, descent steps on a bowl-shaped surface, and gradients for a 2-2-1 network. The XOR and AND truth tables follow from the printed weights. On the bowl function, the derived convergence bound is a learning rate below one third; at 0.5 the trajectory diverges. The gradient check reports a maximum discrepancy of about 1.14 × 10−11 across nine parameters.

The executable checks are narrower than that arithmetic. Thirty-nine named checks import unchanged application modules under Node.js and compare the backward pass with central differences, test seeded initialization, validate inputs and export formats, and confirm that restored weights reproduce predictions. All passed, with a maximum discrepancy of 6.90 × 10−10 against the implemented loss. The authors are explicit that these checks do not exercise WebGL rendering, displayed values, pointer and camera interaction, or browser storage.

Two other arithmetic cases matter for teaching. A documented classifier with 62 parameters, 12 hidden units, and a 75-example confusion matrix reconciles to 88.0% accuracy, but its original training artifacts are missing, so the check is consistency, not reproduction. A new fixed-seed run with the same architecture reached 92% on 75 test examples, kept separate rather than treated as an improvement.

## Browser evidence and a preprocessing defect

The most consequential finding is a defect in the default template: the pinned source normalized data before splitting it into training and test sets, which leaks held-out information into the scaling statistics. A local build corrects the order to split, then normalization, then training, then held-out evaluation, and a browser execution of the corrected default exercised that full path. With 400 generated records, 300 training and 100 test, min-max scaling recomputed from training extremes matched the application's values exactly, and labels were unchanged. The network used two hidden layers of 16 units and reported 92.0% accuracy on the 100 test records.

The same browser workflow exported a trained graph, imported the file as a new workspace, and reopened it after a reload. The graph, its saved model, and all 40 history records survived. Restoring the model without retraining changed test predictions by at most 3.28 × 10−7. Testing also exposed a parser fault: a decimal architecture width was silently split into integer tokens. The revised parser rejects non-integer and signed widths and keeps the previous scene, with the failed observation retained for provenance.

Two cautions limit how far this evidence reaches. The correction lives in a local build and was not deployed to the public demonstration site. And the displayed training loss is an online average from within each epoch, while test loss is evaluated at the epoch's final weights, so the two curves are not measurements at the same parameter state.

## Rendering and the open question about 3D

A benchmark on one Apple M1 Pro laptop, in headless Chrome at 1440 × 900, tested four fully connected architectures from 2-8-8-1 to 2-64-64-1 in three repetitions each. Frame cadence stayed at or near the display ceiling of about 60 frames per second for all four, so the benchmark cannot discriminate between them. Fresh scene initialization had medians between 95.9 and 111.7 milliseconds, warm rebuilds about 30 milliseconds, and detail-mode clicks about 30 milliseconds; the authors describe these as paint proxies rather than GPU timings or input latency. The largest tested network held 131 neurons and 4288 connections.

The paper deliberately declines a 3D claim. It cites evidence that spatial displays help approximate or navigational tasks while combined 2D and 3D displays better support precise ones, and it notes that occlusion, perspective, overlapping edges, and camera manipulation can pull attention from the mathematics. Reading exact weights or comparing scalar activations may be better served by a stable two-dimensional plot. The authors list a matched 2D-3D comparison, teacher and student studies, accessibility evaluation, and cross-device testing as undone work, and they describe automated learner modeling and task selection as unimplemented.

## What this means for practice

- **Instructors.** Use the computational-status labels when assigning a scene, and say aloud that a staged response is not the output of a trained model; the lab is built for guided prediction, action, observation, and verification.
- **Instructional designers.** Treat preprocessing order as a teaching point: a graph that normalizes before splitting leaks test information, and the corrected template does not stop a user from building the wrong order.
- **Educational technology developers.** Test numerical modules and browser paths separately; the 39 module checks passed while the default template still had a leakage defect that only a browser run exposed.
- **Researchers.** Read the accuracy figures as implementation checks on synthetic data, and use the paper's proposed design for a matched 2D-3D comparison with task accuracy, completion time, and workload as outcomes.

## Limitations

- No participants were recruited, so the paper reports no learning gains, usability, task completion time, or accessibility evidence.
- Browser and rendering tests covered one scene per visualizer and four network sizes in one browser on one laptop, with no cross-device or cross-engine replication.
- Only selected modules and fixed synthetic generators were tested; the repeated runs used a single fixed architecture and no hyperparameter search, and say nothing about authentic educational datasets.
- The documented 88% classifier state lacks original artifacts, so verification is arithmetic consistency, and the corrected default template exists only in a local build, not the public site.
- The authors disclose using generative AI to prepare scripts, figures, and manuscript text, and they acknowledge that 3D benefit, adaptive learner modeling, and learner-data governance remain proposals.

## Citation

Kintonova, A., Kismanova, A., Atazhanov, K., Yeltay, A., & Beketov, N. (2026). [*NN 3D Viz Lab for Transparent Interaction with Neural Network Models in an Educational Environment*](https://doi.org/10.3390/info17121201). *Information, 17*(12), 1201. https://doi.org/10.3390/info17121201
