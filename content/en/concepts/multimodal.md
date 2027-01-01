---
connected_resources: [splatworks]
title: Multimodal AI
created: "2026-08-09T07:47:05-04:00"
updated: "2027-01-01T04:30:00-05:00"
type: concept
foundations: [ai-education, ai-literacy]
technology: [generative-ai, intelligent-tutoring, llm, multimodal]
assessment: [assessment, educational-measurement]
discipline: [stem education]
level: [higher ed]
confidence: high
reviewed_by: [editor]
connected_concepts: [generative-ai, llm, knowledge-graph, intelligent-tutoring, ai-literacy, prompt-engineering, feedback, assessment, educational-measurement, item-response-theory, student-modeling, socratic-method, scaffolding, ai-ed-evaluation, benchmark, higher-ed, equity-in-ai-education, privacy, stem-education, inclusive-learning, ai-technologies, virtual-and-augmented-reality, speech-and-voice-technologies, arts-and-media-education, sensor-and-gaze-analytics, ocr-handwriting-recognition]
connected_articles: [elkington-human-centred-assessment-value-2026, burriss-multimodal-composition-critical-ai-literacy-2026, student-attention-estimation-fairness-2026, omniphys-multimodal-physics-benchmark-2026, drawedumath-vlm-struggling-students-2026, multimodal-learning-genai, syal-multimodal-dialogue-stem-2026, multimodal-ai-feedback-learning, multimodal-prompting-ai-literacy, multimodal-item-parameter-estimation-2026, ai-guided-learning-audiovideo-2026, multimodal-knowledge-graph-educational-reasoning, mllm-scientific-visualization-literacy, multimodal-affective-its-presentation, kar-mathbuddy-affective-math-tutoring-2025, llm-cognitive-diagnosis-handwritten-math, nuclear-diffusion-text-to-image-learning-2026, privacy-aware-classroom-incident-recognition-2026, genai-cybersecurity-ocr-multimodal-instruction-2025, cfes-p24-multimodal-slide-auditing-2026, ai-grading-handwritten-physics-2026, lu-ai-multimodal-writing-critical-thinking-2026, cvengros-grading-handwritten-chemistry-ai-2026, geovad-bench-visual-chain-of-thought-geometry-2026, muse-vlm-artistic-image-benchmark-2026, ai-assisted-physics-lab-report-assessment-2026, kim-ai-embodied-learning-review-2026, gao-homework-in-the-wild-mllm-perception-2026, istrate-multimodal-pedagogy-teaching-learning-assessment-2026, shen-computer-vision-education-multimodal-foundation-models-2026]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
  - model: "openai/gpt-6"
    role: revision
    date: "2026-12-18"
    agent: "Codex"
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-21"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: revision
    date: "2026-12-21"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2027-01-01"
    agent: hermes-agent
---

> **Multimodal AI** — [[ai-technologies|AI systems]] that process, understand, or generate content across multiple modalities — text, images, audio, video, and structured data — and the educational questions these systems raise. In [[ai-education|AI in education]], multimodal AI appears in three distinct roles: as the *learning content* [[learners|learners]] create and engage with ([[multimodal-learning-genai|multimodal learning]]), as the *capability boundary* of tutoring systems that must interpret diagrams and graphs ([[syal-multimodal-dialogue-stem-2026|multimodal tutoring]]), and as the *assessment signal* used to evaluate understanding ([[multimodal-item-parameter-estimation-2026|multimodal measurement]]).

## Questions to Consider

- Think of a graph, force diagram, or schematic you've ever struggled to explain in words. What does that experience suggest about the limits of a text-only [[intelligent-tutoring|AI tutor]] trying to help with image-rich problems?
- A [[physics-education|physics]] tutor answers text-based problems ~96% of the time but drops to ~74% on problems that embed meaning in diagrams. Before reading, what do you think causes this 'multimodal interference'—and can you think of a fix that doesn't involve retraining the model?
- You've likely generated both text and images with AI tools. Have you found that '[[prompt-engineering|prompting]] for pictures' differs from prompting for text? What skills might students need to translate an abstract idea into a precise visual prompt?
- Multimodal AI can grade essays, generate feedback with audio narration, and even reconstruct exam item statistics from image-and-text items. What does the shift from text-only to multimodal assessment signal (or risk) for [[bias-mitigation|fairness]] and validity?
- How could the fact that AI support is less reliable on the very diagram-heavy problems that build deep [[stem-education|STEM]] understanding create an [[equity-in-ai-education|equity]] gap between learners? Who is most affected?
- Multimodal systems can translate text to audio or visuals to support inclusive learning, but they also enable fine-grained classroom sensing. Where is the line between helpful multimodal access and surveillance?

## Introduction

Multimodality in AI refers to the capacity to work across different representational forms rather than text alone. Modern [[generative-ai|generative AI]] and [[llm|LLM]] systems increasingly accept and produce images, audio, and video in addition to text, opening new possibilities and new risks for education. Grounded in social semiotic theory, which holds that meaning is made across modes — not just words — multimodal AI changes how [[teacher-role|teaching]], learning, and assessment are designed and evaluated.([[multimodal-learning-genai|Varga-Atkins et al., 2026]])

## Three faces of multimodal AI in education

### 1. Multimodal learning and content creation

Multimodal AI enables learners to produce and engage with content across text, image, audio, and video. An educator's guide to multimodal learning with generative AI positions these tools as a "cyber-social" partner: they complement — but cannot replace — human meaning-making.([[multimodal-learning-genai|Varga-Atkins et al., 2026]])

- **[[ai-literacy|AI literacy]] in multimodal contexts** is layered: basic awareness of multimodal platforms, intermediate co-creation and [[critical-thinking|critical evaluation]] of outputs, and advanced design of multimodal activities and assessments.([[multimodal-learning-genai|Varga-Atkins et al., 2026]])
- **Multimodal prompting** is itself a demanding epistemic practice. Students who prompt for images as well as text discover that "prompt literacy is different between prompting for text than it is for pictures" — translating abstract meaning into machine-readable multimodal prompts requires a precise visual vocabulary and exposes system limitations and bias.([[multimodal-prompting-ai-literacy|Sofkova Hashemi, 2026]])
- **Multimodal assessment** shifts from essays to artifacts combining text, image, audio, and video, with educators using AI to [[scaffolding|scaffold]] creation and [[feedback|feedback]] rather than replace the learner's own production.([[multimodal-learning-genai|Varga-Atkins et al., 2026]])
- **Modality choice is an educational judgment, not a container.** [[elkington-human-centred-assessment-value-2026|Elkington (2026)]] argues that choosing among written, oral, digital and multimodal formats decides what becomes possible for learners and visible to assessors, and counts controlled choice among modalities as a generative constraint rather than an administrative detail.
- **Learner multimodal composing as a critical-thinking scaffold carries a trade-off.** [[lu-ai-multimodal-writing-critical-thinking-2026|Lu et al. (2027)]] show that having upper-primary students turn written narratives into AI-generated images and short videos supported sustained gains in interpretation, analysis, evaluation, and explanation — but not inference. Because the visuals made story meaning explicit, students reported less need to infer implicit meaning from text alone; peer [[collaborative-learning|collaboration]], not the multimodal tool, restored occasions for inference. Multimodal AI's value as a meaning-making partner is thus dimension-specific and depends on [[learning-design|instructional design]] that deliberately re-introduces the inferential and [[self-regulated-learning|self-regulatory]] work the externalization can short-circuit.
- **Learner multimodal [[composition|composition]] as critical AI literacy.** [[burriss-multimodal-composition-critical-ai-literacy-2026|Burriss et al. (2026)]] analyze 22 eleventh graders' 90-second to 3-minute video public service announcements on self-chosen AI [[ethics|ethics]] issues — surveillance through school-regulated laptops and electronic "hall passes," [[privacy|informed consent]], and punitive algorithmic accusation — as [[critical-ai-literacy|critical AI literacy]] enacted through composing across moving image, sound, text, and students' own bodies. Across all seven films harm was portrayed as emerging from human–machine entanglement rather than from the tool alone (an anthropomorphized "AI stalker" was played by a human actor in three of seven), and 15 of 18 end-of-unit responses said composing changed their understanding of AI ethics. The authors argue multimodal products both *demonstrate* and *communicate* critical competence — productive artifacts, [[reflection|reflections]], and civic discourse can serve as [[assessment|assessment]] evidence that text-only literacy scales structurally miss.
- Multimodal production raises rather than lowers the need for lesson-level judgment. [[istrate-multimodal-pedagogy-teaching-learning-assessment-2026|Istrate (2026)]] sorts generative AI tools for teaching into intelligent authoring systems, synthetic media, adaptive multimodal platforms, and multimodal large language models, then judges them on pedagogical completeness, cognitive soundness, and adaptive flexibility. The Perspective argues that assessment is the least developed area and that teacher preparation should treat multimodal design and evaluation of AI output as one competence.

### 2. Multimodal tutoring and the capability boundary

When LLM-based tutors must solve problems that embed meaning in graphs, force diagrams, schematics, or tables, their accuracy degrades sharply — the **Multimodal Interference Effect**.([[syal-multimodal-dialogue-stem-2026|Syal et al., 2026]])

- On OpenStax physics problems, text-only accuracy of ~96% drops to **~74%** on image-rich problems, consistently across model families.([[syal-multimodal-dialogue-stem-2026|Syal et al., 2026]])
- **Visual Processing Errors** — failures to extract information from graphs or diagrams — dominate the error taxonomy and are the most correctable failure mode.
- A simple structured-dialogue intervention (have the model describe what it sees, correct only *observable* misreadings without giving away physics, then re-prompt) restores accuracy to **~95%** with zero retraining.([[syal-multimodal-dialogue-stem-2026|Syal et al., 2026]])
- This is an **equity concern**: students working on image-rich problems — precisely the problems that build deep conceptual understanding in STEM — currently receive less reliable AI support than those on text-only exercises.
- **Constructing a visual aid is harder than reading one.** On GeoVAD-Bench, supplying an expert auxiliary diagram raised accuracy (+3.3 to +7.0 points), but letting models construct their own auxiliary line widened the gap by 10.0 to 13.5 points — two models scored worse than with no visual reasoning at all ([[geovad-bench-visual-chain-of-thought-geometry-2026|Dong et al., 2026]]).
- **The boundary is a profile, not a level — and artistic imagery sits outside the region models handle well.** [[muse-vlm-artistic-image-benchmark-2026|MUSE (Zhu et al., 2026)]] evaluates 30 open- and proprietary VLMs on 12 tasks over 1,174 commissioned artworks, and the capability spread across dimensions is wider than any aggregate score suggests: scene classification is near-mature (23 of 30 models above 75.0, median 81.0). Meanwhile [[affective-computing|emotion detection]] tops out at 39.5, and the open-ended tasks that require models to *articulate* their evidence score at 50.90 (visual clue identification) and 49.18 (emotion cause inference) on semantic similarity. Compositional and viewpoint-dependent reasoning fail hardest — where the ground truth specifies no definite lateral or vertical relation, 90.0% and 73.3% of models assert one anyway, only 43.3% place the girl correctly in depth, and no model resolves all three dimensions of a single item. Failures also cascade: a mis-grounded character is then justified with a fluent rationale built from nearby visual semantics (butterflies, birds), which is the outcome most dangerous in tutoring because the explanation reads as competent. For image-based [[language-learning|language learning]] this argues for dimension-level validation on the imagery a course actually uses, rather than importing a general multimodal score, and for extending the grounding checkpoint described below — describe what is seen, and where, before reasoning from it — to [[situated-learning|situated]] artistic content ([[muse-vlm-artistic-image-benchmark-2026|Zhu et al., 2026]]).

- **The ceiling is low on curriculum-authentic figure-dependent math - and refusal is the calibrated fallback.** [[croteau-mllm-visual-math-reasoning-refusal-2025|Croteau & Heffernan (2025)]] evaluated six multimodal models on 376 image-Required [[math-education|middle-school]] items whose figures carry task-critical constraints.
With images, the reasoning models o4-mini solved 57.7% of items and o3 52.4%, versus 34.0%-42.6% for the non-reasoning family; when the figure was withheld the models refused rather than guessed in 95.4%-98.9% of runs - an abstention pattern a tutor can treat as a missing-context signal rather than a learner error.

The practical design implication is a **visual grounding checkpoint** in multimodal tutoring: a deliberate step where the system describes what it sees before attempting a solution, giving the student or a human supervisor a chance to correct perceptual errors.([[syal-multimodal-dialogue-stem-2026|Syal et al., 2026]])

- **Photographs are a harsher test than rendered figures.** On 100 homework problems students photographed and paired with clean digital copies, 15 frontier models lost 21.0 to 60.0 percentage points of accuracy (mean 33.9), and 87.8 percent of audited paired failures were perceptual — misread glyphs, reversed spatial relations, or pencil marks taken as print ([[gao-homework-in-the-wild-mllm-perception-2026|Gao et al. (2026)]]).

[[ai-assisted-physics-lab-report-assessment-2026|Abreu et al. (2026)]] add a prior constraint: an equation, graph or unit can appear in a report yet never be retrieved from the processed document, so a disagreement with the instructor may be an extraction failure rather than a reasoning one — which makes submission format part of the assessment design.

[[shen-computer-vision-education-multimodal-foundation-models-2026|Shen et al. (2026)]] map the same gap across 308 studies: most validity assessments of multimodal models relied on expert judgments of generated outputs, most learning comparisons evaluated whole interventions, and none of 14 mapped learning records tested transfer.

### 3. Multimodal assessment and measurement

Multimodal AI broadens both the *content* of assessment and the *signal* used to score it.

- **Multimodal feedback systems** integrate structured text, slide references, and streaming audio narration. In one study, [[ai-feedback-quality|AI multimodal feedback]] matched educator feedback for learning while *significantly outperforming* it on student perceptions.([[multimodal-ai-feedback-learning|Zhao et al., 2026]])
- **Multimodal item response estimation** uses fine-tuned multimodal LLMs to reconstruct item characteristic curves (IRT / 3PL) directly from predicted option probabilities on image-and-text items, connecting multimodal AI to [[educational-measurement|educational measurement]] and [[item-response-theory|item response theory]].([[multimodal-item-parameter-estimation-2026|Ormerod et al., 2026]])
- **Educational vision-language model evaluation** and [[mllm-scientific-visualization-literacy|multimodal LLM literacy]] extend the field's evaluation toolkit to multimodal reasoning and [[visualization|visualization]].([[drawedumath-vlm-struggling-students-2026|Lucy et al., 2026]])([[mllm-scientific-visualization-literacy|Phuoc et al., 2026]])
- **Multimodal grading of handwritten [[chemistry-education|chemistry]] exposes a format-dependent capability boundary:** [[cvengros-grading-handwritten-chemistry-ai-2026|Cvengros & Kortemeyer]] graded a 296-student handwritten general-chemistry final page-by-page against [[rubrics|rubric]] images with a multimodal, reasoning LLM, scoring textual answers and chemical-reaction equations reliably (normed F1 highest) but drawing and graphing *worse than random* — background grids visually distract AI vision and scientific diagrams/chemical structures remain hard to interpret — reinforcing that multimodal AI's vision is not robust to representation-heavy work and is best deployed with [[human-in-the-loop-ai|human deferral]] of graphical items ([[cvengros-grading-handwritten-chemistry-ai-2026|Cvengros et al., 2026]]).
- **Construct recognition and comparative judgment are separable skills.** [[cfes-p24-multimodal-slide-auditing-2026|Ma et al. (2026)]] express six multimedia-learning principles as reversible slide edits plus visual-equivalence sham controls, and find both models recovered every operation, principle and repair (8/8) while severity calibration failed entirely (0/8) — a composite score would conceal which layer fails.

- **Fairness gains can be validated into existence.** A multimodal attention estimator beat a visual-only baseline only modestly, and its gender-targeted MAE-gap regularizer cut the validation gap from 0.02 to 0.005 yet increased the gap and worst-group error on held-out subjects — so subgroup-aware, repeated subject-level validation is required before deployment ([[student-attention-estimation-fairness-2026|Fragkiadakis et al. (2026)]]).
- **Multimodal grading can reproduce a selection outcome even where item-level scoring lags.** Grading 10,364 handwritten Olympiad and [[higher-ed|university]] pages, an LLM matched examiner totals at r = 0.93–0.96 and placed the same five students on the Olympiad team, yet part agreement reached 70%: second-reader evidence, not a scorer of record ([[ai-grading-handwritten-physics-2026|Pathak et al. (2026)]]).
- **Diagram generation is a capability frontier, not a solved one.** On a 15,246-question physics benchmark that scores multimodal output, synthesizing or editing structured physics diagrams proved harder than answering, and leading models stayed below 70% strict mastery — evidence that visual *production* lags visual *comprehension* ([[omniphys-multimodal-physics-benchmark-2026|Chen et al., 2026]]).

Multimodality has a second sense: fusing signals from the learner's body rather than from content, where eye tracking, EEG, electrodermal activity, heart-rate variability and camera pose feed estimates of attention, engagement and [[cognitive-load-theory|cognitive load]]. That sensing strand lives at [[sensor-and-gaze-analytics|sensor and gaze analytics]], and its validity and consent problems are not the ones multimodal content raises.

## Multimodal AI for language and accessible learning

Multimodal systems also expand access and [[personalized-learning|personalization]]. AI-guided audio-[[video-education|video learning]] tools adapt playback speed, produce multimodal video summaries, and support pronunciation practice.([[ai-guided-learning-audiovideo-2026|Kawamura, 2026]]) Multimodal knowledge graphs reason across images and text for educational tasks,([[multimodal-knowledge-graph-educational-reasoning|Al Farib et al., 2026]]) and multimodal representations improve [[inclusive-learning|inclusive learning]] by translating information across modes (e.g., text to audio or visual). Domain applications include handwritten-math grading and diagnosis,([[llm-cognitive-diagnosis-handwritten-math|Kim et al., 2025]]) [[affective-tutoring|affective tutoring]] with multimodal signals,([[multimodal-affective-its-presentation|Suen et al. (2026)]])([[kar-mathbuddy-affective-math-tutoring-2025|Kar et al. (2025)]]) text-to-image learning in specialized fields,([[nuclear-diffusion-text-to-image-learning-2026|Radaideh et al., 2026]]) and privacy-aware multimodal classroom sensing ([[privacy-aware-classroom-incident-recognition-2026|Parmar et al., 2026]]). Bird (2026) demonstrates a text-internal form of multimodality: fusing a fine-tuned ELECTRA transformer with computational-linguistics feature analysis to classify English literature by UK Key Stage, where the fused model (F1 0.996) far surpassed every unimodal baseline — evidence that combining representational forms, even within text, can outperform single-model approaches.

## Challenges and design implications

1. **Close the multimodal gap.** Multimodal tutoring systems should include visual grounding and structured-dialogue scaffolds rather than assuming vision capabilities are robust.([[syal-multimodal-dialogue-stem-2026|Syal et al., 2026]])
2. **Treat multimodal prompting as a teachable skill.** AI literacy curricula must address modality-specific prompting, coherence across modes, and critical evaluation of multimodal outputs.([[multimodal-prompting-ai-literacy|Sofkova Hashemi, 2026]])
3. **Preserve human meaning-making.** Multimodal AI should augment, not replace, the learner's own construction and evaluation of meaning across modes.([[multimodal-learning-genai|Varga-Atkins et al., 2026]]) 
4. **Extend evaluation to multimodal validity.** [[assessment-validity|Assessment validity]], bias, and reliability must be examined when AI scores or generates multimodal artifacts.([[multimodal-item-parameter-estimation-2026|Ormerod et al., 2026]])([[ai-ed-evaluation|AI ed evaluation]])
5. **Watch equity and privacy.** Unreliable support on image-rich problems and the data demands of multimodal sensing both carry equity and privacy implications.([[syal-multimodal-dialogue-stem-2026|Syal et al., 2026]])([[privacy-aware-classroom-incident-recognition-2026|Parmar et al., 2026]])
6. **Match the pipeline to the content.** A cybersecurity lab assistant's multimodal LLM handled dense visual slides better, while a combination of [[ocr-handwriting-recognition|OCR]] and a language model delivered comparable instructional value on text-centric slides at significantly lower computational cost ([[genai-cybersecurity-ocr-multimodal-instruction-2025|Patel et al., 2025]]).
7. **Collecting several streams is not integrating them.** A review of 23 AI-for-[[embodied-learning|embodied learning]] studies sorted multimodal work into three levels — streams gathered in parallel, streams aligned on a shared timeline, streams fused inside one model that estimates the learner's state — and placed most studies at the first, pairing image with text or motion with text without ever joining them. One study aligned facial affect, gaze and face detection after the fact; the closest approach to fusion modeled joint states from wristband and skeletal signals with a Markov process, and ran after the session rather than informing the feedback learners received. No reviewed system fused its inputs during use ([[kim-ai-embodied-learning-review-2026|Kim and Han (2026)]]).

## Implications for Practice

Instructors can require a visual grounding checkpoint in diagram-heavy tutoring, where the system describes what it sees and where before solving and the student corrects any misreading. Assessment designers can route graphical items to human review, since multimodal grading of drawings and diagrams falls below random while textual answers score reliably, and keep the final grade with the instructor. Curriculum designers can mark where AI support is weakest, because accuracy drops on the image-rich problems that build deep conceptual understanding in a discipline. Teacher educators can teach modality-specific prompting, including coherence across modes and critical evaluation of generated visual and audio output. Researchers can validate a multimodal tool at the dimension level on the imagery a course actually uses, rather than importing an aggregate benchmark score for the whole model. Administrators can require consent and privacy review before adopting classroom sensing, whose validity and consent problems differ from those raised by multimodal content.

## Common Misconceptions

**"The model got the answer right, so it must have read the question correctly."** Present the same problem as a clean digital copy and as a student's phone photo. Ask the model to show which symbols go together before it solves either version. [[gao-homework-in-the-wild-mllm-perception-2026|Gao and colleagues]] found that models often misread the spatial relationships in a photo.

**"A multimodal model handles multimodal problems."** Accuracy degrades sharply when meaning is carried by the figure rather than the text. A [[physics-education|physics]] tutor answers text-based problems about **96%** of the time but drops to about **74%** on problems that embed meaning in diagrams — the **Multimodal Interference Effect**. Twenty-two points of capability disappear exactly where the disciplinary content lives.

**"Adding an image to the prompt resolves the diagram problem."** The input modality is not the bottleneck; the interference is. A model that receives the diagram and still reasons from the surrounding prose has been handed the information and has not used it, which is why the failure is invisible unless someone compares the two problem formats.

**"Multimodal capability is a single ladder, so the best model overall is best for the image-rich task."** Capability is task-specific, and a model that leads on general [[benchmark|benchmarks]] can trail on force diagrams. For image-rich disciplines the relevant test is the one with the meaning embedded in the figure.

**"Text-only tutoring limits are a nuisance rather than a [[curriculum-design|curriculum]] problem."** In disciplines where the diagram *is* the problem — physics, chemistry, geometry, engineering, medicine — a text-only tutor's competence boundary falls across the assessed content rather than at its edges.
