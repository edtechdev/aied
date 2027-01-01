---
title: Self-Explanation
created: "2026-12-31T09:21:12-05:00"
updated: "2027-01-01T15:35:16-05:00"
source_updated: "2026-12-31T09:21:12-05:00"
type: concept
foundations: []
pedagogy: [cognitive-psychology, metacognition, self-regulated-learning, prior-knowledge]
technology: [generative-ai, llm]
audience: [learners, instructors, instructional designers, researchers]
level: [higher ed, k 12]
connected_concepts: [metacognition, reflection, self-regulated-learning, retrieval-spacing-interleaving, productive-failure, worked-examples, desirable-difficulties, feedback, scaffolding, transfer-of-learning, prior-knowledge]
connected_articles: [chen-llm-supported-self-explanation-calculus-2026, liu-xin-cai-genai-self-explanation-2026, structured-reflection-ai-explanatory-feedback-2026, genai-mindtool-generative-learning, llm-automated-assessment-student-self-explanations]
confidence: medium
contributors: [editor]
reviewed_by: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-31"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-31"
    agent: hermes-agent
---

> **Self-explanation** — the generative act of explaining material to oneself, or to an agent, in one's own words while learning. It is a constructive learning strategy rather than a feedback format: the learner has to select, organize, and connect ideas rather than recognize an answer. In AI-supported learning, the key design question is whether the system elicits an explanation before it supplies one.

## Questions to Consider

- When an LLM explains a problem clearly, what is left for the learner to do?
- Does self-explanation improve test scores, explanation quality, or both — and should those be measured separately?
- Why might self-explanation help transfer while leaving immediate accuracy unchanged?
- Should an AI evaluator grade explanation quality, or does that turn a learning act into an assessment product?
- Which students benefit from open-ended explanation, and which need a menu or scaffold first?

## Introduction

Self-explanation is one of the older constructs in learning science, but generative AI changes its role. A learner can now ask for an explanation at any moment, which makes receiving an explanation the default and producing one optional. The concept page asks what happens when the learner produces the explanation and the model responds to it.

The construct overlaps with [[reflection|reflection]], [[metacognition|metacognition]], and [[self-regulated-learning|self-regulated learning]], but is narrower than all three. Reflection is a retrospective examination of experience or work; metacognition is the monitoring and regulation of one's thinking; self-explanation is the in-the-moment act of articulating why something works or how a step follows. A learner can self-explain without writing a reflective essay, and can monitor their understanding without producing an explanation.

It is also related to [[retrieval-spacing-interleaving|retrieval practice]] and [[worked-examples|worked examples]]. A worked example supplies the solution; self-explanation asks the learner to reconstruct the reasoning behind it. [[productive-failure|Productive failure]] deliberately delays instruction so learners attempt a solution first; self-explanation can be the bridge between the attempt and the eventual explanation.

## Foundational evidence

Self-explanation follows from a constructive account of learning: new material is understood when the learner integrates it with prior knowledge rather than copying it. Explaining a step forces that integration, because the learner must select what matters, organize it and connect it to a principle. The activity is effortful, which is why it can fail or become shallow when the prompt is weak.

The self-explanation effect was established before generative AI, mainly in worked examples, expository texts, and mathematics. In a think-aloud study of students learning mechanics from worked-out examples, [Chi et al. (1989)](https://doi.org/10.1207/s15516709cog1302_1) found that students who learned with understanding generated more explanations that refined the conditions of example steps and connected them to principles. Students who learned less well generated fewer explanations and relied more heavily on the examples. The study described a difference between successful and unsuccessful learners, not yet a causal intervention.

[Chi et al. (1994)](https://doi.org/10.1207/s15516709cog1803_3) tested whether prompting the activity would produce the benefit. Fourteen eighth-grade students were asked to self-explain after each line of a passage on the human circulatory system; ten control students read the passage twice without prompts. The prompted group gained more from pretest to posttest and was more likely to construct a correct mental model. Students who generated more explanations did better than low explainers. The authors described self-explanation as constructive, integrative, and error-correcting: learners infer what the text leaves implicit, connect it to prior knowledge, and notice conflicts that prompt repair.

A training study by [Bielaczyc et al. (1995)](https://doi.org/10.1207/s1532690xci1302_3) added causal evidence in programming. Twenty-four university students with no programming experience worked through lessons; the instructional group received explicit training in self-explanation and self-regulation strategies, while a control group received similar activities without that training. The trained group used the strategies more and showed greater problem-solving gains. The study supports self-explanation as a teachable strategy, not only a trait that distinguishes strong students.

[Renkl (1997)](https://doi.org/10.1207/s15516709cog2101_1) examined whether the benefit was merely more time on task. Thirty-six university students studied probability from worked-out examples and thought aloud. Even after controlling for time on task, the quality of self-explanations predicted learning gains. Successful learners more often gave principle-based explanations, explicated how operators served goals, and reasoned ahead about the next step. The result matters for AI design: a learner can spend the same amount of time with a worked example and learn different amounts depending on the quality of the explanation generated.

Meta-analyses confirm a reliable but moderate effect. [Bisra et al. (2018)](https://doi.org/10.1007/s10648-018-9434-x) synthesized 69 effect sizes from 64 reports with 5,917 participants. Self-explanation prompts produced an overall weighted effect of g = 0.55, with larger benefits against no additional explanation (g = 0.67) than against instructional explanation (g = 0.35). The authors concluded that prompting self-explanation is a powerful intervention across a range of instructional conditions, while noting that much of its benefit overlaps with what a good explanation can supply. In mathematics, [Rittle-Johnson et al. (2017)](https://doi.org/10.1007/s11858-017-0834-z) found small-to-moderate immediate gains in procedural knowledge, conceptual knowledge, and procedural transfer; effects were weaker or absent on delayed measures, and evidence from classroom contexts was limited. Scaffolding high-quality explanations strengthened the immediate effect.

The broader learning-techniques review by [Dunlosky et al. (2013)](https://doi.org/10.1177/1529100612453266) rated self-explanation as having moderate utility. Its benefits generalized across some ages, materials, and outcomes, but evidence in authentic educational contexts was still limited compared with practice testing and distributed practice. Taken together, the foundational record supports a conditional claim: self-explanation helps when learners actually generate explanations that connect steps to principles, and the effect depends on prompt quality, scaffolding, prior knowledge, and the outcome measured.

For practice, ask learners to explain the steps and why they work before showing a solution, and prompt for principles and connections rather than a restatement. Use menus or scaffolds when prior knowledge is low, and score the reasoning in the explanation rather than only the final answer. Because gains weaken on delayed tests, pair self-explanation with retrieval practice and spaced review instead of treating one explanation as mastery.

## Why it should help

Self-explanation is a form of [[desirable-difficulties|desirable difficulty]]: it slows the learner down, makes gaps visible, and forces integration with [[prior-knowledge|prior knowledge]]. Explaining a solution can reveal an unstated assumption or a step the learner only recognized when they saw it. The effect is not automatic; an explanation can be shallow, copied, or disconnected from the problem.

In AI environments, the risk is that the model supplies a fluent explanation before the learner has tried to generate one. [[genai-mindtool-generative-learning|Dabbagh and Fake (2026)]] argue that generative AI should function as a mindtool for representing and revising knowledge, not only as an answer machine. The design implication is to put the learner's explanation before the model's.

## What the recent studies show

**LLM feedback after self-explanation.** [[liu-xin-cai-genai-self-explanation-2026|Liu and Xin (2026)]] tested two experiments with Chinese university students reading conflicting science texts. In the first, personalized GenAI feedback after self-explanation improved critical reading comprehension and germane cognitive load relative to comparison conditions. In the second, scaffolded prompts before error-based self-explanation improved explanation quality and metacognitive monitoring accuracy, though not critical reading comprehension. The pattern suggests that the prompt and feedback shape different outcomes: quality of explanation and monitoring can improve before comprehension scores do.

**LLM-supported open-ended explanation in calculus.** [[chen-llm-supported-self-explanation-calculus-2026|Chen et al. (2026)]] randomly assigned 92 students to no self-explanation, menu-based self-explanation, or open-ended self-explanation with LLM feedback. All conditions improved from pretest to posttest, with no significant between-condition difference on the overall posttest. On “Not Enough Information” transfer problems, open-ended self-explanation produced higher-quality explanations, but the multiple-choice accuracy advantage was not significant. The open-ended group also completed fewer practice problems in the same 60 minutes.

**Structured reflection and explanatory feedback.** [[structured-reflection-ai-explanatory-feedback-2026|Asher, Gold, and Carvalho (2026)]] compared a video crash course, AI feedback, and AI feedback plus structured reflection in a preregistered Python-learning experiment with 302 adults. The study is a test of whether adding reflection to explanatory feedback helps or adds friction; it belongs here because the reflection prompt is a self-explanation-like act placed after feedback rather than before it.

**Assessing explanation quality.** If self-explanation is to be used at scale, someone or something must judge its quality. [[llm-automated-assessment-student-self-explanations|Lekshmi-Narayanan and Hassany (2026)]] compare LLM and semantic-similarity methods for automatically assessing student self-explanations in programming education. The measurement question matters: a model that scores explanations can support feedback, but a score is not the same as the learning the explanation is meant to produce.

## Design implications

- **Elicit before you explain.** Ask for a short explanation or prediction before the AI supplies its answer.
- **Use open-ended prompts for transfer.** Menu-based explanation is easier to score but may constrain the explanation; open-ended prompts with rubric-based LLM feedback show promise for explanation quality.
- **Scaffold the prompt.** [[scaffolding|Scaffolding]] can make self-explanation accessible, especially for learners with limited prior knowledge, without turning it into fill-in-the-blank recall.
- **Separate explanation quality from answer accuracy.** A learner can produce a better explanation while selecting the same answer. Measure both for transfer.
- **Do not confuse explanation with reflection.** A reflective essay may be written after the fact and generated by the model; a self-explanation is tied to a specific problem.
- **Watch time and workload.** Self-explanation takes time. In the calculus study, it improved explanation quality while students completed fewer problems in a fixed session.

## Common Misconceptions

- **"Self-explanation is just explaining to the teacher."** The learning act is the learner's own reconstruction; an audience can prompt it, but the explanation is not primarily a performance.
- **"A fluent AI explanation is self-explanation."** If the model supplies the explanation, the learner may recognize it without generating the reasoning. The construct requires learner-produced explanation.
- **"Better explanations always mean better test scores."** Recent studies find explanation-quality gains without corresponding multiple-choice gains, at least immediately.
- **"One format works for everyone."** Menu, open-ended, and scaffolded prompts impose different loads; the right choice depends on prior knowledge and the outcome being measured.
