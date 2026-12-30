---
title: "Toward Calibrating Mental Models of LLM-Infused Search through Onboarding"
created: "2026-12-30T05:36:00-05:00"
updated: "2026-12-30T09:46:00-05:00"
published: "2026-12-29"
type: article
authors: ["Oliver Huang", "Majeed Kazemitabaar", "April Wang"]
venue: "arXiv"
doi: "10.48550/arXiv.2612.47068"
source_url: "https://arxiv.org/abs/2612.47068"
sources: ["raw/papers/huang-calibrating-mental-models-llm-search-onboarding-2026.md"]
evidence_context: educational
page_kind: [commentary]
research_method: [position paper]
methods: []
discipline: []
level: [higher ed]
audience: [instructors, researchers, curriculum designers]
foundations: [critical-thinking]
pedagogy: []
technology: [llm, prompt-engineering]
assessment: []
institutions: []
ethics: [ai-sycophancy]
confidence: low
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-30"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Huang et al. (2026) propose an onboarding workflow to calibrate users' mental models of [[llm|LLM]]-infused search before they rely on it. The argument starts from selective exposure: search systems that synthesize answers shape which sources are seen, and users' wording can produce one-sided evidence, an effect that may be amplified by [[ai-sycophancy|sycophancy]]. Their proposed workflow has three stages — search as usual and observe opinion drift, reveal omitted sources and compare one's shift with others, then vary wording and compare answers. The paper argues that this could teach users that an answer is a selection shaped by their prompt, and that [[prompt-engineering|prompt]] choices and [[critical-thinking|critical thinking]] are part of information literacy. It is a position paper with no empirical evaluation; the design challenges and open questions are its main contribution.

## Key Findings

1. **The problem is selective exposure.** LLM-infused search hides which sources were retrieved and omitted, and users cannot easily see the boundaries of an answer.
2. **Prompt wording shapes evidence.** On contested topics, different wordings can each return a plausible but one-sided answer, and users tend to write prompts that lean toward their prior views.
3. **Sycophancy can reinforce misconceptions.** The paper notes that models may agree with users and that this agreement is often unnoticed.
4. **The proposal is a three-stage onboarding.** Users experience opinion drift, see what their answer left out, and compare answers across wordings.
5. **The target is a calibrated mental model.** The aim is for users to understand that an answer is one selection and to choose wording deliberately.
6. **Evaluation is future work.** The authors outline measures of mental-model change, search behavior, belief change, and collective polarisation but report no study.

## The problem: hidden selection

The paper begins with a contrast between traditional web search and [[llm|LLM-infused search]]. In traditional search, users see a ranked list and can inspect alternatives they skip. In LLM-infused search, a system retrieves sources, selects some, and synthesizes an answer; citations may be shown, but omitted sources and the reasons for omission are not. Users therefore cannot tell whether other relevant information exists.

This matters most for controversial topics where no single answer is correct. The authors cite prior work showing that LLM-infused search widens gaps between people with different views more than traditional search does. People write more one-sided prompts, judge what they find more one-sidedly, and may carry over misconceptions from traditional search, such as assuming their own wording is neutral. The paper describes this as a calibration problem at the level of individual mental models, which accumulates into a collective polarisation gap.

## A three-stage onboarding workflow

The proposed onboarding is completed before everyday use. In **Stage 1**, users search as they normally would, asking follow-up questions while the system's retrieved sources remain hidden; they see how their opinion shifts. In **Stage 2**, the system reveals what their answers left out, shows the opinion shift of other people who asked leaning questions in either direction, and makes the selection visible. In **Stage 3**, users change the [[prompt-engineering|wording]] of a question and compare answers across wordings and repeated generations, learning how wording shapes coverage.

The authors argue that this sequence should make the harm feel personal and consequential in a safe setting, prompting users to notice that their mental model is miscalibrated. They acknowledge that the design is speculative: showing users an omission might lead them to distrust all answers rather than calibrate, and eliciting a mental model may itself change it. The paper closes with open questions about what to show, how much understanding is needed before behavior changes, and how to measure collective effects.

## What this means for practice

- **Instructors.** Teach LLM search as a selection process: have students compare answers to differently worded prompts and identify omitted evidence.
- **Designers.** Show provenance and omissions, not only cited sources; consider an onboarding stage before high-stakes use.
- **Librarians and writing centers.** Add prompt-comparison exercises to [[information-and-media-literacy|information literacy]] sessions, especially for contested topics.
- **Researchers.** Test whether onboarding changes search behavior and beliefs, and whether effects persist or reduce polarisation.

## Limitations

- Position paper with no empirical study, sample, or outcome data; the workflow has not been evaluated.
- The proposal assumes users will engage with a brief onboarding and that revealing omissions will improve calibration rather than breed cynicism.
- The paper does not specify how to select examples safely or how to measure mental models without altering them.
- Effects on collective polarisation are hypothesized, not demonstrated; individual-level calibration may not aggregate.

## Citation

Huang, O., Kazemitabaar, M., & Wang, A. (2026). [*Toward Calibrating Mental Models of LLM-Infused Search through Onboarding*](https://arxiv.org/abs/2612.47068). *arXiv*. https://doi.org/10.48550/arXiv.2612.47068
