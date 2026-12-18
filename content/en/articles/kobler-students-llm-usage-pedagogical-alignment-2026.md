---
title: "Your Students Don’t Use LLMs Like You Wish They Did"
created: "2026-12-16T15:39:00-05:00"
updated: "2026-12-18T04:12:50-05:00"
type: article
authors: ["Sebastian Kobler", "Matthew Clemson", "Angela Sun", "Jonathan K. Kummerfeld"]
venue: "Proceedings of the 64th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers)"
published: "2026-07"
doi: "10.18653/v1/2026.acl-long.875"
source_url: "https://aclanthology.org/2026.acl-long.875/"
sources: ["raw/papers/kobler-students-llm-usage-pedagogical-alignment-2026.md"]
confidence: high
evidence_context: educational
technology: [llm, generative-ai, conversational-ai, learning-analytics]
pedagogy: [help-seeking, self-regulated-learning]
methods: [quantitative-research]
discipline: [stem education]
level: [higher ed, undergraduate]
audience: [instructors, educational technology developers, learning analytics designers, researchers]
page_kind: [evaluation, framework]
research_method: [secondary analysis]
contributors: [editor]
source_depth: full text
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-16"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-18"
    agent: hermes-agent
verified: [citation, numbers]
---

> **Synthesis:** Kobler et al. (2026) argue that educational chatbot evaluation often measures engagement or satisfaction rather than whether students are actually learning. They introduce six computational metrics for pedagogical alignment in student–AI dialogue and apply them to real conversations from four university courses. The pattern is stark: students mostly use the tools for answer extraction, especially around deadlines, and deployment context predicts usage more strongly than student preference or system design. When tools are optional, use clusters around exams; when they are built into a course, students paste assignment questions and ask for solutions. The authors offer a framework and metrics for [[learning-analytics|learning analytics]], not a claim that a particular tutor design will change behavior, and they caution that whole-dialogue evaluation hides the turn-by-turn patterns that matter for [[help-seeking|help-seeking]] and [[self-regulated-learning|self-regulated learning]].

## Key Findings

1. **Engagement is not pedagogical alignment.** High conversational engagement can coexist with answer-extraction behavior that bypasses the learning opportunity.
2. **Students mostly seek answers.** Across 12,650 messages in 500 student–AI conversations from four courses, answer-seeking dominated learning-oriented dialogue.
3. **Deployment context matters most.** When AI tools were optional, 59% of semester interactions occurred during one exam week; when integrated into course structure, students asked for solutions to verbatim assignment questions.
4. **Turn-level evaluation exposes what whole-dialogue scores miss.** A conversation can look productive overall while containing repeated direct-answer requests at key moments.
5. **Six metrics make the pattern visible.** Conversational engagement, learning orientation, scaffolding resistance, assignment dependency, crisis mode, and usage concentration capture different behaviors.
6. **The evidence base is narrow and partly unavailable.** The study analyzes four [[stem-education|STEM]] courses, and only a fifth of the conversations are public because of privacy and platform restrictions.

## What the study measures

The authors build six metrics from student–AI conversation logs. The Conversational Engagement Score captures exchange depth and follow-up behavior. The Learning Orientation Index distinguishes prompts that seek understanding from prompts that request a finished answer. Scaffolding Resistance measures whether a student rejects guidance in favor of direct solutions. Assignment Dependency Ratio tracks reliance on the AI for graded work, Crisis Mode Indicator flags deadline-driven usage, and Usage Concentration Index measures how compressed activity is across the term. Several metrics use [[llm|LLM]] scoring prompts, while others are count-based.

The empirical material comes from 12,650 messages across 500 conversations from four university courses. The courses include STEM subjects, with one public dataset available and the remainder drawn from proprietary educational platforms. The authors compare usage patterns across course contexts rather than running a new intervention. That makes the study a secondary analysis of existing logs, augmented by qualitative examples and correlation patterns. Because the authors can see whether tools were optional or embedded in the course, they can ask whether context shapes behavior more than stated student preferences or interface features.

## What the patterns show

The strongest finding is the mismatch between what instructors design for and what students do. In optional deployments, use is heavily concentrated in one exam week: 59% of all semester interactions happen there, suggesting crisis-driven help-seeking rather than sustained practice. In course-integrated deployments, students paste assignment questions into the tool and ask for solutions. These are not subtle differences in wording; they are different modes of [[help-seeking|help-seeking]]. Whole-dialogue evaluators that average across a conversation can score such exchanges as engaged, while turn-by-turn metrics show a sequence of answer requests that skips the intended reasoning.

The authors argue that deployment context outweighs student preference or design in predicting usage. That is a challenge to evaluation practice: without examining deployed behavior, a team can produce a tutor that looks pedagogically sound in a lab and is used as an answer machine in a course. The metrics also give instructors and researchers a vocabulary for auditing [[academic-integrity|academic integrity]] and assignment dependency without treating every AI interaction as misconduct. The paper's implicit design implication is to build prompts or course structures that require students to articulate reasoning, but it does not test whether such changes work.

## Scope and open questions

The sample is four university STEM courses, and the authors note that the conversations are not representative of all disciplines or age groups. Only 20% of the data, the StudyChat portion, is public; the remaining 400 conversations come from proprietary platforms and cannot be released under ethics and privacy constraints. Some metrics rely on commercial LLM APIs, which complicates replication. The authors also note that their detection methods need discipline-specific refinement and that the study does not measure learning outcomes directly. These limits make the paper a diagnostic contribution and a set of measurement tools, not proof that answer-extraction behavior causes lower achievement. It also means the exact prevalence of each behavior should not be generalized to other institutions without similar logs.

## What this means for practice

- **Instructors.** Examine when and how students use adopted AI tools during the term. A tool that looks engaged may mainly be handling deadline emergencies or pasted assignment questions.
- **Educational technology developers.** Evaluate at the turn level, not only with whole-conversation engagement scores. Track direct-answer requests, scaffolding resistance, and assignment specificity in the dialogue.
- **Learning analytics designers.** Adopt behaviorally grounded metrics and report deployment context; the same tool can produce different usage patterns when optional versus required.
- **Administrators.** Pair AI access with course-design choices and academic-integrity guidance rather than relying on student preference surveys as evidence of learning.

## Limitations

- The study covers four university STEM courses and does not establish causal effects on learning.
- Only 20% of conversations are public; proprietary data and API dependence limit replication and generalizability.
- Metrics require discipline-specific refinement, and some LLM-scored behaviors may not transfer across contexts.
- Answer-extraction patterns are documented, but the paper does not test interventions designed to reduce them.

## Citation

Kobler, S., Clemson, M., Sun, A., & Kummerfeld, J. K. (2026). [*Your Students Don’t Use LLMs Like You Wish They Did*](https://aclanthology.org/2026.acl-long.875/). In *Proceedings of the 64th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers)*, 19146–19170. Association for Computational Linguistics.
