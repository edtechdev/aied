---
title: "Improving AI prompt literacy: experimental evidence on the effect of an online tutorial among university students"
created: "2026-12-07T04:28:00-05:00"
updated: "2026-12-07T04:28:00-05:00"
type: article
authors: ["Parsons, B. N.", "Murray, K.", "Gundersen, G.", "Maslin, A.", "Johnston, H."]
published: "2026-09"
venue: "Journal of Learning Development in Higher Education, 41, 2005"
source_url: "https://doi.org/10.47408/jldhe.vi41.2005"
doi: "10.47408/jldhe.vi41.2005"
foundations: [ai-literacy]
pedagogy: [self-regulated-learning]
technology: [generative-ai, llm]
assessment: [assessment, formative-assessment]
methods: [quantitative-research]
research_method: [experiment]
level: [higher ed, undergraduate]
audience: [faculty developers, instructors, librarians, instructional designers]
page_kind: [evaluation]
sources: ['raw/papers/parsons-ai-prompt-literacy-tutorial-2026.md']
confidence: high
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-07"
    agent: hermes-agent
evidence_context: educational
---

> **Synthesis:** Is prompt literacy teachable in a short online tutorial? This study assigned 90 University of Liverpool students to a 40-minute task session, with 45 completing a CLEAR-based tutorial on prompting and output evaluation and 45 working without it. The tutorial group followed the CLEAR method far more often (mean rank 59.88 versus 31.12), and the difference held for concise prompts, context-setting, prompt revision and critical evaluation. The one element that did not improve was experimenting with different tools and formats. Self-reported confidence in [[ai-literacy|AI literacy]] was unrelated to observed prompt quality (rs = .128), and students who completed more tasks adhered less to CLEAR (rs = −.282). Most students used ChatGPT and stayed with one tool; 79% were satisfied with outputs overall, with coding and tailored [[feedback|feedback]] rated highest and image creation and data organization lowest. The tutorial changed behavior, not satisfaction.

## Key Findings

1. **The tutorial improved observed prompting.** Students who completed the tutorial had a significantly higher mean CLEAR score (59.88, n = 45) than those who did not (31.12, n = 45), U = 365.500, p < .001. The study recorded behavior from screen and narration recordings rather than relying on self-report.
2. **Context-setting showed the largest behavioral shift.** In the control group, 13 of 45 never laid out context and only 8 always did; in the tutorial group, 1 never did and 26 always did (χ²[2] = 20.672, p < .001, Cramér's V = .479). Prompt revision and critical evaluation showed similar moderate associations.
3. **Experimenting with tools was unchanged.** The tutorial did not increase experimentation with different tools and formats: 27 of 45 control students never did so, versus 25 of 45 in the tutorial group (Fisher's exact p > .05). The author treats this as the one CLEAR element a short tutorial did not move.
4. **Confidence was not competence.** Confidence in using generative AI was not associated with following CLEAR overall (rs = .128, p > .05, n = 90). Students who completed more tasks followed CLEAR less often (rs = −.282, p < .01), and the control group completed more tasks (mean rank 53.59 versus 37.41, U = 648.5, p < .01), suggesting speed and volume are not proxies for prompt quality.
5. **Satisfaction was high but task-dependent.** Overall, 79% of students selected satisfied or very satisfied for their chosen tool's performance. Fixing broken code had the highest satisfaction and was described in terms of accuracy by 88.9% of participants; image creation and organizing data drew repeated complaints about tool limits, free-tier restrictions and outputs that looked "obviously AI."
6. **Use was narrow.** ChatGPT was used by 87 of 90 students; Copilot (12) and Gemini (10) were distant seconds. Fifty-five students used one tool for all tasks, 28 used two, and the maximum was nine. Many students did not adjust the tool to the task or explore features available behind a login.

## Prompt literacy as a behavioral outcome

The study's useful move is to measure prompting as observed practice, not as a score on a confidence survey. The CLEAR framework gives the raters a concrete behavioral checklist — concise and specific, lay out context, experiment with tools and formats, adjust and refine, review and evaluate — and the tutorial is judged by whether those behaviors appear. That is why the confidence result matters: students can feel fluent while writing prompts that omit context or accept the first output. It connects [[ai-literacy|AI literacy]] to [[self-regulated-learning|self-regulated learning]] rather than to tool familiarity.

The task-completion result cuts against a common assumption in [[formative-assessment|formative assessment]] design. More practice is not automatically better practice: students who rushed through more tasks followed the method less. A tutorial that adds reflection may slow students down, and that may be the point. The authors' recommendation is not to add more tasks but to teach and assess the process, including revision and critical evaluation of [[feedback|feedback]] from the model.

The satisfaction data complicate the picture further. Students liked coding help and tailored feedback, where the output is easy to judge, and disliked image generation and data organization, where tool limits are visible. Satisfaction is therefore a task-specific judgment, not a global measure of AI quality. The paper's practical contribution is a short, reusable tutorial and a behavioral rubric for evaluating it.

## What this means for practice

- **Faculty developers.** Teach prompting as a process with observable steps, not as a list of magic phrases. Use a short tutorial plus a task session, and assess whether students set context, revise, and evaluate outputs.
- **Instructors.** Do not treat confidence as evidence of competence. Ask students to submit prompts and revisions, or observe a task, before assuming they can use AI critically.
- **Learning developers.** Build in reflection and critical evaluation rather than maximizing the number of tasks completed. The students who completed more tasks in this study followed CLEAR less often.
- **Curriculum designers.** Teach tool selection explicitly. Most students stayed with one tool and did not explore alternatives or paid features, even when another tool might have fit the task better.

## Limitations

- Assignment to tutorial or control used systematic alternation, not true randomization, because the number of attendees was unpredictable.
- The study measured behavior in a recorded 40-minute session; it does not show whether the tutorial's effects persisted or transferred to assessed work.
- Some task prompts were already concise, and example topics were not always aligned with students' subjects, limiting how much prompting students had to invent.
- Students knew they were being recorded, which may have changed behavior, including reluctance to sign into tools that would reveal prior conversations.
- Prior experience with AI was not recorded, and there were too few students with self-reported disabilities or neurodivergence to examine differences.

## Citation

Parsons, B. N., Murray, K., Gundersen, G., Maslin, A., & Johnston, H. (2026). *[Improving AI prompt literacy: experimental evidence on the effect of an online tutorial among university students](https://doi.org/10.47408/jldhe.vi41.2005)*. Journal of Learning Development in Higher Education, 41, 2005.
