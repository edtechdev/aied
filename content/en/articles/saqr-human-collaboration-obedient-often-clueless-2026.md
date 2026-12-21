---
title: "Human-AI collaboration or obedient and often clueless AI in instruct, serve, repeat dynamics?"
created: "2026-12-21T13:45:20-05:00"
updated: "2026-12-21T13:45:20-05:00"
published: "2026-07"
type: article
authors: ["Mohammed Saqr", "Kamila Misiejuk", "Sonsoles López-Pernas"]
venue: "The Internet and Higher Education"
doi: "10.1016/j.iheduc.2026.101087"
source_url: "https://doi.org/10.1016/j.iheduc.2026.101087"
evidence_context: educational
page_kind: [evaluation]
research_method: [process-outcome modeling]
methods: [network-analysis]
discipline: [learning sciences]
level: [higher ed, graduate]
audience: [instructors, instructional designers, assessment designers, educational technology developers, learners, researchers]
foundations: [human-ai-collaboration, cognitive-offloading]
pedagogy: [student-ai-interaction, self-regulated-learning]
technology: [generative-ai, llm]
assessment: [process-oriented-assessment]
sources: ["raw/papers/saqr-human-collaboration-obedient-often-clueless-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [ai-literacy, cognitive-offloading, generative-ai, human-ai-collaboration, llm, metacognition, network-analysis, process-oriented-assessment, productive-failure, self-regulated-learning, socratic-method, student-ai-interaction]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Saqr, Misiejuk, and López-Pernas (2026) analyze how students work with a [[generative-ai|generative AI]] chatbot built on a large [[llm|language model]] while producing network datasets to specification in an elective Network Science course at a Finnish [[higher-ed|higher education]] institution. From 122 conversations, they coded every prompt and applied sequence analysis, [[network-analysis|transition network analysis]] and partial correlation networks to ask how [[student-ai-interaction|student-AI interaction]] unfolds and whether it varies with problem complexity and achievement. Instruction dominated the record: students specified, corrected and repeated requests, while agreement, negotiation and sustained critique were rare. The authors describe an instruct, serve, repeat dynamic that they read as shallow [[cognitive-offloading|offloading]] rather than the cognitive partnership that [[human-ai-collaboration|human-AI collaboration]] implies, and they find little evidence that the tool supports [[self-regulated-learning|self-regulation]]. Patterns were largely unchanged across assignment complexity, conversation length and grade, which they interpret as a flattening of achievement differences. They call for scripted pedagogical roles, staged tasks and [[process-oriented-assessment|process-oriented assessment]]. The evidence comes from one course and one instruction-tuned model.

## Key Findings
1. Directive instruction was the dominant interaction type, present in nearly every prompt and in every conversation.
2. Students refined outputs by adding specifications and context rather than by negotiating goals with the model.
3. Agreement with model output was rare, and disagreement usually triggered more specific instructions instead of dialogue.
4. Conversations typically opened with an instruction, and the most common opening progression ran from instruction to context to specification.
5. Interaction patterns did not differ significantly by assignment complexity, conversation length or achievement level.
6. Longer conversations were marked by more disagreement, which the authors read as collective frustration rather than deeper inquiry.

## What the interaction sequences showed

The corpus comprised 122 conversations by 49 students, yielding 289 prompts and 726 interactions. Instruct was the most frequent code, appearing 249 times in 88.61% of prompts; Specify followed with 237 appearances, Context with 110, Disagree with 59, Request with 58 and Agree with only 13, or 4.63% of prompts. The transition network placed Instruct at the center, with an initial probability of 84.43%. Significant edges ran from Context to Specify (0.71), Request to Instruct (0.50), Instruct to Specify (0.45), Instruct to Context (0.31), and from Specify to Conclude and Specify back to Instruct (0.28 each). Disagree led back to Specify 52.5% of the time. Students persisted through correction, but the persistence took the form of re-specification rather than [[metacognition|metacognitive]] checking of the model's reasoning. Betweenness centrality singled out Request and Context as the hubs mediating the path to closure.

## Why obedient models sustain the loop

Instruction-tuned systems accept prompts and optimize for compliance, and published system prompts from major providers stress user satisfaction while discouraging argumentation, which makes such models, in the authors' phrase, followers rather than partners. With no shared representation of the task, the exchange became a guessing game about intentions, crowding out the reflective iteration that [[productive-failure|productive struggle]] is meant to provoke. The authors connect this to [[ai-literacy|AI literacy]], noting that students who treat outputs as answers rather than claims accept the first plausible result and skip the critical evaluation that would expose errors. Some students stopped after one or two exchanges, suggesting overreliance; others looped through long correction sequences, and in the longest conversations the network shifted toward Disagree and away from Conclude, a picture of mutual cluelessness about how to finish.

## Complexity, achievement and the null results

If prompting were a skill that tracked task demands, harder assignments should have produced richer interaction. They did not. Assignment order, the authors' proxy for complexity, correlated with grade at r(120) = 0.081, p = .40, and prompt length correlated with grade at r(120) = 0.036, p = .70. Comparing early and late assignments, the chi-square test on prompt frequencies was not significant (χ2 = 9, df = 6, p = .2). Transition networks told a slightly different story: repeated Instruct and Specify loops carried the largest effect sizes (2.4 and 2.3), which the authors read as difficulty reaching closure. High and low achievers showed no significant difference after permutation testing. The partial correlation network put the strongest grade association on Request (pcor = 0.12), with a very small explained variance for grade overall. The authors draw a strong inference from these nulls: unscripted LLM use may level achievement differences. The methodological lesson is that categorical counts missed what transition networks revealed.

## What this means for practice

- **Instructors.** Assign tasks whose outputs can be checked against explicit structural criteria, and require students to justify each revision.
- **Instructional designers.** Use staged tasks, prompt templates that demand goals and success criteria, and scripted roles such as a [[socratic-method|Socratic questioner]] or devil's advocate, so the model probes thinking.
- **Assessment designers.** Grade the conversation record alongside the artifact: collect transcripts and look for how students detect errors and refine specifications.
- **Educational technology developers.** Instruction-following is a design choice with pedagogical costs, so [[educational-technology-developers|builders of educational tools]] should write system prompts that request clarification and withhold compliance when a request is underspecified.
- **Learners.** Treat a fluent first answer as a draft to interrogate, and remember that [[learners|students]] may stop when the only remaining move is to restate the request.

## Limitations

- Data came from a single elective course at one Finnish institution, with 49 students and one model (GPT-4o) with no system prompt, so generalization is untested.
- Prompt coding is interpretive: reliability was established on a sample of 105 prompts, after which one researcher coded the remainder.
- The model's outputs were not coded, so claims about alignment and misunderstanding rest on prompt text and the authors' reading.
- The chi-square comparisons ignore within-subject correlation in a repeated-measures design, and subgroup comparisons are less powered.
- Transition network analysis assumes Markov dependency and sequence analysis captures linear succession only, leaving cyclical and overlapping interactions outside the model.

## Citation

Saqr, M., Misiejuk, K., & López-Pernas, S. (2026). [Human-AI collaboration or obedient and often clueless AI in instruct, serve, repeat dynamics?](https://doi.org/10.1016/j.iheduc.2026.101087). The Internet and Higher Education, 70, 101087, 101087.
