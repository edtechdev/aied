---
title: "Evaluating the Effect of Generative AI-Assisted Debugging on Students’ Critical Thinking"
created: "2026-12-21T05:27:19-05:00"
updated: "2026-12-21T05:27:19-05:00"
published: "2026-07-11"
type: article
authors: ["Yazid Albadarin", "Mohammed Saqr", "Nicolas Pope", "Markku Tukiainen"]
venue: "Technology, Knowledge and Learning"
doi: "10.1007/s10758-026-09998-z"
source_url: "https://doi.org/10.1007/s10758-026-09998-z"
evidence_context: educational
page_kind: [evaluation]
research_method: [quasi-experiment]
methods: [network-analysis, quantitative-research]
discipline: [cs education]
level: [higher ed]
audience: [instructors, instructional designers, researchers]
foundations: [critical-thinking]
pedagogy: [bloom-taxonomy, scaffolding]
technology: [generative-ai, llm]
assessment: [assessment]
sources: ["raw/papers/albadarin-evaluating-effect-generative-assisted-debugging-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [assessment, bloom-taxonomy, cognitive-offloading, creativity, critical-thinking, cs-education, generative-ai, llm, metacognition, network-analysis, problem-solving, quantitative-research, reflection, scaffolding]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Albadarin et al. (2026) test whether [[generative-ai|generative AI]] assistance changes how novice programmers deploy [[critical-thinking|critical thinking]] while debugging. In a quasi-experiment, 132 first-year students in a Java programming course completed structured debugging tasks either with a local open-source [[llm|large language model]] (LLAMA) or with traditional instructor-led instruction, then took a closed-book post-evaluation and a program-writing task. The analysis combines [[network-analysis|network analysis]] of regularized partial correlations among five [[bloom-taxonomy|Bloom-based]] skills with [[quantitative-research|quantitative]] group comparisons. Students using LLAMA linked comprehension and application to [[creativity|creativity]] more tightly, while manual debuggers linked analysis to evaluation more tightly; the manual group also scored higher on comprehension and application. The authors read the pattern as a shift toward applicative engagement rather than a gain in higher-order reasoning. Because the study scored outcomes with [[assessment|assessment]] rubrics, did not measure [[metacognition|metacognitive regulation]], and embedded limited [[scaffolding|scaffolding]] for reflective critique, its evidence documents altered skill associations alongside limited skill gains, and it argues for structured instructional support around the tool rather than free access.

## Key Findings

1. Students who debugged with LLAMA assistance showed a tighter conditional link between understanding code and applying fixes than students who debugged manually.
2. In the LLAMA group, applying known fixes was more strongly associated with producing creative or improved solutions than in the control group.
3. Students in the manual debugging group connected analyzing a problem with evaluating solutions more strongly than students in the LLAMA group did.
4. The manual group scored higher on the lower-order skills of comprehension and application, while the groups did not differ measurably on analysis, evaluation or creativity.
5. In the LLAMA group, application was the most central skill and evaluation carried the most negative expected influence, whereas evaluation was the most central skill in the control group.
6. Most students who used LLAMA reported that it helped them understand concepts, organize debugging and think critically, though a minority described overreliance and reduced effort.

## How the experiment was built

The study ran in a Java-based [[cs-education|introductory programming]] course for first-year students in computer science, computer engineering and information technology. The 132 students sat in six sections, three per condition, with a shared syllabus, textbook and instructor. A pre-survey found no significant baseline differences in debugging skill or GenAI use.

Across six weeks both groups practiced syntax, logical and runtime errors. Control students heard each error type explained and then worked individually; the experimental group followed five debugging steps (understand, identify, correct, evaluate, create) with LLAMA 3.1 (8B, 4.58 GB), a free open-source model. In week five both groups took a closed-book, 100-question post-evaluation on unfamiliar code; in week six both wrote a complete program unaided.

A five-point rubric mapped performance to five skills drawn from Bloom's taxonomy: Comprehension, Application, Analysis, Evaluation and Creativity. Only the experimental group completed the perception survey.

## What the networks and scores show

Each skill was a node in a partial correlation network estimated with EBICglasso, so edges are conditional associations. In the LLAMA group the strongest edges were Comprehension to Application (pcor = 0.56) and Application to Creativity (pcor = 0.47). In the control group they were Analysis to Evaluation (pcor = 0.41) and Comprehension to Application (pcor = 0.36), while Creativity sat apart from every other skill.

Permutation tests with false discovery correction left one difference: Application to Creativity was stronger in the LLAMA group (+ 0.469, FDR-adjusted p = 0.018). Evaluation had the highest expected influence in the control group (0.875) and the most negative in the LLAMA group (-0.948), where Application led at 1.613. On the closed-book tasks, control students scored higher on Comprehension (77.28 against 71.32) and Application (78.34 against 71.35), both with an effect size of 0.68 after Holm correction. Analysis, Evaluation and Creativity showed no significant differences; the Creativity means were 80.70 and 79.45.

## Student perceptions and the overreliance question

In the experimental group, 74% agreed or strongly agreed that LLAMA helped them understand programming concepts and error types, 78% reported a positive view of its role in their thinking skills, 76% said it helped them solve problems in a more organized way and 70% said it supported critical thinking. Most also claimed to evaluate output: 80% agreed that AI-generated solutions should be assessed before use and 77% said LLAMA helped them assess information rather than accept it.

A minority disagreed. Thirty-eight percent strongly agreed that excessive use could weaken their algorithmic thinking and 36% agreed it reduced the need for critical thinking on certain tasks; some lost interest because they no longer felt expected to solve problems themselves. The authors frame this as a tension between support and substitution, link it to [[cognitive-offloading|cognitive offloading]], and argue that prompts requiring learners to justify a fix, compare alternatives and [[reflection|reflect]] on their [[problem-solving|problem solving]] are needed.

## What this means for practice

- **Instructors.** Place GenAI debugging inside a fixed reflective cycle: require students to explain why a fix is correct, name an alternative and judge which is better before accepting a suggestion.
- **Instructional designers.** Alternate AI-assisted with manual debugging so learners practice independent comprehension and application alongside tool-mediated work.
- **Curriculum designers.** Build in analysis and evaluation tasks that became marginal in the LLAMA group, such as comparing competing fixes and defending a choice.
- **Researchers.** Collect process evidence such as code annotations or think-alouds alongside outcome scores before concluding that AI use changes thinking.

## Limitations

- Outcomes came from a closed-book multiple-choice test and one program-writing task, which cannot capture open-ended debugging.
- Only the experimental group completed the perception survey, so the study cannot compare control students' experience of manual debugging.
- The study did not measure metacognitive regulation or epistemic judgment, which would need reflective data to interpret evaluation.
- Sections were assigned to conditions intact, so section-level differences cannot be separated from the intervention.
- Participants were first-year students in one Java course, limiting generalization to other languages and contexts.

## Citation

Albadarin, Y., Saqr, M., Pope, N., & Tukiainen, M. (2026). [Evaluating the Effect of Generative AI-Assisted Debugging on Students’ Critical Thinking](https://doi.org/10.1007/s10758-026-09998-z). Technology, Knowledge and Learning.
