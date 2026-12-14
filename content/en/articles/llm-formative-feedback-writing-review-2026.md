---
title: "Large language models for formative feedback in writing instruction: a systematic review of classroom interventions, feedback quality, and student outcomes"
source_url: "https://doi.org/10.3389/feduc.2026.1834085"
created: "2026-12-11T14:41:53-05:00"
updated: "2026-12-14T18:05:00-05:00"
type: article
published: "2026"
sources: ['raw/papers/llm-formative-feedback-writing-review-2026.md']
confidence: high
contributors: [editor]
evidence_context: educational
discipline: [writing education]
level: [higher ed]
assessment: [formative-assessment, feedback]
methods: [meta-analysis-systematic-review]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-11"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-14"
    agent: hermes-agent

---

> **Synthesis:** Jiao and Wang (2026) review classroom studies of large language models delivering formative [[feedback|feedback]] on student writing, spanning short controlled trials and semester-long courses across many national settings. The review separates what the machines do well from what teachers still do better. Models are fast, tireless, and reliable on grammar, wording, and structural repair, and they sustain iterative revision in ways overstretched instructors cannot. Teachers remain stronger on argument, context, and dialogue. The authors read the pattern as a case for hybrid arrangements in which teacher mediation surrounds machine suggestions instead of being replaced by them, and they flag feedback literacy and over-reliance as unresolved design problems.

## Key Findings

1. **Gains cluster at the sentence and the surface.** Students using model feedback improved grammar, lexical variety, cohesion, and overall writing scores, and most interventions reported favorable writing outcomes.
2. **Teachers keep the higher-order ground.** Human feedback was judged clearer, better prioritized, and more responsive on argument development and contextual interpretation of a draft.
3. **Teacher mediation separates the strong studies from the weak ones.** Deeper learning appeared where instructors reviewed, selected, or discussed AI suggestions with students rather than leaving them to work alone.
4. **Feedback literacy was mostly assumed rather than taught.** Only a small number of studies made interpreting and judging feedback an explicit instructional goal.
5. **The evidence base is narrow.** Most studies sat in university writing courses, and only a handful addressed secondary or elementary classrooms.

## Study Design & Method

The review follows PRISMA 2020 and searched Scopus, IEEE Xplore, and ERIC on 20–24 February 2026, restricting records to work published after November 2022, when ChatGPT was launched. Two reviewers screened independently at every stage and resolved disagreements by discussion, with a third reviewer available for deadlocks. Eligibility used the PICOS frame: K–12 or higher education students, an LLM supplying formative feedback on writing, a comparator such as teacher feedback or a control group, and a measurable outcome. After 52 duplicates were removed, 77 reports reached full-text assessment, and thirty-four studies survived from 1,401 records. Methodological quality was appraised with the Mixed Methods Appraisal Tool, and findings were combined narratively rather than pooled.

That design can map a young field's intervention space and identify patterns that recur across settings. It cannot estimate how large an effect to expect, because outcome measures ranged from holistic scores to lexical diversity indices. It cannot attribute gains to the model rather than to novelty, practice, or extra instructor attention. It cannot generalize beyond the settings sampled. A [[meta-analysis-systematic-review|systematic review]] of this shape is an argument about the state of a literature, not a measurement of an intervention.

## Where the Evidence Holds and Where It Thins Out

The convergence at the level of error correction is the review's most solid result. Thirty-four studies ran in nineteen countries under designs ranging from controlled experiments to single-case reports, and the same finding recurs: models detect mistakes, restructure sentences, and keep students revising. Fourteen studies measured writing performance or linguistic quality directly, and gains in grammar, lexical diversity, and cohesion are the common report. Speed carries real pedagogical weight here. Rapid responses enable rapid and iterative revision, and several studies document multiple revision cycles where feedback was prompt-specific and structured.

The evidence thins sharply as the target moves up the text. Only a small number of studies examined feedback quality itself rather than satisfaction with it, and those that did found teachers ahead on clarity, on prioritization of revision needs, and on general accuracy. The feed-forward question — what should this student do next, given this argument, this assignment, this stage of the course — is where model feedback was least adequate. It is also the hardest thing to capture with a holistic score, which is why the qualitative comparisons matter more than their sample sizes suggest. Steiss and colleagues found human reviewers better at directing revision; Mah and colleagues found model comments settling into sentence-level correction while teachers opened dialogue about ideas.

What the pattern implies is a division of labor rather than a capability ceiling. The studies reporting deeper learning were the ones where an instructor stood between the suggestion and the student, reviewing it, selecting from it, or teaching a class around it; the ones where students worked autonomously did less well. That is a design finding, and it points at the neglected variable in most implementations, which is what students are taught to do with a comment before they act on it. Where [[feedback-literacy|feedback literacy]] was treated as an outcome in its own right, students learned to weigh suggestions; where it was assumed, they applied them.

The risk follows from the same mechanism. If students cannot tell a good suggestion from a plausible one, fluent output trains compliance rather than judgment, and the review records this concern in several studies. The pattern across these studies is therefore less about what LLMs can write than about what classrooms do with the writing they return.

## Connection to the broader knowledge base

Read against the wider literature on [[writing-education|writing education]], the review lands where feedback research has long pointed. Hattie and Timperley's distinction among feed up, feed back, feed forward, and self-regulation organizes these findings almost too neatly. The machine is strongest where the target is visible in the text and weakest where it requires a theory of the writer. The review also sits inside the automated writing evaluation lineage, which had already reported moderate gains from machine feedback while noting wide variation across intervention designs and settings. What is new is the conversational surface of [[generative-ai|generative AI]] and the corresponding risk that fluency gets mistaken for understanding. The studies on student preference add a caution that sits awkwardly beside the outcome data: learners often preferred teacher judgment on grounds of authority and contextual fit rather than accuracy. Preference and performance do not always move together.

## What this means for practice

- **Instructors.** Reserve class time for the revision decisions a model cannot make, namely which comment matters, why it matters, and what argument it serves.
- **Course designers.** Build a feedback-evaluation task into the syllabus so students judge suggestions before applying them, and grade the judgment.
- **Program leads.** Position AI as a first pass and keep teacher review on any draft that carries a grade, particularly where argument is the learning target.
- **Researchers.** Report comparator conditions and outcome definitions explicitly; the field's heterogeneity now constrains what any synthesis can conclude.
- **Administrators.** Settle data-handling expectations before adoption, since student drafts on commercial platforms raise privacy questions the reviewed studies rarely examine.

## Limitations

- The thirty-four studies vary enough in design, duration, sample size, and outcome measure that pooling was impossible, and the authors say so plainly. Most sit in university-level EFL and ESL writing courses, so the transfer to secondary or primary classrooms rests on three secondary studies and one elementary study.
- Many interventions were short or single-cycle, which leaves long-term effects on writing development, autonomy, and over-reliance unobserved.
- Randomized trials are close to absent, and roughly one-third of studies used fewer than forty participants, so observed gains may reflect maturation, practice, or instructor enthusiasm as much as the model.
- Several outcomes are self-report, and only three studies examined feedback quality directly, so the review's central comparison rests on a thin base.
- The protocol was not registered in PROSPERO, and the search drew on three databases, which likely narrows the range of classrooms represented.
- The authors describe their conclusions as indicative rather than definitive, and that reading is fair.

## Citation

Jiao, Y., & Wang, Q. (2026). [*Large language models for formative feedback in writing instruction: a systematic review of classroom interventions, feedback quality, and student outcomes*](https://doi.org/10.3389/feduc.2026.1834085). Frontiers in Education, 11:1834085.
