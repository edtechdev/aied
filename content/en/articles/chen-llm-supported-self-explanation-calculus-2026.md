---
title: "Practice Less, Explain More: LLM-Supported Self-Explanation Improves Explanation Quality on Transfer Problems in Calculus"
created: "2026-12-31T09:30:00-05:00"
updated: "2026-12-31T09:30:00-05:00"
published: "2026-05-30"
type: article
authors: ["Eason Chen", "Xinyi Tang", "Yvonne Zhao", "Meiyi Chen", "Meryam Elmir", "Elizabeth McLaughlin", "Mingyu Yuan", "Yumo Wang", "Shyam Agarwal", "Jared Cochrane", "Jionghao Lin", "Tongshuang Wu", "Ken Koedinger"]
venue: "arXiv"
doi: "10.48550/arXiv.2604.00142"
source_url: "https://arxiv.org/abs/2604.00142"
sources: ["raw/papers/chen-llm-supported-self-explanation-calculus-2026.md"]
evidence_context: educational
page_kind: [evaluation]
research_method: [experiment]
methods: [quantitative-research]
discipline: [math education]
level: [higher ed]
audience: [researchers, instructors, instructional designers]
foundations: []
pedagogy: [prior-knowledge, metacognition, self-regulated-learning]
technology: [generative-ai, llm]
assessment: []
institutions: []
ethics: []
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-31"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Chen et al. (2026) test whether LLM-supported self-explanation improves learning in a calculus practice environment. In a between-subjects experiment with 92 students, they compared no self-explanation, menu-based self-explanation, and open-ended self-explanation with LLM-generated feedback. All conditions improved from pretest to posttest, with no significant between-condition differences on the posttest. On transfer questions, open-ended self-explanation produced higher-quality explanations for "Not Enough Information" problems, though the corresponding multiple-choice advantage was not significant. The authors argue that LLM-supported explanation can improve transfer explanation quality even when students complete fewer practice problems.

## Key Findings

1. **No overall posttest advantage.** All three conditions showed positive learning gains, with no significant between-condition differences on the overall posttest.
2. **Explanation quality improved on transfer.** Open-ended self-explanation with LLM feedback produced significantly higher-quality explanations on "Not Enough Information" transfer problems.
3. **Accuracy did not follow.** The corresponding multiple-choice accuracy advantage on those problems was not significant.
4. **Broader transfer evidence was weaker.** Across all posttest open-ended explanations, the open-ended condition showed only a marginal advantage.
5. **Students practiced fewer problems.** The effect appeared even though learners in the open-ended condition completed substantially fewer practice problems in the same 60-minute session.

## Study design

The experiment randomly assigned 92 students to one of three conditions: a no-self-explanation control, menu-based self-explanation, and open-ended self-explanation with LLM-generated feedback. Students practiced calculus for a fixed 60 minutes and completed a posttest containing problem-solving and transfer items. Transfer outcomes included multiple-choice accuracy and open-ended explanation quality, scored with a validated rubric.

The paper reports one experiment with university students. It tests immediate posttest outcomes; it does not report delayed retention or long-term transfer. The authors note that the LLM feedback was part of the open-ended condition and cannot be separated from the act of writing an explanation.

## What this means for practice

- **Instructors.** Use open-ended explanation prompts on [[transfer-of-learning|transfer]] problems rather than only more practice problems; the benefit may appear in explanation quality before it appears in selected-response accuracy.
- **Instructional designers.** Build [[self-explanation|self-explanation]] into AI-supported practice with clear rubrics and feedback, and measure explanation quality separately from answer accuracy.
- **Researchers.** Test delayed outcomes and isolate the contribution of LLM feedback from the explanation prompt itself.

## Limitations

The study has 92 participants in a single calculus context and measures immediate posttest performance. Multiple-choice accuracy did not improve significantly, and the broader explanation advantage was only marginal. Self-selection, attrition, and the short practice session limit claims about durable learning.

## Citation

Chen, E., Tang, X., Zhao, Y., Chen, M., Elmir, M., McLaughlin, E., Yuan, M., Wang, Y., Agarwal, S., Cochrane, J., Lin, J., Wu, T., & Koedinger, K. (2026). [*Practice Less, Explain More: LLM-Supported Self-Explanation Improves Explanation Quality on Transfer Problems in Calculus*](https://arxiv.org/abs/2604.00142). *arXiv*. https://doi.org/10.48550/arXiv.2604.00142
