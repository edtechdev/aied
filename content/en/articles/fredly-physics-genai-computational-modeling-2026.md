---
title: "How undergraduate physics students use generative AI for computational modeling"
created: "2026-12-08T23:10:00-05:00"
updated: "2026-12-16T03:20:22-05:00"
type: article
published: "2026-12-07"
authors: ["Karl Henrik Fredly", "Benjamin M. Zwickl", "Tor Ole B. Odden"]
venue: "Physical Review Physics Education Research, 22, 020165"
discipline: [physics education]
level: [higher ed, undergraduate]
audience: [instructors, curriculum designers, researchers]
pedagogy: [project-based-learning, self-regulated-learning]
foundations: [computational-thinking, cognitive-offloading, agency]
technology: [generative-ai, conversational-ai]
assessment: [summative-assessment]
methods: [qualitative-research]
research_method: [interviews, thematic analysis]
page_kind: [evaluation]
sources: ["raw/papers/fredly-physics-genai-computational-modeling-2026.md"]
source_url: "https://doi.org/10.1103/vg1v-dkrh"
doi: "10.1103/vg1v-dkrh"
confidence: medium
evidence_context: educational
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-08"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-16"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Fredly, Zwickl, and Odden interviewed 19 [[undergraduate-education|undergraduates]] in a third-semester electromagnetism course at the University of Oslo who had just finished an open-ended [[project-based-learning|computational essay assignment]]. Twelve of the 13 interviewed groups had used [[generative-ai|generative AI]] while doing so, all of them a university-provided version of ChatGPT-4o. The [[qualitative-research|interview study]] maps that use onto a framework of [[computational-thinking|computational modeling]] and finds it uneven: planning, implementing, optimizing and debugging code were the practices genAI changed most, while validating results and running code were largely untouched. Students who confined genAI to small, well-understood steps and checked its output reported learning the most, yet 12 of the 19 admitted taking debugging shortcuts and five used code they never understood. The authors' sharper claim concerns [[agency|learner agency]] and [[cognitive-offloading|cognitive offloading]]: because genAI let students choose which parts of the work to do, a finished artifact no longer shows what a student can do, which is why [[summative-assessment|assessment without genAI]] and the people who teach still carry weight. The study observes reported practice, not learning outcomes.

## Key Findings

1. **GenAI reached every stage of the modeling cycle, but not evenly.** Students commonly used it for planning, implementing, optimizing and debugging code, and inspection of AI-generated code became a practice of its own; validating results and collecting data were left to the students as before.
2. **Debugging was the most common use of all.** Every student who used genAI debugged with it, and about half routinely pasted the code and an error into the [[conversational-ai|chatbot]] and asked for a fix.
3. **Small, well-understood steps worked; wholesale delegation did not.** The nine students who felt they used genAI most effectively used it on specific parts of a model they already understood. The seven who offloaded large coding tasks got code with major errors, and three of them never understood it.
4. **Code inspection was mostly visual.** All students who generated code inspected it, but the usual test was whether it "looked right" rather than close reading, and five students shipped code they did not fully understand.
5. **Debugging shortcuts were widespread.** Twelve of the 19 students described using genAI to skip the work of diagnosing an error themselves, a trade-off several of them named as a lost chance to learn.
6. **Time pressure, not ignorance, produced the shortcuts.** Sixteen of the 19 students named time pressure as a reason for their genAI use, and four of those said afterward that they had lost a learning opportunity they valued.
7. **Students trusted genAI for code they could check and distrusted it for physics.** They were uniformly skeptical of asking it to resolve theory and equations, and reported verifying its coding and informational answers against textbooks, [[teacher-role|instructors]] or their own reasoning.

## The course, the assignment, and who was interviewed

The site is a third-semester electromagnetism course at the University of Oslo, where programming is woven through the [[physics-education|physics]] [[undergraduate-education|bachelor]]'s program from the first semester. The assignment that generated the data was a computational essay: a notebook document that interleaves narrative, equations and executable code to make one argument about a physical system. It is open-ended — students choose the system and must use modeling relevant to electromagnetism — and the course supplies example essays, many of which simulate phenomena outside the taught [[curriculum-design|curriculum]]. Students could work alone or in pairs and presented their results to peers and instructors. The assignment was mandatory, graded pass or fail, and did not count toward the final grade; the course's two summative examinations were closed-book and in person, one of them programming-heavy.

The authors collected 40 essays, anonymized them, and recruited 19 students across 13 groups for interviews of roughly an hour, of whom 4 were women and 15 men. Twelve of the 13 groups reported using genAI, and all of those used the university-licensed ChatGPT-4o; three also used Claude, and individual students mentioned Perplexity and GitHub Copilot. Seven groups supplied chat logs, which the authors used to check [[self-report-measures|self-reports]] against actual conversations. Data were collected in the fall semester of 2024. The assignment description encouraged genAI use but asked students to take a critical view of the output and to discuss how the model had influenced their work, so use was permitted rather than hidden.

## What changed inside the modeling cycle

Planning changed first, and mixedly. Only three students asked genAI to generate ideas, and all discarded them, but ten turned to it once they had an idea and needed to make it numerically tractable at the right level of complexity. Students generally found this helpful for getting started, including when the suggestion was wrong: one described a wrong answer as a useful starting point because it "makes me think of something." Students who leaned on it too hard at this stage tended to end up with models they could not explain, and one described building up a model with the chatbot until "I couldn't even explain the code that I had now created."

Implementation split cleanly along the line of understanding. Students who kept requests to specific, already-understood pieces — finding a list value closest to a target, converting a loop, adding a dimension to a working simulation, producing a particular plot — got usable code. Students who handed over a thousand-line translation or a 3D [[visualization]] got code with major errors. Two groups used genAI to optimize a deliberately inefficient Poisson solver supplied by the course, and the model produced vectorization and just-in-time compilation that a third-semester student would not normally reach. One of those students judged it acceptable because the model was not writing the model for them, only making it faster.

[[cognitive-offloading|Offloading]] was most visible in [[problem-solving|problem solving]] under time pressure. Debugging was the single most common use: around half of the students routinely handed over code and error message for a fix. When the fault was physical — a missing field, a wrong method — the chatbot often did not resolve it and instead added more, which one student described as brute-forcing the code into working. Students who debugged best had a hypothesis before they asked. Those who did not learned less: the authors count 12 of 19 taking shortcuts, and note that even students who valued learning spent only a handful of minutes on a problem before turning to the model.

Validation was the practice genAI barely touched. Most students checked output by running it and comparing with known values, theory or intuition, and several accepted code that worked without understanding why. Only one student wrote explicit tests, and he had learned to do so in a different programming course. That absence is the hinge of the paper's argument: the practices a model is worst at are not the practices that certify a model.

## Objectives, ownership, and the artifact problem

Every student named understanding the physics and code as an objective, and the pass-fail grade appears to have protected it: students described moderating their use to keep learning intact, and one put the rule as "as little as possible, but as much as necessary." A minority described the opposite outcome, having used genAI because of a deadline and regretted the shortcut. One group expanded the scope of its project so that the effort would feel adequate, which the authors read as a way of buying back the learning that delegation had cost.

The constructive conclusion is about [[agency|agency]]. The assignment still produced essays that looked like earlier cohorts' essays, but the work inside them had moved, and students now choose which parts of the modeling to do themselves. Some used that choice to self-scaffold; others used it to skip the parts the course exists to teach. The authors therefore argue that the artifact can no longer be treated as evidence of what its author can do, and that open-ended assignments with unrestricted genAI access are unlikely on their own to build foundational modeling skill.

## What this means for practice

- **Instructors.** Teach the sequence before the code — plan the model, decide the equations, then implement — and make students state a hypothesis before they bring an error to a chatbot. Ask for a short account of what genAI contributed and what they verified, and grade the reasoning rather than only the notebook.
- **Curriculum designers.** Keep at least some computational work independent of genAI. Closed-book, in-person [[assessment|assessment]] of modeling and programming is not nostalgia here; it is the only evidence left that the student, not the tool, can build and debug a model.
- **Teaching staff.** Expect programming questions to arrive at the chatbot first and conceptual questions to arrive at the teaching assistant. The paper finds staff were still wanted for validating physics and results, which is the part the model handles worst.
- **Researchers.** Reported practice and learning outcomes diverge in this literature. Studies that measure what students can do after a genAI-supported project, rather than what they say they did, are the missing piece.

## Limitations

- **Retrospective self-report.** The data are interviews about work already finished, with chat logs available for only seven groups, so moment-to-moment decisions are reconstructed rather than observed.
- **Tool vintage.** Data were collected in fall 2024 with ChatGPT-4o, before the agentic tooling that followed, so the division of labor students described may already be dated.
- **Selected sample.** Nineteen students from one course who knew the interviews concerned genAI, and 4 of them were women; students who avoided the tool or leaned on it heavily may be underrepresented.
- **No outcome measures.** The study documents reported use and practice, not [[learning-gains|learning gains]], and its claims about lost learning rest on students' own retrospective judgments.
- **Favorable local conditions.** Pass-fail grading, low tuition and little stigma around retaking courses in Norway may have supported the moderation students described, and those conditions are not universal.

## Citation

Fredly, K. H., Zwickl, B. M., & Odden, T. O. B. (2026). [*How undergraduate physics students use generative AI for computational modeling*](https://doi.org/10.1103/vg1v-dkrh). Physical Review Physics Education Research, 22, 020165.
