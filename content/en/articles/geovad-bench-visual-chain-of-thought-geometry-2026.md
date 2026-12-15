---
title: "Beyond Generation and Accuracy: Diagnosing and Enhancing Visual Chain-of-Thought for Geometry Problem Solving"
created: "2026-09-14T09:12:54-04:00"
updated: "2026-12-15T17:42:00-05:00"
type: article
pedagogy: [problem-solving]
technology: [cognitive-diagnosis, llm, machine-learning, multimodal, visualization]
assessment: [educational-measurement]
sources: ['raw/papers/geovad-bench-visual-chain-of-thought-geometry-2026.md']
confidence: high
research_method: [system development]
discipline: [math education, stem education]
audience: [researchers, software developers, instructional designers]
page_kind: [evaluation]
methods: [benchmark]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
---

> **Synthesis:** Visual Chain-of-Thought (VCoT) promises that a [[multimodal|multimodal]] model can solve geometry problems by drawing auxiliary lines mid-solution, but Dong and colleagues show that existing [[benchmark|benchmarks]] score the final answer and the produced diagram in isolation, so they cannot say where reasoning actually breaks. Their GeoVAD-Bench pairs a five-dimensional trajectory diagnosis with No-Aux, Auto-Aux, and GT-Aux interventions across 600 auxiliary-construction problems, revealing that validated expert diagrams reliably raise accuracy while autonomous generation often fails to. The failures are not diffuse: geometric perception, diagram editing, visual-state utilization, and deductive reasoning account for 93.1% and 89.7% of attributed errors in two baseline models. Guided by that [[cognitive-diagnosis|diagnosis]], the authors build a 400K/200K/100K data pipeline and a three-stage SFT plus Interleave-RL recipe whose GeoWeave-8B model lifts final-answer accuracy by +25.3 points and process average by +30.4 points over its base model. The result reframes reliable [[math-education|mathematical]] reasoning as a coordination problem across the whole visual-textual trajectory, not a question of raw generation quality.

## Key Findings

1. GeoVAD-Bench comprises 600 geometry problems that strictly necessitate auxiliary-line constructions, evenly partitioned into Easy, Medium, and Hard items and stratified across Chinese and English as well as multiple-choice and open-ended formats.
2. Across three evaluated models, the reference diagram beat reasoning from the original diagram alone on final-answer accuracy, with gains of about 3 to 7 points across the three pipelines.
3. The autonomous-generation gap between the reference and automatic diagrams ranged from small to double digits, showing that models cannot yet construct the aid they would benefit from.
4. Perception, construction, unused-construction, and reasoning errors account for most attributed failures for the two analyzed models.
5. Correct solutions separated most sharply on reasoning-process accuracy, with gains of around 50 points for both models.
6. The data construction pipeline yielded hundreds of thousands of geometric perception pairs, instruction-guided diagram-editing samples drawn from eight basic operations, and many interleaved visual-textual solutions, all derived from authentic geometry problems rather than synthesized diagrams.
7. The trained model reached 62.6% final-answer accuracy and 82.9% Process Avg., gains of over 25 and 30 points over its base model, with auxiliary quality and deductive reasoning rising sharply.
8. Generalization held on public suites: the model averaged 66.2% across four conventional mathematical reasoning benchmarks and 53.0% on Math-VR, outperforming the strongest [[open-source|open source]] baseline.

## The Autonomy Gap in Visual Chain-of-Thought

The paper's central diagnostic move is to stop treating the generated picture as a byproduct and start treating it as an action inside the trajectory. Formally, each instance yields an interleaved solution τ = (x₀, t₁, v₁, t₂, …, v_k, t_{k+1}, y), where textual reasoning segments alternate with auxiliary visual states v_i that are written back into the model context and are therefore visible to later tokens. This framing makes the causal status of the visual aid testable. Under three controlled conditions — No-Aux (solve from the original diagram), Auto-Aux (plan, generate, and read back a diagram autonomously), and GT-Aux (reason over an expert-validated auxiliary diagram) — the authors compute a reference-diagram gain (GT-Aux minus No-Aux) and an [[agency|autonomy]] gap (GT-Aux minus Auto-Aux).

The reference-diagram gain is consistently positive, confirming the theoretical value of a correct construction: +3.3 points for GPT-5.4 coupled with GPT-image2, +3.0 for the Qwen3-VL-8B pipeline, and +7.0 for SenseNova-U1-8B. The autonomy gap is larger and more damaging. The Qwen pipeline lost 10.0 points relative to the reference condition and SenseNova-U1-8B lost 13.5 points, and in both cases Auto-Aux was worse than simply reasoning from the untouched original diagram (36.0% vs 43.0%, and 37.3% vs 43.8%). Autonomously producing a visual aid is thus not merely unhelpful for weaker models — it can actively degrade [[multimodal|multimodal]] reasoning, which is a failure of faithful visual manipulation rather than of geometric knowledge. Even the strongest configuration, GPT-5.4-Thinking with GPT-image2, showed only a +1.5 point gap at 93.2% accuracy.

A [[benchmark|benchmark]] design that reported only accuracy would have flattened all of this into a single number. GeoVAD-Bench instead adds a five-dimensional [[educational-measurement|educational measurement]] protocol: L1 perception accuracy (no explicit misreading of the original diagram), L2 auxiliary-diagram quality scored as (EP + IC)/4 from element preservation and instruction consistency, L3 utilization scored as (ER + RI)/4 from element reference and reasoning integration, L4 reasoning-process accuracy, and L5 final-answer accuracy. Correct solutions lead on reasoning process by +46.9 points for MathCanvas-7B and +53.5 points for CodePlot-CoT-32B, far more than on any other dimension, while the four process categories explain 93.1% and 89.7% of attributed errors. A correct final answer also need not imply an error-free process.

## Data Construction and Progressive Alignment

The diagnostic findings are converted into a targeted data pipeline with three components. The geometric perception set translates raw problem diagrams into executable drawing code with Gemini-3.5-Flash, re-renders them to discard failures, and then generates fine-grained descriptions of points, lines, angles, circles, and relations such as parallelism and bisection, producing 400K diagram-description pairs. The diagram-editing set extracts auxiliary-construction instructions from source solutions into a pool covering eight operations plus composite instructions; Qwen3.7-Max rewrites the drawing code and Gemini-3.5-Flash verifies that the requested construction was actually rendered, leaving 200K editing samples after filtering. The interleaved reasoning set refines worked solutions that use at least one auxiliary construction, regenerates low-quality auxiliary diagrams through the same code-based route for visual consistency, and keeps only samples whose diagrams are both high quality and properly used, yielding 100K interleaved solutions.

Training is organized as a capability-ordered [[curriculum-design|curriculum]] rather than a single pass over full trajectories. Stage 1 warms up geometric perception with the generation branch frozen (λ_image = 0, 4,000 steps, peak LR 1 × 10⁻⁵); Stage 2 freezes the understanding branch and trains auxiliary-diagram editing under the pixel-space flow-matching loss λ_text = 0 (10,000 steps, peak LR 2 × 10⁻⁵); Stage 3 unfreezes everything and jointly optimizes both losses at a 1:10 text-to-image weighting (6,000 steps). The stated reason is a credit-assignment problem: absent a basis in perception and editing, answer-level supervision constrains intermediate visual synthesis only weakly. Interleave-RL then initializes from the SFT checkpoint with 9K training samples, eight rollouts per prompt, α_out = 2 and α_proc = 1, β_KL = 0.001, λ_MSE = 1, and asymmetric ratio clipping over [1 − 0.005, 1 + 0.002], generating at most four images per trajectory at the model's fixed training resolution. Its key addition is step-level credit assignment, which segments textual reasoning into coherent steps and assigns each an advantage c_{i,k} = α_out y_i − α_proc e_{i,k}, so that confident, low-entropy perceptual and deductive errors — normally shielded from gradient updates that chase high-entropy tokens like "Thus" — receive targeted pressure. Image generation takes no independent policy gradient; it is held in place by the velocity-MSE constraint, and the diagram's effect flows through the updated visual state and the final answer.

## Evidence of Coordinated Improvement

The ablation isolates each ingredient under the Auto-Aux setting. SenseNova-U1-8B starts at 37.3% answer accuracy and 52.5% Process Avg.; three-stage SFT lifts this to 51.6% and 72.1%, with auxiliary quality jumping +47.8 points (25.4% to 73.2%) while perception moves only slightly, consistent with a base model that already reads diagrams well. Interleave-RL without step-level credit assignment lifts accuracy to 60.3% and Process Avg. to 76.5%, and notably raises auxiliary quality to 77.6% even though no image policy gradient is applied. Adding step-level credit assignment produces the full GeoWeave-8B at 62.6% accuracy and 82.9% Process Avg., with the decisive jump in reasoning process from 46.3% to 66.3% — direct evidence that localized process feedback, not longer outputs, drives deductive reliability. The appendix confirms the same pattern in training dynamics: the no-SCA run peaks and then collapses as response length spikes, while the full run sustains a gradual reward increase.

Against open-source peers on GeoVAD-Bench, GeoWeave-8B posts the highest answer accuracy (62.6%) and the highest Process Avg. (82.9%), ahead of MathCanvas-7B (49.0%, 62.2%), CodePlot-CoT-32B (49.9%, 69.1%), and the remaining baselines. Relative to its own base model the gains are coordinated rather than concentrated: perception +5.8 points to 95.6%, auxiliary quality +51.0 to 76.4%, auxiliary utilization +22.0 to 93.6%, and reasoning +43.0 to 66.3%, which is the pattern the authors predicted from the stage-wise diagnosis. Generalization is reported on MathVista-GPS (92.7%), MathVerse Text Dominant (67.5%) and Text Lite (63.3%), and MATH-Vision (41.4%), averaging 66.2% and beating MathCanvas-7B on all four despite those suites not requiring explicit auxiliary-image generation, plus 64.7% process score and 41.4% answer correctness on Math-VR. These numbers support a [[transfer-of-learning|transfer]] claim to interleaved visual-textual protocols broadly, though scaling behavior, RL overhead, cross-branch policy updates, and generalization beyond geometry remain open. For [[stem-education|STEM education]] and [[ai-ed-evaluation|evaluation]] practice, the durable contribution is [[research-methods-aied|methodological]]: [[visualization|visualization]] acts inside [[machine-learning|machine learning]] pipelines should be scored on faithfulness and downstream use, not merely on whether an image was produced.

## What this means for practice

- **Designers.** Score generated auxiliary diagrams on faithfulness and downstream use rather than on whether an image was produced: autonomous construction fell below reasoning from the untouched original diagram (36.0% vs. 43.0% for the Qwen3-VL-8B pipeline; 37.3% vs. 43.8% for SenseNova-U1-8B).
- **Designers.** Prefer validated constructions where a reliable source exists — expert auxiliary diagrams raised final-answer accuracy by +3.3, +3.0 and +7.0 points across the three evaluated configurations — and reserve autonomous generation for models whose perception and editing are already strong.
- **Designers.** Order training by capability: the geometric perception stage (400K diagram-description pairs) and the diagram-editing stage (200K instructions verified by re-executing the drawing code) lifted auxiliary quality by 47.8 points before any trajectory-level reward was applied.
- **Researchers.** Report reasoning-process accuracy alongside final-answer accuracy, since correct solutions separated by +46.9 and +53.5 points on process and the four process categories accounted for 93.1% and 89.7% of attributed errors.
- **Researchers.** Diagnose before scaling: the released model was built from a five-dimensional trajectory audit (perception, auxiliary quality, utilization, reasoning process, final answer) rather than from an accuracy score alone.

## Limitations

- **Scope stops at geometry.** GeoVAD-Bench is 600 problems that strictly require auxiliary constructions, evenly split into 200 Easy, 200 Medium and 200 Hard items, in Chinese and English; whether the gains transfer beyond geometric [[problem-solving|problem solving]] is left to future validation.
- **Error attribution rests on two models.** The 93.1% and 89.7% error shares come from MathCanvas-7B (n = 306) and CodePlot-CoT-32B (n = 300), so the process-failure profile is model-specific rather than a property of visual chain-of-thought in general.
- **Model-generated and model-verified training data.** The 400K perception pairs, 200K editing samples and 100K interleaved solutions were produced with Gemini-3.5-Flash and Qwen3.7-Max and filtered by re-executing the drawing code to discard failures, not by expert review.
- **Unresolved scale and infrastructure costs.** The authors state that scaling behavior for training data and model parameters is unexplored, that the interleaved [[reinforcement-learning|reinforcement learning]] infrastructure incurs substantial computational overhead, and that it does not yet accommodate joint policy updates across the visual generation and text understanding branches.

## Citation

Dong et al. (2026). [*Beyond Generation and Accuracy: Diagnosing and Enhancing Visual Chain-of-Thought for Geometry Problem Solving*](https://arxiv.org/abs/2609.12606). arXiv preprint arXiv:2609.12606.
