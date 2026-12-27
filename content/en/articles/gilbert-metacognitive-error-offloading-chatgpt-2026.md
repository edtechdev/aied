---
title: "Measuring optimal use of generative AI: Metacognitive error predicts biased cognitive offloading to ChatGPT"
created: "2026-12-27T05:35:00-05:00"
updated: "2026-12-27T05:35:00-05:00"
published: "2026"
type: article
sources: ["raw/papers/gilbert-metacognitive-error-offloading-chatgpt-2026.md"]
authors: ["Sam J. Gilbert", "Fatima Ali", "Allegra Benett", "Eduardo Diaz", "Katie O'Brien", "Jenny Zhang"]
venue: "PsyArXiv"
doi: "10.31234/f29hv"
source_url: "https://doi.org/10.31234/f29hv"
evidence_context: educational
page_kind: [evaluation]
research_method: [experiment]
methods: [quantitative-research]
discipline: [learning sciences]
level: [adult learning]
audience: [instructors, researchers, educational technology developers]
foundations: [cognitive-offloading]
pedagogy: [metacognition]
technology: [generative-ai, llm]
assessment: [self-assessment]
ethics: [trust-calibration]
institutions: []
confidence: low
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-27"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Gilbert, Ali, and colleagues (2026) adapted a [[cognitive-offloading|cognitive offloading]] paradigm from memory research to ask how well people decide whether to use [[generative-ai|ChatGPT]]. In two preregistered online experiments with 410 UK adults, participants chose on each trial between answering knowledge and creative-ideation items unaided for more points or with ChatGPT for fewer, allowing comparison with each person's best strategy. Use tracked benefit, but three of four tasks showed an anti-AI bias, and [[metacognition|metacognitive]] overconfidence predicted it. Three brief feedback messages shifted confidence and bias; a trust manipulation did not.

## Key Findings

1. Participants used ChatGPT more when it helped them more: people whose accuracy improved most with AI were also the most likely to choose it.
2. Averaged across participants, choices were biased against AI in three of the four tasks, with people answering unaided when ChatGPT would have scored more points.
3. The bias was absent in the Alternate Uses Test, the task participants enjoyed least and the one where AI produced the largest gain.
4. Higher confidence in unaided ability predicted a stronger anti-AI bias, and this held after controlling for each person's objective gain from AI.
5. Bias correlated across tasks, and deviations from the optimal strategy were predicted by task-specific confidence rather than general confidence.
6. Three brief, truthful feedback messages during practice raised unaided confidence and strengthened the anti-AI bias, while a news-article manipulation of trust had no significant effect.

## How the task defined optimal use

The authors ported a paradigm that had measured bias in memory offloading. Each participant faced four tasks: a science quiz, an entertainment quiz, a remote associates test, and an alternate uses test. On every trial they chose between answering unaided for 10 points and using ChatGPT for a value that varied from 1 to 9 points. A quarter of trials were forced to each strategy. The optimal indifference point was computed from the resulting accuracies, and the point where the participant actually switched strategies was fitted from their choices.

The difference between the two points is the AI bias: negative values mean people avoided AI when it would have paid off. The design yields [[quantitative-research|quantitative]] bias estimates that already account for ability. Experiment 1 tested 177 UK Prolific participants and retained 150; 117 completed all four tasks. Experiment 2 tested 328 and retained 260 across two tasks, adding a feedback manipulation and a trust manipulation. Participants also rated their expected accuracy, a [[self-assessment|self-assessment]] of unaided performance, and that rating was compared with accuracy to index metacognitive error. The AI was a real [[llm|large language model]], accessed through the OpenAI interface with no deception.

## Bias, confidence, and consistency across tasks

Accuracy was higher with ChatGPT in all four tasks, yet the average choice was biased against it in the remote associates test, the science quiz, and the entertainment quiz. Only the alternate uses test showed no bias, and it was the least enjoyed task and the one where AI helped most. Experiment 2 replicated the anti-AI bias in both of its tasks when the sample was collapsed across the two manipulations.

The more informative result concerns calibration. In the three biased tasks, unaided confidence predicted the point at which people switched to AI even after the objective gain from AI was included in the model, so confidence explained departure from the optimum, not just need for help. Confidence about ChatGPT-assisted performance did not predict choices. Task-specific confidence predicted better than confidence averaged over the other tasks, which argues against a single global disposition. The authors read this as closer to algorithm aversion than appreciation, and note that their measure concerns the decision to ask for help, not whether to accept an answer. Because people who benefited most used AI most, they argue that correlations between AI use and weaker unaided skill cannot by themselves show harm.

## Feedback changed bias; a trust message did not

Experiment 2 crossed two manipulations. One gave three truthful messages during practice, worded to emphasize either how well or how poorly the participant was doing. The other asked participants to read one of two real BBC articles, one stressing ChatGPT's accuracy and one stressing its errors, as a one-shot attempt at [[trust-calibration|trust calibration]]. Positive feedback raised unaided confidence and, in the same direction as the correlational result, strengthened the anti-AI bias, showing that a metacognitive intervention can move AI use in this setting. The trust manipulation had no significant effect on confidence with ChatGPT or on bias.

Self-reported monthly ChatGPT use was unrelated to bias, and exploratory analyses of enjoyment showed no link to bias. The authors caution that their anti-AI bias is defined only against the point-maximizing goal of the task. A participant who avoids AI for environmental, copyright, or deskilling reasons would be scored as biased, and such avoidance may be rational. Because bias varied between tasks, however, blanket avoidance of AI cannot be the whole story.

## What this means for practice

- **Instructors.** Ask students to predict their unaided score before a task, then show the actual result, since overconfidence predicted avoiding useful AI help here.
- **Instructional designers.** Give learners a real choice with a visible cost, as the point trade-off did, and check whether they take help when it improves their answer.
- **Educational technology developers.** Build calibration feedback into tools rather than generic persuasion, because one article about AI's accuracy or errors did not shift choices.
- **Researchers.** Separate need for assistance from confidence in it, measure bias against each person's optimum, and test interventions that correct confidence in both directions.

## Limitations

- The work is a preprint and has not been peer-reviewed.
- Participants were UK adults recruited online through Prolific, and the tasks were artificial quiz and creativity items rather than classroom work, so no learning outcomes were measured.
- Bias was defined only against the point-maximizing incentive; avoidance grounded in ethical, environmental, or copyright concerns is scored as bias.
- The null trust manipulation and the null result for the alternate uses test may reflect limited power or a single-exposure manipulation rather than a genuine absence of effect.
- Confidence and AI use were self-reported, participants whose AI accuracy was no better than unaided performance were excluded, and the design tracked a single session with no delayed measure.

## Citation

Gilbert, S. J., Ali, F., Benett, A., Diaz, E., O'Brien, K., & Zhang, J. (2026). [*Measuring optimal use of generative AI: Metacognitive error predicts biased cognitive offloading to ChatGPT*](https://doi.org/10.31234/f29hv). *PsyArXiv*. https://doi.org/10.31234/f29hv
