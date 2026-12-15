---
title: Patterns of Learner-AI Interaction and Academic Performance in an Object-Oriented Programming Course
created: "2026-07-31T04:33:04-04:00"
updated: "2026-12-15T17:42:00-05:00"
type: article
foundations: [ai-education]
technology: [generative-ai, learning-analytics]
research_method: [survey]
discipline: [cs education, stem education]
audience: [learners]
level: [higher ed]
sources: ['raw/papers/2607.24755.md']
confidence: high
page_kind: [evaluation]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
---

> **Synthesis:** Lepp (2026) examines how different forms of learner-[[student-ai-interaction|AI interaction]] relate to learning outcomes in object-oriented programming courses. Identifies distinct patterns of [[generative-ai|GenAI]] use among students and correlates them with [[learning-gains|academic performance]], finding that certain interaction patterns (seeking explanation rather than code generation) are associated with stronger learning outcomes.

## Key Findings

- Survey data were collected from **210 undergraduate students** in a first-year object-oriented programming (OOP) course where **GenAI use was permitted for coursework but prohibited in assessments**.
- Students used GenAI **significantly more often for explanation seeking and debugging than for code generation**.
- **Cluster analysis identified five distinct learner-AI interaction profiles**, including a "smart" high-usage pattern characterized by **low reliance on code generation** and high use for conceptual support and learning gains. Usage patterns were associated with differences in **perceived assignment difficulty, self-assessed understanding, [[trust|trust in AI]]-generated code, and norm-related attitudes**.
- Critically, **no significant differences in assessment performance were found across clusters** — [[self-directed-learning|self-directed]] GenAI use alone did not lead to measurable learning gains.

## Study Design & Method

This full [[research-methods-aied|research]] paper investigates how students integrate GenAI tools when learning OOP and how different patterns of use relate to learning experiences and outcomes. The study surveyed 210 first-year undergraduates about their self-directed GenAI use, academic performance, perceived difficulty, understanding, and trust. Cluster analysis was used to derive learner-AI interaction profiles, which were then compared on the self-report and performance measures.

## What this means for practice

- **Learners.** Use GenAI for explanation seeking and debugging rather than code generation: students reached for those purposes significantly more often, and the profile with the lowest code-generation reliance reported the strongest conceptual support.
- **Learners.** Do not read heavy tool use as progress — the higher-usage profiles reported more trust in AI-generated code alongside greater perceived assignment difficulty and lower self-assessed understanding.
- **Learners.** Expect self-directed use alone to move no grades: no significant assessment-performance difference appeared across the five interaction profiles, so treat the tool as support for reasoning rather than a substitute for working problems through.
- **Learners.** Justify AI-assisted solutions and compare AI-generated code against your own, since the study ties deeper engagement to [[self-directed-learning|active]] explanation seeking, [[critical-thinking|critical evaluation]] of outputs, and [[reflection|reflection]] on process rather than to unguided task completion.

## Limitations

- All measures were [[self-report-measures|self-reported]], with no logs of actual AI interaction, so the five clusters are perceived usage profiles subject to recall bias and social-desirability effects, especially on rule compliance.
- The sample was 210 first-year undergraduates at a single institution in a single OOP course, limiting generalization to other settings and programming paradigms.
- A moderate silhouette coefficient means the clusters overlap, so the profiles capture broad tendencies rather than sharply separable categories.
- The design is observational rather than experimental, so the findings are descriptive associations; engagement depth was not measured and some clusters were small, leaving the study possibly underpowered for small performance differences.

## Citation

Marina Lepp (2026). [Patterns of Learner-AI Interaction and Academic Performance in an Object-Oriented Programming Course](https://arxiv.org/abs/2607.24755).
