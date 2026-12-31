---
title: "Preferred scaffolding does not lead to better learning performance: Empirical evidence from AI-supported mathematical modelling"
doi: "10.1016/j.caeai.2026.100669"
created: "2026-08-23T08:07:04-04:00"
updated: "2026-12-31T13:10:00-05:00"
type: article
pedagogy: [scaffolding, student-engagement]
technology: [generative-ai, pedagogical-agent]
research_method: [experiment]
discipline: [math education]
sources: ['raw/papers/preferred-scaffolding-ai-mathematical-modeling.md']
confidence: high
audience: [instructional designers, instructors]
level: [higher ed]
page_kind: [evaluation]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
---

> **Synthesis:** Zhu and Yang (2026) report that Treating AI roles as [[scaffolding|scaffolding]] configurations rather than social labels, this experiment found the roles students liked most were not the roles that produced the best performance. Peer and Teaching Assistant configurations, which distributed epistemic agency and required learners to articulate their own reasoning, produced superior Model Abstraction and [[reflection|reflection]] & Iteration scores, while preferred directive roles reduced the cognitive work left to the learner. Because all four competent roles were rated similarly on usefulness, ease of use, and self-efficacy, learner preference proved a poor proxy for scaffolding effectiveness.

Zhu, Yang, and Yang (2026) tested five [[student-ai-interaction|AI interaction]] roles — Tutor, Teaching Assistant (TA), Peer, Excellent Student, and Struggling Student — as distinct [[scaffolding|scaffolding]] configurations in AI-assisted mathematical modeling (MM). In a randomized within-subjects experiment, 26 university students completed an unassisted baseline plus five comparable modeling tasks (4-min limit each), the AI assuming a different role per round, with role order counterbalanced across five groups by a 5 × 5 Latin square. Responses came from DeepSeek-V3.1, and competency was rated from the interaction logs against a four-dimension [[rubrics|rubric]].

The headline result is a divergence between measured performance and preference. Competency was highest with the Peer and TA roles and lowest with the Struggling Student, yet students preferred the directive Tutor and Excellent Student roles, rating them highest on usefulness, ease of use, and [[self-efficacy|self-efficacy]]. The authors conclude that preference tracked fluency and reduced uncertainty, while competency depended on active generation, epistemic [[agency|agency]], and reflective reasoning.


## Key Findings
1. Every comparison in the study rests on 520 rubric-rated observations from 26 university students, scored across four modeling dimensions on a four-point scale, with no missing values in the final model.
2. The Peer role produced the highest overall competency scores and the Struggling Student the lowest. Peer averaged 7.92 on the summed rubric against 6.08 for the Struggling Student, with the Teaching Assistant, Tutor, and Excellent Student falling in between.
3. Model Abstraction split the roles sharply. The Excellent Student, which hands over complete solutions, scored well below the Peer, Teaching Assistant, and Tutor roles, and the Struggling Student also trailed the Tutor and the Teaching Assistant.
4. In Reflection & Iteration the ordering shifted: the Excellent Student and the Peer both outperformed the Struggling Student, while Situation Understanding and Mathematical Representation showed no reliable differences between roles — the latter, the authors suggest, a possible sign of [[ai-dependence|AI dependence]].
5. Preference ran against measured performance. Students ranked the Tutor role most favorably and the Struggling Student least, and their ratings of self-efficacy, usefulness, and ease of use split the same way, with the Struggling role lowest and the other four indistinguishable.

## Five roles as scaffolding configurations

Role names here are shorthand for interaction patterns. The Tutor explains concepts first, guides thinking with questions, and gives the solution only after confirming understanding; the Teaching Assistant never supplies the final answer, relying on open-ended questions and hints; the Peer discusses collaboratively; the Excellent Student delivers correct answers immediately without explaining the process; the Struggling Student makes errors, hedges, and sometimes goes silent. Because these prompts were the manipulation, the comparison isolates scaffolding behavior rather than personality. The authors identify four mechanisms behind the effects: directiveness of guidance, distribution of epistemic agency between learner and AI, cognitive effort elicited, and perceived clarity and reliability.

## Where scaffolding changed measured performance

Effects were process-sensitive rather than uniform across modeling stages. In Model Abstraction, contingent and process-oriented configurations (Tutor, TA, Peer) outperformed both excessive guidance (the Excellent Student, whose direct solutions bypassed students' generative reasoning) and insufficient guidance (the Struggling Student, whose inconsistent input raised cognitive load and disrupted identification of key modeling variables). Reflection & Iteration differed: Peer, Excellent Student, and Tutor performed relatively well, which the authors attribute to contrastive scaffolding — exposure to alternative solutions prompts learners to evaluate and revise their own models — whereas the TA's emphasis on independent [[problem-solving|problem-solving]] left fewer opportunities for comparison. Situation Understanding showed no significant differences, and Mathematical Representation stayed low across all five configurations, suggesting representation may need extended, explicitly structured scaffolding.

## Why preference diverged from performance

Preference and competency were shaped by different mechanisms. Directive configurations supplied immediate answers and a clearly identifiable path to completion, reducing uncertainty and raising confidence and efficiency — hence their high usefulness, ease of use, and self-efficacy ratings — but they also shifted responsibility for reasoning toward the AI and reduced opportunities to formulate assumptions, explain relationships, compare alternatives, and revise models independently. The Peer and TA configurations required more active construction and created greater uncertainty and effort, which the authors judge instructionally productive. They anchor this in the [[icap-framework|ICAP framework]], which holds that constructive and [[student-engagement|interactive engagement]] produces deeper learning than passive reception, and in research on [[productive-failure|productive failure]] and [[desirable-difficulties|desirable difficulty]]. Thematic analysis of 130 feedback instances reinforced the pattern: positive themes centered on response clarity and instructional guidance, negative themes on ambiguity, [[pedagogy|pedagogical]] deficiency, and credibility concerns.

## What this means for practice

- **Instructors.** Do not read enthusiasm for a directive AI assistant as evidence that it teaches well. Students here preferred the Tutor and Excellent Student roles, yet Peer and TA configurations produced significantly better Model Abstraction and Reflection & Iteration scores. Build hint-based AI interaction into those phases; reserve directive help for validation and consolidation.
- **Instructional designers.** Adopt the authors' adaptive role alignment: because abstraction, representation, and refinement demand different support, a single static role is the wrong target. Sequence scaffolding by modeling phase, not by the persona learners find comfortable.
- **Educational technology developers.** Treat [[technology-acceptance-model|perceived usefulness]], ease of use, and satisfaction as insufficient indicators of scaffolding effectiveness — the four competent roles were rated similarly on all three while producing different competency outcomes. Prioritize architectures that make learners explain, compare, and revise, whether by role-switching within one agent or [[agentic-ai|multi-agent]] systems with complementary roles.

## Limitations

- The analytical sample was 26 participants, after excluding 32 no-shows, 3 withdrawals, and 4 cases of invalid data, recruited by convenience sampling with voluntary self-enrollment. The authors state findings should be interpreted with caution and that larger, more diverse samples are needed for statistical power and external validity.
- The five tasks ran in a fixed sequence from Task A to Task E, so although the Latin square paired each role once with each task across groups, task and order effects were not estimated separately. Only five AI roles were tested, each a single agent working with one learner, leaving group and multi-agent setups untested.
- Preference and experience rest on [[self-report-measures|self-report]]: single-item, 5-point Likert measures after each round plus a final ranking. No long-term effects of sustained interaction were examined, so the study cannot speak to durable changes in modeling strategies or cognitive autonomy.

## Citation

Zhu, W., Yang, Y., & Yang, Y. (2026). [*Preferred scaffolding does not lead to better learning performance: Empirical evidence from AI-supported mathematical modelling*](https://doi.org/10.1016/j.caeai.2026.100669). *Computers and Education: Artificial Intelligence, 100669*.
