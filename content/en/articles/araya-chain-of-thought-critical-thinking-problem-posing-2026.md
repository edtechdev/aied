---
title: "Chain-of-thought LLMs provide complementary critical thinking assessments on problem-posing tasks in Latin America"
created: "2026-11-30T09:15:00-05:00"
updated: "2026-11-30T09:15:00-05:00"
type: article
published: "2026"
doi: "10.3389/feduc.2026.1964084"
sources: ['raw/papers/araya-chain-of-thought-critical-thinking-problem-posing-2026.md']
confidence: high
evidence_context: educational
page_kind: [evaluation]
research_method: [design and evaluation study]
discipline: [math education, teacher education]
level: [primary education, middle school, higher ed]
audience: [instructors, researchers, assessment designers]
pedagogy: [problem-solving, creativity]
technology: [llm, prompt-engineering]
assessment: [automated-assessment, rubrics, assessment-validity, formative-assessment]
methods: [mixed-methods-research]
institutions: []
ethics: [global-south]
foundations: [critical-thinking]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-11-30"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Araya and colleagues asked 154 students, pre-service teachers and in-service teachers in Chile, Mexico and Peru to solve a deductive "lost-object" puzzle and then to write a new one for a classmate, scoring the resulting problems for clarity and [[creativity|creativity]] with two human raters and two GPT-5.5 configurations. Most participants could solve the puzzle — 66.02% overall, 79.66% among students — but very few could construct one requiring an extended chain of reasoning, with only 4.0% to 10.1% of submissions reaching the maximum of six necessary clues. Human–LLM agreement was moderate: percentage agreement generally exceeded 40% and quadratic weighted kappa generally exceeded 0.30, close to the level the two humans reached with each other. The authors read this as [[automated-assessment|automated assessment]] that is complementary to expert judgment rather than a substitute for it, valuable because it produces rubric-shaped reasons a teacher can audit. The study is also a feasibility demonstration for [[critical-thinking]] [[assessment|assessment]] built on student-authored artifacts across a [[global-south|Latin American]] sample that is unusual in a literature dominated by high-achieving students in the United States, China and Turkey.

## Key Findings
1. **Solving did not transfer to posing.** 66.02% of participants solved the initial lost-object problem, including 79.66% of students, but only 4.0% to 10.1% of posed problems earned the maximum six necessary clues.
2. **Human–LLM agreement was moderate, not close.** Percentage agreement generally exceeded 40% and quadratic weighted kappa generally exceeded 0.30; the strongest clarity pairing, R1 holistic against four-shot holistic, reached 0.718.
3. **The models were far harsher about necessary-clue chains.** Zero scores on the necessary-clues indicator were 67.8% for R1 and 22.8% for R2, against 87.2% for zero-shot and 82.6% for four-shot.
4. **Four-shot prompting moved the model toward the human rater.** Four-shot scored higher than zero-shot algorithmically (1.215 against 0.872), and its kappa with R1 was higher than zero-shot's in both scoring procedures.
5. **Clarity was uniformly weak.** Mean clarity sat near 1 on the 0–4 scale for every evaluator, which the authors treat as a shared finding about the problems rather than rater noise.
6. **Transcription accuracy tracked legibility more than model choice.** Of 896 transcriptions, 251 contained errors (28%), rising to 42.2% for work the model called illegible or moderately legible and 60.3% where text spilled outside its bubble.
7. **The human raters disagreed with each other more than with the model.** R1's mean algorithmic clarity score was 0.987 against R2's 2.114, while both models sat between the two humans.

## The task: solve one puzzle, then design another

The activity follows an A/B coloring-book structure. On Page A, participants work a lost-object problem in which several characters offer tips that must be sequenced into a forward-chaining deduction that locates a hidden object. On Page B they become the designer, writing a new problem in speech bubbles for a classmate, which requires choosing clues, ordering them and anticipating how a peer will read them. Of the 209 participants who completed Page A, 154 also completed Page B: 63 fifth- to eighth-grade students, 29 pre-service teachers and 62 in-service teachers, with 16 whose gender was missing or unreadable. Activities ran during Public Open Lessons, with teachers observing and completing the same worksheets. The authors note that this is a self-selected sample and that the adults' completion was voluntary.

## Two scoring methods, and two kinds of disagreement

Each worksheet was scored by two humans and two [[llm|LLM]] configurations — GPT-5.5 zero-shot and four-shot — using both an algorithmic route that averaged the individual rubric categories and a holistic route that asked for an overall judgment. The clarity [[rubrics|rubric]] has eight dimensions, from instruction deconstruction to revision potential; the creativity rubric has eleven categories, built around necessary clues but adding negation, spatial clues, probabilistic language and clues interaction. Four randomly chosen worksheets served as exemplars in the four-shot prompt and were then excluded, leaving N = 149. Only one human rater produced holistic scores, so every holistic comparison rests on a single person. Model explanations ran longer and criterion by criterion, while human explanations were shorter and often repeated stock phrases.

## What the kappas can and cannot establish

Weighted kappa assigns partial credit for near misses on an ordinal rubric, so it is the right statistic here, but the tables show how much the result depends on which human is the reference. Both model configurations were substantially closer to R1 than to R2 on clarity, and the two humans agreed with each other at only 0.326 algorithmically, while R1 agreed with himself at 0.712 across the two scoring strategies. The models diverged from humans in patterned ways rather than at random: they interpreted psychological and linguistic-embellishment categories more broadly, and negation and necessary clues more strictly, requiring a clue to contribute to unique solvability. [[prompt-engineering|Four-shot prompting]] reduced several of those gaps, particularly on negation and psychological clues. The models add a second, more mechanistic perspective on the same artifact, useful precisely because it is not the human one.

## Why posing is the harder test of reasoning

The comparison between Page A and Page B carries the paper's main educational claim. Participants who solved the initial problem (n = 87) tended to score higher on necessary clues than those who did not (n = 57) — 1.33 against 0.95 for R1 — but confidence intervals overlap, and the model's own scores were low for both groups. Constructing a problem whose solution requires six linked clues demands holding a chain of deductions in mind while imagining a solver who has none of the author's context, which is a different task from following a chain someone else built. The authors connect this to [[cognitive-offloading|cognitive offloading]]: if students routinely delegate reasoning to a model, a task that requires them to build the reasoning exposes it.

## What this means for practice

- **Instructors.** Ask students to pose problems, not only solve them, and score the posed artifact. The gap between 66.02% solving the initial puzzle and 4.0% to 10.1% reaching six necessary clues is the instructional target, not an assessment artifact to be smoothed away.
- **Assessment designers.** Treat model scores as a second opinion tied to a named reference rater. With kappas between roughly 0.30 and 0.72 and a human-to-human split of 0.987 against 2.114, "the AI's score" is meaningless without saying whose judgment it approximates.
- **Teacher educators.** Teach the physical constraints of the medium: dark, fine-tipped pens and text kept inside its bubble. Text spills produced 60.3% transcription errors, and the transcription feeds every downstream score.
- **Researchers.** Report the prompt configuration alongside the model name. Four-shot differed from zero-shot on negation and psychological clues, so a single-configuration result understates the variance a teacher would meet in practice.

## Limitations

- **Self-selected sample.** Participants came from schools and classes that agreed to take part in three countries; 209 completed Page A and only 154 continued to Page B, with 16 whose gender was missing or unreadable.
- **Brief exposure.** Data came from three single 90-minute sessions, so the results describe performance under short instructional conditions rather than sustained learning.
- **One problem type.** The lost-object deductive format is a narrow slice of mathematical problem posing, and generalization to other domains and cultural settings is untested.
- **Descriptive group comparisons.** The paper states that its percentages and confidence intervals do not establish statistically significant differences between participant groups, given small subgroups and multiple evaluators.
- **Rubrics were co-developed with a model.** Both rubrics were refined iteratively with GPT-5.2, so the categories the GPT-5.5 raters apply are partly the model's own framing.
- **Data cannot be shared.** The handwritten worksheets contain identifying handwriting and cannot be anonymized, which limits independent re-scoring.

## Citation

Araya, R., Arratia, M. I., Córdova, S., Estrella, S., Olvera, L., Ramos, C., Vidal, G., & Villalba-Condori, K. (2026). [*Chain-of-thought LLMs provide complementary critical thinking assessments on problem-posing tasks in Latin America*](https://doi.org/10.3389/feduc.2026.1964084). Frontiers in Education. https://doi.org/10.3389/feduc.2026.1964084
