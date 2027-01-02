---
title: "Short- and long-term impacts of generative AI-assisted debugging on learning outcomes, retention, and perceptions"
created: "2027-01-02T07:25:00-05:00"
updated: "2027-01-02T07:25:00-05:00"
published: "2026-12-15"
type: article
authors: ["Albadarin, Y.", "Saqr, M.", "Pope, N.", "Tukiainen, M."]
venue: "Journal of Computers in Education"
doi: "10.1007/s40692-026-00410-4"
source_url: "https://doi.org/10.1007/s40692-026-00410-4"
evidence_context: educational
page_kind: [evaluation]
research_method: [quasi-experiment, survey, interviews]
methods: [quantitative-research, mixed-methods-research]
discipline: [cs education]
level: [higher ed]
audience: [instructors, instructional designers, researchers]
foundations: [cognitive-offloading]
pedagogy: [desirable-difficulties, self-explanation]
technology: [generative-ai, llm]
assessment: []
institutions: []
ethics: []
sources: ["raw/papers/albadarin-genai-debugging-retention-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2027-01-02"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Albadarin et al. (2026) tested whether a locally hosted [[generative-ai|generative AI]] debugging assistant, LLAMA, improves novice programmers' debugging and whether any gains last. In a quasi-experiment, 152 first-year undergraduates in a Java introductory programming course were split into 79 students who used LLAMA across five debugging sessions and 73 who received instructor-led instruction. LLAMA helped with syntax errors, code explanation, faster completion, and confidence. It did not improve logical-error diagnosis, and the control group performed better on runtime errors and on a seven-week delayed retention test. Students liked the tool, but their confidence slightly overestimated retention. The study supports AI as a temporary scaffold for rule-based debugging, not as a replacement for independent reasoning.

## Key Findings

1. **Syntax improved; deeper logic did not.** Students using LLAMA corrected syntax errors more accurately and explained code better, but they showed no consistent advantage on logical errors.
2. **Traditional instruction held up better on runtime errors.** In the program-writing task, the control group resolved runtime errors more accurately and quickly.
3. **The tool saved time.** Experimental students completed most debugging tasks faster, including the self-learning and closed-book tasks, especially for syntax and logical errors.
4. **Immediate independent performance was similar.** On the closed-book post-evaluation, overall scores did not differ significantly, although the AI group still explained code better.
5. **Retention favored the control group.** Seven weeks later, students taught without LLAMA recalled concepts, understood code, identified errors, and selected fixes better.
6. **Confidence outran retention.** More positive confidence after using LLAMA was slightly associated with weaker delayed performance, not stronger performance.
7. **Students valued structure but worried about dependence.** They liked the step-by-step feedback and reported more confidence, while some said they stopped thinking and followed the model.

## Five sessions, one tool, and a delayed test

The study took place in a first-year Java programming course for computer science, computer engineering, and information technology majors. Six sections shared one curriculum, textbook, learning outcomes, and instructor. The experimental group had 79 students and the control group 73. Both groups attended five weekly two-hour debugging sessions covering syntax, runtime, and logical errors, writing an error-free program, and independently finding new errors.

Students in the experimental group used LLAMA 3.1, a locally installed model chosen so its behavior would stay fixed during the study. The model was configured to guide four steps: identify the problem, locate the bug, correct it, and evaluate the solution. It was told not to supply complete solutions. The comparison group received traditional instructor-led debugging instruction. The study measured short-term assignments, a self-learning task, a closed-book post-evaluation, and a retention test seven weeks later. The retention test gave students 60 minutes to analyze faulty code, explain root causes, and choose fixes. Surveys and interviews captured perceptions.

## What improved, and what did not

LLAMA's clearest benefit was on syntax. Experimental students outperformed the control group on the first syntax assignment and the program-writing task, and they were more accurate at syntax correction in the first assignment and the self-learning task. They also explained code consistently better across the self-learning, program-writing, and closed-book tasks. Time was another advantage: experimental students finished most tasks faster, including the self-learning and closed-book tasks, with the strongest gains on syntax and logical errors.

The pattern reversed for runtime errors. The control group resolved them more accurately in the program-writing task and faster in several tasks. Logical-error performance was broadly comparable. Total scores favored the experimental group on the first assignment, the program-writing task, and the self-learning task, but not on the second and third assignments or the closed-book post-evaluation. The authors read this as selective support for rule-based debugging rather than broad improvement in programming skill.

At the seven-week follow-up, the control group scored higher on the overall retention measure. It also scored higher on conceptual understanding of logical errors, code comprehension and intended output, syntax error identification, root-cause analysis for runtime errors, and selection of an effective fix. No significant differences appeared for syntax or runtime conceptual understanding, logical or runtime error identification, or syntax and logical root-cause analysis. The retention test had no AI support, so it measured what students could do alone.

## Why short-term help may not last

The authors interpret the retention gap through [[desirable-difficulties|desirable difficulties]] and [[cognitive-offloading|cognitive offloading]]. Debugging asks novices to form hypotheses, trace execution, test fixes, and revise a mental model. A conversational helper can reduce that effort while students are working, even when it is instructed not to give answers. If learners spend less time explaining code to themselves and testing their own explanations, they may complete the session without building the durable understanding the delayed test asks for.

The paper also points to the nature of the interaction. Some students reported that LLAMA's feedback was useful for syntax but too general for complex logic, so they fell back on manual inspection, other resources, or peers. Others said they stopped thinking and followed the model. A regression analysis found that stronger confidence after using LLAMA was slightly negatively associated with retention (estimate −0.0679, p = 0.023), though the model explained only 7% of the variance. The authors treat this as a warning about overconfidence, not as a precise measure of dependence.

The explanation remains the authors' interpretation. The study did not trace students' reasoning, count hints, or manipulate the amount of AI support, so it cannot separate reduced effort from other differences between the sections. The comparison was also not randomized: students were assigned to groups, with baseline surveys used to check similarity.

## What students said

Post-survey responses were mostly positive. About 42% strongly agreed and 33% agreed that LLAMA helped identify and fix errors. Roughly 73% agreed or strongly agreed that its solutions were accurate, 74% said its code snippets were useful and relevant, and 76% would recommend it for future programming courses. About 72% felt more confident debugging after using it.

Interviews produced four themes: influence on learning, debugging-skill development, satisfaction and effectiveness, and strengths and limitations. Students described the model as useful for following a more structured debugging process and for reducing frustration. Some also described a limit: the model pointed out errors without fully explaining the reasoning, or gave general advice on logical problems. Several students raised concerns about becoming dependent on the assistant. The paper reports these perceptions alongside the weaker retention scores, not as proof that the assistant caused the gap.

## What this means for practice

- **Instructors.** Use AI debugging support for syntax and code explanation, then remove it for logical and runtime diagnosis. Require students to explain the error in their own words before they can consult the model.
- **Instructional designers.** Build in an independent phase before AI access, a phase with fixed prompts or hints, and a final phase without the tool. Keep the model from returning complete fixes.
- **Administrators.** Judge debugging tools by delayed, unaided performance as well as activity completion and satisfaction. A fast session is not evidence of durable learning.
- **Researchers.** Measure help-seeking, hint use, and self-explanation during AI-assisted debugging. Randomized designs with matched exposure are needed to separate the tool's effect from the time and guidance it replaced.

## Limitations

- The groups were not randomized, so pre-existing differences in motivation, prior programming experience, or study habits may explain part of the retention gap.
- The study took place in one introductory Java course with one instructor and a single locally hosted LLAMA version, which limits generalization to other languages, models, and institutions.
- The retention test came seven weeks after instruction and measured a bounded set of debugging tasks; longer-term retention and transfer to new programming contexts remain untested.
- Perceptions came from a post-survey and interviews with the experimental group, with no comparison group and no behavior trace of how students actually used the model.
- The authors' explanation rests on desirable difficulties and cognitive offloading, but the design did not directly measure effort, self-explanation, or the number of hints students requested.

## Citation

Albadarin, Y., Saqr, M., Pope, N., & Tukiainen, M. (2026). [*Short- and long-term impacts of generative AI-assisted debugging on learning outcomes, retention, and perceptions*](https://doi.org/10.1007/s40692-026-00410-4). *Journal of Computers in Education*. Advance online publication. https://doi.org/10.1007/s40692-026-00410-4
