---
title: "Formative and summative use of automatic conversational assessment in higher education"
created: "2026-11-30T07:40:57-05:00"
updated: "2026-11-30T07:40:57-05:00"
type: article
authors: ["Shingjergji, K.", "Bauer, J.", "Härmä, A.", "Verstegen, D.", "Arts, J.", "Joosten-ten Brinke, D."]
published: "2026"
venue: "Assessment in Education: Principles, Policy & Practice"
source_url: https://doi.org/10.1080/0969594X.2026.2736624
doi: "10.1080/0969594X.2026.2736624"
sources: ['raw/papers/shingjergji-automatic-conversational-assessment-2026.md']
source_depth: full text
confidence: high
evidence_context: educational
research_method: [case study, survey]
page_kind: [evaluation]
level: [higher ed, undergraduate]
audience: [instructors, assessment designers, educational technology developers, researchers]
discipline: [statistics and data science education]
technology: [conversational-ai, llm, rag, generative-ai]
assessment: [automated-assessment, formative-assessment, summative-assessment, assessment-validity, oral-assessment, feedback]
methods: [mixed-methods-research, qualitative-research, quantitative-research]
pedagogy: [retrieval-spacing-interleaving, bloom-taxonomy, student-engagement, student-experience]
foundations: [academic-integrity]
ethics: [trust, privacy, hallucination-risk]
connected_concepts: [conversational-ai, automated-assessment, formative-assessment, summative-assessment, assessment-validity, feedback-literacy, academic-integrity, retrieval-spacing-interleaving]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-11-30"
    agent: hermes-agent
---

> **Synthesis:** Shingjergji and colleagues ran the ACA-bot, a two-model conversational examiner grounded in course PDFs, in a bachelor-level [[statistics-and-data-science-education|statistics]] course at Maastricht [[higher-ed|University]]. Eleven of nineteen students used it for formative practice in the week before the exam, and six of those returned for a no-stakes summative session held after the official paper exam. The six averaged 42.57 out of 46 on the course exam against 39.2 for the thirteen others, a difference that cleared the significance threshold, while their bot-assigned summative grades barely tracked exam grades at all. The two arms point in opposite directions, and the design is what decides which one a program can act on.

[[conversational-ai|Conversational assessment]] is the one assessment format generative AI has not broken: a student can ask a chatbot to write the essay, not to sit the oral. Concern about [[academic-integrity|originality]] has therefore pushed programs toward it, and cost is why it stayed rare: a human examiner, one conversation at a time. The case for [[automated-assessment|automating the examiner]] rests on whether an [[llm|LLM]] can hold a defensible conversation for a fraction of that. Most systems research answers a narrower question: whether the dialogue holds together, and whether the grades agree with human graders on a sample. Whether the system helps anyone learn, and whether its grades mean the same thing when the stakes are real, is usually left open.

## Key Findings

- **Students who used the bot earned higher exam scores, on nineteen students.** Six who completed both sessions averaged 42.57 out of 46 on the course exam against 39.2 for the thirteen who did not, a gap the authors test and report as significant.
- **The summative session did not track exam performance.** Across six students, human-graded scores from the bot's fifteen-question mock test correlated with the official exam in the wrong direction and not significantly.
- **The dialogues were long and stable.** Formative sessions averaged 53 turns with wide spread, students restarted with the "I consent" command about twice on average, and the bot replied in roughly three seconds to students who took under a minute.
- **Feedback was the weak component.** Generation failed five times and 16 interruptions occurred in the formative round, and the feedback items drew the survey's clearest negatives: five respondents rated the amount of feedback negatively and three were uncomfortable relying on it.
- **Some students worked around the assessment.** Six explored the curriculum by skipping and restarting, three conversations read as procedural, and the bot sometimes advanced without confirming a correct answer, once reading a "yes" as "good summary."
- **Perceptions were positive, novelty aside.** Ratings trended positive on usability, fairness, content relevance and [[trust|trust]], except that three participants placed the system at the conventional end of the inventive–conventional scale.

## What the two arms measured

The course was Statistical Skills in the Circular Engineering program at Maastricht University, seven weeks long, with a rubric built on [[bloom-taxonomy|Bloom's taxonomy]]: 28 learning aspects across remembering, understanding, applying and analyzing. The bot sat in the course Discord channel; students were invited a week before the exam, opted in by typing "I consent," and could use it until the exam date.

The [[formative-assessment|formative]] arm is eleven students. It measured what they did — the purpose of their turns, the bot's behavior, their affect, how much they used it, response times, technical faults — plus a post-use survey and their exam grade. It did not measure learning inside the conversation: no pre-test, no post-test, no score for the formative sessions themselves. Formative here means structured practice with automated feedback, and its outcome is a paper exam every enrolled student took anyway.

The [[summative-assessment|summative]] arm is six students sitting a fifteen-question mock drawn from the same rubric with exam items removed. The authors are explicit that this use was simulated: it ran only after the official exam, carried no consequence, and was graded by humans so the scores could be correlated with exam grades. That measures feasibility and rank agreement at zero stakes, not whether the system can produce a grade of record. Together the two arms make this an evaluation of a system in an authentic course, not a classroom intervention with an assigned comparison.

## The comparison that carries the effect

The headline comparison is six volunteers against thirteen classmates, with no randomization, no prior-achievement control, and no measure but the course score. It rests on a p-value of 0.046 across nineteen students, on a comparison defined after the fact by who completed both sessions. The authors handle selection partly: a 50-euro voucher paid on completion of both assessments and the survey, independent of performance, was meant to pull in students who were not already motivated, and they concede that some self-selection remains.

The group definitions are looser than "participating and non-participating students" implies. Eleven used the bot formatively and six of those continued to the summative session, leaving five formative users outside the six; since six plus thirteen accounts for all nineteen, those five sit inside the group described as not having participated. The paper does not separate them out.

The summative correlation is the more consequential number, and it is null. With six students, ρ = −0.14 cannot distinguish a moderate association from noise either way, so it is uninformative rather than damning. The explanation — no consequences, a voucher paid regardless of performance — is an inference from the design, not a tested mechanism, because effort was never measured. The frame the authors reach for, [[assessment-validity|consequential validity]], is the right one: a score nobody acts on says little about summative validity and a lot about stakes being part of the instrument.

## Grounded in the course PDFs, unable to check the arithmetic

The architecture divides labor between two models: one conducts the examination, generating questions, follow-ups and the final feedback; a second checks each answer against the rubric. Course PDFs are segmented, embedded and stored in a vector database, so the examiner works from retrieved course text rather than open model knowledge. Prompts hold it in an "Examiner" role, one message at a time, no new information, and the summative configuration is more restrictive about revealing content. The stack is Mistral-medium at temperature 0.2.

That grounding choice shapes everything else. Restricting generation and evaluation to course materials reduces [[hallucination-risk|fabrication]], and in the logs the bot could cite the textbook to justify a response. It also blocked the subject matter: the paper reports that the same restriction limited its ability to evaluate answers involving arithmetic calculations. In a statistics course that is not a corner case, and the pilot chose safety over coverage.

The survey locates the second cost in [[feedback|feedback]]. Generation failed five times in the formative round, with interruptions traced to feedback length and generation time before the summative session, and students rated the amount, consistency and understandability of feedback least favorably. The three who would not rely on it are a [[feedback-literacy|feedback literacy]] finding as much as a system finding, since formative use depends on whether a learner will act on feedback from that source. The conversation-state bugs matter for the same reason: a bot that advances before confirming a correct answer, or misreads a one-word reply, is not making a usability mistake but mis-scoring, because the rubric is filled by the engine's judgment about when an aspect has been met.

One authenticity check ran, and it is worth naming for what it did not do: summative replies were screened at four characters per second to catch pasted text, flagged cases were inspected by hand, and no clear copying was found. That is a heuristic on typing speed, not a check on authorship.

## What this means for practice

- **Instructors.** Use a conversational bot for low-stakes [[retrieval-spacing-interleaving|retrieval practice]] before an exam, where a wrong verdict costs a wasted turn rather than a grade, and keep the graded event human or paper-based until a stakes-bearing study exists.
- **Assessment designers.** Pilot summative use under real consequences before treating its scores as evidence; a mock sat after the exam with a participation voucher measures willingness to engage, not competence.
- **Instructional designers.** Check whether the system can handle the quantitative parts of the subject. Grounding in course text buys hallucination safety at the cost of calculation checking, a poor trade in statistics, engineering or accounting.
- **Educational technology developers.** Treat rubric completion and answer confirmation as assessment logic and test them directly; the failures here were the engine moving on early and misreading short replies, not the model's prose.
- **Researchers.** Define the comparison group by session completed, report per-arm n for every outcome, and measure effort if you intend to attribute a null correlation to low stakes.

## Limitations

- Nineteen students in one course at one institution, eleven in the formative arm and six in the summative arm; the population was homogeneous, and participation was eleven of nineteen enrolled students, roughly 58%.
- The main comparison is observational: six self-selected completers against thirteen classmates, with no randomization, no baseline achievement measure, and no separation of the five students who used the bot formatively only.
- The summative arm ran after the official exam, carried no academic consequence, and paid a voucher unrelated to performance, so it cannot show how the system grades when something depends on the result; its correlation also rests on six cases.
- Feedback quality was judged by one subject-matter expert who is also an author, with no structured criteria and no second rater.
- Authenticity monitoring was a typing-speed heuristic plus manual inspection, so the study cannot say whether students used other tools during the summative session.
- The invitation went out one week before the exam so that the material would be covered, which likely limited uptake and pushed use toward exam preparation rather than sustained practice.

## Citation

Shingjergji, K., Bauer, J., Härmä, A., Verstegen, D., Arts, J., & Joosten-ten Brinke, D. (2026). [*Formative and summative use of automatic conversational assessment in higher education*](https://doi.org/10.1080/0969594X.2026.2736624). *Assessment in Education: Principles, Policy & Practice*.
