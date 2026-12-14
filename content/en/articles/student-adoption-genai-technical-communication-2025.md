---
title: "Characterizing student adoption of generative AI in technical communication courses"
source_url: "https://peer.asee.org/characterizing-student-adoption-of-generative-ai-in-technical-communication-courses"
created: "2026-12-11T13:57:27-05:00"
updated: "2026-12-14T18:05:00-05:00"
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

---

> **Synthesis:** Lai and Karrobi (2025) asked how and why biomedical engineering students adopt generative AI for technical writing, and answered from one semester of a lab-based measurements course at Boston University. Eighty-eight students completed a pre-course survey, attached a disclosure form to each assignment, and took a mirrored post-course survey around a single lecture and workshop on prompting for writing and editing. Use did not simply rise. Roughly two in five reported no AI use for writing by the end, a smaller group moved toward frequent use, and more than three quarters rated the lecture helpful. The authors read the split as literacy working in both directions.

## Key Findings

1. Instruction changed how students used AI more than whether they used it. Before the course, 21.4% had never tried generative AI for writing; by the end, nearly 40% reported not using it for writing during the course. The share using it often also rose, so the distribution stretched at both ends rather than shifting.
2. Abstention became the most common position. "No AI usage" moved from a middle-ranked category in the pre-course survey to the largest one after the course, selected by 33 of 83 respondents.
3. The uses that survived were narrow and surface-level. Editing for clarity, brevity, grammar, and brainstorming led the post-course categories, while search-engine use fell sharply and the authors report less use for closing knowledge gaps.
4. Feelings about AI for writing tilted negative. The largest group described their response as negative rather than mixed or positive, and skepticism was the most frequently named feeling, ahead of helpful and interest.
5. Students valued the instruction itself. More than 75% rated the lecture and workshop helpful or very helpful.

## Study Design & Method

The setting was BE493 Biomedical Measurements & Analysis, a lab-based biomedical engineering course at Boston University with an explicit technical communication component. Eighty-eight students were enrolled: 88% juniors, 2% sophomores, and 10% from an accelerated graduate engineering program whose undergraduate degrees were outside engineering. None had taken a required technical writing course. Data came from three sources. The pre-course survey drew 70 responses on prior technical reading, writing, and presenting experience and on prior AI use. Every assignment also carried a Generative Artificial Intelligence Assistance (GAIA) disclosure form, which stated that use carried no academic consequence and asked for the tool, the purpose, and the full exchange. At the end of term, a mirrored survey drew 83 responses. Between the two, students attended one lecture and workshop on prompt composition, prompt chaining, negative prompting, few-shot examples, and the weaknesses of model output, then ran a paragraph of their own work through a tool and graded the result. Open responses were coded thematically by both authors to consensus. The comparison was pre-course against post-course self-report in one cohort, with no control group.

## Literacy cut both ways, so the lecture produced adopters and abstainers

The obvious reading of these numbers is that a good lecture backfired. Usage did not climb the way a diffusion story predicts, and 33 of 83 post-course respondents reported no AI use for writing. That reading misplaces the mechanism. Nearly four in five students (78.6%) had already tried generative AI for writing before the course began, so the lecture was not introducing a novelty. It was introducing evaluation to people who had been using the tools without a standard. What changed after the module was the resolution of that use, not its volume.

The pre-course categories show the diffuse pattern: AI as a search engine and knowledge shortcut drew 15 mentions, coding 11, idea generation 14, and clarity and grammar editing 26. Afterward, search-engine use collapsed to 3 mentions, and a new category, answering lab worksheet questions, appeared at 10. Editing held at 28 and idea generation rose to 27. Students kept the uses where they hold the draft and the tool works at the sentence surface, and dropped the uses where it stood in for knowledge they lacked. That is a judgment about reliability, formed by watching the tool fail. The workshop supplied exactly that evidence: students graded AI output on their own prose, after a lecture that showed models missing sentence placement, paragraph structure, and scientific accuracy.

The same evidence pushed students in opposite directions, which is why the outcome looks like polarization rather than a mean shift. Students who moved toward heavier use described the skill as transferable and worth investment; one compared AI skills to research skills. Students who stopped called the output unreliable in technical content, repetitive in reasoning, or ethically compromised, and several asserted they were already competent writers who did not need it. The authors report that abstainers expressed strong self-efficacy and independent proficiency in technical writing. That is a claim about self-perception, not a measured gain, and it matters: the abstention track is a confidence track as much as a skills track.

What the design establishes is therefore narrower than an effectiveness claim and more useful. A low-stakes, no-penalty disclosure regime produced readable signal about student reasoning, and structured instruction sorted a cohort along an evaluative dimension the instructors could not previously see. The authors acknowledge the Hawthorne possibility, that attention to AI in the course inflated use; their indirect answer is the pre-post comparison, though attention and instruction moved together and cannot be separated here.

## Connection to the broader knowledge base

This sits at the meeting point of [[writing-education]] and [[engineering-education]], two areas usually treated separately. The writing pages carry a strong line on coaching rather than composing, and on surface-level versus deep delegation; this paper supplies a naturalistic account of students drawing that line themselves once shown the difference. The engineering pages document technology-acceptance studies that model intention and self-reported reliance across task types, usually cross-sectionally. What differs here is the per-assignment disclosure form, which yields behavior-adjacent evidence rather than attitudinal scales, plus an intervention landing between the surveys. Read against the [[scaffolding]] literature, the lecture and workshop work as a low-risk rehearsal space with boundaries, which is how the authors describe what students valued. The abstention finding complicates [[ai-literacy]] accounts that treat literacy as a driver of adoption; here it is equally a warrant for refusal.

## What this means for practice

- **Instructors.** Run the grade-the-output exercise before assigning AI-assisted work; having students score a model's edit of their own paragraph produces the evidence this study shows drives later choices.
- **Instructors.** Ask for the prompt and the exchange, not a yes-or-no disclosure, so the record shows where the tool was load-bearing and where it was cosmetic.
- **Program directors.** Do not treat rising usage as the success metric for an AI literacy module; a cohort splitting into deliberate users and deliberate abstainers is a plausible good outcome.
- **Writing center staff.** Expect students who tried AI editing, found it weak on technical accuracy, and returned to human feedback for content while keeping it for grammar and concision.
- **Assessment designers.** Separate the accuracy question from the authorship question, since these students rejected AI mainly on accuracy and ethics rather than on effort.

## Limitations

- The authors lead with an instrument problem: the pre-course survey asked what students had used AI for before the course, while the post-course survey asked what they used it for during the course and offered a checklist plus a write-in field.
- Category shifts between the two tables therefore partly reflect a change in question format rather than behavior.
- They also note that requiring an answer to every item may have produced some non-meaningful responses, though they judged the number small.
- Beyond those, this is a single course at a single institution over one semester, with 88 enrolled and 70 to 83 responses, and no control group; it is a teaching case with before-and-after self-report, not a controlled study.
- Nothing measures writing quality, so no claim about whether AI use improved or degraded student writing can be tested with these data.
- The self-efficacy reading rests on open-response language rather than a validated scale, and the disclosure form depends on honest reporting even with the no-penalty assurance.

## Citation

Lai, A., & Karrobi, K. (2025). [*Characterizing student adoption of generative AI in technical communication courses*](https://peer.asee.org/characterizing-student-adoption-of-generative-ai-in-technical-communication-courses). ASEE Annual Conference 2025, Paper ID #47660.
