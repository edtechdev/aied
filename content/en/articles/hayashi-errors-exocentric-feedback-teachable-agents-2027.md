---
title: "Do Errors Teach Better? The Role of Exocentric Feedback From Erroneous Teachable Agents in Collaborative Learning"
created: "2026-12-31T07:15:00-05:00"
updated: "2026-12-31T07:15:00-05:00"
published: "2027-01-01"
type: article
authors: ["Yugo Hayashi", "Shigen Shimojo", "Tatsuyuki Kawamura"]
venue: "Journal of Computer Assisted Learning"
doi: "10.1002/jcal.70377"
source_url: "https://doi.org/10.1002/jcal.70377"
sources: ["raw/papers/hayashi-errors-exocentric-feedback-teachable-agents-2027.md"]
evidence_context: educational
page_kind: [evaluation]
research_method: [experiment]
methods: [mixed-methods-research]
discipline: [psychology education]
level: [higher ed]
audience: [instructors, researchers, educational technology developers]
foundations: []
pedagogy: [collaborative-learning]
technology: [pedagogical-agent]
assessment: []
institutions: []
ethics: []
confidence: high
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-31"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Hayashi et al. (2027) test whether [[pedagogical-agent|teachable agents]] that generate errors grounded in learners' own concept maps improve conceptual understanding in [[collaborative-learning|collaborative learning]]. The study reports two experiments with 245 Japanese undergraduates in dyads using an ACT-R teachable agent for an attribution-theory concept-mapping task. Experiment 1 found that agent conditions outperformed a no-agent control and fostered more interactive dialogue, while only erroneous examples predicted productive map revisions. Experiment 2, using a 2 × 2 design crossing example type and generation perspective, found that exocentric–erroneous agents produced the highest learning gains, richest dialogue, and most revisions; egocentric errors were ineffective. The authors argue that the benefit of errors depends on their relevance to learners' current understanding.

## Key Findings

1. **Teachable-agent feedback helped in Experiment 1.** Both the correct-example and erroneous-example agents outperformed the no-agent control and prompted more interactive dialogue.
2. **Erroneous examples specifically supported map revision.** Correct and erroneous examples produced similar learning gains, but only erroneous feedback was associated with productive map revisions.
3. **Exocentric errors were most effective in Experiment 2.** The exocentric–erroneous teachable agent produced the highest learning gains, richest dialogue, and most map revisions.
4. **Egocentric errors were ineffective.** Errors not grounded in learners' current maps did not improve outcomes, indicating that relevance to existing knowledge matters.
5. **Multiple measures converged.** The study measured pre/post learning gains, discourse quality, and map revisions; epistemic network analysis and dialogue excerpts supported the quantitative findings.

## Study design

Experiment 1 recruited 113 Japanese undergraduates assigned to dyads; 36, 36, and 38 learners were distributed across control, correct-example, and erroneous-example conditions after three exclusions. Experiment 2 recruited 132 undergraduates in dyads and assigned them to a 2 × 2 design: example type (correct vs. erroneous) crossed with generation perspective (exocentric vs. egocentric). The teachable agent was built on the ACT-R cognitive architecture and produced worked examples based on learners' concept maps during a collaborative attribution-theory task.

Learning was measured through pre- and post-test gains, dialogue quality using the ICAP framework and interaction coding, and revisions to concept maps. The authors supplemented the experiments with epistemic network analysis to compare dialogue structures across conditions.

## What this means for practice

- **Instructors.** Treat errors as instructional material only when they are connected to what students already think; ungrounded errors can simply confuse.
- **Designers.** Build [[pedagogical-agent|teachable agents]] that draw on learners' current maps or explanations rather than generic misconceptions.
- **Researchers.** Look at revisions and talk quality, not only test gains, when evaluating [[collaborative-learning|collaborative learning]] with AI; a larger gain may involve different mechanisms than productive revision.

## Limitations

Participants were Japanese undergraduates in a laboratory task on attribution theory, so transfer to other subjects and classroom settings is uncertain. The dyads worked in text-based chat with a specific teachable agent, and learning was measured immediately after the intervention. The experiments show short-term effects of the example conditions, not long-term retention or effects of repeated use outside the experiment.

## Citation

Hayashi, Y., Shimojo, S., & Kawamura, T. (2027). [*Do Errors Teach Better? The Role of Exocentric Feedback From Erroneous Teachable Agents in Collaborative Learning*](https://doi.org/10.1002/jcal.70377). *Journal of Computer Assisted Learning, 43*(1), e70377. https://doi.org/10.1002/jcal.70377
