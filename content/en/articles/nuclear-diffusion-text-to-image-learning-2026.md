---
title: "NuclearDiffusion: Text-to-Image Foundation Models for Learning Nuclear Energy Concepts"
created: "2026-08-06T04:33:04-04:00"
updated: "2026-12-15T17:42:00-05:00"
type: article
technology: [generative-ai, multimodal, visualization]
methods: [benchmark]
audience: [software developers]
discipline: [stem education]
level: [higher ed]
sources: ['raw/papers/2608.04030.md']
confidence: high
page_kind: [evaluation, framework]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
---

> **Synthesis:** Radaideh et al. (2026) test whether [[llm-training-and-fine-tuning|fine-tuning]] open-source text-to-image models on nuclear imagery makes [[generative-ai|generative AI]] usable for a safety-critical engineering domain, and find the answer depends on the architecture rather than the parameter count. Curating 1,000 captioned nuclear images and fine-tuning Stable Diffusion XL, SD-v3.5-Medium, and the flow-matching Flux.1 model, they report that fine-tuning substantially improves SDXL, gives limited gains for SD-v3.5-Medium, and produces no measurable improvement for Flux.1 at all — and that human judgment, not embedding-based metrics, was the only reliable way to rank checkpoints. The study's most transferable contribution for [[discipline-specific-aied|domain-specific AIED]] is its methodological warning: standard text-image metrics (CLIP, KID, CMMD) disagreed with each other and with expert assessment on unfamiliar, specialized imagery.

## Overview

General-purpose text-to-image models are increasingly proposed as content-generation tools for teaching, but they are trained on public image distributions in which specialized engineering concepts are rare. The authors argue that a generated reactor diagram that is visually convincing but physically wrong is worse than no diagram in a safety-critical domain, and they treat nuclear engineering as a hard test case: fuel assemblies, reactor cores, containment structures, spent fuel, and fusion designs must be both realistic and technically accurate.

The paper asks three questions: whether domain-specific fine-tuning can close that gap, how fine-tuning behaves across different generative architectures, and how fine-tuned [[open-source|open models]] compare with the leading commercial systems.

## Study Design & Method

- **Dataset.** 1,000 captioned nuclear energy images assembled from three nuclear-engineering image resources via an automated Python pipeline that extracts images from publications. Because the open-source models could not reliably render correct English annotation text, text was removed from the training images.
- **Models and checkpoints.** Three open-source systems were fine-tuned: Stable Diffusion XL, SD-v3.5-Medium, and the flow-matching Flux.1 model. Evaluation compared the zero-shot baseline against a sweep of fine-tuning checkpoints for each model on 300 test prompts.
- **Metrics.** Frechet Inception Distance was avoided as biased at small sample sizes; the study used Kernel Inception Distance (KID) and CLIP-MMD (CMMD) for distributional similarity, plus CLIP score for text-image alignment. Image Reward and VQ² were also tried and, in the authors' account, failed to capture the effect of fine-tuning.
- **[[qualitative-research|Qualitative]] protocol.** All generations for a prompt — every checkpoint plus the real image — were shown to a human judge, who picked the image closest to the real one; the number of prompts where *no* checkpoint produced a close image was also counted. The authors deliberately kept this assessment purely human rather than delegating it to a model.

## Key Findings

- **Fine-tuning helped, but unevenly across architectures.** Best CMMD and KID scores were close to zero for both Stable Diffusion models and markedly worse for Flux.1, which never caught up.
- **[[quantitative-research|Quantitative]] metrics disagreed with each other.** For both SD models the lowest KID and lowest CMMD belonged to *different* checkpoints, and CLIP score pointed the other way entirely, ranking the zero-shot models best and suggesting fine-tuning was ineffective for SDXL and SD-v3.5-Medium. The authors attribute this to embedding models failing on unfamiliar nuclear imagery; KID and CMMD fared better than CLIP only because they have a reference image to compare against.
- **Expert judgment overturned the metric ranking.** On the test prompts, SD-v3.5-Medium failed to generate a reasonably close image in most instances while SDXL failed in a small fraction. Flux.1 failed on all of them and was excluded from the checkpoint-comparison panel. The authors also note that models trained for many steps remained unusable by qualitative assessment even though CMMD and KID had already begun to flatten.
- **Scale was not the explanation.** SDXL has slightly more trainable parameters than SD-v3.5-Medium, a small difference the authors explicitly doubt as the cause of the performance gap. Flux.1's failure is attributed tentatively to LoRA compression of a much larger model and possibly overfitting at a high LoRA rank; retrying at lower ranks produced nearly identical images.
- **Best checkpoints came late.** SDXL's three strongest checkpoints were the last ones saved, suggesting longer training helps, with the caveat that it can also overfit. SD-v3.5-Medium's best checkpoints scored far lower.
- **More images and prompt rewording did not rescue accuracy.** For a set of prompts on which all three models failed, extra generations per prompt left SD-v3.5-Medium and Flux.1 inaccurate every time and SDXL only rarely closer. Reworded variants of failed prompts also failed to help, leading the authors to conclude that accuracy depends mainly on the quality of fine-tuning rather than on [[prompt-engineering|prompting]].
- **Commercial systems were better at the general concept and still wrong on the details.** GPT-Image-2.0, Gemini-3.1-Flash-Image, and Midjourney were run on the same 300 prompts. GPT-Image-2 finished with no failures, Gemini finished faster but failed on a few prompts with server errors (eventually rerun to zero), and Midjourney was only accessible through a third-party API and generated nearly all prompts. GPT-Image-2 and Gemini were substantially better than Midjourney at recognizing nuclear concepts, yet still missed design details — and Gemini produced annotated diagrams with correct English words used incorrectly, labeling a pump as a "compressor" in a thermal-cycle diagram.

## What this means for practice

- **Instructors.** Do not put generated diagrams in front of learners without expert checking in a safety-critical domain: on the test prompts, SD-v3.5-Medium failed to produce a reasonably close image in most cases, SDXL failed in a small fraction, and Flux.1 failed on all of them.
- **Developers.** Rank checkpoints by human judgment rather than by embedding metrics; for both Stable Diffusion models the lowest KID and lowest CMMD belonged to different checkpoints, CLIP score ranked the zero-shot models best, and only the human comparison tracked expert assessment.
- **Instructors.** Use commercial models for broad concept [[visualization|visualization]] but not for technical detail: GPT-Image-2.0 and Gemini-3.1-Flash-Image recognized nuclear concepts better than Midjourney, yet still missed design details, and Gemini labeled a pump as a "compressor" in a thermal-cycle diagram.
- **Developers.** Do not generalize a domain-adaptation result across architectures: on the same captioned images, [[generative-ai|fine-tuning]] substantially helped SDXL, gave limited gains for SD-v3.5-Medium, and produced no measurable improvement for Flux.1 — the [[ai-ed-evaluation|evaluation validity]] problem the study documents is that a cheap metric would have reported the opposite.
- **Administrators.** Budget human assessor time and long training runs: the best SDXL checkpoints were the last ones saved, and neither extra generations per prompt nor reworded prompts rescued the prompts all three models failed.

## Limitations

- The training corpus is 1,000 captioned images with captions taken from the source publications, which the authors state may be short and insufficiently descriptive; they call for datasets of hundreds of thousands of images.
- Assessment depended on human involvement for every generation — a cost the authors list as a limitation — and the quantitative metrics required a reference image to be meaningful.
- CLIP score disagreed with expert judgment, so the study ended with no validated automatic metric for this domain; the authors propose training a nuclear-specific embedding model.
- Hardware constrained the comparison: only full fine-tunes of SDXL and SD-v3.5-Medium plus a LoRA fine-tune of Flux.1 at a high rank were possible, so larger models (SD-v3.5-Large, full Flux.1) were never tested.

## Citation

Mohammed I. Radaideh, Jeremy Moon, Andre Gala-Garza, Emma Son, Yug Shah, & Majdi I. Radaideh (2026). [NuclearDiffusion: Text-to-Image Foundation Models for Learning Nuclear Energy Concepts](https://arxiv.org/abs/2608.04030). arXiv preprint (cross-listed cs.GR/cs.CY).
