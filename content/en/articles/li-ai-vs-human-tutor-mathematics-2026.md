---
title: "AI vs Human Tutor: Beyond Correct Answers to Pedagogical Interaction and Learner Understanding"
created: "2026-12-05T09:26:00-05:00"
updated: "2026-12-25T14:05:30-05:00"
type: article
evidence_context: educational
page_kind: [evaluation]
research_method: [case study]
level: [secondary, k 12]
audience: [researchers, instructors, instructional designers, educational technology developers]
technology: [intelligent-tutoring, conversational-ai, llm, pedagogical-agent]
pedagogy: [socratic-method, scaffolding, sociocultural-learning, prior-knowledge]
assessment: [feedback]
confidence: medium
sources: ['raw/papers/li-ai-vs-human-tutor-mathematics-2026.md']
source_url: "https://www.cambridge.org/sites/default/files/media/documents/AI-vs-Human-Tutor.pdf"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-05"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers, links]
---

> **Synthesis:** Li and Johnson (2026) compare a "Socratic style" AI [[math-education|mathematics]] tutor with an experienced human [[teacher-role|teacher]] across 48 sessions with 24 [[secondary-education|secondary]] students at one Cambridge school, coding every AI output twice: once for whether the mathematics was right, and once for whether its judgment of the student's work was right. The distinction matters because the two rates diverge: nearly all mathematical outputs were correct, but fewer [[feedback|feedback]] or evaluation outputs were, with a handful of outright errors and some outputs the coders could not classify. Human sessions were also more than twice as long in dialogue turns, and students spoke roughly three times as many words to the human. The authors are careful about what this shows: it is a case study of [[socratic-method|Socratic tutoring]] as interaction, not a test of [[learning-gains|learning]], and they read the results as evidence that mathematical correctness and [[pedagogy|pedagogical]] judgment are separate capabilities.

## Key Findings

1. **The mathematics was almost always right.** Of 434 coded AI outputs, 405 were mathematically correct, a handful were classified as incorrect or inconclusive, and half the sessions reached full correctness.
2. **Judging student work was the weaker function.** Of 307 coded feedback or evaluation instances, 272 were correct, a few were incorrect or inconclusive, and in half the sessions the feedback rate fell below the mathematics rate.
3. **Human tutoring was more iterative.** Human sessions averaged 47 dialogue turns against 19 for the AI, a difference the authors report as significant across the 24 paired sessions.
4. **Students said much less to the AI.** They produced 108 words per AI session against 294 per human session, while the tutors' own word counts did not differ significantly, so the AI said more per turn and the student said less.
5. **Half found the AI easier to ask.** Twelve of 24 students felt more comfortable asking the AI questions, against 4 who preferred the human and 7 who said both equally.
6. **A majority wanted both.** Asked which tutor they would use again, 11 chose both together, 7 chose the human and 4 chose the AI; most rated the human's explanations clearer.
7. **This measures interaction, not learning.** The authors state the study does not measure learning gains and should not be read as evidence that either mode produced better learning.

## What the study did

Twenty-four secondary students (10 female, 14 male) at a school in Cambridge, England, each completed two mathematics tasks, one with a human tutor and one with an AI tutor described in the accompanying release as a Socratic-style system built on a 2026-era model. Six tasks were written for the study and split into two sets of three of broadly corresponding difficulty; each student chose one task from each set, and session order was varied so that some met the human first. All students knew which tutor they were working with.

Three evidence streams were combined. Every AI output was coded for mathematical correctness and separately for feedback or evaluation correctness, with a third category for outputs that could not be confidently classified. All 48 transcripts went through [[discourse-analysis|sociocultural discourse analysis]] in MAXQDA, covering turn counts, word frequencies, question types and thematic coding of how the pair built common ground. A post-session questionnaire asked which tutor explained more clearly, which made asking questions easier, and which they would use again. The human comparator was a Head of Mathematics who had taught in several countries, which the authors present as a strength of the comparison and a limit on how far it generalizes.

## Correct content, weaker judgment

The study's contribution is the split between producing mathematics and reading a student. The authors argue that the two require different things: validity of calculation and explanation on one side, and on the other the ability to infer what a student's contribution shows about their understanding and respond to it. Across the 24 sessions, 13 showed a feedback rate below the mathematics rate, which is the pattern the aggregate percentages describe.

The coding scheme is deliberately conservative, and its third category does most of the work in reading the numbers. Only 2 of 434 mathematical outputs were judged outright wrong, and only 13 of 307 evaluation outputs; the rest of the gap is inconclusive, which the authors attribute to incomplete student input, ambiguous task context or technical disruption rather than identifiable errors. They also warn that the percentages "should not be interpreted as direct measures of the AI tutor's underlying mathematical or pedagogical capabilities", and that the two rates rest on different sets of eligible outputs, so they are not a paired comparison. What survives is directional: a tutor can be reliably correct about the subject and less reliable about the learner.

## Fewer turns, less student talk

The discourse analysis supplies the mechanism the accuracy coding cannot. Human sessions ran to 47 turns on average and AI sessions to 19, while students used 108 words with the AI against 294 with the human. Tutor word counts did not differ significantly between conditions, so the AI was producing longer contributions inside fewer exchanges.

The authors read that structure as an access problem. Probing prior knowledge, checking agreement and asking a student to make their reasoning visible all take turns, and a shorter exchange gives the tutor fewer openings to see what the student understands. They connect this to [[prior-knowledge|prior knowledge]]: the human tutor referred back to earlier mathematics more often, and the AI's longer but fewer turns left less room for a student to articulate a half-formed idea and have it corrected. This is the paper's practical claim about design, that a tutor which answers in fewer, larger steps may satisfy the student while denying itself the evidence it would need to adapt.

## What students noticed

The questionnaire results do not sort into a ranking. Fourteen students found the human's explanations clearer, 6 found the AI's clearer and 4 thought them equal. Comfort ran the other way: 12 felt more comfortable asking the AI, 4 the human, 7 both equally and 1 was unsure. On future use, 11 wanted both, 7 the human and 4 the AI. Seven optional comments described the AI as fast and non-judgmental, with the caveat that typing mathematics and follow-up queries was tedious, and described the human as easier to understand and better at working out what they were trying to ask.

The authors connect this to [[help-seeking|help-seeking]]: a low-pressure channel lowers the cost of asking, which is a real affordance for a student who would rather not display confusion to a teacher. It also shifts work onto the student, who must formulate the question, judge the answer and decide when understanding is sufficient.

## Reading the percentages

Two things bound the result. The sample is 24 students in one school, and the two conditions used different tasks, so differences in dialogue cannot be attributed to tutor type alone. More importantly, the design has no outcome measure: nothing here shows that either mode taught more. The right use of the study is as a specification of what to check in an AI tutor before trusting it with a student's reasoning: whether its evaluation of the student's work is as accurate as its mathematics, and whether the conversation gives the student enough turns to be understood. The accompanying [[intelligent-tutoring|tutoring]] design literature makes the same demand from the other direction, that evaluation of a tutor extend beyond the correctness of its outputs.

## What this means for practice

- **Instructors.** Before delegating worked examples to a tutor, test it on wrong answers and on valid but nonstandard ones: the failure this study found is a tutor that computes correctly and judges the student incorrectly.
- **Instructional designers.** Budget the dialogue, not just the content. If a session runs to a fifth of the turns a human would take, the student has less chance to externalize reasoning, and the tutor has less to diagnose.
- **Educational technology developers.** Report subject accuracy and evaluation accuracy as separate metrics, with an inconclusive category, and log turn counts per session as a design signal rather than a usage statistic.
- **Researchers.** Compare tutors against a named human expert and say what that expert's expertise was: this study's comparator was a Head of Mathematics, which sets a high and explicit bar.

## Limitations

- Twenty-four students from a single school in Cambridge, England; the authors state the sample limits generalization to other populations, settings and tutoring systems.
- The two conditions used different mathematics tasks, so dialogue differences cannot be attributed exclusively to tutor type.
- No learning outcome was measured; the authors say the findings should not be read as evidence that one mode caused better learning.
- The AI accuracy figures include inconclusive outputs, and the two percentages rest on different denominators, so they describe coded outputs rather than the system's underlying capability.
- The questionnaire measures self-reported experience, and only seven optional comments were available for the qualitative analysis.

## Citation

Li, X., & Johnson, M. (2026). [AI vs Human Tutor: Beyond Correct Answers to Pedagogical Interaction and Learner Understanding](https://www.cambridge.org/sites/default/files/media/documents/AI-vs-Human-Tutor.pdf). Cambridge University Press & Assessment.
