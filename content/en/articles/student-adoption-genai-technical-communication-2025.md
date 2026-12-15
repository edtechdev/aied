---
title: "Characterizing student adoption of generative AI in technical communication courses"
source_url: "https://peer.asee.org/characterizing-student-adoption-of-generative-ai-in-technical-communication-courses"
created: "2026-12-11T13:57:27-05:00"
updated: "2026-12-15T05:55:00-05:00"
type: article
published: "2025"
sources: ['raw/papers/student-adoption-genai-technical-communication-2025.md']
confidence: medium
contributors: [editor]
evidence_context: educational
foundations: [ai-literacy]
discipline: [engineering education, writing education]
level: [higher ed]
methods: [quantitative-research]
research_method: [survey]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-11"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-14"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
---

> **Synthesis:** Lai and Karrobi (2025) followed one biomedical engineering course that teaches [[technical-and-professional-writing|technical writing]] to see what happens when students get a short, structured introduction to [[generative-ai|generative AI]] for writing. Students took a survey before and after the semester, attached a no-penalty [[ai-use-disclosure|disclosure form]] to every assignment, and attended one lecture and workshop on [[prompt-engineering|prompting]], editing and the weaknesses of model output. Use did not simply rise. By the end, more students reported no AI use for writing than before the course, a smaller group moved toward frequent use, and the largest group said their feelings about AI writing were negative. Most rated the instruction helpful. The authors read the split as literacy working in both directions: some students learned the tool was worth using, others that it was not reliable enough. The course is one lab-based engineering class, and the comparison is the same cohort before and after, so what changed beyond the lecture cannot be isolated. One course, one semester, [[self-report-measures|self-report]], no control group.

## Key Findings

1. **The lecture split the class rather than converting it.** After the module more students reported not using AI for writing, while a smaller group reported using it more often.
2. **Abstention became the most common single position.** "No AI use" went from a middle-ranked category before the course to the largest one afterward, chosen by a third of respondents.
3. **What survived was narrow and surface-level.** Students kept AI for editing clarity and grammar and for brainstorming, and largely dropped it as a search engine or a way to fill knowledge gaps.
4. **Feelings tilted negative.** Negative responses outnumbered positive and mixed ones, and skepticism was the feeling students named most often, ahead of helpfulness and interest.
5. **Students valued the teaching itself.** More than three quarters of those who answered rated the lecture and workshop helpful or very helpful.
6. **The abstainers described themselves as confident.** Students who stopped using AI said they were already proficient writers, which is self-perception rather than a measured skill.
7. **Disclosure without penalty produced usable evidence.** Asking for the tool, purpose and full exchange and stating there was no academic consequence gave [[teacher-role|instructors]] a view of where the tool was load-bearing.

## What the course did

The setting was a lab-based biomedical measurements course at Boston [[higher-ed|University]] that includes a technical communication component. Eighty-eight students were enrolled, most in their junior year; none had taken a required technical writing course. Before the first assignment they completed a survey on prior technical reading, writing and AI use. Every assignment carried a Generative Artificial Intelligence Assistance disclosure form, and the course told students repeatedly there was no penalty for using AI. Between the two surveys came one lecture and a workshop: prompt composition and chaining, negative prompting, few-shot examples, the kinds of edits models handle badly, and a demonstration in which students graded a model's edits to one of their own paragraphs.

The design therefore compares a cohort with itself — before against after — plus the disclosure forms. It sits between [[writing-education]] and [[engineering-education]], and it is a teaching case rather than a [[rct|controlled trial]].

## A cohort that moved in two directions

Before the course, nearly four in five students had already tried generative AI for writing, so the lecture was not introducing a novelty. It was introducing a standard. Afterward, the share who used AI frequently rose, and the share who reported no use also rose: the distribution stretched at both ends rather than shifting.

The categories show what changed. Search-engine use, the largest non-editing use before the course, collapsed afterward; "answering lab worksheet questions" appeared as a new category. Editing for clarity and grammar and brainstorming survived, and using the tool on lab reports and [[group-work|group projects]] appeared. Students kept the uses where they held the draft and the tool worked at the surface, and dropped the uses where it stood in for knowledge they lacked. That is an [[evaluative-judgment|evaluative judgment]], and the workshop supplied the evidence for it: students watched the model miss sentence placement, paragraph structure and scientific accuracy on their own prose.

The same evidence pushed students in opposite directions. Those who increased use called the skill transferable and compared it to research skills; one said developing it was worth investing time in. Those who stopped called the output unreliable in technical content, repetitive in reasoning, or [[ethics|ethically]] compromised, and several said they were already competent writers who did not need it. The abstention group is therefore a confidence group as much as a skills group. The authors also acknowledge the Hawthorne possibility — attention to AI in the course may itself have raised use — and offer the before-and-after comparison as a partial answer, though attention and instruction moved together.

## What the disclosure form showed

The form's value was that it asked for the tool, the purpose and the full exchange, under an explicit no-penalty rule. Students disclosed use freely when the instructor was clear there was no penalty, and the record let the instructors see which assignments had the tool doing the work compared with the tool being cosmetic. The authors read the result as a scaffold for novices: a low-risk space with boundaries. For a program, the finding that matters is that a [[ai-literacy|literacy module]] can make students more deliberate without making them more enthusiastic, and that rising usage is a poor success measure for such a module.

## What this means for practice

- **Instructors.** Run the grade-the-output exercise before assigning AI-assisted work. Having students score a model's edit of their own paragraph produced the evidence that seemed to drive their later choices.
- **Instructors.** Ask for the prompt and the exchange, not a yes-or-no disclosure. The record shows where the tool was load-bearing, which a checkbox cannot.
- **Program directors.** Do not treat rising usage as the success metric for an AI literacy module. A cohort dividing into deliberate users and deliberate abstainers is a plausible good outcome.
- **Assessment designers.** Separate the accuracy question from the authorship question. These students rejected AI mainly on accuracy and ethics rather than on effort.
- **Department chairs.** A single lecture with a workshop was enough to change behavior in this course. The cost of trying it is low; the cost of not knowing what students think is higher.

## Limitations

- The pre-course survey asked what students had used AI for before the course, while the post-course survey asked what they used it for during the course with a checklist. Some category shifts reflect the change in question format, not behavior.
- Requiring answers to every item may have produced some non-meaningful responses, though the authors judged the number small.
- This is one course at one institution over one semester, with 88 enrolled and no control group.
- Nothing measures writing quality, so whether AI use improved or degraded student writing cannot be tested with these data.
- The [[self-efficacy|self-efficacy]] reading rests on open responses rather than a validated scale, and the disclosure form depends on honest reporting even with the no-penalty assurance.

## Citation

Lai, A., & Karrobi, K. (2025). [*Characterizing student adoption of generative AI in technical communication courses*](https://peer.asee.org/characterizing-student-adoption-of-generative-ai-in-technical-communication-courses). ASEE Annual Conference 2025, Paper ID #47660.
