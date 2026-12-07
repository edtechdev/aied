---
title: "How LLMs Distort Our Written Language"
created: "2026-12-07T05:10:00-05:00"
updated: "2026-12-07T05:10:00-05:00"
type: article
authors: ["Abdulhai, M.", "White, I.", "Wan, Y.", "Qureshi, I.", "Leibo, J. Z.", "Kleiman-Weiner, M.", "Jaques, N."]
published: "2026-08-26"
venue: "arXiv preprint (cs.CL), arXiv:2603.18161v2"
source_url: "https://arxiv.org/abs/2603.18161"
foundations: [ai-literacy]
technology: [llm, generative-ai]
assessment: [assessment, assessment-validity, automated-essay-scoring]
discipline: [writing education]
methods: [quantitative-research]
research_method: [experiment, secondary analysis]
level: [higher ed, adult learning]
audience: [instructors, researchers, assessment professionals]
page_kind: [evaluation]
sources: ['raw/papers/how-llms-distort-written-language-2026.md']
confidence: high
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-07"
    agent: hermes-agent
evidence_context: non_educational
---

> **Synthesis:** Using an [[llm|LLM]] to write or edit does not only change style; it can change the argument. In a randomized study of 100 US adults writing an essay on whether money leads to happiness, heavy LLM users were far more likely to end up neutral — 66.7% versus 39.5% in the control group — and reported that the result was less creative and less in their own voice, while remaining just as satisfied. A second study used 86 human essays from 2021, expert feedback and three frontier models: even when asked to fix grammar only, the models changed conclusions and shifted all essays in a common semantic direction. A third analysis of 18k ICLR 2026 peer reviews found that AI-generated reviews weighted clarity and significance less and gave higher scores. The paper is evidence about writing and evaluation outside the classroom. For [[writing-education|writing instruction]] and [[assessment|assessment]], it raises a concrete [[assessment-validity|validity]] problem: if the submitted text has been semantically steered, the artifact may not support the claim that the student made the argument.

## Key Findings

1. **The randomized study separated access from use.** One hundred native-English US participants were assigned to write without an LLM (n = 45) or with access to an embedded gpt-4o-mini (n = 55). Usage was classified from transcripts: 28 of the 55 used the model lightly, 12 refused to generate text with it, and 15 relied on it heavily. The heavy-use group is therefore naturalistic, not randomized.
2. **Heavy use moved essays toward neutrality.** In the control group, 32.6% argued for the proposition, 27.9% against and 39.5% were neutral. In the heavy-LLM group, 22.2% argued for, 11.1% against and 66.7% were neutral — a 68.9% increase in neutrality relative to control (p < .036). The authors describe this as a failure to convey the writer's actual opinion.
3. **Heavy users noticed the loss but liked the result.** Compared with the control group, heavy users rated their essays significantly less creative (t(69) = 2.110, p = .0385) and less in their own voice (t(69) = 5.799, p < .001), but were equally satisfied with the final product and reported similar difficulty organizing the essay and similar writing struggle.
4. **Even grammar-only editing changed meaning.** The ArgRewrite-v2 analysis used 86 human essays written in 2021, expert feedback and human-revised drafts. Three models — gpt-5-mini, gemini-2.5-flash and claude-haiku — were prompted to make general, minimal, grammar-only, completion or expansion revisions. All produced larger, similarly directed semantic shifts than the human revisers, and grammar-only prompts still changed the writer's conclusion in some essays.
5. **The changes were lexical and affective, not just semantic.** Human revisions produced modest vocabulary changes (JSD roughly 0.2–0.3); LLM revisions shifted much further, with a mean JSD of 0.476 for one general-revision condition. Across the studies, LLM text used fewer pronouns and more nouns and adjectives, increased positive sentiment by 37–54% and trust language by 17–53%, and also increased negative sentiment by 24–38% — more emotional and more analytical language at the same time.
6. **AI-generated peer reviews applied different criteria.** Of 75,000 ICLR 2026 reviews, 21% were classified as AI-generated. In a paired sample of 18k reviews from 9k papers, LLM reviews were 32% less likely to name clarity as a strength, 58% less likely to name clarity as a weakness, and 136% more likely to raise reproducibility. The results section reports mean scores of 4.43 for LLM reviews versus 4.13 for human reviews, about 10% higher; the abstract's phrase "a full point higher" does not match that reported difference.
7. **The proposed mechanism is preference optimization without preference preservation.** The authors argue that LLMs are trained to maximize favorable human responses but are not trained to infer and preserve an individual writer's intended meaning. That combination can reward fluent, emotional, confident prose that is broadly appealing but not faithful to the writer — a written-language analogue of engagement optimization.

## What the study measured — and what it did not

The human study is a randomized experiment about a short argumentative writing task, not a classroom intervention. Participants were US native English speakers recruited through Prolific, the prompt was a single happiness question, and the session was brief. The heavy-use group was defined after the fact from transcripts, so differences between heavy and light users may reflect pre-existing writing confidence, motivation or attitudes toward AI as well as the model's effect. The authors also note that their findings may differ in other languages and countries.

The ArgRewrite analysis is a counterfactual. The human essays and expert feedback are real, but the LLM revisions are generated by researchers, not by the original students. It shows what the models do when asked to edit, not how students actually use them over a semester. The peer-review analysis relies on a classifier to identify AI-generated reviews; the authors acknowledge that detection can err and introduce correlations. And the 4.43-versus-4.13 score gap matters: it is a real reported difference, but it is smaller than the abstract's "full point" language suggests.

## Why this matters for education

The educational implication is not that AI always makes student writing worse. It is that an edited artifact can no longer be read as direct evidence of the writer's stance. If a student begins with a position, asks a model to "clean up" the prose, and submits the result, the assessment may be measuring the model's preferred argument. That is a [[assessment-validity|validity]] problem before it is an integrity problem: the score may be reliable, but it supports the wrong inference about what the student knows or believes.

For [[writing-education|writing instruction]], the study argues for preserving the pre-AI draft and comparing it with the revised version. A revision log that records what the student asked for, what the model changed, and what the student accepted or rejected turns the drift into evidence. That is more useful than a generic disclosure statement, and it gives instructors something concrete to assess: not whether AI was used, but whether the student noticed and controlled the semantic shift.

For [[assessment|assessment]], the peer-review findings extend the problem to evaluation itself. If AI-assisted reviews systematically weight reproducibility over clarity and give higher scores, then programs that use AI to triage or draft feedback may be shifting their own criteria. The same risk applies to [[automated-essay-scoring|automated essay scoring]]: a model trained on human ratings may reward fluent, confident prose rather than the intended construct. The study does not test either educational use, but it identifies the mechanism that would need to be checked.

## What this means for practice

- **Instructors.** Require the pre-AI draft and a short revision account for major writing tasks. Ask students to identify one place where the model changed their meaning and explain whether they accepted the change.
- **Writing program leaders.** Do not treat "grammar-only" editing as semantics-neutral. Teach students to compare claims, not just sentence quality, and to restore their own position when the model has softened or shifted it.
- **Assessment designers.** If AI editing is permitted, define the claim the artifact is supposed to support and collect evidence that the student can defend the final position orally or in a reflection. A polished product alone is weaker evidence than it was before.
- **Faculty developers.** Use before-and-after examples to make semantic drift visible. The paper's examples show that the most consequential edits often look like ordinary improvements to clarity and flow.

## Limitations

- The randomized study is small (N = 100), uses one prompt and one language population, and classifies heavy use after randomization rather than assigning it.
- The ArgRewrite-v2 analysis is a counterfactual over 86 essays on one topic; the LLM revisions were produced by researchers, not observed student revisions.
- The peer-review analysis depends on an AI-text classifier and covers one conference and one year; detection error and selection effects are not fully resolved.
- The paper reports a 4.43-versus-4.13 score difference in its results, while the abstract says "a full point higher"; the discrepancy is a source inconsistency, not a finding to repeat.
- The educational implications are inferences. The study did not measure student learning, classroom writing development or the validity of grades under AI editing.

## Citation

Abdulhai, M., White, I., Wan, Y., Qureshi, I., Leibo, J. Z., Kleiman-Weiner, M., & Jaques, N. (2026). *[How LLMs Distort Our Written Language](https://arxiv.org/abs/2603.18161)* (arXiv:2603.18161v2). arXiv.
